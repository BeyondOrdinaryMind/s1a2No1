// Compare a tree with the external roster. Report counts only, never the matching text.
import {readFileSync,realpathSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {sep} from 'node:path'
const git=(...args)=>execFileSync('git',args,{maxBuffer:32*1024*1024})
const config=realpathSync(process.argv[2])
const root=realpathSync(git('rev-parse','--show-toplevel').toString().trim())
if(config.startsWith(root+sep))throw Error('Keep the private configuration outside the repository.')
const roles=Object.keys(JSON.parse(readFileSync('roles.json')))
const names=JSON.parse(readFileSync(config))
const normalize=s=>s.normalize('NFC').replace(/\s+/gu,'')
const patterns=roles.map(id=>{
  const match=/^(.+?)\s*\((.+)\)$/u.exec(names[id]||'')
  if(!match)throw Error('Incomplete roster')
  return match.slice(1).map(normalize)
})
const tree=process.argv[3] ? git('rev-parse','--verify','--end-of-options',process.argv[3]+'^{tree}') : git('write-tree')
const files=git('ls-tree','-r','-z',tree.toString().trim()).toString().split('\0').filter(Boolean)
let flagged=0
for(const entry of files) {
  const [,type,hash]=entry.split('\t')[0].split(' ')
  if(type!=='blob')continue
  const content=git('cat-file','blob',hash)
  if(content.includes(0))continue
  const text=normalize(content.toString())
  if(patterns.some(pair=>pair.some(token=>text.includes(token))))flagged++
}
console.log('Roster size',roles.length,'files scanned',files.length,'text files flagged',flagged)
if(flagged)process.exitCode=1
