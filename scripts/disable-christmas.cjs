const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
process.chdir(__dirname+'/..');
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
if(!require('./christmas.json').enabled){
 console.log('Christmas is already off in this checkout.');
 process.exit(0);
}
if(git('branch','--show-current')!=='main'||git('status','--porcelain','-uno')){
 throw Error('Please switch to main and commit pending tracked changes first.');
}
git('fetch','origin','main');
if(git('rev-parse','HEAD')!==git('rev-parse','FETCH_HEAD'))throw Error('Sync main first.');
fs.writeFileSync('scripts/christmas.json','{"enabled":false}\n');
for(const script of ['build','build-retro','check','check-retro']){
 execFileSync(process.execPath,['scripts/'+script+'.cjs'],{stdio:'inherit'});
}
const pages=git('diff','--name-only','--','*.html').split('\n').filter(Boolean);
if(!pages.length||pages.some(file=>!git('show','HEAD:'+file).includes('id="xb-xmas"')||fs.readFileSync(file,'utf8').includes('id="xb-xmas"')))throw Error('Check generated pages before publishing.');
if(!process.argv.includes('--local')){
 git('commit','-m','Turn off Christmas decorations','--','scripts/christmas.json',...pages);
 git('push','origin','HEAD:main');
 console.log('Christmas decorations disabled and published.');
}
