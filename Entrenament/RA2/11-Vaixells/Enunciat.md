# Exercici 11 — Vaixells (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar un **petit lloc web format per dues pàgines HTML**, dedicades als **vaixells**, utilitzant únicament **HTML5 i CSS3**. Les dues pàgines tenen un **contingut principal** i una **barra lateral** amb dades curioses.

Les dades s'han d'extreure del fitxer **`vaixells.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear dues pàgines:

- `vela.html` → els **vaixells de vela**, en targetes repartides amb **Flexbox**, amb una barra lateral al costat
- `motor.html` → els **vaixells de motor**, en targetes col·locades amb **CSS Grid**, amb una barra lateral al costat

---

## Estructura del projecte

```text
Entrenament/RA2/11-Vaixells/
├── Enunciat.md
├── vaixells.json
├── assets
│   ├── motor-escriptori.png
│   ├── motor-mobil.png
│   ├── vela-escriptori.png
│   └── vela-mobil.png
└── web
    ├── motor.html
    ├── styles.css
    ├── vela.html
    └── imatges
        ├── motor-*.svg
        └── vela-*.svg
```

Les imatges ja estan a la carpeta `web/imatges/`. Has de crear `vela.html`, `motor.html`, `styles.css`.

---

## Resultat esperat

A la carpeta `assets` (al costat d'aquest enunciat) hi ha captures de com ha de quedar la web, en escriptori i en mòbil. No formen part de la web: són només de consulta. Els colors i els detalls d'estil són lliures; el que compta és el que demanen les comprovacions.

`motor-escriptori.png`

![motor-escriptori.png](assets/motor-escriptori.png)

`motor-mobil.png`

![motor-mobil.png](assets/motor-mobil.png)

`vela-escriptori.png`

![vela-escriptori.png](assets/vela-escriptori.png)

`vela-mobil.png`

![vela-mobil.png](assets/vela-mobil.png)

---

## Restriccions obligatòries

- ✅ HTML5 + CSS3
- ✅ CSS en un únic fitxer extern (`styles.css`)
- ❌ JavaScript
- ❌ frameworks CSS
- ❌ CSS inline (atribut `style`) o dins d'una etiqueta `<style>`
- ❌ lectura automàtica del JSON

---

## Fitxer de dades

`vaixells.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Ferri",
  "propulsio": "motor",
  "epoca": "Segle XX",
  "us": "Transport de passatgers i cotxes",
  "arxiu": "motor-ferri.svg"
}
```

Has de decidir, a partir de les dades, quins vaixells van a cada pàgina. Atenció: el fitxer no està ordenat per tipus de propulsió.

---

## Elements comuns a les dues pàgines

- Les dues pàgines han de ser **documents HTML5 complets i correctes**, preparats per veure's bé en dispositius mòbils.
- Un **menú de navegació** a la part superior, per anar d'una pàgina a l'altra.
- Un **títol de pàgina** (`h1`) sota el menú.
- Un **peu de pàgina** amb el text **"Exercici RA2 - Vaixells"**, el teu nom i l'any actual.
- Un **efecte en passar-hi el ratolí per sobre** de les targetes.

Fes servir els elements HTML més adequats per a cada part.

---

## Contingut de cada targeta

Cada vaixell es mostra en una **targeta** amb la seva imatge, el nom, l'època i l'ús.

---

## Contingut i barra lateral (a les dues pàgines)

Sota el títol, cada pàgina té dues zones, una al costat de l'altra en escriptori:

- El **contingut principal**, que conté les targetes.
- Una **barra lateral** (elements semàntics adequats), amb un títol **"Sabies que...?"** i una llista de dades curioses.

Comportament segons l'amplada de la finestra:

- En un **mòbil** (menys de 768px d'amplada), la barra lateral queda **sota** el contingut principal i ocupa tota l'amplada.
- En un **escriptori** (768px o més), el contingut principal ocupa **dues terceres parts** de l'amplada i la barra lateral **una tercera part**, una al costat de l'altra, i les dues zones tenen **la mateixa alçada**. La barra lateral ha de tenir un fons visible perquè es noti l'alçada.
- La disposició de les dues zones s'ha de fer amb **Flexbox**.

Dades curioses de cada pàgina (copia'ls tal com són):

- A `vela.html`:
  - Un veler pot avançar contra el vent fent zigzags.
  - Les caravel·les de Colom feien uns 20 metres de llarg.
  - Els clípers feien curses per portar el te nou a Europa.
  - La balandra té un sol pal i dues veles.
- A `motor.html`:
  - Un creuer gran pot allotjar milers de passatgers.
  - Alguns petroliers fan més de 300 metres de llarg.
  - Un remolcador és petit, però molt potent.
  - Els ferris porten cotxes i camions dins del casc.

---

## Pàgina 1: `vela.html` — Flexbox

- Mostra els vaixells de vela.
- Dins del contingut principal, les targetes s'han de distribuir amb **Flexbox**, de manera que s'adaptin a l'espai disponible.
- En un **mòbil** s'han de veure una sota l'altra.
- En un **escriptori** se n'han de veure diverses per fila dins de la seva zona.

---

## Pàgina 2: `motor.html` — CSS Grid

- Mostra els vaixells de motor.
- Dins del contingut principal, les targetes s'han de col·locar amb **CSS Grid**.
- En un **mòbil** (menys de 768px d'amplada) s'han de veure en **una columna**.
- En un **escriptori** (768px o més) s'han de veure en **dues columnes** dins de la seva zona.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

### Estructura

1. Les dues pàgines són documents HTML5 complets i correctes.
2. Els estils estan ben organitzats i compleixen les restriccions.

### Elements comuns

3. El menú és correcte i funciona a les dues pàgines.
4. El peu és correcte i les targetes tenen un efecte en passar-hi el ratolí per sobre, a les dues pàgines.

### Pàgina `vela.html`

5. El contingut de les targetes és complet i correcte, i la barra lateral té el títol i les dades curioses indicades.
6. Les targetes del contingut principal es distribueixen amb Flexbox.
7. En escriptori, el contingut principal ocupa dues terceres parts i la barra lateral una tercera part, amb la mateixa alçada.
8. En mòbil, la barra lateral queda sota el contingut a tota l'amplada.

### Pàgina `motor.html`

9. El contingut de les targetes és complet i correcte, i la barra lateral té el títol i les dades curioses indicades; les targetes es col·loquen amb CSS Grid.
10. La pàgina s'adapta: en mòbil, una columna de targetes i barra lateral a sota; en escriptori, dues columnes de targetes i barra lateral d'una tercera part al costat.

---

## Nota important

- Les dades copiades han de coincidir amb `vaixells.json`.
- No es permet JavaScript.

---

## Pistes

- Pensa en dos nivells: un contenidor que reparteix l'espai entre contingut i barra lateral, i dins del contingut, les targetes.
- Primer escriu la versió de mòbil, sense `@media`, i després afegeix només el que canvia a partir de 768px.
- Per veure que les dues zones tenen la mateixa alçada, dona un fons a la barra lateral.
