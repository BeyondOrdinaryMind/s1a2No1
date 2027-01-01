const {chromium}=require('playwright')
const assert=require('node:assert/strict')
async function run(){
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']})
  try{
    const page=await browser.newPage({viewport:{width:390,height:844}})
    const errors=[]
    page.on('pageerror',error=>errors.push(error.message))
    await page.goto('http://127.0.0.1:8765/?private=1')
    await page.evaluate(()=>{closeCharacterModal();switchTab('game')})
    const ask=(role,question)=>page.evaluate(async([role,question])=>{
      openNpcDialogue(getNpcById(role))
      await sendMessageToNpc(question)
      return chatHistories[role].at(-1).text
    },[role,question])
    assert.match(await ask('guard','อาคารมีที่จอดรถตรงไหน'),/ไม่พบจุดหมาย/)
    assert.match(await ask('guard','ขอไปที่ห้องประชุมผู้บริหาร'),/Executive/)
    await page.locator('#npc-chat-history button').click()
    assert.equal(await page.evaluate(()=>currentFloor),4)
    assert.match(await ask('maid','ขอพิกัดเครื่องพิมพ์เอกสาร'),/Printer/)
    assert.match(await ask('wrb','นัดเวลาพบที่ปรึกษา Wealth ได้ไหม'),/ตารางนัด/)
    const input=page.locator('#npc-chat-history input')
    await input.fill('2099-06-20T14:30')
    await page.getByRole('button',{name:'บันทึกนัดในเคสฝึก'}).click()
    const result=await page.evaluate(()=>{
      const c=getActiveCase()
      const when=c.wealthAppointment
      closeDialogue()
      switchTab('crm')
      openCustomer360(c.id)
      return [when,document.getElementById('customer-360').innerText]
    })
    assert.equal(new Date(result[0]).getFullYear(),2099)
    assert.match(result[1],/นัด Wealth/)
    await page.screenshot({path:'/tmp/wealth-360.png'})
    await page.evaluate(()=>{
      document.getElementById('customer-360').close()
      switchTab('game')
      openNpcDialogue(getNpcById('bcc'))
    })
    await page.getByRole('button',{name:'ตรวจยอดธนบัตรและเหรียญ'}).click()
    const inputs=page.locator('#cash-rows input')
    await inputs.first().fill('2')
    await inputs.last().fill('3')
    assert.match(await page.locator('#cash-total').innerText(),/2,000\.75/)
    await inputs.last().fill('1.5')
    assert.match(await page.locator('#cash-total').innerText(),/จำนวนเต็ม/)
    assert.deepEqual(errors,[])
    console.log('PASS map lookup, floor navigation, local appointment and Customer 360')
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
