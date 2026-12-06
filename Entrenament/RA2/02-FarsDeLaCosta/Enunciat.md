# Exercici 02 — Fars de la costa (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar una **petita pàgina web** dedicada als **fars de la costa**, utilitzant únicament **HTML5 i CSS3**. És un exercici d'escalfament: una sola pàgina i una sola tècnica de maquetació.

Les dades s'han d'extreure del fitxer **`fars.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear una pàgina:

- `index.html` → els **sis fars** del fitxer, en **fitxes horitzontals** fetes amb **Flexbox**
- `styles.css` → els estils de la pàgina

---

## Estructura del projecte

```text
Entrenament/RA2/02-FarsDeLaCosta/
├── Enunciat.md
├── fars.json
├── assets
│   ├── index-escriptori.png
│   └── index-mobil.png
└── web
    ├── index.html
    ├── styles.css
    └── imatges
        └── far-*.svg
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

`fars.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Far de Cap de Creus",
  "lloc": "Cadaqués",
  "singularitat": "Vigila el punt més oriental de la península",
  "arxiu": "far-capdecreus.svg"
}
```

Tots els fars del fitxer s'han de mostrar a la pàgina.

---

## Elements de la pàgina

- La pàgina ha de ser un **document HTML5 complet i correcte**, preparat per veure's bé en dispositius mòbils.
- Una **capçalera** amb el títol principal de la pàgina.
- Una zona de **contingut principal** on hi ha les fitxes.
- Un **peu de pàgina** amb el text **"Exercici RA2 - Fars de la costa"**, el teu nom i l'any actual.

Fes servir els elements HTML més adequats per a cada part.

---

## Contingut de cada targeta

Cada far es mostra en una **fitxa** amb la seva imatge, el nom, el lloc i la singularitat.

---

## Maquetació

- Cada targeta és una **fitxa**: la imatge i el text s'han de col·locar amb **Flexbox**, dins de la mateixa targeta.
- La disposició ha de canviar segons l'amplada de la finestra:
  - **mòbil** (menys de 768px): una fitxa per fila, amb la imatge **a sobre** del text
  - **escriptori** (768px o més): **dues** fitxes per fila, amb la imatge al costat del text
- Quan la imatge és al costat del text, totes les imatges han de tenir la mateixa amplada.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

### Estructura

1. La pàgina és un document HTML5 complet i correcte, preparat per a mòbils.
2. Els estils estan en un únic fitxer extern i compleixen les restriccions.

### Elements de la pàgina

3. La pàgina té una capçalera amb el títol principal, una zona de contingut principal i un peu de pàgina.
4. El peu té el text, el nom i l'any que es demanen.

### Fitxes

5. Hi ha les sis fitxes, amb imatge, nom, lloc i singularitat com al JSON.

### Maquetació

6. La imatge i el text de cada fitxa es col·loquen amb la tècnica demanada.
7. En un mòbil hi ha una fitxa per fila, amb la imatge a sobre del text.
8. En un escriptori hi ha dues fitxes per fila, amb la imatge al costat del text i totes les imatges de la mateixa amplada.

---

## Nota important

- Les dades copiades han de coincidir amb `fars.json`.
- No es permet JavaScript.
