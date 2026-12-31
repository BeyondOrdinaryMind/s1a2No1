const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const url = 'http://127.0.0.1:8765/'
async function run() {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium',args:['--enable-unsafe-swiftshader']})
  try {
    for (const width of [390,1366]) {
      const page = await browser.newPage({viewport:{width,height:844}})
      const errors=[]
      page.on('pageerror', e=>errors.push(e.message))
      await page.goto(url)
      await page.waitForTimeout(1200)
      console.log(width,errors,await page.title())
      await page.screenshot({path:'/tmp/bom-'+width+'.png'})
      await page.evaluate(()=>closeCharacterModal())
      await page.waitForTimeout(3500)
      await page.screenshot({path:"/tmp/branch-"+width+".png"})
      const ids=await page.evaluate(()=>NPCS.map(n=>n.id))
      assert.deepEqual(ids.sort(), Object.keys(require('./roles.json')).sort())
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
      await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true))
      await page.evaluate(async()=>{
        const keys=await caches.keys()
        const cache=await caches.open(keys.find(key=>key.endsWith('-v19')))
        const requests=await cache.keys()
        if(requests.length!==7 || requests.some(req=>new URL(req.url).search)) throw Error('Unexpected shell cache')
      })
      await page.context().setOffline(true)
      await page.goto(url+'index.html?private=1')
      assert.equal(await page.evaluate(()=>window.bomSessionOnly),true)
      assert.equal(await page.evaluate(()=>typeof THREE==='object'),true)
      await page.reload()
      assert.equal(await page.evaluate(()=>NPCS.length),17)
      await page.context().setOffline(false)
      assert.deepEqual(errors,[])
      console.log('PASS offline reload and layout',width)
      if(width===1366){
        await page.evaluate(()=>{closeCharacterModal(); switchTab("workspace")})
        const result=await page.evaluate(async()=>{
          openNpcDialogue(getNpcById('ca'))
          const before=JSON.stringify(getActiveCase())
          await sendMessageToNpc('ช่วยอธิบาย DSCR ของเคสนี้ให้หน่อย')
          return [chatHistories.ca.at(-1).text,before===JSON.stringify(getActiveCase())]
        })
        console.log(result)
        assert.equal(result[1],true)
        assert.match(result[0],/AI • /)
      }
      await page.close()
    }
  } finally { await browser.close() }
}
run().catch(e=>{console.error(e);process.exitCode=1})
