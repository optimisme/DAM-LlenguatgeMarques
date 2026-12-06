# Exercici 12 — Scroll "La ruta dels llacs" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- `@keyframes`
- `animation-timeline` (`view()` i `scroll()`)
- `animation-range`
- `@supports` per a un avís de navegador no compatible

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb sis etapes i un estil complet:

```text
Entrenament/RA3/12-ScrollRuta/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
└── web
    ├── index.html
    └── styles.css
```

Si obres `index.html` veuràs una portada i, en baixar, sis targetes blanques amb les etapes d'una ruta de muntanya, una línia verda fixa a l'esquerra ja completa i un avís groc a la part de baix. De moment les targetes **són sempre visibles** i res no es mou.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Fer que cada etapa **aparegui per un costat** quan entra a la finestra del navegador i que la línia verda creixi seguint el desplaçament de la pàgina, tot amb animacions lligades al scroll i sense JavaScript.

Només has de modificar `styles.css`: el fitxer `index.html` **no** s'ha de tocar (no hi pots afegir classes). No cal canviar els estils que ja hi ha: només has d'**afegir** el que falta.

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

1. Cada `.etapa` ha de passar de **transparent a opaca** amb un **desplaçament horitzontal**, lligat a la **seva pròpia entrada** a la finestra (`view()`), no al temps ni a tota la pàgina.
2. Les etapes **senars** (1, 3, 5) han d'entrar per l'**esquerra** i les **parelles** (2, 4, 6) per la **dreta**, sense afegir classes a l'HTML.
3. L'efecte ha de **començar** quan l'etapa comença a entrar a la finestra i ha d'estar **complet** quan n'ha recorregut el **40%** (`animation-range`).
4. La línia verda `.linia` ha de **créixer de dalt a baix** (escala vertical) seguint el scroll de **tota la pàgina** (`scroll()`).
5. L'avís `.avis` només s'ha de veure en navegadors **sense suport** d'`animation-timeline`; en aquests, les etapes han de continuar **visibles**.

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

🏠  🌲  🌉  🏞️  ⛰️  🚩

Tots ja són a `index.html`: no n'has d'afegir cap de nou.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] Cada etapa apareix just quan entra per la part de baix de la finestra, i no abans.
- [ ] Les etapes 1, 3 i 5 vénen de l'esquerra i les 2, 4 i 6 de la dreta.
- [ ] Quan una etapa ha pujat una mica per la finestra ja està del tot visible i al seu lloc.
- [ ] La línia verda creix de dalt a baix mentre faig scroll.
- [ ] No veig l'avís al meu navegador, i sé que sense suport les etapes no quedarien amagades.

---

## Pistes

- Repassa l'apartat «Animacions i Scroll» dels apunts d'Animacions CSS i l'exemple 04: `animation-timeline: view()` lliga l'animació a l'entrada de cada element.
- `animation-timeline` s'ha d'escriure **després** de la drecera `animation`, perquè aquesta la reinicia. Aquestes animacions són `linear` i **no** porten durada.
- `animation-range` permet indicar on comença i on acaba l'efecte (`entry`, `cover`). Per distingir senars i parelles, pensa en `:nth-child(even)` i en canviar només `animation-name`.
- Posa l'animació dins la regla normal de `.etapa` (no dins `@supports`): així, si el navegador no la suporta, les etapes es veuen igualment.
