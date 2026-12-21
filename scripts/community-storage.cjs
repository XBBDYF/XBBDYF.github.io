const fs=require('node:fs');
const path=require('node:path');
module.exports=function storage(){
  const file=path.join(process.env.CREDENTIALS_DIRECTORY||'','cos.json');
  if(!process.env.CREDENTIALS_DIRECTORY||!fs.existsSync(file))return null;
  const COS=require('cos-nodejs-sdk-v5');
  const {SecretId,SecretKey}=JSON.parse(fs.readFileSync(file,'utf8'));
  if(!SecretId||!SecretKey)throw Error('Missing COS credentials');
  const client=new COS({SecretId,SecretKey,Protocol:'https:',Timeout:30000});
  function object(key){
    if(!/^[0-9a-f-]{36}\.(jpg|webp|png|mp4|webm)$/.test(key))throw Error('Invalid media key');
    return {Bucket:'melody-1320953126',Region:'ap-nanjing',Key:'xbb-community/'+key};
  }
  return {
    async put(key,bytes,type){
      await client.putObject({...object(key),ContentType:type,Body:bytes,ContentLength:bytes.length});
    },
    async read(key,req,res,type){
      const range=req.headers.range;
      if(range&&!/^bytes=\d+-\d*$/.test(range)){res.writeHead(416);res.end();return;}
      const response=await client.getObject({...object(key),...(range?{Range:range}:{})});
      const headers={'Content-Type':type,'Content-Length':response.Body.length,
        'Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff'};
      if(response.headers['content-range'])headers['Content-Range']=response.headers['content-range'];
      res.writeHead(response.statusCode,headers);
      res.end(response.Body);
    }
  };
};
