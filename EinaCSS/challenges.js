/* "Reptes" topic: the student writes CSS to reproduce a target result; checks compare computed layouts, not source code. */

const CHAL_STORAGE_KEY = 'einacss-reptes';
const CHAL_TOLERANCE_PX = 0.5;
const CHAL_FOUR = suffix => ['top', 'right', 'bottom', 'left'].map(side => suffix.replace('{}', side));
const CHAL_CORNERS = ['top-left', 'top-right', 'bottom-right', 'bottom-left'].map(corner => `border-${corner}-radius`);

/* ---------- Challenge data ---------- */
const CHAL_DATA = [
    {
        id: 'titular', title: 'Titular', level: 1, height: 130,
        statement: 'Sense tocar l’HTML, mostra el titular en majúscules, centrat dins de l’ample disponible, amb les lletres separades 2px entre elles i de color #1d4ed8.',
        html: '<h1 class="titular">Aprèn CSS pas a pas</h1>',
        baseCss: '.titular {\n  margin: 0;\n  font-size: 24px;\n}\n',
        starterCss: '.titular {\n  \n}\n',
        solutionCss: '.titular { text-transform: uppercase; text-align: center; letter-spacing: 2px; color: #1d4ed8; }',
        hints: ['Hi ha una propietat que canvia les lletres a majúscules sense modificar el text escrit a l’HTML.', 'El centrat del text és una propietat de la caixa que el conté, no del text mateix. Els colors del text i l’espai entre lletres també tenen la seva propietat.', 'Fes servir text-transform, text-align, letter-spacing i color.'],
        checks: [
            { type: 'style', selector: '.titular', props: ['text-transform'], label: 'El text es mostra en majúscules' },
            { type: 'custom', test: (s, t) => chalTextBox(s, '.titular', t), label: 'El text queda centrat' },
            { type: 'style', selector: '.titular', props: ['letter-spacing'], label: 'Les lletres estan separades 2px' },
            { type: 'style', selector: '.titular', props: ['color'], label: 'El text és de color blau #1d4ed8' }
        ]
    },
    {
        id: 'targeta', title: 'Targeta', level: 1, height: 140,
        statement: 'Dona a la targeta 20px d’espai entre la vora i el text, una vora contínua d’1px de color #cbd5e1 i les cantonades arrodonides amb 12px.',
        html: '<div class="targeta">\n  <h3>Plantes d’interior</h3>\n  <p>Consells per cuidar-les a casa.</p>\n</div>',
        baseCss: '.targeta {\n  max-width: 280px;\n  background: #f8fafc;\n}\n.targeta h3 { margin: 0 0 6px; }\n.targeta p { margin: 0; }\n',
        starterCss: '.targeta {\n  \n}\n',
        solutionCss: '.targeta { padding: 20px; border: 1px solid #cbd5e1; border-radius: 12px; }',
        hints: ['Són tres detalls diferents de la caixa: l’espai interior, la línia que la ronda i la forma de les cantonades.', 'L’espai entre la vora i el contingut no és el mateix que l’espai entre caixes.', 'Fes servir padding, border (amplada, estil i color) i border-radius.'],
        checks: [
            { type: 'style', selector: '.targeta', props: CHAL_FOUR('padding-{}'), label: 'La targeta té 20px d’espai interior' },
            { type: 'style', selector: '.targeta', props: [...CHAL_FOUR('border-{}-width'), ...CHAL_FOUR('border-{}-style'), ...CHAL_FOUR('border-{}-color')], label: 'La vora és contínua, d’1px i de color gris blavós' },
            { type: 'style', selector: '.targeta', props: CHAL_CORNERS, label: 'Les cantonades estan arrodonides 12px' }
        ]
    },
    {
        id: 'boto', title: 'Botó píndola', level: 1, height: 90,
        statement: 'Fes que el botó tingui el fons #2563eb, el text blanc i cap vora. Ha de tenir 10px d’espai interior a dalt i a baix, 24px als costats, i els extrems completament arrodonits.',
        html: '<button class="boto" type="button">Subscriu-te</button>',
        baseCss: '.boto {\n  font: 600 14px system-ui, sans-serif;\n  cursor: pointer;\n}\n',
        starterCss: '.boto {\n  \n}\n',
        solutionCss: '.boto { background: #2563eb; color: #fff; border: none; padding: 10px 24px; border-radius: 999px; }',
        hints: ['Els botons porten una vora i un fons per defecte del navegador que cal substituir.', 'Perquè els extrems quedin com una píndola, el radi de les cantonades ha de ser com a mínim la meitat de l’alçada. Un valor molt gran també funciona.', 'Fes servir background, color, border, padding i border-radius.'],
        checks: [
            { type: 'style', selector: '.boto', props: ['background-color'], label: 'El fons és blau #2563eb' },
            { type: 'style', selector: '.boto', props: ['color'], label: 'El text és blanc' },
            { type: 'style', selector: '.boto', props: CHAL_FOUR('border-{}-width'), label: 'El botó no té vora' },
            { type: 'style', selector: '.boto', props: CHAL_FOUR('padding-{}'), label: 'L’espai interior és de 10px a dalt i a baix i de 24px als costats' },
            { type: 'custom', test: s => chalIsPill(s, '.boto'), label: 'Els extrems estan completament arrodonits' }
        ]
    },
    {
        id: 'mida', title: 'Mida exacta', level: 1, height: 110,
        statement: 'La caixa ja té 20px d’espai interior i una vora de 4px. Fes que, comptant-ho tot, ocupi exactament 240px d’ample.',
        html: '<div class="caixa">Mida exacta</div>',
        baseCss: '.caixa {\n  padding: 20px;\n  border: 4px solid #1d4ed8;\n  background: #dbeafe;\n  font-weight: 600;\n}\n',
        starterCss: '.caixa {\n  \n}\n',
        solutionCss: '.caixa { box-sizing: border-box; width: 240px; }',
        hints: ['Per defecte, l’amplada que indiques només compta el contingut: l’espai interior i la vora se sumen per fora.', 'Pots calcular quin ample de contingut dona 240px en total, o canviar què compta l’amplada.', 'Fes servir width amb box-sizing: border-box, o bé un width més petit.'],
        checks: [
            { type: 'rect', selector: '.caixa', edges: ['width'], tolerance: 1.5, label: 'La caixa mesura exactament 240px d’ample en total' }
        ]
    },
    {
        id: 'zebra', title: 'Llista zebrada', level: 2, height: 260,
        statement: 'Pinta les files parells de la llista amb el fons #e0f2fe. Les senars no s’han de tocar i no pots afegir cap classe a l’HTML.',
        html: '<ul class="llista">\n  <li>Poma</li>\n  <li>Pera</li>\n  <li>Taronja</li>\n  <li>Plàtan</li>\n  <li>Raïm</li>\n  <li>Maduixa</li>\n</ul>',
        baseCss: '.llista {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  overflow: hidden;\n}\n.llista li { padding: 10px 14px; }\n',
        starterCss: '.llista li {\n  \n}\n',
        solutionCss: '.llista li:nth-child(even) { background: #e0f2fe; }',
        hints: ['Com que no pots afegir classes, has de seleccionar les files segons la seva posició.', 'Hi ha una pseudoclasse que tria elements pel seu lloc entre germans, i accepta paraules clau com «odd» i «even» (senar i parell).', 'Fes servir li:nth-child(even) amb background.'],
        checks: [
            { type: 'style', selector: '.llista li:nth-child(even)', props: ['background-color'], label: 'Les files parells tenen el fons blau clar #e0f2fe' },
            { type: 'style', selector: '.llista li:nth-child(odd)', props: ['background-color'], label: 'Les files senars queden sense color de fons' }
        ]
    },
    {
        id: 'enllacos', title: 'Només els enllaços del menú', level: 2, height: 120,
        statement: 'Els enllaços de dins del menú han de perdre el subratllat i veure’s en negreta. L’enllaç del paràgraf de sota ha de conservar el subratllat i el gruix normal.',
        html: '<nav class="menu">\n  <a href="#">Inici</a>\n  <a href="#">Blog</a>\n  <a href="#">Contacte</a>\n</nav>\n<p>Més informació a la <a href="#">pàgina d’ajuda</a>.</p>',
        baseCss: '.menu {\n  display: flex;\n  gap: 16px;\n  padding: 10px 14px;\n  background: #f1f5f9;\n  border-radius: 8px;\n}\na { color: #1d4ed8; }\np { margin: 12px 0 0; }\n',
        starterCss: '/* Escriu aquí les teves regles */\n',
        solutionCss: 'nav a { text-decoration: none; font-weight: bold; }',
        hints: ['Si canvies tots els enllaços de la pàgina, també afectaràs el del paràgraf. Cal limitar la regla.', 'Un selector descendent (dos selectors separats per un espai) només afecta els elements que són dins d’un altre.', 'Fes servir nav a, amb text-decoration i font-weight.'],
        checks: [
            { type: 'style', selector: 'nav a', props: ['text-decoration-line'], label: 'Els enllaços del menú no estan subratllats' },
            { type: 'custom', test: s => chalAll(s, 'nav a', (a, w) => Number(w.getComputedStyle(a).fontWeight) >= 600), label: 'Els enllaços del menú es veuen en negreta' },
            { type: 'style', selector: 'p a', props: ['text-decoration-line', 'font-weight'], label: 'L’enllaç del paràgraf conserva el subratllat i el gruix normal' }
        ]
    },
    {
        id: 'centrar', title: 'Centra la caixa', level: 2, height: 232,
        statement: 'Col·loca la caixa blava exactament al centre del marc, tant en horitzontal com en vertical.',
        html: '<div class="marc">\n  <div class="caixa">Caixa</div>\n</div>',
        baseCss: '.marc {\n  height: 200px;\n  box-sizing: border-box;\n  border: 2px dashed #94a3b8;\n  border-radius: 8px;\n  background: #f8fafc;\n}\n.caixa {\n  width: 100px;\n  height: 60px;\n  line-height: 60px;\n  text-align: center;\n  font-weight: 600;\n  color: #fff;\n  background: #2563eb;\n  border-radius: 6px;\n}\n',
        starterCss: '.marc {\n  \n}\n',
        solutionCss: '.marc { display: flex; justify-content: center; align-items: center; }',
        hints: ['Centrar és una feina del contenidor: digues al marc com ha de repartir l’espai que li sobra al voltant del seu contingut.', 'Tant flexbox com grid permeten alinear en els dos eixos. N’hi ha un per a cada direcció.', 'Per exemple: display: flex amb justify-content i align-items, tots dos amb el valor center.'],
        checks: [
            { type: 'rect', selector: '.caixa', edges: ['left', 'width'], tolerance: 1.5, label: 'La caixa queda centrada en horitzontal' },
            { type: 'rect', selector: '.caixa', edges: ['top', 'height'], tolerance: 1.5, label: 'La caixa queda centrada en vertical' }
        ]
    },
    {
        id: 'columnes', title: 'Tres columnes iguals', level: 2, height: 100,
        statement: 'Col·loca les tres columnes una al costat de l’altra, que es repartissin l’ample per igual i amb 12px de separació entre elles.',
        html: '<div class="fila">\n  <div class="col">1</div>\n  <div class="col">2</div>\n  <div class="col">3</div>\n</div>',
        baseCss: '.col {\n  box-sizing: border-box;\n  padding: 16px 0;\n  text-align: center;\n  font-weight: 600;\n  background: #dbeafe;\n  border: 1px solid #93c5fd;\n  border-radius: 6px;\n}\n',
        starterCss: '.fila {\n  \n}\n',
        solutionCss: '.fila { display: flex; gap: 12px; }\n.col { flex: 1; }',
        hints: ['Ara les columnes s’apilen perquè són caixes de bloc. El contenidor ha de canviar la manera de col·locar els seus fills.', 'Hi ha una propietat per separar els fills d’un contenidor sense marges, i una manera de dir als fills que es repartissin l’espai lliure.', 'Amb flex: display: flex i gap al contenidor, i flex: 1 a les columnes. Amb grid: grid-template-columns amb repeat(3, 1fr).'],
        checks: [
            { type: 'rect', selector: '.col', edges: ['top', 'height'], tolerance: 1.5, label: 'Les tres columnes queden en una sola fila' },
            { type: 'rect', selector: '.col', edges: ['left', 'width'], tolerance: 1.5, label: 'Les columnes tenen la mateixa amplada, amb 12px entre elles' }
        ]
    },
    {
        id: 'pila', title: 'Pila centrada', level: 2, height: 210,
        statement: 'Apila els tres elements en vertical, deixant 10px entre ells, de manera que cadascun quedi centrat en horitzontal dins del marc.',
        html: '<div class="pila">\n  <div class="item">Primer</div>\n  <div class="item">Segon element</div>\n  <div class="item">Tercer</div>\n</div>',
        baseCss: '.pila {\n  padding: 12px;\n  border: 2px dashed #94a3b8;\n  border-radius: 8px;\n}\n.item {\n  padding: 10px 16px;\n  font-weight: 600;\n  background: #dbeafe;\n  border: 1px solid #93c5fd;\n  border-radius: 6px;\n}\n.item:nth-child(1) { width: 120px; }\n.item:nth-child(2) { width: 180px; }\n.item:nth-child(3) { width: 90px; }\n',
        starterCss: '.pila {\n  \n}\n',
        solutionCss: '.pila { display: flex; flex-direction: column; align-items: center; gap: 10px; }',
        hints: ['Els elements ja s’apilen, però queden enganxats a l’esquerra i sense separació.', 'Quan el contenidor és una columna, l’eix principal és el vertical i l’eix transversal és l’horitzontal. Cada eix té la seva propietat d’alineació.', 'Fes servir display: flex, flex-direction: column, align-items: center i gap.'],
        checks: [
            { type: 'rect', selector: '.item', edges: ['left', 'width'], tolerance: 1.5, label: 'Cada element queda centrat en horitzontal' },
            { type: 'rect', selector: '.item', edges: ['top', 'height'], tolerance: 1.5, label: 'Els elements estan apilats amb 10px entre ells' }
        ]
    },
    {
        id: 'etiqueta', title: 'Etiqueta a la cantonada', level: 3, height: 140,
        statement: 'Col·loca l’etiqueta «Nou» a 8px de la vora superior i a 8px de la vora dreta de la targeta, sense que la resta del contingut de la targeta es mogui.',
        html: '<div class="targeta">\n  <span class="etiqueta">Nou</span>\n  <h3 class="titol">Curs de CSS</h3>\n  <p>Aprèn a maquetar pàgines.</p>\n</div>',
        baseCss: '.targeta {\n  max-width: 300px;\n  box-sizing: border-box;\n  padding: 20px;\n  background: #fff;\n  border-radius: 12px;\n  box-shadow: 0 0 0 1px #cbd5e1;\n}\n.etiqueta {\n  padding: 2px 8px;\n  font-size: 12px;\n  font-weight: 700;\n  color: #fff;\n  background: #dc2626;\n  border-radius: 999px;\n}\n.titol { margin: 0 0 6px; font-size: 17px; }\n.targeta p { margin: 0; }\n',
        starterCss: '.targeta {\n  \n}\n\n.etiqueta {\n  \n}\n',
        solutionCss: '.targeta { position: relative; }\n.etiqueta { position: absolute; top: 8px; right: 8px; }',
        hints: ['Ara l’etiqueta empeny el títol cap avall perquè forma part del flux normal. Cal treure-la del flux.', 'Un element tret del flux es col·loca respecte del primer avantpassat que estigui posicionat. Pensa quin element ha de fer aquest paper.', 'La targeta necessita position: relative i l’etiqueta position: absolute amb top i right.'],
        checks: [
            { type: 'rect', selector: '.etiqueta', edges: ['left', 'top', 'width', 'height'], tolerance: 1.5, label: 'L’etiqueta queda a 8px de dalt i a 8px de la dreta de la targeta' },
            { type: 'rect', selector: '.titol, .targeta p', edges: ['left', 'top', 'width', 'height'], tolerance: 1.5, label: 'El títol i el text de la targeta no s’han mogut' }
        ]
    },
    {
        id: 'menu', title: 'Menú repartit', level: 3, height: 100,
        statement: 'Col·loca el logo a l’extrem esquerre de la barra i els tres enllaços junts a l’extrem dret, separats 16px entre ells. Tot ha de quedar centrat en vertical dins de la barra.',
        html: '<nav class="menu">\n  <strong class="logo">Marca</strong>\n  <div class="enllacos">\n    <a href="#">Inici</a>\n    <a href="#">Blog</a>\n    <a href="#">Contacte</a>\n  </div>\n</nav>',
        baseCss: '.menu {\n  box-sizing: border-box;\n  height: 64px;\n  padding: 0 16px;\n  color: #fff;\n  background: #17263c;\n  border-radius: 8px;\n}\n.logo { font-size: 18px; }\n.enllacos { display: flex; }\n.enllacos a { color: #e5edf8; text-decoration: none; }\n',
        starterCss: '.menu {\n  \n}\n\n.enllacos {\n  \n}\n',
        solutionCss: '.menu { display: flex; justify-content: space-between; align-items: center; }\n.enllacos { gap: 16px; }',
        hints: ['La barra té dos fills: el logo i el grup d’enllaços. Cal que es col·loquin en fila i que el sobrant quedi entremig.', 'Una propietat reparteix l’espai lliure entre els fills en l’eix principal, i una altra els alinea en l’eix transversal. Els enllaços ja estan en fila dins del seu grup: només cal separar-los.', 'Fes servir display: flex amb justify-content: space-between i align-items: center a la barra, i gap als enllaços.'],
        checks: [
            { type: 'rect', selector: '.logo', edges: ['left'], tolerance: 1.5, label: 'El logo queda a l’extrem esquerre' },
            { type: 'rect', selector: '.enllacos a', edges: ['left', 'width'], tolerance: 1.5, label: 'Els enllaços queden junts a l’extrem dret, separats 16px' },
            { type: 'rect', selector: '.logo, .enllacos a', edges: ['centerY'], tolerance: 1.5, label: 'Tot queda centrat en vertical dins de la barra' }
        ]
    },
    {
        id: 'peu', title: 'Peu a baix', level: 3, height: 290,
        statement: 'La pàgina fa 260px d’alt. Fes que el peu quedi enganxat a la vora inferior i que el contingut principal ocupi tot l’espai que queda entre la capçalera i el peu.',
        html: '<div class="pagina">\n  <header>Capçalera</header>\n  <main>Contingut principal</main>\n  <footer>Peu de pàgina</footer>\n</div>',
        baseCss: '.pagina {\n  box-sizing: border-box;\n  height: 260px;\n  border: 2px solid #17263c;\n  border-radius: 8px;\n}\nheader, footer {\n  padding: 12px 16px;\n  color: #fff;\n  background: #17263c;\n}\nmain {\n  padding: 12px 16px;\n  background: #e0f2fe;\n}\n',
        starterCss: '.pagina {\n  \n}\n\nmain {\n  \n}\n',
        solutionCss: '.pagina { display: flex; flex-direction: column; }\nmain { flex: 1; }',
        hints: ['La pàgina té una alçada fixa, però el seu contingut no l’omple. Ara mateix, qui hauria d’absorbir l’espai que sobra?', 'En un contenidor en columna, un fill pot rebre tot l’espai lliure en l’eix principal. Els altres fills mantenen la seva mida.', 'Fes servir display: flex i flex-direction: column a la pàgina, i flex: 1 al main (o grid-template-rows amb auto 1fr auto).'],
        checks: [
            { type: 'rect', selector: 'footer', edges: ['left', 'width', 'top', 'height'], tolerance: 1.5, label: 'El peu queda enganxat a la vora inferior de la pàgina' },
            { type: 'rect', selector: 'main', edges: ['left', 'width', 'top', 'height'], tolerance: 1.5, label: 'El contingut principal omple l’espai entre capçalera i peu' }
        ]
    }
];

