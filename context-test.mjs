import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {serviceContext} from './case-tools.mjs'
import {analyze} from './credit-tools.mjs'
const roles=JSON.parse(readFileSync('roles.json'))
const products=JSON.parse(readFileSync('products.json'))
const summary={lastDesk:'ca',lastProduct:'K BIZ',handoffs:1,cashCycleDays:17,ready:true,
  cashVisits:1,company:'Synthetic',history:'not shared',caseId:'TEST',loan:99,screened:'no',pendingEndorsement:false}
for(const role of Object.keys(roles)){
  const context=serviceContext(role,summary,roles,products)
  for(const field of ['company','history','caseId','loan','screened'])assert.ok(!(field in context))
  if(role!=='rb')assert.ok(!context.lastProduct)
  if(role!=='rm')assert.ok(!context.cashCycleDays)
  if(['guard','maid'].includes(role))assert.deepEqual(context,{})
}
assert.deepEqual(serviceContext('rb',summary,roles,products),{lastProduct:'K BIZ'})
assert.deepEqual(serviceContext('rm',summary,roles,products),{ready:true,cashCycleDays:17})
assert.equal(analyze('DSCR',{baseDscr:1})[0].marginPercent,0)
assert.equal(analyze('DSCR',{baseDscr:0})[0].marginPercent,-100)
assert.deepEqual(analyze('LTV',{}),[])
assert.deepEqual(analyze('D/E',{deRatio:Infinity}),[])
assert.throws(()=>analyze('approval',summary))
console.log('PASS summary access, invalid inputs, break-even and zero coverage')
