# Exercici 01 — Menú desplegable "Biblioteca municipal" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- controls de formulari ocults
- selectors i pseudo-classes d'estat (`:has()` i `:checked`)
- una capa de fons per detectar el clic fora del menú
- animacions CSS

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb un element de menú d'exemple, i un fitxer amb les dades:

```text
Entrenament/RA3/01-MenuDesplegable/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
├── menus.json
└── web
    ├── index.html
    └── styles.css
```

Si obres `index.html` veuràs una barra blava de navegació amb un únic element, **Catàleg**, que té el submenú **sempre desplegat**, i sota un text de presentació de la biblioteca amb un enllaç a l'horari.

El fitxer `menus.json` conté els tres elements del menú amb les seves opcions. **NO** s'ha de llegir automàticament: les dades s'han de **copiar manualment** a l'HTML, seguint l'element d'exemple.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Convertir la barra en un **menú desplegable**: cada títol obre el seu submenú en fer-hi clic i, en fer clic a qualsevol altre lloc de la pàgina, el submenú es tanca.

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

1. Els **3 títols** del menú (Catàleg, Serveis i Agenda) són clicables, com a màxim hi ha **un submenú obert alhora** i, en carregar la pàgina, **no n'hi ha cap d'obert**. No ha de veure's cap control de formulari.
2. Hi ha **3 elements de menú** amb el seu submenú, amb les dades de `menus.json` i la mateixa estructura que l'exemple.
3. Un submenú només es veu **mentre el seu títol està seleccionat**, i apareix de manera **progressiva** (animant més d'una propietat, amb una durada entre **0,2 s i 0,6 s**).
4. El títol seleccionat té el fons **`#1d4ed8`**.
5. En fer clic a **qualsevol lloc fora de la barra** es tanca el submenú obert. Mentre no n'hi ha cap d'obert, la pàgina funciona amb normalitat: l'enllaç **horari d'obertura** del text s'ha de poder clicar.

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

📚  🛎️  📅

D'aquests, els que has d'afegir tu són: 🛎️  📅

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] En obrir la pàgina no hi ha cap submenú desplegat i no es veu cap botó ni casella.
- [ ] Hi ha tres elements de menú amb les opcions tal com surten al JSON.
- [ ] En seleccionar un títol, el seu submenú apareix suaument i el d'abans desapareix.
- [ ] El títol seleccionat es veu amb el fons blau `#1d4ed8`.
- [ ] Si faig clic fora de la barra el submenú es tanca i, amb el menú tancat, l'enllaç del text funciona.

---

## Pistes

- Mira els apunts d'Interactivitat CSS: un `label` pot contenir un control ocult (`display: none`) i `:has(:checked)` permet estilar el contenidor.
- Perquè només hi hagi un submenú obert, els controls han de compartir el mateix `name`. Pensa també en com aconseguir que **cap** estigui seleccionat en carregar la pàgina.
- Per detectar el clic fora del menú pensa en l'element `.fons`: converteix-lo en un element clicable que només existeixi mentre hi ha un submenú obert. Fixa't en el `z-index` de la barra.
- Mira els apunts d'Animacions CSS: una animació s'executa cada cop que l'element passa de `display: none` a visible.
