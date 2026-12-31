const {chromium}=require('playwright')
const assert=require('node:assert/strict')
async function run(){
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']})
  try{
    const page=await browser.newPage()
    page.on('dialog',dialog=>dialog.accept())
    await page.addInitScript(()=>{
      localStorage.setItem('bom_quality','high')
      window.storageCalls=[]
      for (const op of ['getItem','setItem','removeItem']) {
        const fn=Storage.prototype[op]
        Storage.prototype[op]=function(...args){
          if(this===localStorage)storageCalls.push(op)
          return fn.apply(this,args)
        }
      }
    })
    await page.goto('http://127.0.0.1:8765/?private=1')
    const results=await page.evaluate(async()=>{
      closeCharacterModal()
      switchTab('crm')
      BOM.debug.setQuality('low')
      const sample=backupSnapshot(appState)
      const file=data=>({files:[new File([JSON.stringify(data)],'demo.json')]})
      sample.cases[0].company='Synthetic A'
      await restoreBackup(file(sample))
      const plain=appState.cases[0].company
      sample.cases[0].company='Synthetic B'
      const pass='session-mode-test'
      const encrypted=await secEncrypt(JSON.stringify(sample),pass)
      document.getElementById('sec-pass').value=pass
      await secRestore(file(encrypted))
      return [plain,appState.cases[0].company,storageCalls,localStorage.length]
    })
    assert.deepEqual(results,['Synthetic A','Synthetic B',[],1])
    await page.reload()
    assert.equal(await page.evaluate(()=>appState.cases[0].company.startsWith('Synthetic')),false)
    console.log('PASS private imports, preferences, storage isolation and reload')
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
