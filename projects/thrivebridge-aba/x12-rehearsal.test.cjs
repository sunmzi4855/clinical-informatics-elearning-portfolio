const assert=require('node:assert/strict');const {test}=require('node:test');const {simulate,request270}=require('./x12-rehearsal.js');const {classify271}=require('./eligibility.js');
test('correlates fictional request and response',()=>{const x=simulate('TB-001','2026-12-22');assert.match(x.request,/TRN\*1\*TB-001/);assert.match(x.response,/TRN\*2\*TB-001/);assert.equal(classify271(x.response),'Simulated active')});
test('routes exceptions',()=>{assert.equal(classify271(simulate('TB-002','2026-12-22').response),'Staff review: inactive');assert.equal(classify271(simulate('TB-003','2026-12-22').response),'Staff review: rejected')});
test('rejects unknown IDs and invalid dates',()=>{assert.throws(()=>request270('real','2026-12-22'));assert.throws(()=>request270('TB-001','2026-02-30'))});
