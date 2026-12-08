// Sentinelle : extraction LinkedIn (offres d'emploi) qui s'accumule dans localStorage.__li (origine www.linkedin.com).
// Au plus 12 pages de résultats par jour (compte personnel de Tom). Jamais sur des pages de profils.
// Installation : localStorage.__LX = `<le texte de la fonction ci-dessous>`
// Utilisation : await eval(localStorage.__LX)("ingénieur à Québec")   -> "ingénieur à Québec n=25"
(async tag => {
  await new Promise(r => setTimeout(r, 2500));
  let sc = document.querySelector('[componentkey^="job-card-component-ref-"]');
  while (sc && sc !== document.body) { const s = getComputedStyle(sc); if (/(auto|scroll)/.test(s.overflowY) && sc.scrollHeight > sc.clientHeight + 20) break; sc = sc.parentElement; }
  for (let i = 0; i < 8; i++) { if (sc && sc !== document.body) sc.scrollTop = sc.scrollHeight; await new Promise(r => setTimeout(r, 450)); }
  const V = / \(offre d’emploi vérifiée\)$/;
  const r = [...document.querySelectorAll('[componentkey^="job-card-component-ref-"]')].map(d => {
    const id = d.getAttribute('componentkey').replace('job-card-component-ref-', '');
    let l = d.innerText.split('\n').map(s => s.trim()).filter(Boolean);
    if (V.test(l[0])) l = l.slice(1);
    if (l[1] === l[0]) l = l.slice(1);
    const pub = (l.find(x => /^Publication /.test(x)) || '').replace(/^Publication il y a /, '');
    return [id, l[0].slice(0, 60), l[1], (l[2] || '').replace(/, QC( \(|$)/, '$1'), pub].join('¦');
  });
  localStorage.__li = (localStorage.__li || '') + '#' + tag + '\n' + r.join('\n') + '\n';
  return tag + ' n=' + r.length;
})
