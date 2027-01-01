// Only non-identifying, typed values are supplied to the local generation context.
const fields = {
  bm:['screened','proposed','analyzed','ready','pendingEndorsement'],
  abm:['handoffs','lastDesk'],
  bcc:['cashVisits'],
  cao:['counterVisits'],
  cso:['screened','lastDesk'],
  tm:['proposed','analyzed','lastDesk'],
  rm:['screened','proposed','ready','cashCycleDays'],
  rb:['lastProduct'],
  ca:['ready','proposed'],
  wrtm:['wealthVisits','lastDesk'],
  swrm:['wealthVisits','planningVisits'],
  wrm:['adviceVisits','lastDesk'],
  wrb:['appointmentVisits'],
  bnh:['pendingEndorsement','analyzed','ready'],
  dbnh:['handoffs','lastDesk','pendingEndorsement'],
  guard:[],maid:[]
}
export function serviceContext(role,summary,roles,products){
  const result={}
  for(const key of fields[role]){
    const value=summary?.[key]
    if(value==null)continue
    if(key==='lastDesk'){
      if(typeof value==='string'&&Object.hasOwn(roles,value))result[key]=value
    }else if(key==='lastProduct'){
      if(typeof value==='string'&&Object.hasOwn(products,value))result[key]=value
    }else if(key.endsWith('Visits')||key==='handoffs'){
      if(Number.isInteger(value)&&value>=0&&value<=50) result[key]=value
    }else if(key==='cashCycleDays'){
      if(Number.isFinite(value)&&Math.abs(value)<=3650)result[key]=Math.round(value)
    }else if(typeof value==='boolean') result[key]=value
  }
  return result
}
