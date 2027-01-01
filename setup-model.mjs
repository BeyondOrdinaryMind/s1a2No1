// Download only public model artifacts from the pinned Hugging Face revision.
import {mkdir,rename} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {join,basename} from 'node:path'
const root='.models/e5'
const base='https://huggingface.co/Xenova/multilingual-e5-small/resolve/761b726dd34fb83930e26aab4e9ac3899aa1fa78/'
const files={
  'tokenizer.json':'0b44a9d7b51c3c62626640cda0e2c2f70fdacdc25bbbd68038369d14ebdf4c39',
  'tokenizer_config.json':'a1d6bc8734a6f635dc158508bef000f8e2e5a759c7d92f984b2c86e5ff53425b',
  'onnx/model_quantized.onnx':'f80102d3f2a1229f387d3c81909990d8945513e347b0eab049f7de3c6f98c193'
}
import {createReadStream,createWriteStream} from 'node:fs'
import {pipeline} from 'node:stream/promises'
import {randomUUID} from 'node:crypto'
import {unlink} from 'node:fs/promises'

async function digest(path){
  const hash=createHash('sha256')
  for await(const chunk of createReadStream(path))hash.update(chunk)
  return hash.digest('hex')
}
async function install(url,dest,expected){
  const current=await digest(dest).catch(error=>{if(error.code!=='ENOENT')throw error})
  if(current===expected)return
  const response=await fetch(url)
  if(!response.ok)throw Error(dest+' HTTP '+response.status)
  const part=dest+'.'+randomUUID()+'.part'
  try {
    await pipeline(response.body,createWriteStream(part,{flags:'wx',mode:0o600}))
    if(await digest(part)!==expected)throw Error('SHA256 mismatch for '+dest)
    await rename(part,dest)
    console.log('Verified',dest)
  } finally {
    await unlink(part).catch(e=>{if(e.code!=='ENOENT')throw e})
  }
}
await mkdir(root,{recursive:true})
for(const [file,expected] of Object.entries(files)){
  await install(base+file,join(root,basename(file)),expected)
}
if(process.argv.includes('--with-qwen')){
  await install('https://huggingface.co/Qwen/Qwen3-0.6B-GGUF/resolve/23749fefcc72300e3a2ad315e1317431b06b590a/Qwen3-0.6B-Q8_0.gguf',
    '.models/Qwen3-0.6B-Q8_0.gguf','9465e63a22add5354d9bb4b99e90117043c7124007664907259bd16d043bb031')
}
