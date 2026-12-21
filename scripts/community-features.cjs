const crypto=require('node:crypto');
const derive=require('node:util').promisify(crypto.scrypt);
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const normal=s=>String(s||'').trim().normalize('NFKC').toLowerCase();

module.exports=function features(db){
  db.exec(`CREATE TABLE IF NOT EXISTS roles(name TEXT PRIMARY KEY,role TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS recovery(name TEXT PRIMARY KEY,code TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS direct(id INTEGER PRIMARY KEY,sender TEXT,recipient TEXT,body TEXT,created INTEGER,seen INTEGER DEFAULT 0);
    CREATE INDEX IF NOT EXISTS received ON direct(recipient,id);
    CREATE INDEX IF NOT EXISTS sent ON direct(sender,id);
    CREATE TABLE IF NOT EXISTS moderation(id INTEGER PRIMARY KEY,hidden INTEGER,actor TEXT,changed INTEGER);
    CREATE TABLE IF NOT EXISTS reports(id INTEGER,reporter TEXT,PRIMARY KEY(id,reporter));
    CREATE INDEX IF NOT EXISTS attachments ON messages(media);`);
  const admin=name=>!!db.prepare("SELECT 1 FROM roles WHERE name=? AND role='admin'").get(name);
  const muted=name=>!!db.prepare("SELECT 1 FROM roles WHERE name=? AND role='muted'").get(name);
  function profile(name){
    const member=db.prepare('SELECT name,contact FROM members WHERE name=?').get(name);
    return {...member,admin:admin(name),muted:muted(name),
      unread:db.prepare('SELECT count(*) n FROM direct WHERE recipient=? AND seen=0').get(name).n,
      recovery:!!db.prepare('SELECT 1 FROM recovery WHERE name=?').get(name)};
  }
  function issue(name){
    const code=crypto.randomBytes(20).toString('hex').match(/.{8}/g).join('-');
    db.prepare('INSERT OR REPLACE INTO recovery VALUES(?,?)').run(name,hash(code));
    return code;
  }
  function get(action,url,user,send){
    if(!user)return send(401);
    const before=Number(url.searchParams.get('before'))||Number.MAX_SAFE_INTEGER;
    if(action==='inbox'){
      const items=db.prepare('SELECT * FROM direct WHERE (recipient=? OR sender=?) AND id<? ORDER BY id DESC LIMIT 41')
        .all(user.name,user.name,before);
      const owner=db.prepare("SELECT name FROM roles WHERE role='admin'").get()?.name;
      return send(200,{items:items.slice(0,40).map(m=>({...m,senderOwner:m.sender===owner,recipientOwner:m.recipient===owner})),more:items.length>40});
    }
    if(action!=='admin'||!admin(user.name))return send(403);
    const items=db.prepare(`SELECT m.*,coalesce(h.hidden,0) hidden,r.role,
      (SELECT count(*) FROM reports f WHERE f.id=m.id) reports FROM messages m
      LEFT JOIN moderation h ON h.id=m.id LEFT JOIN roles r ON r.name=m.name
      WHERE m.id<? AND (?=0 OR EXISTS(SELECT 1 FROM reports WHERE id=m.id))
      ORDER BY m.id DESC LIMIT 41`).all(before,url.searchParams.has('reports')?1:0);
    return send(200,{items:items.slice(0,40),more:items.length>40});
  }
  async function post(action,form,user,send){
    const name=normal(form.get('name')),id=Number(form.get('id'));
    const pass=String(form.get('password')||'');
    if(action==='reset'){
      const code=hash(String(form.get('code')||'').trim());
      if(pass.length<12||pass.length>128)return send(400);
      if(!db.prepare('SELECT 1 FROM recovery WHERE name=? AND code=?').get(name,code))return send(400);
      const salt=crypto.randomBytes(16).toString('hex');
      const result=await derive(pass,salt,32,{N:32768,r:8,p:3,maxmem:67108864});
      db.exec('BEGIN IMMEDIATE');
      try{
        if(!db.prepare('DELETE FROM recovery WHERE name=? AND code=?').run(name,code).changes){
          db.exec('ROLLBACK');return send(400);
        }
        db.prepare('UPDATE members SET salt=?,hash=? WHERE name=?').run(salt,result.toString('hex'),name);
        db.prepare('DELETE FROM sessions WHERE name=?').run(name);
        db.exec('COMMIT');
      }catch(e){db.exec('ROLLBACK');throw e;}
      return send(200);
    }
    if(!user)return send(401);
    const me=user.name;
    if(action==='recovery'){
      const old=db.prepare('SELECT salt,hash FROM members WHERE name=?').get(me);
      const derived=await derive(pass,old.salt,32,{N:32768,r:8,p:3,maxmem:67108864});
      if(!crypto.timingSafeEqual(derived,Buffer.from(old.hash,'hex'))||
        !db.prepare('SELECT 1 FROM members WHERE name=? AND hash=?').get(me,old.hash))return send(400);
      return send(200,{code:issue(me)});
    }
    if(action==='seen'){
      db.prepare('UPDATE direct SET seen=1 WHERE recipient=? AND id<=?').run(me,id);
      return send(200);
    }
    if(muted(me))return send(403);
    if(action==='inbox'){
      const body=String(form.get('body')||'').trim();
      if(!body||body.length>2000||name===me)return send(400);
      if(!db.prepare('SELECT 1 FROM members WHERE name=?').get(name))return send(404);
      if(db.prepare('SELECT count(*) n FROM direct WHERE sender=? AND created>?').get(me,Date.now()-86400000).n>=100)return send(429);
      db.prepare('INSERT INTO direct(sender,recipient,body,created) VALUES(?,?,?,?)').run(me,name,body,Date.now());
      return send(201);
    }
    const msg=db.prepare('SELECT name FROM messages WHERE id=?').get(id);
    if(!msg)return send(404);
    if(action==='report'){
      db.prepare('INSERT OR IGNORE INTO reports VALUES(?,?)').run(id,me);
      return send(200);
    }
    if(action!=='admin'||!admin(me))return send(403);
    const op=form.get('op');
    if(op==='hide'||op==='restore'){
      db.prepare('INSERT OR REPLACE INTO moderation VALUES(?,?,?,?)').run(id,Number(op==='hide'),me,Date.now());
    }else if(op==='mute'&&!admin(msg.name)){
      db.prepare("INSERT OR REPLACE INTO roles VALUES(?,'muted')").run(msg.name);
      db.prepare("UPDATE members SET contact='' WHERE name=?").run(msg.name);
    }else if(op==='unmute'){
      db.prepare("DELETE FROM roles WHERE name=? AND role='muted'").run(msg.name);
    }else if(op!=='dismiss')return send(400);
    db.prepare('DELETE FROM reports WHERE id=?').run(id);
    return send(200);
  }
  return {get,post,issue,profile,muted};
};
