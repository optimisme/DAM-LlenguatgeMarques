# Exercici 04 — Menú lateral "Refugi de la Vall" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- controls de formulari ocults (casella de selecció)
- selectors i pseudo-classes d'estat (`:has()` i `:checked`)
- transformacions i transicions CSS
- `position`, `z-index` i `visibility`

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**:

```text
Entrenament/RA3/04-MenuLateral/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
└── web
    ├── index.html
    └── styles.css
```

Si obres `index.html` veuràs una capçalera amb el títol i un botó **☰ Menú** que **no fa res**. El menú lateral i la cortina fosca són **sempre visibles**, i tapen el contingut de la pàgina (tres seccions sobre el refugi).

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Convertir la pàgina en una web amb **menú lateral lliscant**: el menú està amagat a l'esquerra i s'obre en prémer el botó, enfosquint el contingut. Es tanca amb la cortina o amb el botó **✕ Tancar**.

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

1. El botó **☰ Menú** obre i tanca el menú lateral. En carregar la pàgina el menú és **tancat**. No ha de veure's cap control de formulari.
2. Amb el menú tancat, aquest és **completament fora de la finestra**, per l'esquerra; obert, es veu. El canvi és un **lliscament progressiu** amb una durada entre **0,3 s i 1 s**.
3. La cortina fosca només es veu **mentre el menú és obert**, i apareix i desapareix de manera **progressiva**. Mentre és amagada **no pot bloquejar els clics** sobre la pàgina.
4. Fer clic a la **cortina** o a **✕ Tancar** tanca el menú.
5. Mentre el menú és obert, el botó **☰ Menú** té el fons **`#b91c1c`**.

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Emojis i símbols

La pàgina acabada fa servir aquests emojis i símbols (els pots copiar d'aquí):

☰  ✕

Tots ja són a `index.html`: no n'has d'afegir cap de nou.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] En obrir la pàgina només es veu la capçalera i el contingut, sense menú ni cortina.
- [ ] El menú entra i surt de l'esquerra amb un moviment suau i, tancat, no se'n veu cap vora.
- [ ] La cortina s'enfosqueix i s'aclareix suaument, i amb el menú tancat puc clicar els enllaços de la pàgina.
- [ ] El menú es tanca amb un clic a la cortina i també amb «✕ Tancar».
- [ ] El botó es posa vermell `#b91c1c` mentre el menú és obert.

---

## Pistes

- Mira els apunts d'Interactivitat CSS: un `label` amb `for` pot activar un control ocult des de qualsevol lloc, també des de la cortina i el botó de tancar.
- Per amagar el menú sense `display: none` (que no es pot animar), mira la propietat `transform` amb `translateX()` i el percentatge que tens a disposició.
- Mira els apunts d'Animacions CSS: les transicions poden animar `opacity` i `visibility` alhora. Una cortina només amb `opacity: 0` encara bloqueja els clics.
- Com que el control ocult és dins de la capçalera, el selector d'estat pot partir de `body`.
