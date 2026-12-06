# Exercici 03 — Targetes "Llegeix més" de les notícies de l'institut (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- controls de formulari ocults (caselles de selecció)
- selectors i pseudo-classes d'estat (`:has()` i `:checked`)
- animacions CSS

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb una notícia d'exemple, i un fitxer amb les dades:

```text
Entrenament/RA3/03-LlegeixMes/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
├── noticies.json
└── web
    ├── index.html
    └── styles.css
```

Si obres `index.html` veuràs una sola notícia, **Jornada de portes obertes**, amb el detall visible i, al botó, els dos textos («Llegeix més ▾» i «Llegeix menys ▴») un al costat de l'altre. El botó **no fa res**.

El fitxer `noticies.json` conté les tres notícies. **NO** s'ha de llegir automàticament: les dades s'han de **copiar manualment** a l'HTML, seguint la notícia d'exemple.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Convertir cada notícia en una **targeta desplegable**: per defecte només es veu el resum i, en fer clic al botó, apareix el detall de la notícia. Cada targeta funciona de manera independent.

Pots modificar `index.html` i `styles.css`. No cal canviar els estils que ja hi ha: només has d'**afegir** el que falta.

### Resultat esperat

![Resultat esperat](assets/resultat.png)

🎬 Vídeo del funcionament: [assets/resultat.mp4](assets/resultat.mp4)

<video src="assets/resultat.mp4" controls muted loop width="640"></video>

---

## Restriccions obligatòries

- ✅ HTML5 + CSS3
- ✅ CSS al fitxer extern `styles.css`
- ❌ JavaScript
- ❌ frameworks CSS
- ❌ CSS inline
- ❌ lectura automàtica del JSON

---

## Requisits

1. Cada botó és clicable i **independent** dels altres (poden haver-hi diverses notícies obertes, i un segon clic la plega). En carregar la pàgina **només la segona** notícia està desplegada. No ha de veure's cap control de formulari.
2. Hi ha **3 notícies** amb les dades de `noticies.json` i la mateixa estructura que l'exemple.
3. El detall només es veu **mentre la notícia està desplegada** i apareix de manera **progressiva** (animant més d'una propietat, amb una durada entre **0,3 s i 1 s**).
4. El botó mostra **«Llegeix més ▾»** quan la notícia està plegada i **«Llegeix menys ▴»** quan està desplegada (els dos textos continuen a l'HTML i el CSS només en mostra un).
5. Una notícia desplegada té la vora esquerra del color **`#be185d`**.

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

▾  ▴

Tots ja són a `index.html`: no n'has d'afegir cap de nou.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] En obrir la pàgina només la segona notícia mostra el detall, i es poden obrir i tancar per separat.
- [ ] Hi ha tres notícies amb el text del JSON.
- [ ] El detall apareix amb una animació suau i només a les notícies desplegades.
- [ ] Cada botó mostra només un dels dos textos, segons l'estat de la notícia.
- [ ] Les notícies desplegades tenen la vora esquerra rosa `#be185d`.

---

## Pistes

- Mira els apunts d'Interactivitat CSS: una **casella de selecció** (`checkbox`) guarda un estat independent per a cada targeta, a diferència d'un grup de radios.
- El control ocult pot anar dins del `label` del botó i, des de l'`article`, `:has(:checked)` et deixa estilar el detall i la vora.
- Per canviar el text del botó, la regla pot partir del propi botó: `:has(:checked)` serveix també a escala petita.
- Mira els apunts d'Animacions CSS: una animació s'executa cada cop que l'element passa de `display: none` a visible.
