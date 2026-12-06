# Exercici 03 — Ponts famosos (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar una **petita pàgina web** dedicada als **ponts famosos**, utilitzant únicament **HTML5 i CSS3**. És un exercici d'escalfament: una sola pàgina, amb una capçalera que s'ordena de manera diferent segons el dispositiu.

Les dades s'han d'extreure del fitxer **`ponts.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear una pàgina:

- `index.html` → una **capçalera** amb el nom del lloc i un menú, i sota seu els **sis ponts** del fitxer en **targetes**, tot maquetat amb **Flexbox**
- `styles.css` → els estils de la pàgina

---

## Estructura del projecte

```text
Entrenament/RA2/03-PontsFamosos/
├── Enunciat.md
├── ponts.json
├── assets
│   ├── index-escriptori.png
│   └── index-mobil.png
└── web
    ├── index.html
    ├── styles.css
    └── imatges
        └── pont-*.svg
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

`ponts.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Pont de Brooklyn",
  "ciutat": "Nova York",
  "curiositat": "Penja de cables d'acer entre dues torres de pedra",
  "arxiu": "pont-brooklyn.svg"
}
```

Tots els ponts del fitxer s'han de mostrar a la pàgina.

---

## Elements de la pàgina

- La pàgina ha de ser un **document HTML5 complet i correcte**, preparat per veure's bé en dispositius mòbils.
- Una **capçalera** amb el **nom del lloc** (el títol principal de la pàgina) i un **menú de navegació** amb **tres enllaços**. Els enllaços poden anar a àncores internes de la mateixa pàgina o a `#`.
- Una zona de **contingut principal** on hi ha les targetes.
- Un **peu de pàgina** amb el text **"Exercici RA2 - Ponts famosos"**, el teu nom i l'any actual.

Fes servir els elements HTML més adequats per a cada part.

---

## Contingut de cada targeta

Cada pont es mostra en una **targeta** amb la seva imatge, el nom, la ciutat i la curiositat.

---

## Capçalera

- En un **escriptori** (768px o més d'amplada), el nom del lloc s'ha de veure a l'**extrem esquerre** de la capçalera i el menú a l'**extrem dret**, tots dos **centrats verticalment** dins de la capçalera.
- En un **mòbil** (menys de 768px), el nom ha de quedar **a sobre** del menú, i tots dos **centrats** horitzontalment.
- La capçalera s'ha de maquetar amb **Flexbox**.

---

## Targetes

- Les targetes s'han de distribuir amb **Flexbox**.
- En un **mòbil** (menys de 768px) s'han de veure una sota l'altra.
- En un **escriptori** (768px o més) se n'han de veure diverses per fila, amb una **amplada fixa** per targeta, i l'espai que sobri a cada fila s'ha de **repartir entre les targetes**: la primera de la fila toca el costat esquerre, l'última toca el costat dret, i no queda un buit gran només al final de la fila.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

### Estructura

1. La pàgina és un document HTML5 complet i correcte, preparat per a mòbils.

### Capçalera

2. En escriptori, el nom del lloc és a l'extrem esquerre de la capçalera i el menú a l'extrem dret, centrats verticalment.
3. En mòbil, el nom queda a sobre del menú i tots dos estan centrats.
4. El menú té tres enllaços i la capçalera es maqueta amb Flexbox.

### Targetes i peu

5. El peu de pàgina té el text "Exercici RA2 - Ponts famosos", el nom i l'any, i els estils estan en un únic fitxer extern sense CSS inline ni JavaScript.
6. Hi ha les sis targetes, amb imatge, nom, ciutat i curiositat com al JSON.
7. Les targetes es distribueixen amb Flexbox i l'espai sobrant de cada fila queda repartit entre les targetes.
8. En mòbil les targetes es veuen una sota l'altra; en escriptori n'hi ha diverses per fila.

---

## Nota important

- Les dades copiades han de coincidir amb `ponts.json`.
- No es permet JavaScript.

---

## Pistes

- Una capçalera també és un contenidor: els seus fills (el títol i el menú) es poden col·locar amb Flexbox.
- L'eix principal d'un contenidor flex canvia segons la direcció; pensa quina direcció vols en mòbil i quina en escriptori.
- L'espai sobrant d'una fila es reparteix amb una propietat de l'eix principal; mira quins valors el deixen entre els elements.
