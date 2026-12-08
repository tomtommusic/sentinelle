// Sentinelle : extraction Indeed qui s'accumule dans localStorage.__all (origine ca.indeed.com).
// Installation (une fois, sur une page Indeed) : localStorage.__X = `<le texte de la fonction ci-dessous>`
// Utilisation après chaque page de résultats : await eval(localStorage.__X)("QG-Sherbrooke")
// Retour : "TAG n=15", "TAG VIDE" (aucun résultat) ou "TAG BLOQUE" (vérification Indeed : arrêter Indeed pour la journée).
(async tag => {
  await new Promise(r => setTimeout(r, 9000));
  let out;
  if (/Just a moment|Security Check|Vérification supplémentaire/i.test(document.title + document.body.innerText.slice(0, 500))) out = 'BLOQUE';
  else if (/did not match|ne correspond/i.test(document.body.innerText)) out = 'VIDE';
  else {
    const r = [...document.querySelectorAll('a[data-jk]')].map(a => {
      const card = a.closest('li') || a.closest('td') || a.parentElement;
      const co = (card.querySelector('[data-testid="company-name"]') || {}).innerText || '';
      const lo = (card.querySelector('[data-testid="text-location"]') || {}).innerText || '';
      return [a.getAttribute('data-jk'), (a.innerText || '').trim().slice(0, 60), co.trim().slice(0, 40), lo.replace(/, QC.*$/, '').trim()].join('¦');
    }).filter(s => !/^(0123|1234|2345|3456|4567|5678|6789|789a|890a|89ab|9abc|abcd|bcde|cdef|0f1e|a1b2|fedc|f1e2)/.test(s)); // leurres hexadécimaux
    localStorage.__all = (localStorage.__all || '') + '#' + tag + '\n' + r.join('\n') + '\n';
    out = 'n=' + r.length;
  }
  return tag + ' ' + out;
})
