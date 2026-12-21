const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const dir=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'xbb-check-'));
const server=http.createServer();
server.listen(0,'127.0.0.1',async()=>{
  const {port}=server.address();
  const origin='http://127.0.0.1:'+port;
  server.on('request',require('./discussion-api.cjs')(dir,port));
  let token='';
  async function call(route,obj,expected=200){
    const headers={Origin:origin};
    if(token)headers.Authorization='Bearer '+token;
    const response=await fetch(origin+'/api/'+route,{method:obj?'POST':'GET',headers,body:obj?new URLSearchParams(obj):undefined});
    assert.equal(response.status,expected,route);
    return response.json();
  }
  try{
    const account={name:'测试User',password:require('node:crypto').randomUUID()};
    await call('comments/board',{body:'x'},401);
    token=(await call('register',account)).token;
    await call('register',account,409);
    await call('contact',{contact:'public handle'});
    const {id}=await call('comments/shottrick',{body:'hello',name:'wrong'},201);
    await call('comments/post-10',{body:'你好',parent:id},201);
    const {items}=await call('comments/board');
    assert.equal(items.length,2);
    assert.equal(items[0].replying,'测试user');
    assert.equal(items[0].contact,'public handle');
    await call('contact',{contact:''});
    assert.equal((await call('comments/board')).items[0].contact,'');
    await call('logout',{logout:1});
    await call('comments/board',{body:'x'},401);
    await call('login',account);
    console.log('PASS: registration, login, public contact, identity, global replies, logout');
  }finally{
    server.close();
    process.once('exit',()=>{try{fs.rmSync(dir,{recursive:true});}catch{}});
  }
});
