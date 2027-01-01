import {Tokenizer} from '@huggingface/tokenizers'
import {InferenceSession,Tensor} from 'onnxruntime-node'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'

// E5 multilingual semantic search with attention-mask mean pooling.
// Single-query inference has no padding. Cache only the public capability descriptions.
export async function semanticSearch(folder,catalog) {
  const json=file=>JSON.parse(readFileSync(join(folder,file),'utf8'))
  const tokenizer=new Tokenizer(json('tokenizer.json'),json('tokenizer_config.json'))
  const model=await InferenceSession.create(join(folder,'model_quantized.onnx'),{intraOpNumThreads:1})
  async function embed(text) {
    const ids=tokenizer.encode(text).ids.slice(0,512)
    const inputs={}
    for(const name of model.inputNames) {
      const data=name==='input_ids'?ids.map(BigInt):Array(ids.length).fill(name==='attention_mask'?1n:0n)
      inputs[name]=new Tensor('int64',BigInt64Array.from(data),[1,ids.length])
    }
    const output=(await model.run(inputs)).last_hidden_state
    const vector=new Float64Array(output.dims[2])
    for(let i=0;i<output.data.length;i++) vector[i%vector.length]+=output.data[i]
    const norm=Math.hypot(...vector)
    return vector.map(x=>x/norm)
  }
  const items=[]
  for(const [key,texts] of Object.entries(catalog)){
    for(const text of texts) items.push([key,await embed('query: '+text)])
  }
  return async text=>{
    const query=await embed('query: '+text)
    const scores=new Map()
    for(const [key,vector] of items){
      const score=vector.reduce((sum,x,i)=>sum+x*query[i],0)
      scores.set(key,Math.max(scores.get(key)??-1,score))
    }
    return [...scores].sort((a,b)=>b[1]-a[1])
  }
}
