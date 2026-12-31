// Validate numbers against the calculation, never generate a replacement answer.
export function verifyFigures(answer, metrics) {
  const values = ['baseDscr','stressDscr','deRatio','ltv']
    .map(key=>metrics?.[key]).filter(Number.isFinite)
  const allowed = new Set(['0','1'])
  for (const value of values) {
    for (const digits of [2,3,4]) allowed.add(String(Number(value.toFixed(digits))))
  }
  const normalized = answer.replace(/[๐-๙]/g, digit=>String(digit.charCodeAt(0)-0x0E50))
  const numbers = normalized.matchAll(/[+\-−]?(?:\d+(?:[.,]\d+)*|\.\d+)\s*(?:%|เปอร์เซ็นต์)?/gu)
  for (const [token] of numbers) {
    const percent = /%|เปอร์เซ็นต์/.test(token)
    const value = Number(token.replace(/%|เปอร์เซ็นต์/g,'').trim())
    if (!Number.isFinite(value)) return false
    if (percent) {
      if (!Number.isFinite(metrics?.ltv) || value!==Number(metrics.ltv.toFixed(2)) ||
          !/LTV|หลักประกัน/i.test(answer)) return false
    } else if (!allowed.has(String(value))) return false
  }
  return true
}
