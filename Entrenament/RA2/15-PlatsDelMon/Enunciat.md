# Exercici 15 — Plats del món (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar un **petit lloc web format per dues pàgines HTML**, dedicades als **plats del món**, utilitzant únicament **HTML5 i CSS3**. És un repàs: hauràs de fer servir **Flexbox** per resoldre quatre problemes de maquetació diferents.

Les dades s'han d'extreure del fitxer **`plats.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear dues pàgines:

- `salats.html` → els **plats salats**, en targetes repartides amb **Flexbox**
- `dolcos.html` → els **plats dolços**, en **fitxes horitzontals** fetes amb Flexbox

---

## Estructura del projecte

```text
Entrenament/RA2/15-PlatsDelMon/
├── Enunciat.md
├── plats.json
├── assets
│   ├── dolcos-escriptori.png
│   ├── dolcos-mobil.png
│   ├── salats-escriptori.png
│   └── salats-mobil.png
└── web
    ├── dolcos.html
    ├── salats.html
    ├── styles.css
    └── imatges
        ├── dolc-*.svg
        └── salat-*.svg
```

Les imatges ja estan a la carpeta `web/imatges/`. Has de crear `salats.html`, `dolcos.html`, `styles.css`.

---

## Resultat esperat

A la carpeta `assets` (al costat d'aquest enunciat) hi ha captures de com ha de quedar la web, en escriptori i en mòbil. No formen part de la web: són només de consulta. Els colors i els detalls d'estil són lliures; el que compta és el que demanen les comprovacions.

`dolcos-escriptori.png`

![dolcos-escriptori.png](assets/dolcos-escriptori.png)

`dolcos-mobil.png`

![dolcos-mobil.png](assets/dolcos-mobil.png)

`salats-escriptori.png`

![salats-escriptori.png](assets/salats-escriptori.png)

`salats-mobil.png`

![salats-mobil.png](assets/salats-mobil.png)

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

`plats.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Tiramisú",
  "tipus": "dolc",
  "pais": "Itàlia",
  "ingredient": "Mascarpone i cafè",
  "arxiu": "dolc-tiramisu.svg"
}
```

Has de decidir, a partir de les dades, quins plats van a cada pàgina. Atenció: el fitxer no està ordenat per tipus. Els ingredients tenen longituds ben diferents: ho tindràs en compte a la pàgina de salats.

---

## Elements comuns a les dues pàgines

- Les dues pàgines han de ser **documents HTML5 complets i correctes**, preparats per veure's bé en dispositius mòbils.
- Una **capçalera** comuna amb el **nom del lloc**, que és **"Gust del món"**, i un **menú de navegació** amb dos enllaços ("Plats salats" i "Plats dolços") per anar d'una pàgina a l'altra.
- Un **peu de pàgina** amb el text **"Exercici RA2 - Plats del món"**, el teu nom i l'any actual.

Fes servir els elements HTML més adequats per a cada part.

### Capçalera

- En un **escriptori** (768px o més d'amplada): el **nom** queda a l'**esquerra** i el **menú** a la **dreta**, alineats verticalment al centre.
- En un **mòbil** (menys de 768px): el nom i el menú queden **un sota l'altre**, tots dos **centrats**.

### Peu sempre a baix

El peu ha de quedar **enganxat a la part de baix de la finestra** quan la pàgina té poc contingut (per exemple, en una finestra molt alta), i ha de quedar sota el contingut quan n'hi ha molt. **No pots fer servir la propietat `position`** per aconseguir-ho.

Aquestes tres coses (capçalera, menú i peu) s'han de resoldre amb **Flexbox**.

---

## Contingut de cada targeta

Cada plat es mostra en una **targeta** amb la seva imatge, el nom, el país i l'ingredient principal.

---

## Pàgina 1: `salats.html` — Flexbox

- Mostra els plats salats.
- Les targetes s'han de distribuir amb **Flexbox**, de manera que s'adaptin a l'espai disponible.
- En un **mòbil** s'han de veure una sota l'altra; en un **escriptori** (768px o més), diverses per fila.
- Dins de cada targeta, l'ordre ha de ser: imatge, nom, ingredient principal i, **l'últim, el país**.
- Les targetes que són a la **mateixa fila** han de tenir **la mateixa alçada**, i **el país de cada targeta ha de quedar alineat a la part de baix** de la targeta, tot i que els ingredients ocupin un nombre de línies diferent. No es pot fixar l'alçada amb una mida en píxels.

---

## Pàgina 2: `dolcos.html` — Fitxes horitzontals

- Mostra els plats dolços.
- Aquí cada targeta és una **fitxa**: la imatge i el text s'han de col·locar amb **Flexbox**, dins de la mateixa targeta, i les fitxes van **una per fila**.
  - **mòbil** (menys de 768px): la imatge **a sobre** del text
  - **escriptori** (768px o més): la imatge **al costat** del text, i el **bloc de text queda centrat verticalment** respecte de la imatge (la imatge és més alta que el text)

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

### Estructura

1. Les dues pàgines són documents HTML5 complets i correctes.
2. Els estils estan ben organitzats i compleixen les restriccions.

### Elements comuns

3. La capçalera té el nom del lloc ("Gust del món") i un menú amb dos enllaços que funcionen des de les dues pàgines; el peu és correcte a les dues pàgines.
4. A la capçalera, en escriptori, el nom queda a l'esquerra i el menú a la dreta, centrats verticalment; en mòbil, un sota l'altre i centrats.
5. El peu queda a la part de baix de la finestra quan hi ha poc contingut, a les dues pàgines, sense fer servir `position`.

### Pàgina `salats.html`

6. El contingut de les targetes és complet i correcte, amb l'ordre indicat (el país l'últim).
7. Les targetes es distribueixen amb Flexbox: una sota l'altra en mòbil i diverses per fila en escriptori.
8. Les targetes d'una mateixa fila tenen la mateixa alçada i el país de cada targeta queda alineat a baix.

### Pàgina `dolcos.html`

9. El contingut de les fitxes és complet i correcte, i la imatge i el text es col·loquen amb Flexbox: imatge a sobre en mòbil i al costat en escriptori.
10. En escriptori, el bloc de text queda centrat verticalment respecte de la imatge.

---

## Nota important

- Les dades copiades han de coincidir amb `plats.json`.
- No es permet JavaScript.

---

## Pistes

- Per al peu, pensa en quin element ha de ser el contenidor flexible i quin ha d'agafar l'espai que sobra.
- Dins d'una targeta, l'espai que sobra també es pot repartir: decideix quin element el reclama.
- Si la imatge és la que mana l'alçada de la fitxa, el text és qui s'ha de moure.
