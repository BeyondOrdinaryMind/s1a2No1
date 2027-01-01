const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const http=require('node:http')
const path=require('node:path')
async function run(){
  const names=JSON.parse(fs.readFileSync(process.argv[2]))
  const root=fs.realpathSync(process.argv[3])
  const server=http.createServer((req,res)=>{
    const file=req.url.split('?')[0]
    if(!['/index.html','/three.min.js'].includes(file))return res.writeHead(404).end()
    res.writeHead(200,{'Content-Type':file.endsWith('js')?'text/javascript':'text/html; charset=utf-8','Cache-Control':'no-store'})
    res.end(fs.readFileSync(path.join(root,file)))
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const origin='http://127.0.0.1:'+server.address().port
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']})
  try{
    const page=await browser.newPage({serviceWorkers:'block',viewport:{width:390,height:844}})
    await page.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.abort())
    const errors=[]
    page.on('pageerror',()=>errors.push('runtime error'))
    await page.goto(origin+'/index.html?private=1')
    const result=await page.evaluate(names=>{
      closeCharacterModal()
      const counts=[0,0,0,0]
      const sprites=new Set()
      for (const npc of NPCS) {
        const look=BOM.engine.CharacterEngine.npcLook(npc)
        if (!look.eyeColor || (npc.id==='guard'&&!look.cap) || (npc.id==='ca'&&look.upperFace!=='glasses')) throw Error('Missing appearance')
        sprites.add(BOM.engine.SpriteAnimator.spriteFor(look,0,4,false,{}).toDataURL())
        openNpcDialogue(npc)
        if(npc.name===names[npc.id] && document.getElementById('npc-name').textContent===names[npc.id])counts[npc.floor-1]++
        closeDialogue()
      }
      return {counts,distinct:sprites.size}
    },names)
    assert.deepEqual(result.counts,[7,4,4,2]);assert.equal(result.distinct,17)
    assert.deepEqual(errors,[])
    console.log('PASS private roster and dialogue headers by floor',result)
  }finally{await browser.close();server.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1})