/* ---------- Check helpers ---------- */
function chalAll(doc, selector, predicate) {
    const win = doc.defaultView;
    const elements = [...doc.querySelectorAll(selector)];
    return elements.length > 0 && elements.every(element => predicate(element, win));
}

function chalIsPill(doc, selector) {
    return chalAll(doc, selector, (element, win) => {
        const height = element.getBoundingClientRect().height;
        const style = win.getComputedStyle(element);
        return CHAL_CORNERS.every(property => {
            const value = style.getPropertyValue(property).trim().split(/\s+/).pop();
            const amount = parseFloat(value);
            if (Number.isNaN(amount)) return false;
            return (value.endsWith('%') ? height * amount / 100 : amount) >= height / 2 - CHAL_TOLERANCE_PX;
        });
    });
}

/* Bounding box of the rendered text itself, so any centring technique counts. */
function chalTextBox(studentDoc, selector, targetDoc) {
    const box = doc => {
        const element = doc.querySelector(selector);
        if (!element) return null;
        const range = doc.createRange();
        range.selectNodeContents(element);
        return range.getBoundingClientRect();
    };
    const student = box(studentDoc);
    const target = box(targetDoc);
    return Boolean(student && target) && Math.abs(student.left - target.left) <= 1.5 && Math.abs(student.width - target.width) <= 1.5;
}

