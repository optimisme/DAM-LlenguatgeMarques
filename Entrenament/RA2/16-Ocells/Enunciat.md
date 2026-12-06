# Exercici 16 — Ocells (repàs complet) (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar un **petit lloc web format per dues pàgines HTML**, dedicades als **ocells**, utilitzant únicament **HTML5 i CSS3**. Aquest exercici és un **repàs complet**: reuneix tot el que has practicat amb Flexbox, menús i disseny adaptable.

Les dades s'han d'extreure del fitxer **`ocells.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear dues pàgines:

- `rapinyaires.html` → els **ocells rapinyaires**, en **targetes verticals** repartides amb Flexbox
- `aquatics.html` → els **ocells aquàtics**, en **fitxes horitzontals** fetes amb Flexbox

---

## Estructura del projecte

```text
Entrenament/RA2/16-Ocells/
├── Enunciat.md
├── ocells.json
├── assets
│   ├── aquatics-escriptori.png
│   ├── aquatics-mobil.png
│   ├── rapinyaires-escriptori.png
│   └── rapinyaires-mobil.png
└── web
    ├── aquatics.html
    ├── rapinyaires.html
    ├── styles.css
    └── imatges
        ├── aquatic-*.svg
        └── rapinyaire-*.svg
```

Les imatges ja estan a la carpeta `web/imatges/`. Has de crear `rapinyaires.html`, `aquatics.html`, `styles.css`.

---

## Resultat esperat

A la carpeta `assets` (al costat d'aquest enunciat) hi ha captures de com ha de quedar la web, en escriptori i en mòbil. No formen part de la web: són només de consulta. Els colors i els detalls d'estil són lliures; el que compta és el que demanen les comprovacions.

`aquatics-escriptori.png`

![aquatics-escriptori.png](assets/aquatics-escriptori.png)

`aquatics-mobil.png`

![aquatics-mobil.png](assets/aquatics-mobil.png)

`rapinyaires-escriptori.png`

![rapinyaires-escriptori.png](assets/rapinyaires-escriptori.png)

`rapinyaires-mobil.png`

![rapinyaires-mobil.png](assets/rapinyaires-mobil.png)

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

`ocells.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Flamenc",
  "grup": "aquatic",
  "habitat": "Llacunes salades",
  "aliment": "Algues i petits crustacis",
  "arxiu": "aquatic-flamenc.svg"
}
```

Has de decidir, a partir de les dades, quins ocells van a cada pàgina. Atenció: el fitxer no està ordenat per grups.

---

## Elements comuns a les dues pàgines

- Les dues pàgines han de ser **documents HTML5 complets i correctes**, preparats per veure's bé en dispositius mòbils.
- Un **menú de navegació** a la part superior, per anar d'una pàgina a l'altra. El menú ha de quedar **enganxat a la part de dalt** de la finestra quan es fa scroll (`position: sticky`).
- Un **peu de pàgina** amb el text **"Exercici RA2 - Ocells"**, el teu nom i l'any actual.
- Les targetes (i les fitxes) han de **reaccionar quan hi passes el ratolí a sobre** (`:hover`), amb algun canvi visible, com una ombra més marcada o un petit desplaçament.

Fes servir els elements HTML més adequats per a cada part.

---

## Contingut de cada targeta

Cada ocell es mostra en una **targeta** amb la seva imatge, el nom, l'hàbitat i l'alimentació.

---

## Pàgina 1: `rapinyaires.html` — Flexbox

- Mostra els sis ocells rapinyaires.
- Les targetes s'han de distribuir amb **Flexbox**, de manera que s'adaptin a l'espai disponible.
- La disposició ha de canviar segons l'amplada de la finestra:
  - **mòbil** (menys de 768px): una targeta per fila
  - **tauleta** (de 768px a 1023px): **dues** targetes per fila
  - **escriptori** (1024px o més): **tres** targetes per fila

---

## Pàgina 2: `aquatics.html` — Fitxes horitzontals

- Mostra els sis ocells aquàtics.
- Aquí cada targeta és una **fitxa**: la imatge i el text s'han de col·locar amb **Flexbox**, dins de la mateixa targeta.
- La disposició ha de canviar segons l'amplada de la finestra:
  - **mòbil** (menys de 768px): una fitxa per fila, amb la imatge **a sobre** del text
  - **escriptori** (768px o més): **dues** fitxes per fila, amb la imatge al costat del text
- Quan la imatge és al costat del text, totes les imatges han de tenir la mateixa amplada.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

### Estructura

1. Les dues pàgines són documents HTML5 complets i correctes.
2. Els estils estan ben organitzats i compleixen les restriccions.

### Elements comuns

3. El menú és correcte, funciona a les dues pàgines i queda enganxat a la part de dalt en fer scroll.
4. El peu és correcte a les dues pàgines.
5. Les targetes i les fitxes tenen un efecte visible en passar-hi el ratolí a sobre.

### Pàgina `rapinyaires.html`

6. El contingut de les sis targetes és complet i correcte.
7. La maquetació fa servir Flexbox.
8. La pàgina s'adapta a mòbil, a tauleta i a escriptori.

### Pàgina `aquatics.html`

9. El contingut de les sis fitxes és complet i correcte.
10. Les fitxes fan servir Flexbox i s'adapten a mòbil i a escriptori.

---

## Nota important

- Les dades copiades han de coincidir amb `ocells.json`.
- No es permet JavaScript.
