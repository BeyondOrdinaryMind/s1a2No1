import assert from 'node:assert/strict'
const origin='http://127.0.0.1:8765'
for (const [question,baseDscr,stressDscr,expected] of [
  ['ช่วยอธิบาย DSCR ของเคสนี้ให้หน่อย',1.13,0.83,'DSCR'],
  ['ถ้าเงินสดไม่พอชำระหนี้ควรดูอะไร',.92,.64,'DSCR'],
  ['ดู LTV ของหลักประกัน',1,1,'LTV'],
  ['อัตราหนี้สินต่อทุน D/E',1.53,1.12,'D/E'],
  ['ขอเปิดบัญชีเงินฝาก',1.53,1.12,'handoff']
]) {
  const res=await fetch(origin+'/agent',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},
    body:JSON.stringify({role:'ca',question,metrics:{baseDscr,stressDscr,ltv:75,deRatio:2.17}})})
  assert.equal(res.status,200)
  const result=await res.json()
  console.log(expected,result)
  if(expected==='handoff') {
    if (!['rb','cso','cao'].includes(result.destination)) process.exitCode=1
    continue
  }
  if (result.analysis!==expected) {process.exitCode=1;continue}
  assert.ok(result.rows.every(row=>row.metric===expected))
  if(expected==='DSCR')assert.deepEqual(result.rows.map(r=>Math.round(r.marginPercent)),[baseDscr,stressDscr].map(n=>Math.round(n*100)-100))
}
