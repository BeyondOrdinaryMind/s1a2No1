import assert from 'node:assert/strict'
const origin='http://127.0.0.1:8765'
for(const [role,question,expected] of [
  ['ca','โอนจ่ายเงินเดือน',400],
  ['rb','ต้องการจ่ายเงินเดือนพนักงานและกำหนดผู้อนุมัติหลายระดับ','K BIZ'],
  ['rb','อยากรับ QR หน้าร้านและปิดยอดขาย','K SHOP'],
  ['rb','บุคคลทั่วไปอยากโอนเงินและจ่ายบิล','K PLUS'],
  ['rb','ขอคำปรึกษาเรื่องประกันชีวิต','unknown']
]){
  const response=await fetch(origin+'/agent',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},
    body:JSON.stringify({role,question,matchProduct:true})})
  if(role!=='rb'){assert.equal(response.status,expected);continue}
  assert.equal(response.status,200)
  const result=await response.json()
  console.log(expected,result.product)
  if(result.product!==expected)process.exitCode=1
  if(result.product!=='unknown')assert.equal(new URL(result.url).origin,'https://www.kasikornbank.com')
}
