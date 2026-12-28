// Server-side IPv4 lookup. Data: @ip-location-db/geo-asn-country, numeric CSV.
const fs=require('node:fs');
const path=require('node:path');
function countryLookup(file){
  if(!fs.existsSync(file))return ()=>null;
  const ranges=fs.readFileSync(file,'utf8').trim().split('\n').map(line=>{
    const [a,b,c]=line.trim().split(',');
    return [+a,+b,c];
  });
  return address=>{
    const ip=address.replace(/^::ffff:/,'');
    if(!require('node:net').isIPv4(ip))return null;
    const n=ip.split('.').reduce((v,oct)=>v*256+Number(oct),0);
    let lo=0,hi=ranges.length-1;
    while(lo<=hi){
      const mid=(lo+hi)>>1,[a,b,c]=ranges[mid];
      if(n<a)hi=mid-1;
      else if(n>b)lo=mid+1;
      else return /^[A-Z]{2}$/.test(c)?c:null;
    }
    return null;
  };
}
module.exports=function stats(db,dir){
  const country=countryLookup(path.join(dir,'geo-asn-country-ipv4-num.csv'));
  db.exec(`CREATE TABLE IF NOT EXISTS miside_events(
    id INTEGER PRIMARY KEY,device TEXT UNIQUE NOT NULL,received INTEGER,country TEXT,stage INTEGER);
    INSERT OR IGNORE INTO miside_events(device) SELECT device FROM miside_likes;`);
  const add=db.prepare('INSERT OR IGNORE INTO miside_events(device,received,country,stage) VALUES(?,?,?,?)');
  const vote=db.prepare('INSERT OR IGNORE INTO miside_likes(device) VALUES (?)');
  return {
    record(device,ip,url){
      const stage=url.searchParams.get('stage');
      db.exec('BEGIN IMMEDIATE');
      try{
        if(vote.run(device).changes)add.run(device,Date.now(),country(ip),/^(100|[1-9]?\d)$/.test(stage)?Number(stage):null);
        db.exec('COMMIT');
      }catch(error){db.exec('ROLLBACK');throw error}
    },
    read(url){
      const before=Number(url.searchParams.get('before'))||Number.MAX_SAFE_INTEGER;
      const rows=db.prepare('SELECT id,received,country,stage FROM miside_events WHERE id<? ORDER BY id DESC LIMIT 31').all(before);
      return {items:rows.slice(0,30),more:rows.length>30,
        countries:db.prepare('SELECT country,count(*) AS n FROM miside_events GROUP BY country ORDER BY n DESC').all()};
    }
  };
};
