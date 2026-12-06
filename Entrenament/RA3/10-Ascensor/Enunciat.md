# Exercici 10 — Moviment "L'ascensor" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- controls de formulari ocults (`radio`) i `<label>`
- pseudo-classes d'estat (`:has(:checked)`)
- transicions CSS (`transition`, funcions de temps)
- `@keyframes` amb animació infinita

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb l'edifici i el tauler ja dibuixats i les imatges (a `web/assets/`):

```text
Entrenament/RA3/10-Ascensor/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
└── web
    ├── index.html
    ├── styles.css
    └── assets
        ├── fons.svg
        └── cabina.svg
```

Si obres `index.html` veuràs un edifici de quatre plantes (la imatge `assets/fons.svg`, amb el pou de l'ascensor) amb la cabina (`assets/cabina.svg`) de l'ascensor a la planta 0, i al costat un tauler amb una pantalla que mostra tots els números junts («3210») i quatre botons que **no fan res**.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Fer que l'ascensor **funcioni**: en triar una planta al tauler, la cabina hi puja o baixa amb un moviment suau, la pantalla mostra el número de la planta i la llum d'aquella planta parpelleja.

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

1. Els quatre botons de planta són clicables i **només n'hi pot haver un de seleccionat**; en obrir la pàgina ha de ser la **planta 0**. El botó seleccionat té el fons **`#facc15`** i el text **`#1f2937`**. A la pàgina no s'ha de veure cap control de formulari.
2. La cabina es col·loca a la planta seleccionada (vegeu la taula).
3. El moviment és **progressiu**, dura entre **1 i 2 segons**, té **inici i final suaus** i parteix d'on sigui que estigui la cabina (també entre dues plantes qualssevol).
4. La pantalla mostra **només el número** de la planta seleccionada.
5. La llum de la planta seleccionada **parpelleja** de manera contínua (`@keyframes` infinit que canviï **almenys 2 propietats**); les llums de les altres plantes es mantenen apagades (grises).

| Planta | `top` de la cabina |
|--------|--------------------|
| 0 | 305px |
| 1 | 205px |
| 2 | 105px |
| 3 | 5px |

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] Només hi ha una planta seleccionada, començo a la 0 i el botó actiu és groc amb text fosc.
- [ ] La cabina arriba a la planta correcta cada vegada.
- [ ] El viatge dura entre 1 i 2 segons i comença i acaba suaument.
- [ ] La pantalla mostra una sola xifra, la de la planta triada.
- [ ] Només parpelleja la llum de la planta triada, canviant color i resplendor.

---

## Pistes

- Mira als apunts d'Interactivitat CSS com es relaciona un `radio` ocult amb un element que és en una altra part de l'escena (`:has`).
- Una `transition` posada a l'estat base de la cabina fa que es mogui suaument des d'on estigui cap a on toqui; mira `ease-in-out`.
- Per mostrar només un número, amaga'ls tots i torna a mostrar el que correspon a la planta seleccionada.
- Als apunts d'Animacions CSS, `alternate` i `infinite` serveixen per fer anar i tornar un parpelleig; pots animar `background` i `box-shadow` alhora.
