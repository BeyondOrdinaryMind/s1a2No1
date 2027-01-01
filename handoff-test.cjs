const {chromium}=require('playwright')
const assert=require('node:assert/strict')
async function run(){
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']})
  try {
    const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true})
    const errors=[],payloads=[]
    page.on('pageerror',error=>errors.push(error.message))
    page.on('request',r=>{if(r.url().endsWith('/agent'))payloads.push(r.postDataJSON())})
    await page.goto('http://127.0.0.1:8765/?private=1')
    await page.evaluate(()=>{
      closeCharacterModal()
      const c=getActiveCase()
      Object.assign(c,{ebitda:11.3,taxCapex:0,loan:30,rate:0,tenor:3,existingDebt:0})
      openNpcDialogue(getNpcById('guard'))
    })
    const input=page.locator('#npc-chat-input')
    await input.fill('ช่วยวิเคราะห์ DSCR ให้ด้วย')
    await input.press('Enter')
    await page.locator('#npc-chat-history button').click()
    await page.waitForFunction(()=>chatHistories.ca?.at(-1)?.text.includes('Base'))
    const report=await page.locator('#npc-chat-history').innerText()
    assert.match(report,/Base\s+1\.1300 เท่า • เกิน 13\.00%/)
    assert.match(report,/Stress\s+0\.8814 เท่า • ขาด 11\.86%/)
    assert.deepEqual(payloads.map(x=>x.role),['guard','ca'])
    assert.deepEqual(payloads[0].summary,{})
    assert.ok(!payloads[0].metrics)
    assert.deepEqual(payloads[1].history,[])
    assert.equal(payloads[1].metrics.baseDscr.toFixed(2),'1.13')
    await page.screenshot({path:'/tmp/ca-handoff.png'})
    const state=await page.evaluate(()=>{
      const c=getActiveCase(),event=c.serviceEvents.at(-1)
      closeDialogue()
      appState.activeCaseId=appState.cases[1].id
      openNpcDialogue(getNpcById('ca'))
      return [event.from,event.to,chatHistories.ca.length,getActiveCase().serviceEvents?.length||0]
    })
    assert.deepEqual(state,['guard','ca',1,0])
    assert.deepEqual(errors,[])
    console.log('PASS guard referral, role-scoped data, DSCR and stress margins, case isolation')
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
