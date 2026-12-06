# Exercici 09 — Dinosaures (HTML + CSS)

## Context

Aquest exercici serveix per practicar el **RA2: Utilitza llenguatges de marques per a la transmissió i presentació d'informació a través del web**, analitzant l'estructura dels documents i identificant-ne els elements.

Has de desenvolupar un **petit lloc web format per dues pàgines HTML**, dedicades als **dinosaures**, utilitzant únicament **HTML5 i CSS3**. Les descripcions dels dinosaures tenen llargades molt diferents, però les targetes s'han de veure ordenades.

Les dades s'han d'extreure del fitxer **`dinosaures.json`**, però **NO** s'ha de fer cap lectura automàtica: les dades s'han de **copiar manualment** a l'HTML.

---

## Objectiu

Crear dues pàgines:

- `herbivors.html` → els **dinosaures herbívors**, en **targetes** repartides amb Flexbox
- `carnivors.html` → els **dinosaures carnívors**, en **targetes** repartides amb CSS Grid

---

## Estructura del projecte

```text
Entrenament/RA2/09-Dinosaures/
├── Enunciat.md
├── dinosaures.json
├── assets
│   ├── carnivors-escriptori.png
│   ├── carnivors-mobil.png
│   ├── herbivors-escriptori.png
│   └── herbivors-mobil.png
└── web
    ├── carnivors.html
    ├── herbivors.html
    ├── styles.css
    └── imatges
        ├── carnivor-*.svg
        └── herbivor-*.svg
```

Les imatges ja estan a la carpeta `web/imatges/`. Has de crear `herbivors.html`, `carnivors.html`, `styles.css`.

---

## Resultat esperat

A la carpeta `assets` (al costat d'aquest enunciat) hi ha captures de com ha de quedar la web, en escriptori i en mòbil. No formen part de la web: són només de consulta. Els colors i els detalls d'estil són lliures; el que compta és el que demanen les comprovacions.

`carnivors-escriptori.png`

![carnivors-escriptori.png](assets/carnivors-escriptori.png)

`carnivors-mobil.png`

![carnivors-mobil.png](assets/carnivors-mobil.png)

`herbivors-escriptori.png`

![herbivors-escriptori.png](assets/herbivors-escriptori.png)

`herbivors-mobil.png`

![herbivors-mobil.png](assets/herbivors-mobil.png)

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

`dinosaures.json` conté una llista d'objectes amb aquest format:

```json
{
  "id": 1,
  "nom": "Triceratops",
  "dieta": "herbívor",
  "periode": "Cretaci",
  "longitud": "9 metres",
  "descripcio": "Portava tres banyes.",
  "lloc": "EUA",
  "arxiu": "herbivor-triceratops.svg"
}
```

Cada objecte té, a més, una **descripció** (de llargada molt diferent segons el dinosaure) i un **lloc** on es van trobar fòssils (una etiqueta curta).

Has de decidir, a partir de les dades, quins dinosaures van a cada pàgina.

---

## Elements comuns a les dues pàgines

- Les dues pàgines han de ser **documents HTML5 complets i correctes**, preparats per veure's bé en dispositius mòbils.
- Un **menú de navegació** a la part superior, per anar d'una pàgina a l'altra.
- Un **peu de pàgina** amb el text **"Exercici RA2 - Dinosaures"**, el teu nom i l'any actual.

Fes servir els elements HTML més adequats per a cada part.

---

## Contingut de cada targeta

Cada dinosaure es mostra en una **targeta** amb:

- la **part de dalt**: el **nom** a l'**esquerra** i una **etiqueta curta** (el lloc) a la **dreta**, a la mateixa línia;
- la seva **imatge**;
- la **descripció** i la **longitud**;
- com a **última línia** de la targeta, el **període**, en una **franja de color** a tota l'amplada de la targeta.

La targeta s'ha de maquetar amb **Flexbox**.

---

## Pàgina 1: `herbivors.html` — Flexbox

- Mostra els dinosaures herbívors.
- Les targetes s'han de distribuir amb **Flexbox**, de manera que s'adaptin a l'espai disponible.
- En un **mòbil** (menys de 768px d'amplada) s'han de veure una sota l'altra.
- En un **escriptori** (768px o més) se n'han de veure diverses per fila.
- Les targetes d'una mateixa fila han de tenir **la mateixa alçada**, tot i que les descripcions són de llargades molt diferents.
- La franja del **període** ha de quedar sempre a la **part de baix de la targeta**, i a la mateixa alçada a totes les targetes de la fila, encara que la descripció sigui curta.

---

## Pàgina 2: `carnivors.html` — CSS Grid

- Mostra els dinosaures carnívors, amb les mateixes targetes que a la pàgina 1.
- Les targetes s'han de distribuir amb **CSS Grid**.
- En un **mòbil** (menys de 768px d'amplada) s'han de veure en **una columna**.
- En un **escriptori** (768px o més) s'han de veure en **quatre columnes**.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

### Estructura

1. Les dues pàgines són documents HTML5 complets i correctes, preparats per veure's bé en dispositius mòbils.
2. Hi ha un únic fitxer `styles.css`, compartit per les dues pàgines, sense CSS inline ni `<style>` i sense JavaScript.

### Elements comuns

3. Les dues pàgines tenen un menú de navegació amb els enllaços que porten d'una pàgina a l'altra.
4. El peu de pàgina és correcte a les dues pàgines: text "Exercici RA2 - Dinosaures", nom i any.

### Pàgina `herbivors.html`

5. Es mostren els 4 herbívors, amb nom, lloc, imatge, descripció, longitud i període correctes.
6. Les targetes es distribueixen amb Flexbox: en mòbil una sota l'altra i en escriptori diverses per fila.
7. A la part de dalt de cada targeta, el nom queda a l'esquerra i l'etiqueta a la dreta, a la mateixa línia i centrats verticalment.
8. Les targetes d'una mateixa fila tenen la mateixa alçada, i la franja del període queda a la part de baix de totes les targetes, alineada entre elles.

### Pàgina `carnivors.html`

9. Es mostren els 4 carnívors, amb el mateix contingut i maquetació de targeta que a la pàgina 1.
10. Les targetes es distribueixen amb CSS Grid: una columna en mòbil i quatre en escriptori.

---

## Nota important

- Les dades copiades han de coincidir amb `dinosaures.json`.
- No es permet JavaScript.

---

## Pistes

- Quan els elements d'una fila de Flexbox no tenen alçada fixa, s'estiren fins a la de l'element més alt; l'interior de cada targeta pot ser, al seu torn, un contenidor flex.
- Dins d'una targeta en columna, un dels blocs pot agafar l'espai sobrant i empènyer els següents cap avall.
- La capçalera de la targeta (nom i etiqueta) és una fila: pensa en la propietat que reparteix els elements als extrems.
