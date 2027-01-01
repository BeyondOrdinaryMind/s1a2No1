import {semanticSearch} from './semantic.mjs'
import {readFileSync} from 'node:fs'
const search=await semanticSearch(process.argv[2]||'.models/e5',JSON.parse(readFileSync('capabilities.json')))
export const cases={
  bm:'ใครกำกับการให้บริการของผู้จัดการสาขา',
  abm:'อยากร้องเรียนเรื่องบริการที่ไม่เป็นธรรม',
  bcc:'ต้องการแลกเหรียญกับธนบัตรย่อย',
  cao:'ต้องใช้เอกสารอะไรในการเปิดบัญชี',
  cso:'จะเริ่มยื่นเรื่องกู้เงินอย่างไร',
  guard:'อาคารมีที่จอดรถตรงไหน',
  maid:'ขอน้ำดื่มและสอบถามทางไปห้องน้ำ',
  tm:'อยากประสานงานทีมขายกับฝ่ายวิเคราะห์',
  rm:'เลือก OD หรือ Term Loan สำหรับเงินทุนหมุนเวียน',
  rb:'มีแอปให้ลูกค้าสแกนจ่ายที่ร้านไหม',
  DSCR:'อธิบายผล stress test และ DSCR',
  wrtm:'ขอจัดผู้เชี่ยวชาญดูแลเคส Wealth ที่ซับซ้อน',
  swrm:'อยากประเมินสภาพคล่องสำหรับหลายช่วงชีวิต',
  wrm:'ประเมินความเสี่ยงก่อนซื้อกองทุนอย่างไร',
  wrb:'นัดเวลาพบที่ปรึกษา Wealth ได้ไหม',
  bnh:'ใครรับรองสินเชื่อเกินอำนาจสาขา',
  dbnh:'ตามเรื่องที่ต้องประสานข้ามหลายสาขา'
}
for(const [expected,query] of Object.entries(cases)){
  const [[topic,confidence]]=await search(query)
  console.log(expected,topic,confidence.toFixed(3))
  if (process.argv.includes('--live')){
    const role=expected==='DSCR'?'ca':expected
    const origin='http://127.0.0.1:8765'
    const res=await fetch(origin+'/agent',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},
      body:JSON.stringify({role,question:query,metrics:role==='ca'?{baseDscr:1.13,stressDscr:.83}:undefined})})
    const result=await res.json()
    console.log(JSON.stringify(result))
    if(!['answer','rows','unmapped','location','appointment','review','product','comparison'].some(key=>result[key])) process.exitCode=1
  }
  if(topic!==expected || confidence<.8) process.exitCode=1
}