function chalRectValue(element, edge) {
    const rect = element.getBoundingClientRect();
    if (edge === 'centerX') return rect.left + rect.width / 2;
    if (edge === 'centerY') return rect.top + rect.height / 2;
    return rect[edge];
}

function chalStyleEqual(a, b) {
    const pixels = /^-?\d*\.?\d+(?:e-?\d+)?px$/;
    if (pixels.test(a) && pixels.test(b)) return Math.abs(parseFloat(a) - parseFloat(b)) <= CHAL_TOLERANCE_PX;
    return a === b;
}

function chalRunCheck(check, studentDoc, targetDoc) {
    try {
        if (check.type === 'custom') return Boolean(check.test(studentDoc, targetDoc));
        const studentElements = [...studentDoc.querySelectorAll(check.selector)];
        const targetElements = [...targetDoc.querySelectorAll(check.selector)];
        if (!targetElements.length || studentElements.length !== targetElements.length) return false;
        return targetElements.every((targetElement, index) => {
            const studentElement = studentElements[index];
            if (check.type === 'rect') {
                const tolerance = check.tolerance ?? 1.5;
                return check.edges.every(edge => Math.abs(chalRectValue(studentElement, edge) - chalRectValue(targetElement, edge)) <= tolerance);
            }
            const studentStyle = studentDoc.defaultView.getComputedStyle(studentElement);
            const targetStyle = targetDoc.defaultView.getComputedStyle(targetElement);
            return check.props.every(prop => chalStyleEqual(studentStyle.getPropertyValue(prop).trim(), targetStyle.getPropertyValue(prop).trim()));
        });
    } catch (error) {
        return false;
    }
}

