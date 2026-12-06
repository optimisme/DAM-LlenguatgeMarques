# Exercici 13 — Finestra modal "Reserva de pista" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- controls de formulari ocults (casella de selecció)
- etiquetes `label` amb l'atribut `for` per tancar la finestra
- selectors i pseudo-classes d'estat (`:has()` i `:checked`)
- `position: fixed`, `z-index` i animacions CSS

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb la finestra modal ja dissenyada:

```text
Entrenament/RA3/13-FinestraModal/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
└── web
    ├── index.html
    └── styles.css
```

Si obres `index.html` veuràs la pàgina d'un club de tennis amb diverses seccions i un botó **Reserva una pista** que **no fa res**. Damunt de la pàgina hi ha, **sempre visibles**, un fons fosc i una finestra de reserva amb una creu (✕), una llista de franges horàries i dos botons (**Cancel·la** i **D'acord**).

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Convertir la finestra en una **finestra modal**: està amagada, s'obre en prémer el botó **Reserva una pista**, es mostra al centre amb una aparició suau i es pot tancar de tres maneres. Mentre és oberta, la pàgina de darrere queda quieta.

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

---

## Requisits

1. El botó **Reserva una pista** obre la finestra modal. En carregar la pàgina la finestra és **tancada**. No ha de veure's cap control de formulari.
2. Amb la finestra tancada **no es veu ni el fons fosc ni el diàleg**, i no bloquegen la pàgina (es poden fer servir l'scroll i els enllaços). Quan és oberta, el diàleg es veu **centrat** a la finestra del navegador i **per sobre de tot**.
3. El diàleg apareix de manera **progressiva** (animant més d'una propietat, amb una durada entre **0,2 s i 0,5 s**).
4. La finestra es tanca amb la creu **✕**, amb els botons **Cancel·la** i **D'acord**, o fent clic al **fons fosc**. Fer clic al text del diàleg **no** la tanca.
5. Mentre la finestra és oberta, la **pàgina de darrere no es pot desplaçar**; en tancar-la, torna a poder-se desplaçar.

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

✕

Tots ja són a `index.html`: no n'has d'afegir cap de nou.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] En obrir la pàgina no es veu la finestra ni cap casella de formulari, i el botó la fa aparèixer.
- [ ] Amb la finestra tancada puc fer scroll i clicar els enllaços; oberta, el diàleg és al centre i per sobre de tot.
- [ ] El diàleg apareix amb una animació suau, no de cop.
- [ ] Puc tancar la finestra amb ✕, amb «Cancel·la», amb «D'acord» i clicant el fons, però no clicant el text del diàleg.
- [ ] Amb la finestra oberta la rodeta del ratolí no mou la pàgina de darrere.

---

## Pistes

- Mira els apunts d'Interactivitat CSS: un `label` pot contenir un control ocult i, amb l'atribut `for`, també pot activar-lo des d'un altre lloc del document (la creu, el botó i el fons).
- El control ocult és dins del botó, però la finestra és en una altra part del document: el selector d'estat pot partir de `body`, com a `body:has(#id:checked) ...`.
- Mira els apunts d'Animacions CSS: una animació s'executa cada cop que l'element passa de `display: none` a visible.
- Per bloquejar el desplaçament de la pàgina, pensa en la propietat `overflow` i en quin element la pots posar segons l'estat del control.
