# Exercici 14 — Pintors (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar un **petit lloc web format per tres pàgines HTML** (una d'inici i dues amb els pintors), dedicades als **pintors**, utilitzant únicament **HTML5 i CSS3**. L'important és que l'**ordre en què s'escriuen els elements a l'HTML** no és el mateix que **l'ordre en què es veuen** a la pantalla.

Les dades s'han d'extreure del fitxer **`pintors.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear tres pàgines:

- `index.html` → la pàgina d'**inici**, amb un bloc de presentació i dos enllaços grans
- `classics.html` → els **pintors clàssics**, en targetes repartides amb **Flexbox**
- `moderns.html` → els **pintors moderns**, en **fitxes horitzontals** fetes amb Flexbox

---

## Estructura del projecte

```text
Entrenament/RA2/14-Pintors/
├── Enunciat.md
├── pintors.json
├── assets
│   ├── classics-escriptori.png
│   ├── classics-mobil.png
│   ├── index-escriptori.png
│   ├── index-mobil.png
│   ├── moderns-escriptori.png
│   └── moderns-mobil.png
└── web
    ├── classics.html
    ├── index.html
    ├── moderns.html
    ├── styles.css
    └── imatges
        ├── classic-*.svg
        └── modern-*.svg
```

Les imatges ja estan a la carpeta `web/imatges/`. Has de crear `index.html`, `classics.html`, `moderns.html`, `styles.css`.

---

## Resultat esperat

A la carpeta `assets` (al costat d'aquest enunciat) hi ha captures de com ha de quedar la web, en escriptori i en mòbil. No formen part de la web: són només de consulta. Els colors i els detalls d'estil són lliures; el que compta és el que demanen les comprovacions.

`classics-escriptori.png`

![classics-escriptori.png](assets/classics-escriptori.png)

`classics-mobil.png`

![classics-mobil.png](assets/classics-mobil.png)

`index-escriptori.png`

![index-escriptori.png](assets/index-escriptori.png)

`index-mobil.png`

![index-mobil.png](assets/index-mobil.png)

`moderns-escriptori.png`

![moderns-escriptori.png](assets/moderns-escriptori.png)

`moderns-mobil.png`

![moderns-mobil.png](assets/moderns-mobil.png)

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

`pintors.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Pablo Picasso",
  "epoca": "modern",
  "pais": "Espanya",
  "obra": "Guernica",
  "arxiu": "modern-picasso.svg"
}
```

Has de decidir, a partir de les dades, quins pintors van a cada pàgina. Atenció: el fitxer no està ordenat per època.

---

## Elements comuns a les tres pàgines

- Les tres pàgines han de ser **documents HTML5 complets i correctes**, preparats per veure's bé en dispositius mòbils.
- Un **menú de navegació** a la part superior, per anar d'una pàgina a l'altra (Inici, Pintors clàssics i Pintors moderns).
- Un **peu de pàgina** amb el text **"Exercici RA2 - Pintors"**, el teu nom i l'any actual.

Fes servir els elements HTML més adequats per a cada part.

---

## Contingut de cada targeta

Cada pintor es mostra en una **targeta** amb la seva imatge, el nom, el país i l'obra coneguda.

---

## Pàgina 1: `index.html` — Inici

Aquesta pàgina no té targetes. Té dues parts:

**Bloc de presentació.** A l'HTML, aquest bloc ha de contenir, **en aquest ordre**, primer un **text** (el títol principal `h1` "Pintors que han fet història" i un paràgraf) i després una **imatge** (fes servir `classic-leonardo.svg`, de la carpeta `imatges`; pots posar la imatge dins d'un element contenidor, com `<figure>`, si et va bé). Per al paràgraf, escriu el text següent: «Des del Renaixement fins a l'art del segle XX, els pintors han canviat la manera de mirar el món. En aquest lloc web coneixeràs vuit artistes, repartits en dos grups segons l'època: els clàssics i els moderns.»

- **No pots canviar l'ordre** d'aquests dos elements a l'HTML: el text ha de seguir escrit abans que la imatge.
- En un **mòbil** (menys de 768px d'amplada), la **imatge s'ha de veure a sobre del text**, i els dos elements ocupen tota l'amplada.
- En un **escriptori** (768px o més), el **text queda a l'esquerra** i la **imatge a la dreta**, cadascun ocupant **la meitat** de l'amplada, i tots dos **centrats verticalment** l'un respecte de l'altre.
- Tot el bloc s'ha de fer amb **Flexbox**.

**Enllaços grans.** Sota la presentació hi ha **dos enllaços grans** (un cap a `classics.html` i l'altre cap a `moderns.html`), amb el text "Pintors clàssics" i "Pintors moderns", amb un fons de color i el text centrat.

- En un **mòbil**, els dos enllaços van **un sota l'altre**.
- En un **escriptori**, van **un al costat de l'altre** i es **reparteixen l'amplada a parts iguals**.
- S'han de fer amb **Flexbox**.

---

## Pàgina 2: `classics.html` — Flexbox

- Mostra els pintors clàssics.
- Les targetes s'han de distribuir amb **Flexbox**, de manera que s'adaptin a l'espai disponible.
- En un **mòbil** s'han de veure una sota l'altra.
- En un **escriptori** (768px o més) se n'han de veure diverses per fila.

---

## Pàgina 3: `moderns.html` — Fitxes horitzontals

- Mostra els pintors moderns.
- Aquí cada targeta és una **fitxa**: la imatge i el text s'han de col·locar amb **Flexbox**, dins de la mateixa targeta. A l'HTML, la imatge s'escriu **abans** del text, i **no pots canviar aquest ordre**.
  - **mòbil** (menys de 768px): una fitxa per fila, amb la imatge **a sobre** del text
  - **escriptori** (768px o més): **dues** fitxes per fila, amb la imatge **a la dreta** del text
- Quan la imatge és al costat del text, totes les imatges han de tenir la mateixa amplada.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

### Estructura

1. Les tres pàgines són documents HTML5 complets i correctes.
2. Els estils estan ben organitzats i compleixen les restriccions.

### Elements comuns

3. El menú és correcte i funciona a les tres pàgines.
4. El peu és correcte a les tres pàgines.

### Pàgina `index.html`

5. El bloc de presentació té, a l'HTML i en aquest ordre, el text (títol i paràgraf) i després la imatge, amb el text de l'enunciat i una imatge amb `alt`.
6. En mòbil, la imatge es veu a sobre del text sense haver canviat l'ordre de l'HTML.
7. En escriptori, el text queda a l'esquerra i la imatge a la dreta, amb una meitat cadascun i centrats verticalment.
8. Hi ha dos enllaços grans cap a les altres pàgines: un sota l'altre en mòbil i un al costat de l'altre, a parts iguals, en escriptori.

### Pàgina `classics.html`

9. El contingut de les targetes és complet i correcte; es distribueixen amb Flexbox: una sota l'altra en mòbil i diverses per fila en escriptori.

### Pàgina `moderns.html`

10. El contingut de les fitxes és complet i correcte; amb Flexbox, la imatge queda a sobre del text en mòbil i a la dreta en escriptori (dues fitxes per fila), sense haver canviat l'ordre de l'HTML.

---

## Nota important

- Les dades copiades han de coincidir amb `pintors.json`.
- No es permet JavaScript.

---

## Pistes

- L'ordre en què es veuen els elements d'un contenidor flexible pot ser el contrari de l'ordre en què s'escriuen.
- Si una imatge no es reparteix l'espai com esperes dins d'un contenidor flexible, pots posar-la dins d'un altre element i repartir l'espai a aquest element.
- Cada vegada que canviïs la direcció a escriptori, pensa què passa amb l'alineació de l'eix creuat.
