# Exercici 08 — Invents (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar un **petit lloc web format per dues pàgines HTML**, dedicades als **invents**, utilitzant únicament **HTML5 i CSS3**.

Les dades s'han d'extreure del fitxer **`invents.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear dues pàgines:

- `segle-xix.html` → els **invents del segle XIX**, en **targetes verticals** repartides amb Flexbox
- `segle-xx.html` → els **invents del segle XX**, en **fitxes horitzontals** fetes amb Flexbox

---

## Estructura del projecte

```text
Entrenament/RA2/08-Invents/
├── Enunciat.md
├── invents.json
├── assets
│   ├── segle-xix-escriptori.png
│   ├── segle-xix-mobil.png
│   ├── segle-xx-escriptori.png
│   └── segle-xx-mobil.png
└── web
    ├── segle-xix.html
    ├── segle-xx.html
    ├── styles.css
    └── imatges
        ├── xix-*.svg
        └── xx-*.svg
```

Les imatges ja estan a la carpeta `web/imatges/`. Has de crear `segle-xix.html`, `segle-xx.html`, `styles.css`.

---

## Resultat esperat

A la carpeta `assets` (al costat d'aquest enunciat) hi ha captures de com ha de quedar la web, en escriptori i en mòbil. No formen part de la web: són només de consulta. Els colors i els detalls d'estil són lliures; el que compta és el que demanen les comprovacions.

`segle-xix-escriptori.png`

![segle-xix-escriptori.png](assets/segle-xix-escriptori.png)

`segle-xix-mobil.png`

![segle-xix-mobil.png](assets/segle-xix-mobil.png)

`segle-xx-escriptori.png`

![segle-xx-escriptori.png](assets/segle-xx-escriptori.png)

`segle-xx-mobil.png`

![segle-xx-mobil.png](assets/segle-xx-mobil.png)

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

`invents.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Telèfon",
  "segle": "xix",
  "inventor": "Alexander Graham Bell",
  "any": "1876",
  "arxiu": "xix-telefon.svg"
}
```

Has de decidir, a partir de les dades, quins invents van a cada pàgina.

---

## Elements comuns a les dues pàgines

- Les dues pàgines han de ser **documents HTML5 complets i correctes**, preparats per veure's bé en dispositius mòbils.
- Un **menú de navegació** a la part superior, per anar d'una pàgina a l'altra.
- Un **peu de pàgina** amb el text **"Exercici RA2 - Invents"**, el teu nom i l'any actual.

Fes servir els elements HTML més adequats per a cada part.

---

## Contingut de cada targeta

Cada invent es mostra en una **targeta** amb la seva imatge, el nom, inventor i any.

---

## Pàgina 1: `segle-xix.html` — Flexbox

- Mostra els invents del segle XIX.
- Les targetes s'han de distribuir amb **Flexbox**.
- En un **mòbil** (menys de 768px d'amplada) s'han de veure una sota l'altra.
- En un **escriptori** (768px o més) n'hi ha d'haver **exactament 4 per fila**.

---

## Pàgina 2: `segle-xx.html` — Fitxes horitzontals

- Mostra els invents del segle XX.
- Aquí cada targeta és una **fitxa**: la imatge i el text s'han de col·locar amb **Flexbox**, dins de la mateixa targeta.
- La disposició ha de canviar segons l'amplada de la finestra:
  - **mòbil** (menys de 768px): una fitxa per fila, amb la imatge **a sobre** del text
  - **escriptori** (768px o més): una fitxa per fila, amb la imatge al costat del text, i **alternant el costat**: a les fitxes parelles (la segona, la quarta...) la imatge ha de quedar a la **dreta** del text, i a les senars, a l'esquerra
- Quan la imatge és al costat del text, totes les imatges han de tenir la mateixa amplada.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

### Estructura

1. Les dues pàgines són documents HTML5 complets i correctes, preparats per veure's bé en dispositius mòbils.
2. Hi ha un únic fitxer `styles.css`, compartit per les dues pàgines, sense CSS inline ni `<style>`, sense JavaScript.

### Elements comuns

3. Les dues pàgines tenen un menú de navegació a la part superior amb els enllaços que porten d'una pàgina a l'altra.
4. El peu de pàgina és correcte a les dues pàgines: text "Exercici RA2 - Invents", nom i any.

### Pàgina `segle-xix.html`

5. Es mostren els 4 invents del segle XIX, amb imatge, nom, inventor i any correctes.
6. Les targetes es distribueixen amb Flexbox. Hi ha exactament 4 targetes per fila en escriptori.
7. En mòbil, les targetes es veuen una sota l'altra; en escriptori, n'hi ha exactament 4 per fila.

### Pàgina `segle-xx.html`

8. Es mostren els 4 invents del segle XX, amb imatge, nom, inventor i any correctes.
9. Cada fitxa col·loca la imatge i el text amb Flexbox. Les fitxes parelles tenen la imatge a la dreta, amb `:nth-child`.
10. La pàgina s'adapta a mòbil i a escriptori: una fitxa per fila amb la imatge a sobre en mòbil, i una per fila amb la imatge al costat en escriptori.

---

## Nota important

- Les dades copiades han de coincidir amb `invents.json`.
- No es permet JavaScript.
