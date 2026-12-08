# Scripts du navigateur (Claude in Chrome)

Ces petits scripts tournent dans le Chrome de Frédérique, page par page, pendant une tournée.
Ils vivaient seulement dans le `localStorage` de Chrome : ils sont copiés ici pour ne pas les perdre.

| Fichier | Origine | Clé du script | Résultats accumulés dans |
|---|---|---|---|
| `indeed.js` | ca.indeed.com | `localStorage.__X` | `localStorage.__all` |
| `linkedin.js` | www.linkedin.com | `localStorage.__LX` | `localStorage.__li` |
| `google-xray.js` | www.google.com | `localStorage.__G` | `localStorage.__acc` |

**Réinstaller** (si Chrome a été vidé) : sur une page du bon site, exécuter
`localStorage.__X = "<contenu du fichier sans les commentaires>"`, puis lancer comme indiqué en tête de fichier.

**Lire les résultats.** La sortie d'un script est tronquée à environ 1000 caractères. On dédoublonne puis on découpe en blocs de 950 caractères, qu'on lit dans un seul `browser_batch` :

```js
const s=new Set(),u=[];for(const l of localStorage.__all.split('\n')){if(!l||l[0]==='#')continue;const id=l.split('¦')[0];if(s.has(id))continue;s.add(id);u.push(l)}
let k=[],c='';for(const l of u){if((c+l).length>950){k.push(c);c=''}c+=l+'\n'}k.push(c);localStorage.__k=JSON.stringify(k);u.length+' lignes, '+k.length+' blocs'
// puis JSON.parse(localStorage.__k)[0], [1], ...
```

Éviter de renvoyer une adresse (`location.href`) ou du base64 : l'extension bloque ces sorties.

**Candidats des mandats.** Les résultats Google sont notés à la main, puis ajoutés à la page Mandats
(`mandats.html`) dans le `localStorage` de Frédérique (`sentinelle-mandats`), en sautant les liens déjà présents.
Format d'un candidat : `{nom, poste, entreprise, ville, lien:'https://www.linkedin.com/in/'+encodeURIComponent(slug)+'/', pourquoi, statut:'À valider', note:'', score, nouveau:'AAAA-MM-JJ'}`.
Les candidats, mandats et dépôts ne vont **jamais** dans ce dépôt public (Loi 25 et conditions de LinkedIn).
