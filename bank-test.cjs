const {chromium}=require('playwright')
const assert=require('node:assert/strict')
async function run(){
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']})
  try{
    const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true})
    const errors=[]
    page.on('pageerror',error=>errors.push(error.message))
    await page.goto('http://127.0.0.1:8765/?private=1')
    const result=await page.evaluate(()=>{
      closeCharacterModal()
      switchTab('game')
      const {Renderer,NavigationGrid,CharacterEngine,SpriteAnimator}=BOM.engine
      BOM.debug.dt=2
      const failed=[]
      const check=(ok,label)=>{if(!ok)failed.push(label)}
      const looks=new Set()
      let count=0
      for (const floor of [1,2,3,4]){
        setFloor(floor)
        Renderer.render()
        check(Renderer.usingThree,'Three.js floor '+floor)
        check(!isBlocked(player.gx,player.gy),'spawn '+floor)
        const start=[player.gx,player.gy]
        for(const npc of NPCS.filter(n=>n.floor===floor)){
          const look=CharacterEngine.npcLook(npc)
          looks.add(JSON.stringify(look))
          for (let d=0;d<8;d++){
            for(const [frame,talk,extra] of [[4,false,{}],[1,false,{}],[2,false,{run:true}],[4,true,{}],[4,false,{pose:1}]]){
              const canvas=SpriteAnimator.spriteFor(look,d*Math.PI/4,frame,talk,extra)
              check(canvas.getContext('2d').getImageData(0,0,64,64).data.some(x=>x),'empty sprite '+npc.id)
              count++
            }
          }
          ;[player.gx,player.gy]=start
          NavigationGrid.navigate(npc.gx,npc.gy+.9)
          for(let t=0;t<1500&&player.targetX!==null;t++){
            updateGamePhysics()
            check(!isBlocked(player.gx,player.gy),'collision '+npc.id)
          }
          check(player.targetX===null&&Math.hypot(player.gx-npc.gx,player.gy-npc.gy)<1.9,'unreachable '+npc.id)
        }
      }
      return {looks:looks.size,count,failed:[...new Set(failed)]}
    })
    console.log(result)
    assert.deepEqual(result,{looks:17,count:680,failed:[]})
    const client=await page.context().newCDPSession(page)
    const touch=(type,...points)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:points})
    const rect=await page.locator('#joystick-zone').boundingBox()
    const x=rect.x+rect.width/2,y=rect.y+rect.height/2
    await touch('touchStart',{x,y})
    await touch('touchMove',{x:x+25,y})
    assert.ok(await page.evaluate(()=>joyVec.x>.4))
    await touch('touchEnd')
    assert.equal(await page.evaluate(()=>Math.hypot(joyVec.x,joyVec.y)),0)
    const yaw=await page.evaluate(()=>BOM.engine.CameraController.yaw)
    await touch('touchStart',{x:160,y:320})
    await touch('touchMove',{x:250,y:340})
    await touch('touchEnd')
    assert.notEqual(await page.evaluate(()=>BOM.engine.CameraController.yaw),yaw)
    console.log('PASS touch joystick, release and camera rotation')
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
