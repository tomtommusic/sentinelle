// Sentinelle : recherche de candidats par Google (« X-ray » site:linkedin.com/in), accumulée dans localStorage.__acc
// (origine www.google.com). On lit seulement la page de résultats Google : jamais les profils LinkedIn eux-mêmes.
// Environ 20 à 25 recherches par jour avant un CAPTCHA. Si « CAPTCHA » revient : arrêter. Ne jamais le contourner;
// Tom ou Frédérique peuvent le résoudre eux-mêmes.
// Installation : localStorage.__G = `<le texte de la fonction ci-dessous>`
// Utilisation : naviguer vers https://www.google.com/search?hl=fr&q=<requête encodée>[&start=10]
//               puis await eval(localStorage.__G)("I1")   -> "I1 n=10"
// Format accumulé : "#TAG" puis une ligne par résultat : slug¦titre¦extrait
(async tag => {
  await new Promise(r => setTimeout(r, 3000));
  if (location.pathname.startsWith('/sorry') || /unusual traffic|trafic inhabituel/i.test(document.body.innerText)) return tag + ' CAPTCHA';
  const vus = new Set(), r = [];
  for (const h of document.querySelectorAll('a h3')) {
    const a = h.closest('a'); const m = (a && a.href || '').match(/linkedin\.com\/in\/([^/?#]+)/);
    if (!m) continue;
    const slug = decodeURIComponent(m[1]); if (vus.has(slug)) continue; vus.add(slug);
    let bloc = a; for (let i = 0; i < 6 && bloc.parentElement; i++) { bloc = bloc.parentElement; if (bloc.innerText.length > 160) break; }
    const extrait = bloc.innerText.replace(h.innerText, '').replace(/\s+/g, ' ').trim().slice(0, 300);
    r.push([slug, h.innerText.trim(), extrait].join('¦'));
  }
  localStorage.__acc = (localStorage.__acc || '') + '#' + tag + '\n' + r.join('\n') + '\n';
  return tag + ' n=' + r.length;
})
