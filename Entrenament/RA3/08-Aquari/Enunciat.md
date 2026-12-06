# Exercici 08 — Escena "L'aquari" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- controls de formulari ocults (`checkbox`) i `<label>`
- pseudo-classes d'estat (`:has(:checked)`)
- transicions CSS de diverses propietats
- `@keyframes` i animacions infinites

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb l'aquari ja dibuixat i les imatges dels animals (a `web/assets/`):

```text
Entrenament/RA3/08-Aquari/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
└── web
    ├── index.html
    ├── styles.css
    └── assets
        ├── fons.svg
        ├── peix.svg
        ├── pop.svg
        ├── cranc.svg
        └── globus.svg
```

Si obres `index.html` veuràs quatre botons (Peix, Pop, Cranc i Peix globus) que **no fan res** i un aquari amb la imatge de fons (`assets/fons.svg`: aigua, sorra, una roca i una alga). Els quatre animals són imatges (`<img>`) a l'HTML però estan **amuntegats a l'angle superior esquerre**, perquè encara no tenen posició.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Convertir l'escena en un aquari interactiu: cada botó **mostra o amaga** un animal en la seva zona, amb una aparició i una desaparició suaus, i alguns animals es mouen contínuament mentre són visibles.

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

1. Els quatre botons són **interruptors independents**. En obrir la pàgina han d'estar actius el **Peix** i el **Cranc**. Un botó actiu té el fons **`#0369a1`** i el text **blanc**. A la pàgina no s'ha de veure cap control de formulari.
2. Cada animal ha d'estar situat a la seva zona de l'aquari (vegeu la taula).
3. Un animal només es veu mentre el seu botó està actiu.
4. Tant l'aparició com la desaparició han de ser **progressives**, animant **almenys 3 propietats** a la vegada, en un temps d'entre **0,3 i 1 segon** (per això no serveix `display: none`).
5. Mentre és visible, el **peix** neda d'un costat a l'altre i el **peix globus** flota amunt i avall, de manera **contínua** (`@keyframes` infinit). Els animals amagats no han de tenir cap animació en marxa.

| Animal | `left` | `top` | Zona |
|--------|--------|-------|------|
| Peix | 180px | 130px | aigua oberta, al centre-esquerra |
| Pop | 470px | 215px | sobre la roca |
| Cranc | 120px | 320px | a la sorra |
| Peix globus | 480px | 40px | a dalt a la dreta |

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

🐠  🐙  🦀  🐡

Tots ja són a `index.html`: no n'has d'afegir cap de nou.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] Puc activar i desactivar cada animal per separat; comencen actius el peix i el cranc, i el botó actiu és blau.
- [ ] Cada animal és al lloc que indica la taula.
- [ ] Si el botó està apagat, l'animal no es veu.
- [ ] En aparèixer i desaparèixer, l'animal canvia com a mínim tres propietats de manera suau.
- [ ] El peix i el peix globus es mouen sense parar mentre són visibles.

---

## Pistes

- Mira als apunts d'Interactivitat CSS com es relaciona un interruptor ocult amb un element d'una altra part de la pàgina (`:has`).
- Amb `display: none` no es pot fer una transició. Pensa en `opacity`, `transform` i `filter`: es poden animar i amagen l'element igualment.
- El moviment continu s'ha de posar a l'element **intern** (`.cos`), perquè no es barregi amb la transformació de l'animal.
- Als apunts d'Animacions CSS, mira `alternate` i `infinite` per fer anar i tornar.
