// Run only on the server after verifying the owner's registered name.
const {DatabaseSync}=require('node:sqlite');
const name=process.argv[2]?.normalize('NFKC').trim().toLowerCase();
if(!name)throw Error('Expected registered username');
const db=new DatabaseSync('/var/lib/xbb-community/messages.sqlite',{open:true});
if(!db.prepare('SELECT 1 FROM members WHERE name=?').get(name))throw Error('Account not registered');
db.exec('BEGIN IMMEDIATE');
try{
  if(db.prepare("SELECT 1 FROM roles WHERE role='admin'").get())throw Error('Owner already assigned');
  db.prepare("INSERT INTO roles VALUES(?,'admin')").run(name);
  db.prepare('DELETE FROM sessions WHERE name=?').run(name);
  db.exec('COMMIT');
  console.log('Owner assigned. Sign in again.');
} catch(error){db.exec('ROLLBACK');throw error;}
finally{db.close();}
