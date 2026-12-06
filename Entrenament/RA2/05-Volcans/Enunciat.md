# Exercici 05 — Volcans (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar un **petit lloc web format per dues pàgines HTML**, dedicades als **volcans**, utilitzant únicament **HTML5 i CSS3**.

Les dades s'han d'extreure del fitxer **`volcans.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear dues pàgines:

- `actius.html` → els **volcans actius**, en **targetes verticals** repartides amb Flexbox
- `adormits.html` → els **volcans adormits**, en **fitxes horitzontals** fetes amb Flexbox

---

## Estructura del projecte

```text
Entrenament/RA2/05-Volcans/
├── Enunciat.md
├── volcans.json
├── assets
│   ├── actius-escriptori.png
│   ├── actius-mobil.png
│   ├── adormits-escriptori.png
│   └── adormits-mobil.png
└── web
    ├── actius.html
    ├── adormits.html
    ├── styles.css
    └── imatges
        ├── actiu-*.svg
        └── adormit-*.svg
```

Les imatges ja estan a la carpeta `web/imatges/`. Has de crear `actius.html`, `adormits.html`, `styles.css`.

---

## Resultat esperat

A la carpeta `assets` (al costat d'aquest enunciat) hi ha captures de com ha de quedar la web, en escriptori i en mòbil. No formen part de la web: són només de consulta. Els colors i els detalls d'estil són lliures; el que compta és el que demanen les comprovacions.

`actius-escriptori.png`

![actius-escriptori.png](assets/actius-escriptori.png)

`actius-mobil.png`

![actius-mobil.png](assets/actius-mobil.png)

`adormits-escriptori.png`

![adormits-escriptori.png](assets/adormits-escriptori.png)

`adormits-mobil.png`

![adormits-mobil.png](assets/adormits-mobil.png)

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

`volcans.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Etna",
  "estat": "actiu",
  "pais": "Itàlia",
  "altura": "3.357 m",
  "arxiu": "actiu-etna.svg"
}
```

Has de decidir, a partir de les dades, quins volcans van a cada pàgina.

---

## Elements comuns a les dues pàgines

- Les dues pàgines han de ser **documents HTML5 complets i correctes**, preparats per veure's bé en dispositius mòbils.
- Un **menú de navegació** a la part superior, per anar d'una pàgina a l'altra.
- Un **peu de pàgina** amb el text **"Exercici RA2 - Volcans"**, el teu nom i l'any actual.

Fes servir els elements HTML més adequats per a cada part.

---

## Contingut de cada targeta

Cada volcà es mostra en una **targeta** amb la seva imatge, el nom, país i altura.

---

## Pàgina 1: `actius.html` — Flexbox

- Mostra els volcans actius.
- Les targetes s'han de distribuir amb **Flexbox**, de manera que s'adaptin a l'espai disponible.
- En un **mòbil** (menys de 768px d'amplada) s'han de veure una sota l'altra.
- En un **escriptori** (768px o més) se n'han de veure diverses per fila.

---

## Pàgina 2: `adormits.html` — Fitxes horitzontals

- Mostra els volcans adormits.
- Aquí cada targeta és una **fitxa**: la imatge i el text s'han de col·locar amb **Flexbox**, dins de la mateixa targeta.
- La disposició ha de canviar segons l'amplada de la finestra:
  - **mòbil** (menys de 768px): una fitxa per fila, amb la imatge **a sobre** del text
  - **escriptori** (768px o més): **dues** fitxes per fila, amb la imatge al costat del text
- Quan la imatge és al costat del text, totes les imatges han de tenir la mateixa amplada.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

### Estructura

1. Les dues pàgines són documents HTML5 complets i correctes, preparats per veure's bé en dispositius mòbils.
2. Hi ha un únic fitxer `styles.css`, compartit per les dues pàgines, sense CSS inline ni `<style>`, sense JavaScript.

### Elements comuns

3. Les dues pàgines tenen un menú de navegació a la part superior amb els enllaços que porten d'una pàgina a l'altra.
4. El peu de pàgina és correcte a les dues pàgines: text "Exercici RA2 - Volcans", nom i any.

### Pàgina `actius.html`

5. Es mostren els 4 volcans actius, amb imatge, nom, país i altura correctes.
6. Les targetes es distribueixen amb Flexbox.
7. En mòbil, les targetes es veuen una sota l'altra; en escriptori, n'hi ha diverses per fila.

### Pàgina `adormits.html`

8. Es mostren els 4 volcans adormits, amb imatge, nom, país i altura correctes.
9. Cada fitxa col·loca la imatge i el text amb Flexbox.
10. La pàgina s'adapta a mòbil i a escriptori: una fitxa per fila amb la imatge a sobre en mòbil, i dues fitxes per fila amb la imatge al costat en escriptori.

---

## Nota important

- Les dades copiades han de coincidir amb `volcans.json`.
- No es permet JavaScript.
