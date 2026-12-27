/* Resume links. On an ordinary website the link simply downloads the PDF.
   Inside claude.ai a page has to ask to save a file; where it can't, the resume opens as a page instead. */
if(window.claude && claude.use){
  const NAME = 'Ahmed_Mawia_resume.pdf'; let file = null, save = null;
  claude.use('downloads').then(d => { save = d; }).catch(() => {});
  fetch(NAME).then(r => r.ok ? r.blob() : null).then(b => { file = b; }).catch(() => {});
  document.querySelectorAll('[data-resume]').forEach(a => a.addEventListener('click',async e => {
    e.preventDefault(); if(!save || !file){ location.href = 'resume.html'; return; }
    try{ await save.save({filename:NAME,data:file}); }catch(x){ if(x && !/declined|rate_limited/.test(x.code)) location.href = 'resume.html'; }
  }));
}
