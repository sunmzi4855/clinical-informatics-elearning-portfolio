const assert=require('node:assert/strict');const {validate,score,passed}=require('./engine.js');
assert.deepEqual(validate({identity:true,pending:true,role:true,uat:true}),[]);
for(const k of ['identity','pending','role','uat']){const c={identity:true,pending:true,role:true,uat:true};c[k]=false;assert.equal(validate(c).length,1);}
assert.equal(score([0,0,0,0,0,1]),5);assert.equal(passed([0,0,0,0,0,1]),true);assert.equal(passed([0,0,0,0,1,1]),false);assert.equal(passed([0,0,0,0,0]),false);assert.equal(passed([0,0,0,0,0,9]),false);console.log('10 assertions passed');