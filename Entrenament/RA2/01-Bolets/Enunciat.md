# Exercici 01 — Bolets (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar una **petita pàgina web** dedicada als **bolets del bosc**, utilitzant únicament **HTML5 i CSS3**. És un exercici d'escalfament: una sola pàgina i una sola tècnica de maquetació.

Les dades s'han d'extreure del fitxer **`bolets.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear una pàgina:

- `index.html` → els **sis bolets** del fitxer, en **targetes verticals** repartides amb **Flexbox**
- `styles.css` → els estils de la pàgina

---

## Estructura del projecte

```text
Entrenament/RA2/01-Bolets/
├── Enunciat.md
├── bolets.json
├── assets
│   ├── index-escriptori.png
│   └── index-mobil.png
└── web
    ├── index.html
    ├── styles.css
    └── imatges
        └── bolet-*.svg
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

`bolets.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Rovelló",
  "habitat": "Pinedes",
  "temporada": "Tardor",
  "arxiu": "bolet-rovello.svg"
}
```

Tots els bolets del fitxer s'han de mostrar a la pàgina.

---

## Elements de la pàgina

- La pàgina ha de ser un **document HTML5 complet i correcte**, preparat per veure's bé en dispositius mòbils.
- Una **capçalera** amb el títol principal de la pàgina.
- Una zona de **contingut principal** on hi ha les targetes.
- Un **peu de pàgina** amb el text **"Exercici RA2 - Bolets"**, el teu nom i l'any actual.

Fes servir els elements HTML més adequats per a cada part.

---

## Contingut de cada targeta

Cada bolet es mostra en una **targeta** amb la seva imatge, el nom, l'hàbitat i la temporada.

---

## Maquetació

- Les targetes s'han de distribuir amb **Flexbox**, de manera que s'adaptin a l'espai disponible.
- En un **mòbil** (menys de 768px d'amplada) s'han de veure una sota l'altra.
- En un **escriptori** (768px o més) se n'han de veure diverses per fila.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

### Estructura

1. La pàgina és un document HTML5 complet i correcte, preparat per a mòbils.
2. Els estils estan en un únic fitxer extern i compleixen les restriccions.

### Elements de la pàgina

3. La pàgina té una capçalera amb el títol principal, una zona de contingut principal i un peu de pàgina.
4. El peu té el text, el nom i l'any que es demanen.

### Targetes

5. Hi ha les sis targetes, amb imatge, nom, hàbitat i temporada com al JSON.

### Maquetació

6. Les targetes es reparteixen amb la tècnica demanada.
7. En un mòbil les targetes es veuen una sota l'altra.
8. En un escriptori es veuen diverses targetes per fila.

---

## Nota important

- Les dades copiades han de coincidir amb `bolets.json`.
- No es permet JavaScript.
