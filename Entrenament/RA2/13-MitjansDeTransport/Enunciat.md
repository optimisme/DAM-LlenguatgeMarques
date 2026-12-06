# Exercici 13 — Mitjans de transport (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar un **petit lloc web format per tres pàgines HTML**, dedicades als **mitjans de transport**, utilitzant únicament **HTML5 i CSS3**. El protagonista és la **capçalera**, amb un menú que canvia de forma segons el dispositiu.

Les dades s'han d'extreure del fitxer **`transport.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear tres pàgines:

- `terra.html` → els mitjans de transport **per terra**, en targetes repartides amb **Flexbox**
- `mar.html` → els mitjans de transport **per mar**, en **fitxes horitzontals** fetes amb Flexbox
- `aire.html` → els mitjans de transport **per l'aire**, en targetes col·locades amb **CSS Grid**

---

## Estructura del projecte

```text
Entrenament/RA2/13-MitjansDeTransport/
├── Enunciat.md
├── transport.json
├── assets
│   ├── aire-escriptori.png
│   ├── aire-mobil.png
│   ├── mar-escriptori.png
│   ├── mar-mobil.png
│   ├── terra-escriptori.png
│   └── terra-mobil.png
└── web
    ├── aire.html
    ├── mar.html
    ├── styles.css
    ├── terra.html
    └── imatges
        ├── aire-*.svg
        ├── mar-*.svg
        └── terra-*.svg
```

Les imatges ja estan a la carpeta `web/imatges/`. Has de crear `terra.html`, `mar.html`, `aire.html`, `styles.css`.

---

## Resultat esperat

A la carpeta `assets` (al costat d'aquest enunciat) hi ha captures de com ha de quedar la web, en escriptori i en mòbil. No formen part de la web: són només de consulta. Els colors i els detalls d'estil són lliures; el que compta és el que demanen les comprovacions.

`aire-escriptori.png`

![aire-escriptori.png](assets/aire-escriptori.png)

`aire-mobil.png`

![aire-mobil.png](assets/aire-mobil.png)

`mar-escriptori.png`

![mar-escriptori.png](assets/mar-escriptori.png)

`mar-mobil.png`

![mar-mobil.png](assets/mar-mobil.png)

`terra-escriptori.png`

![terra-escriptori.png](assets/terra-escriptori.png)

`terra-mobil.png`

![terra-mobil.png](assets/terra-mobil.png)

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

`transport.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Veler",
  "medi": "mar",
  "origen": "Egipte",
  "us": "Navegació impulsada pel vent",
  "arxiu": "mar-veler.svg"
}
```

Has de decidir, a partir de les dades, quins mitjans de transport van a cada pàgina. Atenció: el fitxer no està ordenat per medi.

---

## Elements comuns a les tres pàgines

- Les tres pàgines han de ser **documents HTML5 complets i correctes**, preparats per veure's bé en dispositius mòbils.
- Una **capçalera** comuna amb el **nom del lloc**, que és **"Món en moviment"**, i un **menú de navegació** amb **tres enllaços** ("Per terra", "Per mar" i "Per l'aire") per anar d'una pàgina a l'altra.
- Un **peu de pàgina** amb el text **"Exercici RA2 - Mitjans de transport"**, el teu nom i l'any actual.

Fes servir els elements HTML més adequats per a cada part.

---

## Comportament de la capçalera

La capçalera es veu diferent segons l'amplada de la finestra. S'ha de fer amb **Flexbox**.

- En un **mòbil** (menys de 768px d'amplada): el nom del lloc i el menú queden un sota l'altre; els **tres enllaços van un sota l'altre**, cadascun ocupant **tota l'amplada** de la pantalla i amb el **text centrat**. Cada enllaç ha de ser prou gran per tocar-lo amb el dit.
- En un **escriptori** (768px o més): el **nom del lloc** queda a l'**esquerra** i els **tres enllaços en una sola fila** queden a la **dreta**, i tot (el nom i els enllaços) queda **alineat verticalment al centre** de la capçalera.

---

## Contingut de cada targeta

Cada mitjà de transport es mostra en una **targeta** amb la seva imatge, el nom, l'origen i l'ús.

---

## Pàgina 1: `terra.html` — Flexbox

- Mostra els mitjans de transport per terra.
- Les targetes s'han de distribuir amb **Flexbox**, de manera que s'adaptin a l'espai disponible.
- En un **mòbil** s'han de veure una sota l'altra.
- En un **escriptori** (768px o més) se n'han de veure diverses per fila.

---

## Pàgina 2: `mar.html` — Fitxes horitzontals

- Mostra els mitjans de transport per mar.
- Aquí cada targeta és una **fitxa**: la imatge i el text s'han de col·locar amb **Flexbox**, dins de la mateixa targeta.
  - **mòbil** (menys de 768px): una fitxa per fila, amb la imatge **a sobre** del text
  - **escriptori** (768px o més): **dues** fitxes per fila, amb la imatge al costat del text
- Quan la imatge és al costat del text, totes les imatges han de tenir la mateixa amplada.

---

## Pàgina 3: `aire.html` — CSS Grid

- Mostra els mitjans de transport per l'aire.
- Les targetes s'han de col·locar amb **CSS Grid**.
- En un **mòbil** (menys de 768px d'amplada) s'han de veure en **una columna**.
- En un **escriptori** (768px o més) s'han de veure en **tres columnes**.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

### Estructura

1. Les tres pàgines són documents HTML5 complets i correctes.
2. Els estils estan ben organitzats i compleixen les restriccions.

### Elements comuns

3. La capçalera té el nom del lloc ("Món en moviment") i un menú amb tres enllaços que funcionen des de les tres pàgines.
4. El peu és correcte a les tres pàgines.
5. En mòbil, els tres enllaços del menú van un sota l'altre, cadascun a tota l'amplada i amb el text centrat.
6. En escriptori, el nom queda a l'esquerra i els tres enllaços en fila a la dreta, tot alineat verticalment al centre.

### Pàgina `terra.html`

7. El contingut de les targetes és complet i correcte; es distribueixen amb Flexbox: una sota l'altra en mòbil i diverses per fila en escriptori.

### Pàgina `mar.html`

8. El contingut de les fitxes és complet i correcte; la imatge i el text es col·loquen amb Flexbox: imatge a sobre en mòbil, i dues fitxes per fila amb la imatge al costat i totes de la mateixa amplada en escriptori.

### Pàgina `aire.html`

9. El contingut de les targetes és complet i correcte, i es col·loquen amb CSS Grid.
10. La pàgina té una columna en mòbil i tres columnes en escriptori.

---

## Nota important

- Les dades copiades han de coincidir amb `transport.json`.
- No es permet JavaScript.

---

## Pistes

- Dissenya primer la capçalera de mòbil, sense `@media`, i després canvia només el que cal a partir de 768px.
- Pensa en quins elements han de ser contenidors flexibles: la capçalera i el menú no tenen per què fer el mateix.
