const {chromium}=require('playwright')
const assert=require('node:assert/strict')
async function run(){
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']})
  try {
    const page=await browser.newPage()
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto('http://127.0.0.1:8765/?private=1')
    const checks=await page.evaluate(async()=>{
      const pass=[]
      function check(label,ok){
        if(!ok)throw Error(label)
        pass.push(label)
      }
      const el=id=>document.getElementById(id)
      closeCharacterModal()
      switchTab('workspace')
      const sample={...getActiveCase(),ebitda:12,taxCapex:2,existingDebt:2,loan:12,rate:0,tenor:3,collateral:20,equity:10,totalDebt:8}
      const m=calculateMetrics(sample)
      check('zero-rate PMT',m.newPmt===4)
      check('base DSCR',m.baseDscr===10/6)
      check('stress DSCR',Math.abs(m.stressDscr-7.36/6)<1e-8)
      check('LTV and D/E',m.ltv===60&&m.deRatio===2)
      const r=calculateMetrics({...sample,rate:10})
      check('annual PMT',Math.abs(r.newPmt-4.82537764)<1e-6)
      check('rate shock',r.shockDscr<r.baseDscr)
      confirmDeleteCase('CASE-002')
      el('confirm-delete-btn').click()
      openCrmFormModal()
      el('crm-f-name').value='Synthetic test'
      el('crm-f-loan').value='7'
      saveCrmCase()
      const ids=appState.cases.map(c=>c.id)
      check('CRM unique after deletion',new Set(ids).size===ids.length)
      check('new case',getActiveCase().company==='Synthetic test')
      check('portfolio exposure',el('ov-total-exposure').textContent.startsWith(appState.cases.reduce((n,c)=>n+c.loan,0).toFixed(2)))
      updateWatchlistRisk(0,'Watchlist')
      updateWatchlistDate(0,'2031-05-02')
      el('kpi-target').value=80
      el('kpi-actual').value=60
      saveKpiProfile()
      check('KPI',el('ov-kpi-pct').textContent==='75.0%')
      generateAiMemoNarrative(true)
      check('memo',el('memo-narrative-body').textContent.includes('Synthetic test'))
      const active=getActiveCase()
      recordService(active,'guard','cso')
      recordService(active,'rb','rb','K SHOP')
      openCustomer360(active.id)
      const modal=el('customer-360')
      check('customer timeline',modal.open&&modal.textContent.includes('K SHOP')&&modal.textContent.includes('CSO'))
      modal.close()
      openCustomer360(appState.cases[1].id)
      check('customer isolation',!modal.textContent.includes('K SHOP'))
      modal.close()
      const backup=backupSnapshot(appState)
      const restored=validateBackup(JSON.stringify(backup))
      check('backup round trip',JSON.stringify(restored)===JSON.stringify(backup))
      check('watchlist',restored.cases[0].reviewDate==='2031-05-02'&&restored.cases[0].risk==='Watchlist')
      backup.cases.push(backup.cases[0])
      let rejected=false
      try{validateBackup(JSON.stringify(backup))}catch{rejected=true}
      check('duplicate rejection',rejected)
      const passphrase='test-only-random-sample'
      const sealed=await secEncrypt(JSON.stringify(restored),passphrase)
      check('encrypted round trip',await secDecrypt(sealed,passphrase)===JSON.stringify(restored))
      const c=getActiveCase()
      Object.assign(c,{...sample,id:c.id,company:c.company,stage:'Credit Review',ebitda:35,equity:60,collateral:90})
      const action=(id,text)=>phase2Reply(getNpcById(id),c,calculateMetrics(c),'Demo',text)
      const approve=()=>action('bm','ขออนุมัติวงเงินเคสนี้')
      const endorse=()=>action('bnh','ขอรับรองวงเงิน')
      const analyze=()=>action('ca','วิเคราะห์ DSCR')
      approve()
      check('premature approval blocked',c.stage==='Credit Review')
      action('cso','แจ้งโจทย์')
      action('rm','ขอเสนอข้อมูล')
      analyze()
      check('checklist required',!c.workflow.analyzed)
      const d=qcData(c)
      for(const [key] of QC_FLAGS)d.flags[key]='no'
      for(const [key] of QC_DOCS)d.docs[key]={status:'verified'}
      QC_FIELDS.forEach((_,i)=>d.qual[i]={status:'checked'})
      analyze()
      check('CA analysis',c.workflow.analyzed)
      endorse()
      check('BNH requires BM',c.stage==='Credit Review')
      approve()
      check('BM limit',c.stage==='Pending BNH Endorsement')
      el('ws-loan').value='16'
      recalcWorkspace()
      endorse()
      check('stale endorsement blocked',!c.workflow.analyzed&&!c.workflow.pendingEndorsement&&c.stage==='Credit Review')
      analyze()
      endorse()
      check('new BM recommendation required',c.stage==='Credit Review')
      approve()
      endorse()
      check('BNH endorsement',c.stage==='Committee Approved')
      openCrmFormModal(c.id)
      el('crm-f-loan').value='51'
      saveCrmCase()
      check('CRM edits invalidate review',!c.workflow.analyzed&&c.stage==='Credit Review')
      analyze()
      approve()
      endorse()
      check('BNH limit',c.approvalLog.at(-1).res==='escalate'&&c.stage!=='Committee Approved')
      return pass
    })
    assert.deepEqual(errors,[])
    console.log('PASS',checks)
  } finally {await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
