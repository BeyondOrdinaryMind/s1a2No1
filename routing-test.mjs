import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const roles=Object.keys(JSON.parse(readFileSync('roles.json')))
const origin='http://127.0.0.1:8765'
let checked=0
for (const role of roles){
  for(const [question,destination] of [
    ['อยากคุยเรื่องประกันชีวิต','wrm'],
    ['ช่วยวิเคราะห์ DSCR ให้ด้วย','ca'],
    ['แจ้งปัญหาโดนหลอกโอนเงิน','abm'],
    ['ต้องการเปิดบัญชีออมทรัพย์ที่สาขา','cao']
  ]) {
    if(role===destination) continue
    const res=await fetch(origin+'/agent',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({role,question})})
    assert.equal(res.status,200)
    const result=await res.json()
    if(result.destination!==destination||Object.keys(result).length!==1){
      console.log(role,question,result)
      process.exitCode=1
    }else checked++
  }
}
console.log('Correct cross-role referrals',checked)
assert.equal(checked,64)
