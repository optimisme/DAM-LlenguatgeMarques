# Exercici 12 — Danses del món (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar un **petit lloc web format per dues pàgines HTML**, dedicades a les **danses del món**, utilitzant únicament **HTML5 i CSS3**.

Les dades s'han d'extreure del fitxer **`danses.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear dues pàgines:

- `parelles.html` → les **danses de parella**, en **targetes** repartides amb CSS Grid
- `grups.html` → les **danses de grup**, també amb CSS Grid, amb una **targeta destacada**

---

## Estructura del projecte

```text
Entrenament/RA2/12-DansesDelMon/
├── Enunciat.md
├── danses.json
├── assets
│   ├── grups-escriptori.png
│   ├── grups-mobil.png
│   ├── parelles-escriptori.png
│   └── parelles-mobil.png
└── web
    ├── grups.html
    ├── parelles.html
    ├── styles.css
    └── imatges
        ├── grup-*.svg
        └── parella-*.svg
```

Les imatges ja estan a la carpeta `web/imatges/`. Has de crear `parelles.html`, `grups.html`, `styles.css`.

---

## Resultat esperat

A la carpeta `assets` (al costat d'aquest enunciat) hi ha captures de com ha de quedar la web, en escriptori i en mòbil. No formen part de la web: són només de consulta. Els colors i els detalls d'estil són lliures; el que compta és el que demanen les comprovacions.

`grups-escriptori.png`

![grups-escriptori.png](assets/grups-escriptori.png)

`grups-mobil.png`

![grups-mobil.png](assets/grups-mobil.png)

`parelles-escriptori.png`

![parelles-escriptori.png](assets/parelles-escriptori.png)

`parelles-mobil.png`

![parelles-mobil.png](assets/parelles-mobil.png)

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

`danses.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Sardana",
  "tipus": "grup",
  "origen": "Catalunya",
  "musica": "Cobla",
  "arxiu": "grup-sardana.svg"
}
```

Has de decidir, a partir de les dades, quins danses van a cada pàgina.

---

## Elements comuns a les dues pàgines

- Les dues pàgines han de ser **documents HTML5 complets i correctes**, preparats per veure's bé en dispositius mòbils.
- Un **menú de navegació** a la part superior, per anar d'una pàgina a l'altra.
- Un **peu de pàgina** amb el text **"Exercici RA2 - Danses del món"**, el teu nom i l'any actual.

Fes servir els elements HTML més adequats per a cada part.

---

## Contingut de cada targeta

Cada dansa es mostra en una **targeta** amb la seva imatge, el nom, l'origen i la música.

---

## Pàgina 1: `parelles.html` — CSS Grid

- Mostra les danses de parella.
- Les targetes s'han de distribuir amb **CSS Grid**.
- La disposició ha de canviar segons l'amplada de la finestra:
  - **mòbil** (menys de 768px): **una** columna
  - **tauleta** (768px o més): **dues** columnes
  - **escriptori** (1024px o més): **quatre** columnes

---

## Pàgina 2: `grups.html` — CSS Grid amb una targeta destacada

- Mostra les danses de grup.
- Les targetes s'han de distribuir amb **CSS Grid**.
- En un **mòbil** (menys de 768px d'amplada) s'han de veure en **una columna**.
- En un **escriptori** (768px o més) s'han de veure en **dues columnes**.
- La **primera** targeta d'aquest grup (la primera que apareix al JSON) és una **targeta destacada**: en escriptori ha d'ocupar **les dues columnes** de la primera fila, i s'ha de distingir de les altres (per exemple, amb una vora o un títol més gran).

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

### Estructura

1. Les dues pàgines són documents HTML5 complets i correctes.
2. Els estils estan ben organitzats i compleixen les restriccions.

### Elements comuns

3. El menú és correcte i funciona a les dues pàgines.
4. El peu és correcte a les dues pàgines.

### Pàgina `parelles.html`

5. El contingut de les targetes és complet i correcte.
6. La maquetació fa servir la tècnica demanada.
7. La pàgina s'adapta a mòbil, a tauleta i a escriptori.

### Pàgina `grups.html`

8. El contingut de les targetes és complet i correcte.
9. La maquetació fa servir la tècnica demanada.
10. La pàgina s'adapta a mòbil i a escriptori, i la primera targeta destaca com es demana.

---

## Nota important

- Les dades copiades han de coincidir amb `danses.json`.
- No es permet JavaScript.
