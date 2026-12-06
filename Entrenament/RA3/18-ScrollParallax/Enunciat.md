# Exercici 18 — Scroll "Paral·laxi a la muntanya" (HTML + CSS, sense JavaScript)

## Context

Aquest exercici serveix per practicar el **RA3: Accedeix i manipula documents web utilitzant llenguatges de guions de client**.

La manipulació del document s'ha de fer **sense JavaScript**, utilitzant únicament **HTML i CSS**, mitjançant:

- `@keyframes`, també amb fases (`entry` i `exit`)
- `animation-timeline` (`scroll()` i `view()`)
- `animation-range`
- `@supports` per a un avís de navegador no compatible

---

## Punt de partida

Se't proporciona la pàgina **ja maquetada**, amb tot el contingut de la pàgina, un estil complet i les imatges a la carpeta `web/assets/`:

```text
Entrenament/RA3/18-ScrollParallax/
├── assets
│   ├── resultat.mp4
│   └── resultat.png
└── web
    ├── index.html
    ├── styles.css
    └── assets
        ├── cel.svg
        ├── lluny.svg
        ├── prop.svg
        ├── sol.svg
        └── foto-*.svg
```

Si obres `index.html` veuràs una portada a pantalla completa amb un cel, un sol i dues capes de muntanyes, amb el títol «La vall dels llacs» al mig; en baixar apareix una galeria de cinc fotos de paisatge en targetes blanques. Les imatges ja són a `web/assets/`. De moment, en fer scroll, **les capes de la portada no es mouen entre elles** i les fotos **són sempre visibles**.

A la carpeta `assets` (al costat d'aquest enunciat) hi tens una captura i un vídeo de com ha de quedar la pàgina un cop resolta. No formen part de la web: són només de consulta.

---

## Objectiu

Crear un efecte de **paral·laxi**: perquè el sol i les muntanyes baixin a velocitats diferents mentre s'allunya la portada, i que cada foto **aparegui** amb una entrada suau i **s'esvaeixi** en sortir, tot lligat al scroll i sense JavaScript.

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

1. Mentre s'allunya la primera pantalla, les capes han de **baixar** a velocitats diferents, de `0` fins a **`300px`** el sol `.sol`, **`200px`** les muntanyes llunyanes `.lluny` i **`80px`** les muntanyes properes `.prop`, lligat al scroll de la pàgina (`scroll()`).
2. El paral·laxi només cobreix la **primera pantalla** de scroll: `animation-range` de **`0px` a `100vh`**; més avall les capes es queden a la posició final.
3. Cada `.foto` ha de **entrar** de **transparent i petita** (`scale(0.8)`) a **opaca i de mida completa** durant la seva fase `entry` (`view()`).
4. Cada `.foto` ha de **sortir** esvaint-se fins a **transparent** durant la seva fase `exit`; entre l'entrada i la sortida ha d'estar **totalment visible**.
5. L'avís `.avis` només s'ha de veure en navegadors **sense suport** d'`animation-timeline`; en aquests, les fotos han de continuar **visibles**.

Tot l'estat de la pàgina s'ha de controlar **només amb CSS**.

---

## Comprovacions

Quan acabis, comprova que es compleix tot:

- [ ] El sol baixa més de pressa que les muntanyes llunyanes, i aquestes més de pressa que les properes.
- [ ] Passada la primera pantalla, les capes ja no es mouen més, i a dalt de tot tornen a la posició inicial.
- [ ] Cada foto creix des d'una mida una mica més petita mentre es fa visible.
- [ ] Quan una foto surt per dalt de la finestra es va esvaint fins a desaparèixer.
- [ ] No veig l'avís groc al meu navegador, i sé que sense suport les fotos es veurien igualment.

---

## Pistes

- Repassa l'apartat «Animacions i Scroll» dels apunts d'Animacions CSS: `scroll()` serveix per lligar l'animació al scroll de la pàgina i `view()` a l'entrada i la sortida de cada element.
- `animation-timeline` s'ha d'escriure **després** de la drecera `animation`, perquè aquesta la reinicia. Aquestes animacions són `linear` i **no** porten durada. Les capes es mouen amb `transform`.
- Dins d'un `@keyframes` els passos no han de ser només percentatges: es poden escriure amb el nom de la fase, com `entry 0%` o `exit 100%`. Amb un sol `@keyframes` en tens prou per a les fotos.
- Per a l'avís, combina una regla que l'amagui amb `@supports not (...)`. Posa les animacions fora de `@supports`, així sense suport les fotos es veuen igualment.
