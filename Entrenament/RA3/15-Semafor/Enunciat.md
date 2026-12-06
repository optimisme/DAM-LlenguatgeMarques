# Exercici 15 — Seqüència "El semàfor" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- control de formulari ocult (`checkbox`) i `<label>`
- pseudo-classes d'estat (`:has(:checked)`)
- `@keyframes` amb percentatges i canvis instantanis (`step-end`)
- diverses animacions sincronitzades (mateixa durada)

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb el carrer i el semàfor ja dibuixats (el fons és una imatge SVG a `web/assets/`):

```text
Entrenament/RA3/15-Semafor/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
└── web
    ├── assets
    │   └── fons.svg
    ├── index.html
    └── styles.css
```

Si obres `index.html` veuràs un carrer amb un semàfor de tres llums **apagats** (vermell, groc i verd) i, a la part superior, un botó «🚦 Automàtic» que **no fa res**. El carrer és una imatge de fons (`web/assets/fons.svg`); els tres llums, en canvi, són elements de la pàgina (`.llum`) i és el CSS qui els ha d'encendre.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Fer que el semàfor **funcioni**: amb el botó desactivat només parpelleja el llum groc (semàfor «en intermitent») i, quan s'activa el mode automàtic, els tres llums fan una **seqüència cíclica** verd → groc → vermell amb canvis instantanis.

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

---

## Requisits

1. A la part superior hi ha un **botó «🚦 Automàtic»** que funciona com un interruptor: en obrir la pàgina està **desactivat** i, mentre està activat, té el fons **`#15803d`** (i el text blanc). A la pàgina no s'ha de veure cap control de formulari.
2. Amb el botó **activat**, els llums fan un **cicle infinit de 10 s**: verd, groc i vermell, segons la taula. A cada instant hi ha **exactament un llum encès**.
3. Els llums s'encenen i s'apaguen **a l'instant**: no hi ha cap degradat gradual de color entre un estat i l'altre.
4. Amb el botó **desactivat** només **parpelleja el llum groc**: **0,5 s encès i 0,5 s apagat**, sense parar. El vermell i el verd es queden apagats.
5. Un llum encès mostra el seu color (vermell **`#ef4444`**, groc **`#facc15`**, verd **`#22c55e`**) i una **resplendor** (`box-shadow`) del mateix color. Un llum apagat és **`#374151`** i no té resplendor.

| Llum | Encès de | a | Percentatge del cicle |
|------|----------|---|-----------------------|
| Verd | 0 s | 4 s | 0 % – 40 % |
| Groc | 4 s | 5 s | 40 % – 50 % |
| Vermell | 5 s | 10 s | 50 % – 100 % |

En acabar el cicle torna a començar pel verd.

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

🚦

Tots ja són a `index.html`: no n'has d'afegir cap de nou.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] El botó comença desactivat, es posa verd (`#15803d`) en activar-lo i no es veu cap casella.
- [ ] En mode automàtic els llums van verd 4 s, groc 1 s i vermell 5 s, i sempre n'hi ha un d'encès.
- [ ] Els canvis de llum són secs, sense degradats.
- [ ] Amb el botó apagat només parpelleja el groc, mig segon encès i mig segon apagat.
- [ ] Els llums encesos tenen el seu color i resplendor; els apagats són grisos (`#374151`) i sense resplendor.

---

## Pistes

- Mira als apunts d'Animacions CSS la propietat `animation-timing-function`: amb `step-end` l'animació manté cada fotograma fins que arriba el següent, sense cap interpolació.
- Cada llum necessita el seu propi `@keyframes`, però els tres han de tenir la **mateixa durada** perquè quedin sincronitzats. Cada fotograma ha d'indicar tant el color de fons com la `box-shadow` (encès o apagat).
- El parpelleig del groc es pot posar a l'estat base; quan el botó està activat, una regla amb `body:has(...)` (més específica) substitueix aquesta animació per la del cicle.
- Recorda que la propietat abreujada `animation` accepta la durada, la funció de temps i `infinite`.
