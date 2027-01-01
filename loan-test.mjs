import assert from 'node:assert/strict'
const origin='http://127.0.0.1:8765'
for(const [question,product] of [
  ['ต้องการเงินทุนหมุนเวียนระยะสั้นระหว่างรอเก็บเงินจากลูกค้า','OD'],
  ['อยากลงทุนซื้อเครื่องจักรเพื่อขยายกิจการ','Term Loan'],
  ['เลือก OD หรือ Term Loan สำหรับเงินทุนหมุนเวียน','OD'],
  ['เลือก OD หรือ Term Loan เพื่อขยายกิจการ','Term Loan']
]){
  const response=await fetch(origin+'/agent',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({role:'rm',question,summary:{cashCycleDays:42}})})
  const result=await response.json()
  console.log(product,result.comparison?.[0]?.product,result.destination)
  if(result.comparison?.[0]?.product!==product){process.exitCode=1;continue}
  assert.equal(result.cashCycleDays,42)
  assert.equal(new Set(result.comparison.map(r=>r.product)).size,2)
  assert.ok(result.comparison.every(r=>new URL(r.url).origin==='https://www.kasikornbank.com'))
}
