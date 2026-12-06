# Exercici 05 — Filtre "El rebost" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- controls de formulari ocults
- selectors i pseudo-classes d'estat (`:has()`, `:checked` i `:not()`)
- classes per categoria
- animacions CSS

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb dos productes d'exemple, i un fitxer amb les dades:

```text
Entrenament/RA3/05-Filtre/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
├── productes.json
└── web
    ├── index.html
    └── styles.css
```

Si obres `index.html` veuràs quatre botons de filtre (Tots, Fruita, Verdura i Làctics) que **no fan res**, i només dos productes d'exemple: la **Poma** i la **Pastanaga**.

El fitxer `productes.json` conté els vuit productes del rebost. **NO** s'ha de llegir automàticament: les dades s'han de **copiar manualment** a l'HTML, seguint els productes d'exemple.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Convertir la pàgina en un **filtre de productes**: en triar una categoria només es veuen els productes d'aquella categoria, i amb **Tots** es veuen tots.

Pots modificar `index.html` i `styles.css`. No cal canviar els estils que ja hi ha: només has d'**afegir** el que falta.

### Resultat esperat

![Resultat esperat](assets/resultat.png)

🎬 Vídeo del funcionament: [assets/resultat.mp4](assets/resultat.mp4)

<video src="assets/resultat.mp4" controls muted loop width="640"></video>

---

## Restriccions obligatòries

- ✅ HTML5 + CSS3
- ✅ CSS al fitxer extern `styles.css`
- ❌ JavaScript
- ❌ frameworks CSS
- ❌ CSS inline
- ❌ lectura automàtica del JSON

---

## Requisits

1. Els **4 botons de filtre** són clicables, n'hi ha **un de seleccionat** i, en carregar la pàgina, és **Tots**. No ha de veure's cap control de formulari.
2. Hi ha **8 productes**, en l'ordre de `productes.json`. A part de la classe `producte`, cadascun té una classe amb el nom de la seva **categoria** (`fruita`, `verdura` o `lactic`).
3. Un filtre de categoria **només mostra** els productes d'aquella categoria. El filtre **Tots** els mostra tots.
4. El filtre actiu té el fons **`#7c2d12`** i el text **blanc**.
5. Els productes que tornen a mostrar-se apareixen de manera **progressiva** (animant més d'una propietat, amb una durada entre **0,3 s i 1 s**).

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

🍎  🥕  🧀  🍓  🥬  🥛  🍑  🍅

D'aquests, els que has d'afegir tu són: 🍓  🥬  🥛  🍑  🍅

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] En obrir la pàgina «Tots» és el filtre actiu, es veuen els vuit productes i no es veu cap botó de formulari.
- [ ] Els productes surten en l'ordre del JSON i cadascun té la classe de la seva categoria.
- [ ] Cada filtre de categoria només deixa els productes que li toquen, i «Tots» els torna a mostrar.
- [ ] El filtre actiu es veu marró `#7c2d12` amb el text blanc.
- [ ] En canviar de filtre, els productes que es mostren entren amb una animació suau.

---

## Pistes

- Mira els apunts d'Interactivitat CSS: un `label` pot contenir un control ocult i `:has(:checked)` permet estilar el contenidor.
- Cada categoria és una classe: afegeix-la a l'HTML dels productes perquè el CSS pugui seleccionar-los.
- Per **amagar** el que no toca, la pseudo-classe `:not()` et permet seleccionar «tots els productes que no són de la categoria triada».
- Mira els apunts d'Animacions CSS: una animació s'executa cada cop que l'element passa de `display: none` a visible.
