const fs=require('node:fs'),path=require('node:path');
const launch=Date.parse('2026-12-25T12:00:00+08:00');
function status(dir,now=Date.now()){
  return {now,launch,open:now>=launch&&fs.existsSync(path.join(dir,'READY'))};
}
const mime={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',json:'application/json',webp:'image/webp',png:'image/png',jpg:'image/jpeg',mp4:'video/mp4'};
function serve(dir,name,req,res,send,index){
  if(!['GET','HEAD'].includes(req.method))return send(405);
  if(index!==undefined){
    const pack=require(path.join(dir,'packs.json'))[index];
    if(!/^[0-9a-f]{64}$/.test(pack.sha))return send(404);
    name='packages/'+pack.sha;
    res.setHeader('Content-Disposition','attachment; filename="'+path.basename(pack.name)+'"');
  }else if(!/^(launch\.(html|js|css)|packs\.json|zh\.mp4|([012]|cover)\.webp|preview\/(vita-icon\.png|hero\.jpg|settings\.mp4|Gate-compare\.mp4|PSP-Combat-once\.mp4)|evidence\/(controls-guide|combos-(classic|mobile|swap))\.png)$/.test(name))return send(404);
  const file=path.join(dir,name),size=fs.statSync(file).size;
  const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
  const start=range?Number(range[1]):0,end=range?.[2]?Math.min(+range[2],size-1):size-1;
  if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});return res.end()}
  if(range)res.setHeader('Content-Range',`bytes ${start}-${end}/${size}`);
  res.writeHead(range?206:200,{'Cache-Control':index!==undefined?'private, no-store':'public, max-age=300',
    'Content-Type':mime[name.split('.').pop()]||'application/octet-stream','Content-Length':end-start+1,
    'X-Content-Type-Options':'nosniff','Accept-Ranges':'bytes'});
  if(req.method==='HEAD')return res.end();
  const input=fs.createReadStream(file,{start,end});
  res.on('close',()=>input.destroy());input.on('error',()=>res.destroy()).pipe(res);
}
module.exports={serve,status};