/* ---------- Document template ---------- */
function chalBuildDocument(challenge, css, token, isTarget) {
    const safeCss = String(css).replace(/<\/style/gi, '<\\/style');
    const lock = isTarget ? '<style>html,body{user-select:none;-webkit-user-select:none;pointer-events:none;cursor:default}</style>' : '';
    return `<!doctype html><html lang="ca"><head><meta charset="utf-8"><style>html,body{margin:0}body{padding:12px;font-family:system-ui,sans-serif;font-size:14px;color:#17263c}</style><style>${challenge.baseCss}</style><style>${safeCss}</style>${lock}</head><body data-chal-token="${token}">${challenge.html}</body></html>`;
}

/* ---------- Setup ---------- */
function setupChallenges() {
    const record = workspaceTopics.get('challenges');
    if (!record) return;
    const content = record.section.querySelector('.section-content');
    const byId = new Map(CHAL_DATA.map(challenge => [challenge.id, challenge]));
    const el = (tag, className, text) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    };

    // Persistence: one JSON object { solved: [ids], css: { id: text } }.
    let store = { solved: [], css: {} };
    try {
        const parsed = JSON.parse(localStorage.getItem(CHAL_STORAGE_KEY) || 'null');
        if (parsed && typeof parsed === 'object') {
            store.solved = Array.isArray(parsed.solved) ? parsed.solved.filter(id => byId.has(id)) : [];
            store.css = parsed.css && typeof parsed.css === 'object' ? parsed.css : {};
        }
    } catch (error) { /* storage unavailable or corrupt: start fresh */ }
    const saveStore = () => {
        try { localStorage.setItem(CHAL_STORAGE_KEY, JSON.stringify(store)); } catch (error) { /* ignore */ }
    };
    const isSolved = id => store.solved.includes(id);

    let current = null;
    let studentCss = '';
    let hintsShown = {};
    let tokenCounter = 0;
    let renderTimer = 0;
    let checkRun = 0;
    let tabEscape = false;
    let targetReady = Promise.resolve();
    let ui = {};

    // Static skeleton: progress, cards, one persistent layout whose panes are re-filled.
    const progress = el('p', 'chal-progress');
    const bar = el('div', 'chal-bar');
    bar.setAttribute('aria-hidden', 'true');
    const barFill = el('span');
    bar.append(barFill);
    const grid = el('div', 'chal-grid');
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', 'Llista de reptes');
    const layout = el('div', 'lesson-layout chal-layout');
    const pane = el('div', 'preview-pane chal-pane');
    const controls = el('div', 'controls-pane chal-controls');
    layout.append(pane, controls);

    const cards = CHAL_DATA.map((challenge, index) => {
        const button = el('button', 'chal-card');
        button.type = 'button';
        button.dataset.challenge = challenge.id;
        const top = el('span', 'chal-card-top');
        top.append(el('span', 'chal-card-number', String(index + 1)), el('span', 'chal-level', `Nivell ${challenge.level} ${'●'.repeat(challenge.level)}${'○'.repeat(3 - challenge.level)}`));
        const mark = el('span', 'chal-done', '✓ Superat');
        button.append(top, el('span', 'chal-card-title', challenge.title), mark);
        button.addEventListener('click', () => openChallenge(challenge.id));
        grid.append(button);
        return { button, mark, challenge };
    });
    content.replaceChildren(progress, bar, grid, layout);

    function updateCards() {
        const done = store.solved.length;
        progress.textContent = `${done} de ${CHAL_DATA.length} reptes superats`;
        barFill.style.width = `${Math.round(done / CHAL_DATA.length * 100)}%`;
        cards.forEach(({ button, mark, challenge }) => {
            button.setAttribute('aria-pressed', String(current?.id === challenge.id));
            button.classList.toggle('chal-card--solved', isSolved(challenge.id));
            mark.hidden = !isSolved(challenge.id);
        });
    }

    // Frames
    function makeFrame(title, height, isTarget) {
        const frame = el('iframe', 'chal-frame');
        frame.title = title;
        frame.setAttribute('sandbox', 'allow-same-origin');
        frame.style.height = `${height}px`;
        if (isTarget) {
            frame.setAttribute('inert', '');
            frame.tabIndex = -1;
            frame.classList.add('chal-frame--target');
        }
        return frame;
    }

    // Resolves once the frame shows the document carrying our token (or after a safety timeout).
    function loadFrame(frame, html, token) {
        return new Promise(resolve => {
            let timer = 0;
            const finish = () => { frame.removeEventListener('load', onLoad); clearTimeout(timer); resolve(); };
            const onLoad = () => {
                try { if (frame.contentDocument?.body?.dataset.chalToken === String(token)) finish(); } catch (error) { finish(); }
            };
            timer = setTimeout(finish, 3000);
            frame.addEventListener('load', onLoad);
            frame.srcdoc = html;
        });
    }

    function renderStudent() {
        clearTimeout(renderTimer);
        renderTimer = 0;
        if (!current || !ui.studentFrame) return Promise.resolve();
        const token = ++tokenCounter;
        return loadFrame(ui.studentFrame, chalBuildDocument(current, studentCss, token, false), token);
    }

    function scheduleRender() {
        clearTimeout(renderTimer);
        renderTimer = setTimeout(() => { renderStudent(); renderLint(); }, 200);
    }

    function renderLint() {
        if (!ui.lint) return;
        let issues = [];
        try { issues = typeof lintCss === 'function' ? lintCss(studentCss) : []; } catch (error) { issues = []; }
        ui.lintItems.replaceChildren(...issues.map(issue => el('li', '', `Línia ${issue.line}: ${issue.message}`)));
        ui.lint.hidden = issues.length === 0;
        ui.textarea.setAttribute('aria-invalid', String(issues.length > 0));
    }

    function persistCss() {
        store.css[current.id] = studentCss;
        saveStore();
    }

    function notifyHost() {
        if (typeof updateWorkspaceCode === 'function') updateWorkspaceCode();
    }

    // Challenge panes
    function fillChallenge() {
        const challenge = current;
        const index = CHAL_DATA.indexOf(challenge);
        const targetFrame = makeFrame('Resultat objectiu', challenge.height, true);
        const studentFrame = makeFrame('El teu resultat', challenge.height, false);
        const targetLabel = el('h3', 'pane-label', 'Objectiu');
        const studentLabel = el('h3', 'pane-label chal-label-second', 'El teu resultat');
        pane.replaceChildren(targetLabel, targetFrame, studentLabel, studentFrame);

        const heading = el('h2', 'pane-label chal-heading', `Repte ${index + 1} · ${challenge.title}`);
        heading.tabIndex = -1;
        const statement = el('p', 'chal-statement', challenge.statement);
        const htmlLabel = el('span', 'pane-label', 'HTML (només lectura)');
        const htmlPre = el('pre', 'chal-code');
        htmlPre.tabIndex = 0;
        htmlPre.setAttribute('aria-label', 'HTML del repte, només lectura');
        htmlPre.append(el('code', '', challenge.html));

        const baseDetails = el('details', 'chal-base');
        baseDetails.append(el('summary', '', 'CSS que ja tens'));
        const basePre = el('pre', 'chal-code');
        basePre.tabIndex = 0;
        basePre.setAttribute('aria-label', 'CSS que ja tens, només lectura');
        basePre.append(el('code', '', challenge.baseCss.trim()));
        baseDetails.append(basePre);

        const textareaId = 'chal-css-input';
        const label = el('label', 'pane-label', 'El teu CSS');
        label.htmlFor = textareaId;
        const textarea = el('textarea', 'chal-textarea');
        textarea.id = textareaId;
        textarea.value = studentCss;
        textarea.rows = 9;
        textarea.spellcheck = false;
        textarea.setAttribute('wrap', 'off');
        textarea.setAttribute('autocomplete', 'off');
        textarea.setAttribute('autocapitalize', 'off');
        textarea.setAttribute('autocorrect', 'off');
        textarea.setAttribute('aria-describedby', 'chal-css-help chal-lint-issues');
        const help = el('p', 'field-help', 'Tabulador insereix dos espais. Per sortir del camp amb el teclat, prem Escape i després Tabulador.');
        help.id = 'chal-css-help';
        const lint = el('div', 'chal-lint');
        lint.id = 'chal-lint-issues';
        lint.hidden = true;
        const lintItems = el('ul');
        lint.append(el('span', 'pane-label', 'Avisos del CSS'), lintItems);

        const actions = el('div', 'preset-buttons chal-actions');
        const checkButton = el('button', 'action-button primary-button', 'Comprova');
        const hintButton = el('button', 'action-button');
        const resetButton = el('button', 'action-button', 'Restableix el CSS');
        [checkButton, hintButton, resetButton].forEach(button => { button.type = 'button'; });
        actions.append(checkButton, hintButton, resetButton);
        const hintList = el('ol', 'chal-hints');
        const feedback = el('div', 'chal-feedback');
        feedback.setAttribute('role', 'status');
        feedback.setAttribute('aria-live', 'polite');

        controls.replaceChildren(heading, statement, htmlLabel, htmlPre, baseDetails, label, textarea, help, lint, actions, hintList, feedback);
        ui = { targetFrame, studentFrame, textarea, lint, lintItems, hintButton, hintList, feedback, heading };

        textarea.addEventListener('input', () => {
            studentCss = textarea.value;
            persistCss();
            feedback.replaceChildren();
            scheduleRender();
            notifyHost();
        });
        textarea.addEventListener('keydown', event => {
            if (event.key === 'Escape') { tabEscape = true; return; }
            if (event.key !== 'Tab' || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
            if (tabEscape) { tabEscape = false; return; }
            event.preventDefault();
            // execCommand keeps the native undo stack; setRangeText is the fallback.
            if (!document.execCommand('insertText', false, '  ')) {
                textarea.setRangeText('  ', textarea.selectionStart, textarea.selectionEnd, 'end');
                textarea.dispatchEvent(new Event('input', { bubbles: true }));
            }
        });
        textarea.addEventListener('blur', () => { tabEscape = false; });
        checkButton.addEventListener('click', runChecks);
        hintButton.addEventListener('click', () => {
            hintsShown[challenge.id] = Math.min((hintsShown[challenge.id] || 0) + 1, challenge.hints.length);
            renderHints();
        });
        resetButton.addEventListener('click', resetChallenge);

        renderHints();
        renderLint();
        const targetToken = ++tokenCounter;
        targetReady = loadFrame(targetFrame, chalBuildDocument(challenge, challenge.solutionCss, targetToken, true), targetToken);
        renderStudent();
    }

    function renderHints() {
        const shown = hintsShown[current.id] || 0;
        ui.hintList.replaceChildren(...current.hints.slice(0, shown).map(text => el('li', '', text)));
        ui.hintList.hidden = shown === 0;
        ui.hintButton.disabled = shown >= current.hints.length;
        ui.hintButton.textContent = shown >= current.hints.length ? 'No hi ha més pistes' : `Dona’m una pista (${shown}/${current.hints.length})`;
    }

    function resetChallenge() {
        if (!current) return;
        studentCss = current.starterCss;
        ui.textarea.value = studentCss;
        ui.feedback.replaceChildren();
        persistCss();
        renderLint();
        renderStudent();
        notifyHost();
    }

    function openChallenge(id, css, focusHeading) {
        const challenge = byId.get(id);
        if (!challenge) return;
        checkRun++;
        clearTimeout(renderTimer);
        current = challenge;
        studentCss = typeof css === 'string' ? css : (typeof store.css[id] === 'string' ? store.css[id] : challenge.starterCss);
        fillChallenge();
        updateCards();
        notifyHost();
        if (focusHeading) ui.heading.focus();
    }

    // Checking
    async function runChecks() {
        const run = ++checkRun;
        const challenge = current;
        ui.feedback.replaceChildren(el('p', 'chal-checking', 'Comprovant…'));
        await Promise.all([renderStudent(), targetReady]);
        if (run !== checkRun || challenge !== current) return;
        const studentDoc = ui.studentFrame.contentDocument;
        const targetDoc = ui.targetFrame.contentDocument;
        if (!studentDoc || !targetDoc) {
            ui.feedback.replaceChildren(el('p', 'chal-fail', 'No s’ha pogut comprovar el resultat. Torna-ho a provar.'));
            return;
        }
        const results = challenge.checks.map(check => ({ label: check.label, pass: chalRunCheck(check, studentDoc, targetDoc) }));
        const passed = results.filter(result => result.pass).length;
        const allPassed = passed === results.length;
        const list = el('ul', 'chal-checks');
        results.forEach(result => {
            const item = el('li', result.pass ? 'chal-check chal-check--ok' : 'chal-check chal-check--fail');
            const icon = el('span', 'chal-check-icon', result.pass ? '✓' : '✗');
            icon.setAttribute('aria-hidden', 'true');
            item.append(icon, el('span', 'chal-sr', result.pass ? 'Superat: ' : 'Per revisar: '), document.createTextNode(result.label));
            list.append(item);
        });
        const summary = el('p', allPassed ? 'chal-success' : 'chal-fail', allPassed ? 'Enhorabona! Has superat el repte.' : `${passed} de ${results.length} comprovacions superades. Revisa les marcades amb ✗.`);
        ui.feedback.replaceChildren(summary, list);
        if (allPassed) {
            if (!isSolved(challenge.id)) store.solved.push(challenge.id);
            persistCss();
            updateCards();
            const next = CHAL_DATA[CHAL_DATA.indexOf(challenge) + 1];
            if (next) {
                const nextButton = el('button', 'action-button primary-button', 'Repte següent');
                nextButton.type = 'button';
                nextButton.addEventListener('click', () => openChallenge(next.id, undefined, true));
                ui.feedback.append(nextButton);
            } else if (store.solved.length === CHAL_DATA.length) {
                ui.feedback.append(el('p', 'chal-success', 'Has superat tots els reptes!'));
            }
        }
    }

    // Host contract
    record.groups = [{
        layout, pane, preview: pane, controls,
        getSource: () => ({ html: current.html, css: `${current.baseCss}\n\n${studentCss}` }),
        reset: resetChallenge
    }];
    record.groupIndex = 0;
    record.noCollapse = true;
    record.rawCss = true;
    record.hideCode = true;
    record.noEdit = true;
    record.urlState = {
        get() { return { c: current.id, css: studentCss }; },
        set(value) {
            if (!value || typeof value !== 'object') return;
            const css = typeof value.css === 'string' ? value.css.slice(0, 20000) : undefined;
            if (byId.has(value.c)) {
                openChallenge(value.c, css);
            } else if (css !== undefined && current) {
                studentCss = css;
                ui.textarea.value = css;
                persistCss();
                renderLint();
                renderStudent();
                notifyHost();
            }
        }
    };

    const firstPending = CHAL_DATA.find(challenge => !isSolved(challenge.id)) || CHAL_DATA[0];
    openChallenge(firstPending.id);
}
