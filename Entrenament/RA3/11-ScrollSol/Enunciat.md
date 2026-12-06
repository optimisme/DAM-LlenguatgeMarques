# Exercici 11 — Scroll "El viatge del sol" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- `@keyframes`
- `animation-timeline: scroll()`
- `@supports` per a un avís de navegador no compatible

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb tot el contingut de la pàgina i un estil complet:

```text
Entrenament/RA3/11-ScrollSol/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
└── web
    ├── index.html
    └── styles.css
```

Si obres `index.html` veuràs una pàgina llarga amb quatre moments del dia (Matí, Migdia, Tarda i Nit), un cel blau, un sol a l'esquerra, una barra vermella a dalt de tot ja completa i un avís groc a la part de baix. De moment **res no es mou** quan fas scroll.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Lligar tres elements de la pàgina al **desplaçament vertical** (scroll) perquè, a mesura que baixes, la barra de progrés creixi, el sol faci el seu recorregut pel cel i el color del cel canviï de dia a nit.

Només has de modificar `styles.css`: el fitxer `index.html` **no** s'ha de tocar. No cal canviar els estils que ja hi ha: només has d'**afegir** el que falta.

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

1. La barra vermella `.progres` ha de **créixer de 0 fins a l'amplada completa** seguint el desplaçament de la pàgina. L'animació ha de modificar `transform` (escala horitzontal), **no** `width`.
2. El sol `.sol` ha de recórrer **tres punts** segons el scroll: a l'inici `left: 5%` i `top: 60%`; al mig `left: 45%` i `top: 10%`; al final `left: 85%` i `top: 60%`.
3. El color del cel `.cel` ha de canviar amb el scroll: **`#87ceeb`** a l'inici, **`#f59e0b`** a la meitat i **`#1e1b4b`** al final.
4. Res no ha de dependre del temps: si deixes de fer scroll tot s'atura, en pujar es desfà, a dalt de tot es veu l'estat inicial i a baix de tot l'estat final.
5. L'avís `.avis` només s'ha de veure en navegadors que **no** suporten `animation-timeline: scroll()`; en un navegador compatible no s'ha de veure.

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

☀️

Tots ja són a `index.html`: no n'has d'afegir cap de nou.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] La barra vermella creix mentre baixes i es manté buida a dalt de tot.
- [ ] El sol surt de l'esquerra, passa pel punt més alt a mitja pàgina i acaba a la dreta.
- [ ] El cel passa de blau a taronja i d'aquí a blau nit.
- [ ] Si aturo el scroll tot s'atura, i si torno amunt tot es desfà.
- [ ] No veig l'avís groc al meu navegador.

---

## Pistes

- Mira l'apartat «Animacions i Scroll» dels apunts d'Animacions CSS: `animation-timeline: scroll()` fa que l'animació avanci amb el desplaçament de la pàgina.
- `animation-timeline` s'ha d'escriure **després** de la drecera `animation`, perquè aquesta la reinicia. Aquestes animacions són `linear` i **no** porten durada.
- Per fer que l'animació es quedi en l'estat inicial i final fora del recorregut, pensa en el valor `both` de `animation-fill-mode`.
- Per a l'avís, combina una regla que l'amagui amb `@supports not (...)` que el torni a mostrar.
