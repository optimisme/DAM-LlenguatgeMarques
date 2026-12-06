# Exercici 09 — Recorregut "L'abella i les flors" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- controls de formulari ocults (`radio`) i `<label>`
- pseudo-classes d'estat (`:has(:checked)`)
- `@keyframes` amb parades intermèdies
- diverses animacions simultànies sobre elements imbricats

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb el jardí ja dibuixat i totes les imatges (a `web/assets/`):

```text
Entrenament/RA3/09-Abella/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
└── web
    ├── index.html
    ├── styles.css
    └── assets
        ├── fons.svg
        ├── rusc.svg
        ├── girassol.svg
        ├── tulipa.svg
        ├── margarida.svg
        ├── rosa.svg
        └── abella.svg
```

Si obres `index.html` veuràs un jardí (la imatge `assets/fons.svg`) amb un rusc i quatre flors, una abella aturada sobre el rusc i tres botons de velocitat (Aturada, Lenta i Ràpida) que **no fan res**.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Fer que l'abella **volti per les flors** i torni al rusc, amb una velocitat que es pugui triar amb els botons, parant-se un moment a cada flor i fent un petit balanceig mentre vola.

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

1. Els tres botons de velocitat són clicables i **només n'hi pot haver un de seleccionat**; en obrir la pàgina ha de ser **Aturada**. El botó seleccionat té el fons **`#a16207`** i el text **blanc**. A la pàgina no s'ha de veure cap control de formulari.
2. L'abella vola **rusc → A → B → C → D → rusc** (vegeu la taula), de manera **cíclica**.
3. A cada flor l'abella s'ha de **quedar quieta un moment** abans de continuar.
4. A **Lenta** una volta dura **12 s** i a **Ràpida** dura **4 s**. A **Aturada** l'abella és sobre el rusc i no hi ha cap animació en marxa.
5. Mentre vola, l'abella també fa un **balanceig continu** (una segona animació sobre l'element interior `.cos`, infinita). Quan està aturada no es balanceja.

| Lloc | `left` | `top` |
|------|--------|-------|
| Rusc (inici) | 30px | 300px |
| Flor A | 150px | 90px |
| Flor B | 300px | 220px |
| Flor C | 440px | 70px |
| Flor D | 560px | 240px |

Són les posicions de l'abella (`.abella`); les flors ja hi són just a sota (cada flor és una imatge).

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

⏹  🐢  ⚡

Tots ja són a `index.html`: no n'has d'afegir cap de nou.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] Només un botó de velocitat està actiu, començo amb Aturada i el botó seleccionat és de color `#a16207`.
- [ ] L'abella passa per les quatre flors en ordre i torna al rusc.
- [ ] S'atura una estona a cada flor abans de continuar.
- [ ] Una volta dura 12 s a Lenta i 4 s a Ràpida; en Aturada no es mou.
- [ ] L'abella es balanceja només mentre vola.

---

## Pistes

- Mira als apunts d'Interactivitat CSS com es fa un grup de botons exclusius (`radio`) i com es llegeix quin està marcat amb `:has`.
- Per fer una parada, repeteix la mateixa posició en dos percentatges consecutius del `@keyframes`.
- La mateixa animació amb duracions diferents serveix per a les dues velocitats: només canvia el temps.
- Si tot el moviment va a `.abella`, el balanceig ha d'anar a un element interior diferent, perquè dues animacions no poden compartir element si canvien la mateixa propietat.
