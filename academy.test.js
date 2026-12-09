const test=require('node:test');const assert=require('node:assert/strict');const {modules,score}=require('./academy');
test('six modules with valid answer keys',()=>{assert.equal(modules.length,6);modules.forEach(m=>assert.ok(m[4]>=0&&m[4]<m[3].length))});
test('perfect score',()=>assert.equal(score(modules.map(m=>m[4])),6));
test('unanswered score',()=>assert.equal(score({}),0));
test('incorrect answers',()=>assert.equal(score(modules.map(m=>(m[4]+1)%3)),0));
test('partial score',()=>assert.equal(score({0:0}),1));