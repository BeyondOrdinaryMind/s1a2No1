import assert from 'node:assert/strict'
import {verifyFigures} from './credit-evidence.mjs'
const m = {baseDscr:1.1285,stressDscr:.83,deRatio:2.17,ltv:75}
for (const text of ['DSCR 1.13 เท่า','Stress DSCR 0.83 ต่ำกว่า 1','LTV 75%','DSCR ๑.๑๒๘๕'])
  assert.equal(verifyFigures(text,m),true,text)
for (const text of ['สูงกว่าภาระชำระหนี้รวม 100%', 'DSCR 1.13 สูงกว่า 100 เปอร์เซ็นต์','LTV ๙๐%', 'D/E 2.18','DSCR 3.50','สูงกว่า 1,000 เท่า'])
  assert.equal(verifyFigures(text,m),false,text)
console.log('PASS numeric evidence validation')
