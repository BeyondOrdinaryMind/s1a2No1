const {chromium}=require('playwright')
const assert=require('node:assert/strict')
async function run(){
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']})
  try{
    const page=await browser.newPage({viewport:{width:390,height:844}})
    const errors=[]
    page.on('pageerror',error=>errors.push(error.message))
    await page.goto('http://127.0.0.1:8765/?private=1')
    await page.evaluate(()=>{
      closeCharacterModal()
      switchTab('game')
      setFloor(2)
      openNpcDialogue(getNpcById('rb'))
    })
    await page.locator('#npc-chat-input').fill('อยากรับ QR หน้าร้านและปิดยอดขาย')
    await page.getByRole('button',{name:/ค้นหาผลิตภัณฑ์/}).click()
    await page.waitForFunction(()=>chatHistories.rb.length>1&&!chatHistories.rb.at(-1).pending,null,{timeout:100000})
    const text=await page.locator('#npc-chat-history').innerText()
    assert.match(text,/AI เลือก K SHOP/)
    assert.equal(await page.locator('#npc-chat-history a').getAttribute('href'),require('./products.json')['K SHOP'].url)
    await page.screenshot({path:'/tmp/rb-product.png'})
    await page.evaluate(()=>{closeDialogue();switchTab('crm');openCustomer360(getActiveCase().id)})
    const modal=page.locator('#customer-360')
    assert.match(await modal.innerText(),/RB • K SHOP/)
    assert.ok(await modal.evaluate(d=>d.scrollWidth<=d.clientWidth))
    await page.screenshot({path:'/tmp/customer-360.png'})
    assert.deepEqual(errors,[])
    console.log('PASS mobile RB search, source link and Customer 360')
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
