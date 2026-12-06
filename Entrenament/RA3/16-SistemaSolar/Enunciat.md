# Exercici 16 — Òrbites "El sistema solar" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- controls de formulari ocults (`checkbox`) i `<label>`
- pseudo-classes d'estat (`:has(:checked)`)
- `@keyframes` amb rotació (`transform: rotate()`)
- `animation-play-state` i `animation-direction`

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb l'espai, el Sol i els planetes ja dibuixats (les imatges SVG són a `web/assets/`):

```text
Entrenament/RA3/16-SistemaSolar/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
└── web
    ├── assets
    │   ├── fons.svg
    │   ├── mart.svg
    │   ├── mercuri.svg
    │   ├── sol.svg
    │   └── terra.svg
    ├── index.html
    └── styles.css
```

Si obres `index.html` veuràs un espai estelat amb el **Sol** al centre, tres òrbites dibuixades amb línia discontínua i els tres planetes (**Mercuri**, la **Terra** i **Mart**) aturats a la part de dalt de la seva òrbita, com si fossin les «12 en punt». A sobre hi ha quatre botons que **no fan res**. Les imatges (fons, Sol i planetes) són a la carpeta `web/assets/`.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Fer que els planetes **girin al voltant del Sol** seguint la seva òrbita, cadascun amb la seva velocitat, que es pugui **aturar i reactivar** cada planeta per separat i que un botó permeti **invertir el sentit** del gir.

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

1. Els quatre botons són **interruptors independents**. En obrir la pàgina han d'estar actius els **tres planetes** i **no** el «Sentit invers». Un botó actiu té el fons **`#4338ca`** i el text **blanc**. A la pàgina no s'ha de veure cap control de formulari.
2. Cada planeta actiu **gira al voltant del Sol seguint la seva òrbita dibuixada**, a **velocitat constant** i de manera **contínua** (sense aturar-se mai).
3. Una volta completa dura **4 s** (Mercuri), **8 s** (Terra) i **12 s** (Mart).
4. En desactivar un planeta **s'atura on és** i, en tornar-lo a activar, **continua des d'allà** (no torna al punt de sortida). Cada planeta és independent dels altres.
5. Mentre «↺ Sentit invers» està actiu, **tots** els planetes giren en sentit contrari, és a dir, **cap a l'esquerra** (antihorari).

| Planeta | Diàmetre de l'òrbita | Durada d'una volta |
|---------|----------------------|--------------------|
| Mercuri | 180px | 4 s |
| Terra | 300px | 8 s |
| Mart | 420px | 12 s |

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

☿  🌍  🔴  ↺

Tots ja són a `index.html`: no n'has d'afegir cap de nou.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] En obrir la pàgina els tres planetes es mouen, el «Sentit invers» està apagat i els botons actius són d'un blau violeta (`#4338ca`).
- [ ] Els planetes segueixen les línies de les òrbites sense desviar-s'hi, a velocitat constant.
- [ ] Mercuri triga 4 s, la Terra 8 s i Mart 12 s a fer una volta.
- [ ] Si desactivo un planeta es queda quiet on és i, en activar-lo, continua des d'allà sense saltar.
- [ ] Amb «Sentit invers» tots giren cap a l'esquerra; en desactivar-lo, tornen a girar cap a la dreta.

---

## Pistes

- Mira als apunts d'Interactivitat CSS com es relaciona un interruptor ocult amb un element d'una altra part de la pàgina (`body:has(...)`).
- No facis girar el planeta: fes girar tota l'**òrbita** (el contenidor, amb `transform: rotate()`) al voltant del seu centre; el planeta, que ja és sobre la línia, l'acompanya.
- Als apunts d'Animacions CSS, `animation-play-state` permet **pausar** i reprendre una animació sense que torni a l'inici. Ho perdries si traguessis l'animació amb `animation: none`.
- Per al sentit invers mira `animation-direction`. I recorda que la propietat abreujada `animation` reinicia totes les altres propietats d'animació: posa la durada de cada òrbita **després**.
