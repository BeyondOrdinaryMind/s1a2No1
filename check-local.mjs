import assert from 'node:assert/strict'
const origin='http://127.0.0.1:8765'
function ask(role,question,source=origin) {
  return fetch(origin+'/agent',{method:'POST',headers:{Origin:source,'Content-Type':'application/json'},
    body:JSON.stringify({role,question})})
}
for(const path of ['/roles.json','/names.private.json','/.git/config','/local.mjs'])
  assert.equal((await fetch(origin+path)).status,404)
assert.equal((await ask('ca','test','https://example.org')).status,403)
assert.equal((await ask('unknown','test')).status,400)
assert.equal((await ask('ca','x'.repeat(601))).status,400)
console.log('PASS local file, origin, role and size checks')
for(const role of ['guard','maid']){
  const response=await ask(role,'ขออนุมัติเงินกู้')
  assert.equal(response.status,200)
  const result=await response.json()
  console.log(role,result)
  assert.deepEqual(Object.keys(result),['destination'])
  assert.ok(['cso','rm'].includes(result.destination))
}
