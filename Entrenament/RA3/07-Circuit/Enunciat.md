# Exercici 07 — Recorregut "El circuit rectangular" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- control de formulari ocult (`checkbox`) i `<label>`
- pseudo-classes d'estat (`:has(:checked)`)
- `@keyframes` amb moviment i rotació
- `animation-play-state`

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb el circuit i el cotxe ja col·locats (les imatges són a `web/assets/`):

```text
Entrenament/RA3/07-Circuit/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
└── web
    ├── index.html
    ├── styles.css
    └── assets
        ├── fons.svg
        └── cotxe.svg
```

Si obres `index.html` veuràs un circuit rectangular amb quatre cantonades marcades (A, B, C i D), un cotxe (la imatge `assets/cotxe.svg`, vist des de dalt) aturat a la cantonada **A** i mirant cap a la dreta i, a la part superior, un botó que **no fa res** i que mostra els dos textos alhora.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Fer que el cotxe **recorri el circuit** (A → B → C → D → A) amb una animació que es pugui **engegar i aturar** amb el botó, i que en cada tram el cotxe miri cap a la direcció en què avança.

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

1. A la part superior hi ha un **botó d'engegar/aturar** que en obrir la pàgina està **desactivat**. Quan està desactivat mostra **«▶ Engega»** i quan està activat mostra **«⏸ Atura»** (els dos textos ja són a l'HTML; amb CSS només se'n veu un). A la pàgina no s'ha de veure cap control de formulari.
2. El cotxe segueix el rectangle **A → B → C → D → A** (vegeu la taula) amb **trams rectes** i **cantonades en angle viu**, de manera **cíclica**. Una volta dura **8 s** i el cotxe va a **velocitat constant**.
3. A cada tram el cotxe ha de **mirar cap a la direcció del moviment**; els girs es fan **a les cantonades**.
4. L'animació només avança mentre el botó està activat. En desactivar-lo, el cotxe **es queda on és** (no torna a l'A).
5. Mentre el botó està activat té el fons de color **`#15803d`**.

| Cantonada | `left` | `top` | Orientació del tram que hi comença |
|-----------|--------|-------|------------------------------------|
| A | 40px | 40px | 0° (cap a la dreta) |
| B | 500px | 40px | 90° (cap avall) |
| C | 500px | 300px | 180° (cap a l'esquerra) |
| D | 40px | 300px | 270° (cap amunt) |

Al final de la volta el cotxe torna a l'**A** (360°).

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

▶  ⏸

Tots ja són a `index.html`: no n'has d'afegir cap de nou.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] El botó comença desactivat, canvia de text i no es veu cap casella.
- [ ] El cotxe fa A, B, C, D i torna a A, amb cantonades vives i una volta de 8 s.
- [ ] El cotxe sempre mira cap on va, també després de cada cantonada.
- [ ] En aturar-lo es queda parat i en reactivar-lo continua des d'allà.
- [ ] El botó és verd (`#15803d`) quan l'animació corre.

---

## Pistes

- Mira als apunts d'Animacions CSS la propietat `animation-play-state`: permet tenir l'animació definida però **en pausa**.
- Cada cantonada necessita **dos** fotogrames amb la mateixa posició: un amb l'orientació antiga i un altre amb la nova (queden molt a prop en el temps).
- Pots animar `left`, `top` i `transform: rotate()` al mateix `@keyframes`. Per a la velocitat constant, usa `linear`.
- Una animació amb `infinite` es repeteix sola; no cal cap altre mecanisme per fer-la cíclica.
