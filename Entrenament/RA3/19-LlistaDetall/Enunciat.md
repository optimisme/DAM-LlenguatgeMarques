# Exercici 19 — Llista i detall "Rutes de la Vall" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- controls de formulari ocults
- selectors i pseudo-classes d'estat (`:has()`, `:checked`, `:not()` i `:hover`)
- animacions CSS

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb un panell d'exemple, i un fitxer amb les dades:

```text
Entrenament/RA3/19-LlistaDetall/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
├── rutes.json
└── web
    ├── index.html
    └── styles.css
```

Si obres `index.html` veuràs una **graella de sis targetes**, una per ruta (número, nivell, nom i, en algunes, la marca **✓ Feta**), que **no fan res**, i a sota només el panell de detall de la **ruta 1**.

El fitxer `rutes.json` conté la informació de les sis rutes. **NO** s'ha de llegir automàticament: les dades s'han de **copiar manualment** a l'HTML, seguint el panell d'exemple.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Convertir la pàgina en un selector de tipus **llista i detall**: la graella de targetes és la llista, se'n pot triar **una** i a sota es mostra el **detall** de la ruta triada, amb la targeta seleccionada ben marcada.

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

1. Les **6 targetes** són clicables, n'hi ha **una de seleccionada** i, en carregar la pàgina, és la de la **ruta 1**. No ha de veure's cap control de formulari.
2. Hi ha **6 panells de detall** amb les dades de `rutes.json` i l'estructura de l'exemple (títol amb el número i el nom, distància i temps, descripció i llista de punts d'interès).
3. Només es veu el panell de la **ruta seleccionada** i apareix de manera **progressiva** (animant més d'una propietat, amb una durada entre **0,3 s i 1 s**).
4. La targeta seleccionada té la vora **`#2563eb`** i el fons **`#eaf1ff`**, i el cercle del seu número passa a tenir el fons **`#2563eb`** i el text **blanc**.
5. En passar el ratolí per sobre d'una targeta **no seleccionada**, el seu fons canvia a **`#f1f5f9`**. La targeta seleccionada **no** canvia en passar-hi el ratolí.

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

●  ○  ✓

Tots ja són a `index.html`: no n'has d'afegir cap de nou.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] En obrir la pàgina la ruta 1 és la seleccionada i no es veu cap botó ni casella de formulari.
- [ ] Hi ha sis panells amb el contingut del JSON i la mateixa estructura que el d'exemple.
- [ ] Només hi ha un panell visible alhora i apareix amb una animació suau.
- [ ] La targeta triada es veu amb vora blava i fons blau clar, i el seu número amb fons blau i text blanc.
- [ ] El ratolí canvia el fons de les targetes no seleccionades, però no el de la seleccionada.

---

## Pistes

- Mira els apunts d'Interactivitat CSS: un `label` pot contenir un control ocult i `:has(:checked)` permet estilar-lo.
- Perquè només es pugui triar una targeta, tots els controls han de formar part del mateix grup.
- Per mostrar un panell segons la targeta seleccionada, el selector pot partir d'un contenidor comú que englobi tant la llista com els panells.
- `:not()` permet aplicar una regla només als elements que **no** compleixen una condició.
