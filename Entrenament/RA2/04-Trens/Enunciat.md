# Exercici 04 — Trens (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar una **petita pàgina web** dedicada als **trens**, utilitzant únicament **HTML5 i CSS3**. La pàgina comença amb una **portada** a pantalla completa i continua amb **dues seccions**.

Les dades s'han d'extreure del fitxer **`trens.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear una pàgina:

- `index.html` → una **portada** a tota l'alçada de la finestra, seguida de **dues seccions** (els trens clàssics i els trens d'alta velocitat) amb targetes fetes amb **Flexbox**
- `styles.css` → els estils de la pàgina

---

## Estructura del projecte

```text
Entrenament/RA2/04-Trens/
├── Enunciat.md
├── trens.json
├── assets
│   ├── index-escriptori.png
│   └── index-mobil.png
└── web
    ├── index.html
    ├── styles.css
    └── imatges
        ├── classic-*.svg
        └── rapid-*.svg
```

Les imatges ja estan a la carpeta `web/imatges/`. Has de crear `index.html`, `styles.css`.

---

## Resultat esperat

A la carpeta `assets` (al costat d'aquest enunciat) hi ha captures de com ha de quedar la web, en escriptori i en mòbil. No formen part de la web: són només de consulta. Els colors i els detalls d'estil són lliures; el que compta és el que demanen les comprovacions.

`index-escriptori.png`

![index-escriptori.png](assets/index-escriptori.png)

`index-mobil.png`

![index-mobil.png](assets/index-mobil.png)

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

`trens.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Shinkansen",
  "grup": "rapid",
  "pais": "Japó",
  "curiositat": "El famós tren bala japonès",
  "arxiu": "rapid-shinkansen.svg"
}
```

Has de decidir, a partir de les dades, quins trens van a cada secció.

---

## Elements de la pàgina

- La pàgina ha de ser un **document HTML5 complet i correcte**, preparat per veure's bé en dispositius mòbils.
- Una **portada** (que fa de capçalera de la pàgina) amb el **títol principal**, una **frase** de presentació i **dos enllaços** interns, un per anar a cada secció.
- Una zona de **contingut principal** amb **dues seccions**, cadascuna amb el seu títol: els trens clàssics i els trens d'alta velocitat.
- Un **peu de pàgina** amb el text **"Exercici RA2 - Trens"**, el teu nom i l'any actual.

Fes servir els elements HTML més adequats per a cada part.

---

## Contingut de cada targeta

Cada tren es mostra en una **targeta** amb la seva imatge, el nom, el país i la curiositat.

---

## Portada

- La portada ha d'**ocupar com a mínim tota l'alçada de la finestra** del navegador, sigui quina sigui la mida de la finestra.
- El **títol, la frase i els enllaços** han de quedar com un sol bloc **centrat exactament**, tant en **horitzontal** com en **vertical**, dins de la portada.
- Els **dos enllaços** s'han de veure **un al costat de l'altre** en un **escriptori** (768px o més d'amplada) i **un sota l'altre** en un **mòbil** (menys de 768px).
- La portada s'ha de maquetar amb **Flexbox**.

---

## Seccions

- Dins de cada secció, les targetes s'han de distribuir amb **Flexbox**, de manera que s'adaptin a l'espai disponible.
- En un **mòbil** (menys de 768px d'amplada) s'han de veure una sota l'altra.
- En un **escriptori** (768px o més) se n'han de veure diverses per fila.

---

## Menú fix i efecte a les targetes

- Sota la portada, un **menú** amb els mateixos dos enllaços interns, que s'ha de quedar **sempre visible a la part superior de la finestra** quan es fa scroll.
- Les targetes han de **canviar d'aspecte** (ombra, color o vora) quan s'hi passa el ratolí per sobre.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

### Estructura

1. La pàgina és un document HTML5 complet i correcte, preparat per a mòbils.
2. Els estils estan en un únic fitxer extern, sense CSS inline ni JavaScript.

### Portada

3. La portada té títol, una frase i dos enllaços que porten a cada secció, i ocupa com a mínim tota l'alçada de la finestra (també en una finestra molt alta).
4. El bloc de la portada queda centrat exactament en horitzontal i en vertical, tant en mòbil com en escriptori.
5. Els dos enllaços de la portada es veuen un al costat de l'altre en escriptori i un sota l'altre en mòbil.

### Seccions i peu

6. Hi ha dues seccions amb títol, i cada tren és a la secció que li toca amb imatge, nom, país i curiositat com al JSON.
7. Les targetes de cada secció es distribueixen amb Flexbox.
8. En mòbil les targetes es veuen una sota l'altra; en escriptori n'hi ha diverses per fila.
9. El peu de pàgina té el text "Exercici RA2 - Trens", el nom i l'any.
10. El menú es queda a dalt de la finestra en fer scroll i les targetes canvien d'aspecte en passar-hi el ratolí.

---

## Nota important

- Les dades copiades han de coincidir amb `trens.json`.
- No es permet JavaScript.

---

## Pistes

- Perquè un bloc es pugui centrar en vertical, el contenidor ha de tenir una alçada que li sobri; pensa en la unitat que depèn de la finestra.
- En un contenidor flex, un eix controla l'alineació en la direcció dels fills i l'altre en la direcció perpendicular.
- Els enllaços de la portada poden ser, al seu torn, un contenidor flex amb una altra direcció.
