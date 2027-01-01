// Only the credit analyst has these read-only tools. Model selects the analysis.
export const analyses = ['DSCR','LTV','D/E','ภาพรวมสินเชื่อ']
export function analyze(tool, metrics) {
  if (!analyses.includes(tool)) throw Error('Unknown analysis')
  const rows = []
  const all = tool==='ภาพรวมสินเชื่อ'
  if (all || tool==='DSCR') {
    for(const [label,key] of [['Base','baseDscr'],['Stress','stressDscr'],['Rate shock','shockDscr']]){
      const ratio=metrics?.[key]
      if (!Number.isFinite(ratio) || ratio<0) continue
      // Return raw figures. Coverage and the margin use debt service as denominator.
      rows.push({label,metric:'DSCR',ratio,marginPercent:(ratio-1)*100})
    }
  }
  if ((all || tool==='LTV') && Number.isFinite(metrics?.ltv)) rows.push({metric:'LTV',percent:metrics.ltv})
  if ((all || tool==='D/E') && Number.isFinite(metrics?.deRatio)) rows.push({metric:'D/E',ratio:metrics.deRatio})
  return rows
}
