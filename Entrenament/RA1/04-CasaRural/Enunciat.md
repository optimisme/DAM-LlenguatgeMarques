# Exercici 04 — Web de tres pàgines HTML enllaçades (Casa rural)

## Context

Aquest exercici serveix per practicar el **RA1: Reconeix les característiques de llenguatges de marques analitzant i interpretant fragments de codi**.

Aquest exercici practica continguts de **HTML** treballats a la carpeta `02-Web`, especialment:

- creació de noves pàgines HTML
- enllaços interns, externs i de correu o telèfon
- imatges amb text alternatiu
- llistes ordenades i desordenades

Se't proporciona un fitxer `index.html` inicial, que té alguns errors, i la imatge `casa.svg`. Has de corregir `index.html` i crear dues pàgines noves: `habitacions.html` i `contacte.html`.

---

## Objectiu

Has de construir una petita web de la **casa rural Cal Boscater** formada per **tres pàgines HTML enllaçades entre si**.

Cal treballar únicament amb HTML.

- ❌ CSS
- ❌ JavaScript

---

## Estructura del projecte

```text
Entrenament/RA1/04-CasaRural/
├── Enunciat.md
├── assets
│   ├── resultat-contacte.png
│   ├── resultat-habitacions.png
│   └── resultat-index.png
└── web
    ├── casa.svg
    ├── contacte.html
    ├── habitacions.html
    └── index.html
```

Has de crear: `habitacions.html`, `contacte.html`.

---

## Resultat esperat

Així s'ha de veure la pàgina un cop acabat l'exercici (la captura és a la carpeta `assets`, al costat d'aquest enunciat; no forma part de la web):

![Resultat esperat](assets/resultat-contacte.png)

![Resultat esperat](assets/resultat-habitacions.png)

![Resultat esperat](assets/resultat-index.png)

---

## Comprovacions

El resultat final ha de complir **tots** aquests punts:

1. A `index.html`, el títol principal (`h1`) ha de ser exactament **"Casa rural Cal Boscater"** i la imatge `casa.svg` ha de tenir el text alternatiu (`alt`) **"Façana de la casa rural"**.
2. A `index.html`, dins del menú (`nav`), hi ha d'haver dos enllaços funcionals: **"Habitacions"** cap a `habitacions.html` i **"Contacte"** cap a `contacte.html`.
3. A `index.html`, dins del menú, hi ha d'haver un enllaç extern amb el text **"Rutes pel bosc"** cap a `https://www.example.org/rutes`, que s'obri en una pestanya nova.
4. S'ha de crear **`habitacions.html`** com a document HTML5 correcte, amb el títol de pestanya **"Habitacions - Cal Boscater"**, un `h1` amb el text **"Habitacions"**, una **llista ordenada** amb exactament 3 elements (`Habitació del Bosc`, `Habitació del Riu` i `Suite de la Muntanya`, en aquest ordre) i un enllaç de tornada a `index.html` amb el text **"Tornar a l'inici"**.
5. S'ha de crear **`contacte.html`** com a document HTML5 correcte, amb el títol de pestanya **"Contacte - Cal Boscater"**, un `h1` amb el text **"Contacte"**, una **llista no ordenada** de 2 elements (un enllaç de correu a `reserves@calboscater.cat` amb `mailto:` i un enllaç de telèfon al `973123456` amb `tel:`) i un enllaç de tornada a `index.html` amb el text **"Tornar a l'inici"**.
