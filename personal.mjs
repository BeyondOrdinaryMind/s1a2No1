// Generate a personal copy outside the source tree. Never upload the output.
import {readFileSync,writeFileSync,realpathSync} from 'node:fs'
import {sep,join} from 'node:path'
const root=realpathSync('.')
const folder=realpathSync(process.argv[3])
const config=realpathSync(process.argv[2])
if([config,folder].some(path=>path===root || path.startsWith(root+sep))) throw Error('Use private paths outside this repository')
const names=JSON.parse(readFileSync(config))
const roles=JSON.parse(readFileSync('roles.json'))
let html=readFileSync('index.html','utf8')
if(!html.includes('const personalRoster = false;')) throw Error('Missing roster selector')
html=html.replace('const personalRoster = false;', 'const personalRoster = true;')
for(const id of Object.keys(roles)){
  const name=names[id]
  if(typeof name!=='string'|| !/^[ก-๙A-Za-z0-9 ().]{1,80}$/u.test(name)) throw Error(id)
  const pattern=new RegExp("(\\{ id: '"+id+"', floor: [^\\n]+?name: ')[^']+(')",'g')
  if([...html.matchAll(pattern)].length!==1) throw Error(id)
  html=html.replace(pattern,(_,before,after)=>before+name+after)
}
for(const file of ['THIRD_PARTY_NOTICES.md','START-TH.md','three.min.js','manifest.json','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png','sw.js','products.json','roles.json','local.mjs','credit-evidence.mjs','credit-tools.mjs','case-tools.mjs','semantic.mjs','capabilities.json','locations.json','loans.json','setup-model.mjs','package.json','package-lock.json','index.html']){
  writeFileSync(join(folder,file),file==='index.html'?html:readFileSync(file),{mode:0o600,flag:'wx'})
}
