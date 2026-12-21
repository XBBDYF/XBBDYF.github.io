const fs=require('node:fs');
const dir=process.env.STATE_DIRECTORY;
if(!dir)throw Error('Set STATE_DIRECTORY outside web root');
const handler=require('./discussion-api.cjs')(dir);
const tls=process.env.CREDENTIALS_DIRECTORY;
const server=tls?require('node:https').createServer({
  key:fs.readFileSync(tls+'/key'),cert:fs.readFileSync(tls+'/chain')
},handler):require('node:http').createServer(handler);
server.maxConnections=100;
server.requestTimeout=90000;
server.listen(tls?443:18431,tls?'0.0.0.0':'127.0.0.1');
