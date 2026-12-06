# Exercici 10 — Pedres i minerals (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar un **petit lloc web format per dues pàgines HTML**, dedicades a les **pedres i els minerals**, utilitzant únicament **HTML5 i CSS3**.

Les dades s'han d'extreure del fitxer **`minerals.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear dues pàgines:

- `precioses.html` → les **pedres precioses**, en **targetes** repartides amb CSS Grid
- `comunes.html` → els **minerals comuns**, en **fitxes horitzontals** fetes amb Flexbox

---

## Estructura del projecte

```text
Entrenament/RA2/10-PedresMinerals/
├── Enunciat.md
├── minerals.json
├── assets
│   ├── comunes-escriptori.png
│   ├── comunes-mobil.png
│   ├── precioses-escriptori.png
│   └── precioses-mobil.png
└── web
    ├── comunes.html
    ├── precioses.html
    ├── styles.css
    └── imatges
        ├── comuna-*.svg
        └── preciosa-*.svg
```

Les imatges ja estan a la carpeta `web/imatges/`. Has de crear `precioses.html`, `comunes.html`, `styles.css`.

---

## Resultat esperat

A la carpeta `assets` (al costat d'aquest enunciat) hi ha captures de com ha de quedar la web, en escriptori i en mòbil. No formen part de la web: són només de consulta. Els colors i els detalls d'estil són lliures; el que compta és el que demanen les comprovacions.

`comunes-escriptori.png`

![comunes-escriptori.png](assets/comunes-escriptori.png)

`comunes-mobil.png`

![comunes-mobil.png](assets/comunes-mobil.png)

`precioses-escriptori.png`

![precioses-escriptori.png](assets/precioses-escriptori.png)

`precioses-mobil.png`

![precioses-mobil.png](assets/precioses-mobil.png)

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

`minerals.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Quars",
  "tipus": "comuna",
  "color": "Transparent",
  "duresa": "7",
  "arxiu": "comuna-quars.svg"
}
```

Has de decidir, a partir de les dades, quins minerals van a cada pàgina.

---

## Elements comuns a les dues pàgines

- Les dues pàgines han de ser **documents HTML5 complets i correctes**, preparats per veure's bé en dispositius mòbils.
- Un **menú de navegació** a la part superior, per anar d'una pàgina a l'altra.
- Un **peu de pàgina** amb el text **"Exercici RA2 - Pedres i minerals"**, el teu nom i l'any actual.

Fes servir els elements HTML més adequats per a cada part.

---

## Contingut de cada targeta

Cada mineral es mostra en una **targeta** amb la seva imatge, el nom, el color i la duresa.

---

## Pàgina 1: `precioses.html` — CSS Grid

- Mostra les pedres precioses.
- Les targetes s'han de distribuir amb **CSS Grid**.
- La disposició ha de canviar segons l'amplada de la finestra:
  - **mòbil** (menys de 768px): **una** columna
  - **tauleta** (768px o més): **dues** columnes
  - **escriptori** (1024px o més): **quatre** columnes

---

## Pàgina 2: `comunes.html` — Fitxes horitzontals

- Mostra els minerals comuns.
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

3. El menú és correcte i funciona a les dues pàgines.
4. El peu és correcte a les dues pàgines.

### Pàgina `precioses.html`

5. El contingut de les targetes és complet i correcte.
6. La maquetació fa servir la tècnica demanada.
7. La pàgina s'adapta a mòbil, a tauleta i a escriptori.

### Pàgina `comunes.html`

8. El contingut de les targetes és complet i correcte.
9. La maquetació fa servir la tècnica demanada.
10. La pàgina s'adapta a mòbil i a escriptori.

---

## Nota important

- Les dades copiades han de coincidir amb `minerals.json`.
- No es permet JavaScript.
