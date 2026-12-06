# Exercici 02 — Assistent per passos "Inscripció a la cursa" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- controls de formulari ocults
- etiquetes `label` amb l'atribut `for` com a botons de navegació
- selectors i pseudo-classes d'estat (`:has()` i `:checked`)
- animacions CSS

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb un panell d'exemple, i un fitxer amb les dades:

```text
Entrenament/RA3/02-Assistent/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
├── passos.json
└── web
    ├── index.html
    └── styles.css
```

Si obres `index.html` veuràs quatre indicadors de pas (Dades, Distància, Samarreta i Resum) que **no fan res**, i només el panell del **pas 1**, amb el botó **Següent →**.

El fitxer `passos.json` conté la informació dels quatre passos. **NO** s'ha de llegir automàticament: les dades s'han de **copiar manualment** a l'HTML, seguint el panell d'exemple.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Convertir la pàgina en un **assistent per passos**: cada pas té el seu panell i es pot navegar tant des dels indicadors com amb els botons **← Anterior** i **Següent →**.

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

1. Els **4 indicadors de pas** són clicables, n'hi ha **un de seleccionat** i, en carregar la pàgina, és el **pas 1**. No ha de veure's cap control de formulari.
2. Hi ha **4 panells** amb les dades de `passos.json` i l'estructura de l'exemple. El primer només té el botó **Següent →**, l'últim només té **← Anterior** i els altres dos tenen els dos botons.
3. Només es veu el panell del **pas seleccionat** i apareix de manera **progressiva** (animant més d'una propietat, amb una durada entre **0,3 s i 1 s**).
4. Els botons **← Anterior** i **Següent →** porten al pas anterior o al següent, i l'indicador del pas es canvia en conseqüència.
5. L'indicador del pas seleccionat té el fons **`#7c3aed`** i el text **blanc**.

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

→  ←

D'aquests, els que has d'afegir tu són: ←

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] En obrir la pàgina el pas 1 és el seleccionat i no es veu cap botó ni casella de formulari.
- [ ] Hi ha quatre panells amb el contingut del JSON; el primer només té «Següent», l'últim només «Anterior».
- [ ] Només hi ha un panell visible alhora i apareix amb una animació suau.
- [ ] Els botons Anterior i Següent canvien de panell i l'indicador els segueix.
- [ ] L'indicador actiu es veu lila `#7c3aed` amb el text blanc.

---

## Pistes

- Mira els apunts d'Interactivitat CSS: un `label` pot contenir un control ocult i `:has(:checked)` permet estilar-lo.
- Un `label` amb l'atribut `for` selecciona un control que és **en un altre lloc** del document: ho pots aprofitar per als botons de navegació.
- Per mostrar un panell segons el pas seleccionat, el selector pot partir d'un contenidor comú que englobi tant els indicadors com els panells.
- Mira els apunts d'Animacions CSS: una animació s'executa cada cop que l'element passa de `display: none` a visible.
