// Shared by the loopback preview and the HTTPS service.
const crypto=require('node:crypto');
const derive=require('node:util').promisify(crypto.scrypt);
const digest=value=>crypto.createHash('sha256').update(value).digest('hex');
const {DatabaseSync}=require('node:sqlite');
const {randomUUID}=require('node:crypto');
const fs=require('node:fs');
const path=require('node:path');
const max=32*1024*1024;
module.exports=function createDiscussion(dir,port){
  fs.mkdirSync(dir,{recursive:true});
  const db=new DatabaseSync(path.join(dir,'messages.sqlite'));
  db.exec(`CREATE TABLE IF NOT EXISTS messages(
    id INTEGER PRIMARY KEY, topic TEXT, name TEXT, body TEXT, parent INTEGER, media TEXT, created INTEGER);
    CREATE INDEX IF NOT EXISTS by_topic ON messages(topic,id);`);
  db.exec(`CREATE TABLE IF NOT EXISTS members(name TEXT PRIMARY KEY,salt TEXT,hash TEXT,contact TEXT DEFAULT '');
    CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,name TEXT,expires INTEGER);`);
  const features=require('./community-features.cjs')(db);
  // Private login IDs never appear in messages or public profiles.
  db.exec('CREATE TABLE IF NOT EXISTS login_ids(login TEXT PRIMARY KEY,name TEXT UNIQUE NOT NULL REFERENCES members(name))');
  const lookup=db.prepare('SELECT name FROM login_ids WHERE login=?');
  const privateName=db.prepare('SELECT 1 FROM login_ids WHERE name=?');
  const store=require('./community-storage.cjs')(dir);
  const list=db.prepare(`SELECT m.*, p.name AS replying,u.contact,
    EXISTS(SELECT 1 FROM roles WHERE name=m.name AND role='admin') AS owner,
    EXISTS(SELECT 1 FROM roles WHERE name=p.name AND role='admin') AS replyingOwner FROM messages m
    LEFT JOIN messages p ON p.id=m.parent AND p.topic=m.topic LEFT JOIN members u ON u.name=m.name
    LEFT JOIN moderation h ON h.id=m.id
    WHERE m.topic=? AND m.id<? AND coalesce(h.hidden,0)=0 ORDER BY m.id DESC LIMIT 41`);
  const limits=new Map();
  const likeLimits=new Map();
  setInterval(()=>likeLimits.clear(),60000).unref();
  db.exec('CREATE TABLE IF NOT EXISTS miside_likes (device TEXT PRIMARY KEY) WITHOUT ROWID');
  const stats=require('./miside-stats.cjs')(db,dir);
  const countLikes=db.prepare('SELECT count(*) AS count FROM miside_likes');
  let pending=0;
  const uploading=new Set();
  db.exec('CREATE TABLE IF NOT EXISTS recent_posts(fingerprint TEXT PRIMARY KEY,id INTEGER,created INTEGER)');
  const visible=' FROM messages m LEFT JOIN moderation h ON h.id=m.id WHERE m.topic=? AND coalesce(h.hidden,0)=0';
  const count=db.prepare('SELECT count(*) n,max(m.id) newest'+visible+' AND m.id<=?');
  const pageRows=db.prepare(list.sourceSQL.replace('LIMIT 41','LIMIT 8 OFFSET ?'));
  setInterval(()=>limits.clear(),60000).unref();
  const types={png:'image/png',jpg:'image/jpeg',webp:'image/webp',mp4:'video/mp4',webm:'video/webm'};
  function format(b){
    if(b.subarray(0,8).toString('hex')==='89504e470d0a1a0a')return 'png';
    if(b.subarray(0,3).toString('hex')==='ffd8ff')return 'jpg';
    if(b.toString('ascii',0,4)==='RIFF' && b.toString('ascii',8,12)==='WEBP')return 'webp';
    if(b.toString('ascii',4,8)==='ftyp' && /^(isom|iso[2-9]|mp4[12]|avc1|M4V )$/.test(b.toString('ascii',8,12)))return 'mp4';
    if(b.subarray(0,4).toString('hex')==='1a45dfa3' && b.subarray(0,128).includes('webm'))return 'webm';
  }
  return async (req,res)=>{
    const send=(status,data={})=>{
      res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});
      res.end(JSON.stringify(data));
    };
    try{
      const base='http://127.0.0.1:'+(port||443);
      const origin=port?base:'https://xbbdyf.github.io';
      if(port && req.headers.host!=='127.0.0.1:'+port)return send(403);
      res.setHeader('Access-Control-Allow-Origin',origin);
      res.setHeader('Access-Control-Allow-Headers','Authorization,Content-Type,X-ICEY-Language,Range');
      res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS');
      if(req.method==='OPTIONS')return send(204);
      const url=new URL(req.url,base);
      if(url.pathname==='/api/likes/miside'){
        if(req.method==='GET')return send(200,countLikes.get());
        if(req.method!=='POST'||req.headers.origin!==origin)return send(403);
        if(req.headers['content-length']!=='36')return send(400);
        const ip=req.socket.remoteAddress;
        likeLimits.set(ip,1+(likeLimits.get(ip)||0));
        if(likeLimits.get(ip)>30)return send(429);
        let id='';
        for await(const chunk of req)id+=chunk.toString('utf8');
        if(!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(id))return send(400);
        stats.record(digest(id),ip,url);
        return send(200,countLikes.get());
      }
      const icey=process.env.ICEY_RELEASE_DIR;
      const iceFile=url.pathname.match(/^\/api\/download\/icey\/([0-7])$/);
      if(url.pathname.startsWith('/release/icey/')||iceFile||['/api/comments/icey','/api/download/icey'].includes(url.pathname)){
        if(!icey&&(!port||iceFile))return send(404);
        if(icey){
          const release=require('./icey-release.cjs');
          if(url.pathname==='/release/icey/status')return send(200,release.status(icey));
          if(!release.status(icey).open)return send(404);
          if(url.pathname.startsWith('/release/icey/'))return release.serve(icey,url.pathname.slice('/release/icey/'.length),req,res,send);
        }
      }
      if(url.pathname.startsWith('/icey/')&&process.env.ICEY_PRIVATE_DIR){
        const preview=require(path.join(process.env.ICEY_PRIVATE_DIR,'private.cjs'));
        return await preview(req,res,token=>!!db.prepare(
          "SELECT 1 FROM sessions s JOIN roles r ON r.name=s.name WHERE s.id=? AND s.expires>? AND r.role='admin'"
        ).get(digest('Bearer '+token),Date.now()));
      }
      const media=url.pathname.match(/^\/api\/media\/([a-f0-9-]{36}\.(png|jpg|webp|mp4|webm))$/);
      if(media && req.method==='GET'){
        const item=db.prepare('SELECT m.id,h.hidden FROM messages m LEFT JOIN moderation h ON h.id=m.id WHERE m.media=?').get(media[1]);
        if(!item||item.hidden)return send(404);
        res.setHeader('Cache-Control','no-store');
        const file=path.join(dir,media[1]);
        if(!fs.existsSync(file)&&store)return await store.read(media[1],req,res,types[media[2]]);
        if(!fs.existsSync(file))return send(404);
        const size=fs.statSync(file).size;
        const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
        const start=Number(range?.[1]||0),end=Math.min(size-1,Number(range?.[2]||size-1));
        if(start>end)return send(416);
        const headers={'Content-Type':types[media[2]],'Content-Length':end-start+1,
          'Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff'};
        if(range)headers['Content-Range']=`bytes ${start}-${end}/${size}`;
        res.writeHead(range?206:200,headers);
        fs.createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res);
        return;
      }
      const topic=url.pathname.match(/^\/api\/comments\/(board|melody|shottrick|icey|post-[\w-]{1,50})$/)?.[1];
      const download=iceFile?'icey':url.pathname.match(/^\/api\/download\/(shottrick|icey)$/)?.[1];
      const action=url.pathname.match(/^\/api\/(register|login|logout|contact|me|inbox|seen|recovery|reset|admin|report)$/)?.[1];
      if(!topic&&!action&&!download)return send(404);
      const session=digest(req.headers.authorization||'');
      const user=db.prepare('SELECT m.name,m.contact FROM sessions s JOIN members m ON m.name=s.name WHERE s.id=? AND s.expires>?').get(session,Date.now());
      if(download){
        if(req.method!=='GET')return send(405);
        if(!user)return send(401);
        const eligible=db.prepare(`SELECT 1 FROM messages m LEFT JOIN moderation h ON h.id=m.id
          WHERE m.topic=? AND m.name=? AND coalesce(h.hidden,0)=0 LIMIT 1`).get(download,user.name);
        if(!eligible)return send(403);
        if(iceFile){
          if(!/^(en|ja|ko|es|fr|de|pl|pt|ru|it|th|tr)(-[a-z0-9]+)?$/i.test(req.headers['x-icey-language']||''))return send(403);
          return require('./icey-release.cjs').serve(icey,null,req,res,send,+iceFile[1]);
        }
        if(download==='icey')return send(200,{eligible:true});
        return send(200,{release:require('./community.cjs').release,group:require('./community.cjs').group});
      }
      if(req.method==='GET'){
        if(action==='admin'&&url.searchParams.get('view')==='miside'){
          if(!user||!features.profile(user.name).admin)return send(403);
          return send(200,stats.read(url));
        }
        if(action)return action==='me'?send(200,{user:user&&features.profile(user.name)}):features.get(action,url,user,send);
        const revision=db.prepare('SELECT max(h.changed) stamp FROM moderation h JOIN messages m ON m.id=h.id WHERE m.topic=?').get(topic).stamp;
        if(url.searchParams.has('page')){
          const anchor=Number(url.searchParams.get('anchor'))||Number.MAX_SAFE_INTEGER;
          const {n:total,newest}=count.get(topic,anchor);
          const pages=Math.max(1,Math.ceil(total/8));
          const page=Math.min(pages,Math.max(1,Math.floor(Number(url.searchParams.get('page'))||1)));
          const items=pageRows.all(topic,(newest||0)+1,(page-1)*8);
          return send(200,{items,page,pages,total,anchor:newest,revision});
        }
        const rows=list.all(topic,Number(url.searchParams.get('before'))||Number.MAX_SAFE_INTEGER);
        return send(200,{items:rows.slice(0,40),more:rows.length>40,revision});
      }
      if(req.method!=='POST'||req.headers.origin!==origin)return send(403);
      const ip=req.socket.remoteAddress;
      limits.set(ip,(limits.get(ip)||0)+1);
      if(limits.get(ip)>20||pending>=3)return send(429);
      const length=Number(req.headers['content-length']);
      if(!length || length>(action?8192:max+65536))return send(413);
      if(!user&&!['login','register','reset'].includes(action))return send(401);
      pending++;
      try{
      const form=await new Request(base,{method:'POST',headers:req.headers,body:req,duplex:'half'}).formData();
      if(user&&!db.prepare('SELECT 1 FROM sessions WHERE id=? AND expires>?').get(session,Date.now()))return send(401);
      if(action==='login'||action==='reset'||action==='register'){
        const id=String(form.get('name')||'').trim().normalize('NFKC').toLowerCase();
        const alias=lookup.get(id);
        if(action==='register'){
          if(alias)return send(409);
        }else if(alias)form.set('name',alias.name);
        else if(privateName.get(id))return send(action==='login'?401:400);
      }
      if(['inbox','seen','recovery','reset','admin','report'].includes(action))return await features.post(action,form,user,send);
      if(user&&features.muted(user.name)&&(!action||action==='contact'))return send(403);
      if(action==='logout'){
        db.prepare('DELETE FROM sessions WHERE id=?').run(session);
        return send(200);
      }
      if(action==='contact'){
        const contact=String(form.get('contact')||'').trim();
        if(contact.length>100)return send(400);
        db.prepare('UPDATE members SET contact=? WHERE name=?').run(contact,user.name);
        return send(200,{user:features.profile(user.name)});
      }
      if(action){
        if(!['login','register'].includes(action))return send(405);
        const name=String(form.get('name')||'').trim().normalize('NFKC').toLowerCase();
        const pass=String(form.get('password')||'');
        if(!/^[\p{L}\p{N}_-]{2,24}$/u.test(name)||pass.length<12||pass.length>128)return send(400);
        const old=db.prepare('SELECT * FROM members WHERE name=?').get(name);
        const salt=old?.salt||crypto.randomBytes(16).toString('hex');
        const hash=await derive(pass,salt,32,{N:32768,r:8,p:3,maxmem:67108864});
        if(action==='register'){
          if(/^(admin|root|xbbdyf|管理员|站长|洗不白的衣服)$/.test(name)||!db.prepare('INSERT OR IGNORE INTO members(name,salt,hash) VALUES(?,?,?)').run(name,salt,hash.toString('hex')).changes)return send(409);
        }else if(!old||!crypto.timingSafeEqual(hash,Buffer.from(old.hash,'hex')))return send(401);
        if(action==='login'&&!db.prepare('SELECT 1 FROM members WHERE name=? AND hash=?').get(name,old.hash))return send(401);
        const token=crypto.randomBytes(32).toString('hex');
        db.prepare('DELETE FROM sessions WHERE expires<=?').run(Date.now());
        db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(digest('Bearer '+token),name,Date.now()+86400000);
        const code=action==='register'?features.issue(name):undefined;
        return send(200,{token,user:features.profile(name),code});
      }
      const name=user.name,body=String(form.get('body')||'').trim();
      const parent=Number(form.get('parent'))||null;
      const file=form.get('file');
      if(!name||name.length>32||body.length>2000||(!body&&!file?.size))return send(400);
      if(parent&&!db.prepare('SELECT m.id FROM messages m LEFT JOIN moderation h ON h.id=m.id WHERE m.id=? AND m.topic=? AND coalesce(h.hidden,0)=0').get(parent,topic))return send(400);
      let key=null,bytes;
      if(file?.size){
        const disk=fs.statfsSync(dir);
        if(disk.bavail*disk.bsize<5*1024**3)return send(507);
        if(db.prepare('SELECT count(*) n FROM messages WHERE name=? AND media IS NOT NULL AND created>?').get(name,Date.now()-86400000).n>=5)return send(429);
        bytes=Buffer.from(await file.arrayBuffer());
        const ext=format(bytes);
        if(!ext || file.type!==types[ext])return send(415);
        if(bytes.length>(file.type.startsWith('video/')?max:max/4))return send(413);
        key=randomUUID()+'.'+ext;
      }
      const fingerprint=digest(JSON.stringify([topic,name,parent,body,bytes?digest(bytes):null]));
      db.prepare('DELETE FROM recent_posts WHERE created<?').run(Date.now()-120000);
      const previous=db.prepare('SELECT id FROM recent_posts WHERE fingerprint=?').get(fingerprint);
      if(previous)return send(200,{id:previous.id,duplicate:true});
      if(uploading.has(fingerprint))return send(409);
      uploading.add(fingerprint);
      try{
      if(key){
        if(store)await store.put(key,bytes,file.type);
        else fs.writeFileSync(path.join(dir,key),bytes,{flag:'wx'});
      }
      db.exec('BEGIN IMMEDIATE');
      let id;
      try{
        id=db.prepare('INSERT INTO messages(topic,name,body,parent,media,created) VALUES(?,?,?,?,?,?)')
          .run(topic,name,body,parent,key,Date.now()).lastInsertRowid;
        db.prepare('INSERT INTO recent_posts VALUES(?,?,?)').run(fingerprint,id,Date.now());
        db.exec('COMMIT');
      }catch(e){db.exec('ROLLBACK');throw e;}
      send(201,{id});
      }finally{uploading.delete(fingerprint);}
      }finally{pending--;}
    }catch(error){console.error('community request failed',error.code||error.name);if(!res.headersSent)send(400);else res.destroy();}
  };
};
