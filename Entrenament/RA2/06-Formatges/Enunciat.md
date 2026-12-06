# Exercici 06 — Formatges (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar un **petit lloc web format per dues pàgines HTML**, dedicades als **formatges**, utilitzant únicament **HTML5 i CSS3**. Les pàgines tenen poc contingut, però el peu s'ha de veure sempre a la part inferior de la finestra.

Les dades s'han d'extreure del fitxer **`formatges.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear dues pàgines:

- `vaca.html` → els **formatges de vaca**, en **targetes verticals** repartides amb Flexbox
- `cabra.html` → els **formatges de cabra**, en **fitxes horitzontals** fetes amb Flexbox

---

## Estructura del projecte

```text
Entrenament/RA2/06-Formatges/
├── Enunciat.md
├── formatges.json
├── assets
│   ├── cabra-escriptori.png
│   ├── cabra-mobil.png
│   ├── vaca-escriptori.png
│   └── vaca-mobil.png
└── web
    ├── cabra.html
    ├── styles.css
    ├── vaca.html
    └── imatges
        ├── cabra-*.svg
        └── vaca-*.svg
```

Les imatges ja estan a la carpeta `web/imatges/`. Has de crear `vaca.html`, `cabra.html`, `styles.css`.

---

## Resultat esperat

A la carpeta `assets` (al costat d'aquest enunciat) hi ha captures de com ha de quedar la web, en escriptori i en mòbil. No formen part de la web: són només de consulta. Els colors i els detalls d'estil són lliures; el que compta és el que demanen les comprovacions.

`cabra-escriptori.png`

![cabra-escriptori.png](assets/cabra-escriptori.png)

`cabra-mobil.png`

![cabra-mobil.png](assets/cabra-mobil.png)

`vaca-escriptori.png`

![vaca-escriptori.png](assets/vaca-escriptori.png)

`vaca-mobil.png`

![vaca-mobil.png](assets/vaca-mobil.png)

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

`formatges.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Emmental",
  "llet": "vaca",
  "origen": "Suïssa",
  "textura": "Pasta dura amb forats",
  "arxiu": "vaca-emmental.svg"
}
```

Has de decidir, a partir de les dades, quins formatges van a cada pàgina.

---

## Elements comuns a les dues pàgines

- Les dues pàgines han de ser **documents HTML5 complets i correctes**, preparats per veure's bé en dispositius mòbils.
- Un **menú de navegació** a la part superior, per anar d'una pàgina a l'altra.
- Un **peu de pàgina** amb el text **"Exercici RA2 - Formatges"**, el teu nom i l'any actual.

Fes servir els elements HTML més adequats per a cada part.

### Menú

Els enllaços del menú s'han de **repartir per tota l'amplada** de la barra, de manera que cada enllaç tingui **el mateix espai al seu voltant** (a l'esquerra i a la dreta).

### Peu de pàgina a baix de tot

- El peu ha de quedar **sempre enganxat a la part inferior de la finestra**, encara que la pàgina tingui poc contingut. Ho has de comprovar en una finestra molt alta (per exemple, 1600px d'alçada): no hi pot haver un espai buit per sota del peu.
- Si el contingut és més llarg que la finestra, el peu s'ha de veure just després del contingut, com sempre.
- Això s'ha de resoldre **sense posicionament** (`position`) i amb **Flexbox**.
- Dins del peu, en un **escriptori** (768px o més d'amplada), el **text de l'exercici** ha de quedar a l'**esquerra** i el **nom i l'any** a la **dreta**, a la mateixa línia. En un **mòbil** (menys de 768px), han de quedar **un sota l'altre** i **centrats**.

---

## Contingut de cada targeta

Cada formatge es mostra en una **targeta** amb la seva imatge, el nom, origen i textura.

---

## Pàgina 1: `vaca.html` — Flexbox

- Mostra els formatges de vaca.
- Les targetes s'han de distribuir amb **Flexbox**, de manera que s'adaptin a l'espai disponible.
- En un **mòbil** (menys de 768px d'amplada) s'han de veure una sota l'altra.
- En un **escriptori** (768px o més) se n'han de veure diverses per fila.

---

## Pàgina 2: `cabra.html` — Fitxes horitzontals

- Mostra els formatges de cabra.
- Aquí cada targeta és una **fitxa**: la imatge i el text s'han de col·locar amb **Flexbox**, dins de la mateixa targeta.
- La disposició ha de canviar segons l'amplada de la finestra:
  - **mòbil** (menys de 768px): una fitxa per fila, amb la imatge **a sobre** del text
  - **escriptori** (768px o més): **dues** fitxes per fila, amb la imatge al costat del text
- Quan la imatge és al costat del text, totes les imatges han de tenir la mateixa amplada.

---

## Menú fix i efecte a les targetes

- El **menú** s'ha de quedar **sempre visible a la part superior de la finestra** quan es fa scroll.
- Les targetes han de **canviar d'aspecte** (ombra, color o vora) quan s'hi passa el ratolí per sobre.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

### Estructura

1. Les dues pàgines són documents HTML5 complets i correctes, preparats per veure's bé en dispositius mòbils.
2. Hi ha un únic fitxer `styles.css`, compartit per les dues pàgines, sense CSS inline ni `<style>`, sense JavaScript i sense cap `position`.

### Elements comuns

3. Les dues pàgines tenen un menú de navegació amb els enllaços que porten d'una pàgina a l'altra, repartits per tota l'amplada amb el mateix espai al voltant de cadascun.
4. En una finestra molt alta, el peu queda enganxat a la part inferior de la finestra a les dues pàgines, sense espai buit per sota.
5. El peu té el text "Exercici RA2 - Formatges", el nom i l'any: en escriptori, text a l'esquerra i nom i any a la dreta; en mòbil, un sota l'altre i centrats.
6. El menú es queda a dalt de la finestra en fer scroll i les targetes canvien d'aspecte en passar-hi el ratolí.

### Pàgina `vaca.html`

7. Es mostren els 4 formatges de vaca, amb imatge, nom, origen i textura correctes.
8. Les targetes es distribueixen amb Flexbox i s'adapten a mòbil (una sota l'altra) i a escriptori (diverses per fila).

### Pàgina `cabra.html`

9. Es mostren els 4 formatges de cabra, amb imatge, nom, origen i textura correctes.
10. Cada fitxa col·loca la imatge i el text amb Flexbox.
11. La pàgina s'adapta a mòbil i a escriptori: una fitxa per fila amb la imatge a sobre en mòbil, i dues fitxes per fila amb la imatge al costat en escriptori.

---

## Nota important

- Les dades copiades han de coincidir amb `formatges.json`.
- No es permet JavaScript.

---

## Pistes

- Si el `body` és un contenidor flex en columna amb una alçada mínima, un dels seus fills pot repartir-se l'espai que sobra.
- Per repartir els enllaços del menú, mira els valors de `justify-content` que deixen espai al voltant dels elements.
- El peu també és un contenidor flex: en mòbil i en escriptori la direcció dels seus fills no és la mateixa.
