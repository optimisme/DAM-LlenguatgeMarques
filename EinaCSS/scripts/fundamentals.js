/* Fundamentals: selectors, cascade, units, colors and variables lessons.
   Every lesson keeps its whole state in buttons (aria-pressed) and inputs, so it can be replayed from the DOM. */

/* ---------- Shared helpers ---------- */

function fundEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function fundChanged() {
    if (workspaceReady) updateWorkspaceCode();
}

// Rule text with 2-space indent, one declaration per line.
function fundRule(selector, declarations) {
    return `${selector} {\n${declarations.map(line => `  ${line}`).join('\n')}\n}`;
}

// Shadow root for a stage; links inside must not navigate the host page.
function fundShadow(stage) {
    const root = stage.attachShadow({ mode: 'open' });
    root.addEventListener('click', event => { if (event.target.closest?.('a')) event.preventDefault(); });
    return root;
}

// Paints a small base style + the generated CSS + the HTML inside a shadow root.
function fundPaint(root, base, css, html) {
    const style = document.createElement('style');
    style.textContent = `${base}\n${css}`;
    const template = document.createElement('template');
    template.innerHTML = html;
    root.replaceChildren(style, template.content);
}

// Group of toggle buttons where one at a time is aria-pressed.
function fundButtons(items, onPick, label) {
    const box = fundEl('div', 'preset-buttons');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', label);
    const buttons = items.map(item => {
        const button = fundEl('button', '', item.label);
        button.type = 'button';
        button.setAttribute('aria-pressed', 'false');
        if (item.title) button.title = item.title;
        button.addEventListener('click', () => onPick(item.value));
        return button;
    });
    box.append(...buttons);
    return { el: box, mark: value => buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(items[i].value === value))) };
}

function fundPanel(title, ...nodes) {
    const panel = fundEl('div', 'preset-panel fund-panel');
    panel.append(fundEl('span', 'pane-label', title), ...nodes);
    return panel;
}

function fundRange(label, min, max, value, unit, onInput) {
    const input = fundEl('input');
    Object.assign(input, { type: 'range', min, max, value });
    const out = fundEl('output', 'fund-out');
    const sync = () => { out.textContent = input.value + unit; };
    input.addEventListener('input', () => { sync(); onInput(Number(input.value)); });
    const wrap = fundEl('label', 'fund-field');
    wrap.append(fundEl('span', 'fund-field-label', label), input, out);
    sync();
    return { wrap, input, set: v => { input.value = v; sync(); } };
}

function fundNumber(label, onInput) {
    const input = fundEl('input');
    Object.assign(input, { type: 'number', step: '1', min: '0' });
    input.addEventListener('input', () => onInput(input.value));
    const wrap = fundEl('label', 'fund-field');
    wrap.append(fundEl('span', 'fund-field-label', label), input);
    return { wrap, input };
}

function fundCheck(label, onChange, codeLabel) {
    const input = fundEl('input');
    input.type = 'checkbox';
    const handler = () => onChange(input.checked);
    input.addEventListener('input', handler);
    input.addEventListener('change', handler);
    const wrap = fundEl('label', 'fund-check');
    wrap.append(input);
    if (codeLabel) wrap.append(fundEl('code', '', codeLabel));
    if (label) wrap.append(fundEl('span', '', label));
    return { wrap, input };
}

function fundColorInput(label, value, onInput) {
    const input = fundEl('input');
    Object.assign(input, { type: 'color', value });
    input.addEventListener('input', () => onInput(input.value));
    const wrap = fundEl('label', 'fund-field');
    wrap.append(fundEl('span', 'fund-field-label', label), input);
    return { wrap, input };
}

// Builds the tabs/layouts of one topic. Each lesson builder returns
// { stage, below, controls, getSource, reset, codeProperties }.
function fundBuild(id, tabNames, builders) {
    const record = workspaceTopics.get(id);
    const content = record.section.querySelector('.section-content');
    content.textContent = '';
    let tabs = null;
    if (builders.length > 1) {
        tabs = fundEl('div', 'lesson-tabs');
        tabs.setAttribute('role', 'group');
        tabs.setAttribute('aria-label', 'Lliçons');
        content.append(tabs);
    }
    record.groups = builders.map((build, index) => {
        const lesson = build();
        const layout = fundEl('div', 'lesson-layout');
        layout.hidden = index > 0;
        const pane = fundEl('div', 'preview-pane');
        pane.append(fundEl('span', 'pane-label', 'Resultat en viu'), lesson.stage, ...(lesson.below || []));
        const controls = fundEl('div', 'controls-pane');
        controls.append(fundEl('h2', 'pane-label', 'Propietats'), ...lesson.controls);
        layout.append(pane, controls);
        content.append(layout);
        let button;
        if (tabs) {
            button = fundEl('button', '', tabNames[index]);
            button.type = 'button';
            button.setAttribute('aria-pressed', String(index === 0));
            button.addEventListener('click', () => selectLessonGroup(record, index));
            tabs.append(button);
        }
        lesson.reset();
        return { layout, pane, preview: lesson.stage, controls, button, getSource: lesson.getSource, reset: lesson.reset, codeProperties: lesson.codeProperties };
    });
    record.groupIndex = 0;
    record.noCollapse = true;
    record.rawCss = true;
    return record;
}

const fundSpecText = spec => `(${spec.join(',')})`;
const fundCompareSpec = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };

/* ---------- Selectors ---------- */

const FUND_SEL_HTML = `<article class="targeta">
  <h2 id="titol">Receptes de la setmana</h2>
  <p class="intro">Tres plats senzills per <a href="#receptes">cuinar a casa</a>.</p>
  <ul>
    <li>Amanida de llenties</li>
    <li class="destacat">Truita de patates</li>
    <li>Crema de carbassa</li>
    <li class="destacat">Poma al forn</li>
  </ul>
  <p>Bon profit!</p>
</article>`;

const FUND_SEL_BASE = ':host { display: block; color: #17263c; font: 15px/1.5 sans-serif; }\n.targeta { padding: 12px 16px; border: 1px solid #d5dbe3; border-radius: 8px; background: #fff; }\nh2 { margin: 0 0 6px; font-size: 18px; }\np { margin: 6px 0; }\nul { margin: 6px 0; padding-left: 22px; }';

const FUND_SEL_PRESETS = [
    ['p', 'etiqueta', 'El nom d’una etiqueta HTML selecciona tots els elements d’aquell tipus.'],
    ['.destacat', 'classe', 'El punt indica una classe: agafa tots els elements amb class="destacat".'],
    ['#titol', 'identificador', 'La # indica un id. Només hi pot haver un element amb aquest id a la pàgina.'],
    ['*', 'universal', 'L’asterisc selecciona absolutament tots els elements.'],
    ['h2, p', 'llista', 'La coma separa selectors: la mateixa regla s’aplica a tots dos.'],
    ['ul li', 'descendent', 'L’espai selecciona els li que són dins d’un ul, a qualsevol nivell.'],
    ['article > p', 'fill directe', 'El > només agafa els fills directes de l’article, no els néts.'],
    ['h2 + p', 'germà adjacent', 'El + agafa només el p que va just després de l’h2.'],
    ['h2 ~ p', 'germans següents', 'El ~ agafa tots els p germans que venen després de l’h2.'],
    ['li:first-child', 'pseudo-classe', 'Selecciona el li que és el primer fill del seu pare.'],
    ['li:last-child', 'pseudo-classe', 'Selecciona el li que és l’últim fill del seu pare.'],
    ['li:nth-child(even)', 'pseudo-classe', 'Selecciona els li que ocupen una posició parell: 2n, 4t...'],
    ['li:not(.destacat)', 'pseudo-classe', 'Selecciona els li que NO tenen la classe destacat.'],
    ['[href]', 'atribut', 'Els claudàtors seleccionen elements que tenen aquest atribut, sigui quin sigui el valor.'],
    ['a:hover', 'estat', 'Només s’aplica mentre passes el ratolí per l’enllaç de la vista prèvia.'],
    ['p::first-letter', 'pseudo-element', 'Els dos punts dobles trien una part de l’element: aquí, la primera lletra.']
];

// Specificity of a selector as [ids, classes/attributes/pseudo-classes, tags/pseudo-elements].
function fundSpecificity(selector) {
    let best = [0, 0, 0];
    let depth = 0, start = 0;
    const parts = [];
    for (let i = 0; i <= selector.length; i++) {
        const ch = selector[i];
        if (ch === '(' || ch === '[') depth++;
        if (ch === ')' || ch === ']') depth--;
        if ((ch === ',' && depth === 0) || i === selector.length) { parts.push(selector.slice(start, i)); start = i + 1; }
    }
    parts.forEach(part => {
        let a = 0, b = 0, c = 0, rest = part;
        rest = rest.replace(/\[[^\]]*\]/g, () => { b++; return ' '; });
        rest = rest.replace(/:(not|is|has|where)\(([^)]*)\)/g, (match, name, arg) => {
            if (name !== 'where') { const inner = fundSpecificity(arg); a += inner[0]; b += inner[1]; c += inner[2]; }
            return ' ';
        });
        rest = rest.replace(/::[\w-]+|:(first-line|first-letter|before|after)\b/g, () => { c++; return ' '; });
        rest = rest.replace(/:[\w-]+(\([^)]*\))?/g, () => { b++; return ' '; });
        rest = rest.replace(/#[\w-]+/g, () => { a++; return ' '; });
        rest = rest.replace(/\.[\w-]+/g, () => { b++; return ' '; });
        rest = rest.replace(/[A-Za-z][\w-]*/g, () => { c++; return ' '; });
        if (fundCompareSpec([a, b, c], best) > 0) best = [a, b, c];
    });
    return best;
}

// Returns { valid, count } where count is null when it cannot be computed.
function fundCheckSelector(selector) {
    const probe = document.createElement('template');
    probe.innerHTML = FUND_SEL_HTML;
    try {
        return { valid: true, count: probe.content.querySelectorAll(selector).length };
    } catch (error) {
        const valid = typeof CSS !== 'undefined' && CSS.supports && CSS.supports(`selector(${selector})`);
        return { valid, count: null };
    }
}

function fundSelectors() {
    const state = { selector: 'p', preset: 'p', custom: false };
    const stage = fundEl('div', 'fund-stage');
    const root = fundShadow(stage);
    const count = fundEl('p', 'fund-count');
    count.setAttribute('role', 'status');
    const spec = fundEl('p', 'fund-spec');
    const legend = fundEl('p', 'field-help', 'Especificitat (a, b, c): a = ids · b = classes, atributs i pseudo-classes · c = etiquetes i pseudo-elements. En una llista es mostra la més alta.');
    const info = fundEl('div', 'fund-info');
    info.append(count, spec);
    const source = fundEl('pre', 'fund-source');
    source.textContent = FUND_SEL_HTML;
    source.tabIndex = 0;
    source.setAttribute('aria-label', 'Codi HTML del document d’exemple');
    const explain = fundEl('p', 'fund-explain');
    explain.setAttribute('role', 'status');
    const error = fundEl('p', 'fund-error', 'Selector no vàlid. Es manté l’últim resultat vàlid.');
    error.hidden = true;
    const buttons = fundButtons(FUND_SEL_PRESETS.map(p => ({ value: p[0], label: p[0], title: p[1] })), pick, 'Selectors d’exemple');
    const field = fundEl('input');
    Object.assign(field, { type: 'text', spellcheck: false, autocomplete: 'off', placeholder: 'p.intro a' });
    const fieldWrap = fundEl('label', 'fund-field fund-field-wide');
    fieldWrap.append(fundEl('span', 'fund-field-label', 'Escriu el teu selector'), field);

    function render() {
        const sel = state.selector;
        fundPaint(root, FUND_SEL_BASE, fundRule(sel, ['background-color: #fde68a;', 'outline: 2px solid #d97706;']), FUND_SEL_HTML);
        const check = fundCheckSelector(sel);
        if (/::|:(first-line|first-letter|before|after)\b/.test(sel)) count.textContent = 'Selecciona una part d’un element, no un element sencer: no es pot comptar.';
        else if (/:(hover|focus|active|visited|focus-within|focus-visible)/.test(sel)) count.textContent = 'Depèn de l’estat: passa el ratolí per l’enllaç per veure’n l’efecte.';
        else if (check.count === null) count.textContent = 'No es pot comptar amb aquest selector.';
        else count.textContent = `Coincideix amb ${check.count} ${check.count === 1 ? 'element' : 'elements'}`;
        spec.textContent = `Especificitat: (${fundSpecificity(sel).join(', ')})`;
        const preset = FUND_SEL_PRESETS.find(p => p[0] === state.preset);
        explain.textContent = state.custom || !preset ? 'Selector propi: prova combinacions i mira com canvien els elements seleccionats i l’especificitat.' : `${preset[0]} (${preset[1]}): ${preset[2]}`;
        fundChanged();
    }
    function pick(value) {
        state.selector = value;
        state.preset = value;
        state.custom = false;
        field.value = '';
        field.setAttribute('aria-invalid', 'false');
        error.hidden = true;
        buttons.mark(value);
        render();
    }
    field.addEventListener('input', () => {
        const text = field.value.trim();
        if (!text) { error.hidden = true; field.setAttribute('aria-invalid', 'false'); return; }
        buttons.mark(null);
        const check = fundCheckSelector(text);
        field.setAttribute('aria-invalid', String(!check.valid));
        error.hidden = check.valid;
        if (!check.valid) return;
        state.selector = text;
        state.custom = true;
        render();
    });
    return {
        stage,
        // The HTML sits right under the rendered result so both can be compared without scrolling.
        below: [source, info],
        controls: [fundPanel('Prova un selector', buttons.el), explain, fieldWrap, error, legend],
        getSource: () => ({ html: FUND_SEL_HTML, css: fundRule(state.selector, ['background-color: #fde68a;', 'outline: 2px solid #d97706;']) }),
        reset: () => pick('p'),
        codeProperties: () => ['background-color', 'outline']
    };
}

/* ---------- Cascade ---------- */

const FUND_CASCADE_BASE = ':host { display: block; color: #000; }\np { margin: 0; font: 700 24px/1.3 sans-serif; }';
const FUND_INLINE_COLOR = '#ea580c';

function fundCascadeSpecificity() {
    const rules = [
        { id: 'p', sel: 'p', color: '#2563eb', spec: [0, 0, 1], on: true },
        { id: 'nota', sel: '.nota', color: '#16a34a', spec: [0, 1, 0], on: true },
        { id: 'destacada', sel: '.destacada', color: '#0891b2', spec: [0, 1, 0], on: true },
        { id: 'pnota', sel: 'p.nota', color: '#9333ea', spec: [0, 1, 1], on: false },
        { id: 'avis', sel: '#avis', color: '#dc2626', spec: [1, 0, 0], on: false }
    ];
    const inline = { id: 'inline', sel: 'style', color: FUND_INLINE_COLOR, spec: [1, 0, 0, 0], on: false };
    const state = { important: false, swap: false };
    const stage = fundEl('div', 'fund-stage');
    const root = fundShadow(stage);
    const verdict = fundEl('p', 'fund-explain');
    verdict.setAttribute('role', 'status');
    const rows = [];
    const list = fundEl('div', 'fund-rules');

    [...rules, inline].forEach(rule => {
        const check = fundCheck('', on => { rule.on = on; render(); });
        const code = fundEl('code', 'fund-rule-code', rule !== inline ? `${rule.sel} { color: ${rule.color}; }` : `style="color: ${rule.color};"`);
        const swatch = fundEl('span', 'fund-dot');
        swatch.style.background = rule.color;
        swatch.setAttribute('aria-hidden', 'true');
        const badge = fundEl('span', 'fund-badge');
        const status = fundEl('span', 'fund-status');
        const row = fundEl('div', 'fund-rule');
        check.input.setAttribute('aria-label', `Activa ${rule === inline ? 'l’estil en línia' : rule.sel}`);
        check.wrap.append(swatch, code);
        row.append(check.wrap, badge, status);
        list.append(row);
        rows.push({ rule, check, badge, status, row });
    });
    const important = fundCheck('Afegeix !important a la regla p', on => { state.important = on; render(); });
    const swap = fundCheck('Escriu .destacada abans de .nota', on => { state.swap = on; render(); });

    const ordered = () => {
        const list2 = [...rules];
        if (state.swap) [list2[1], list2[2]] = [list2[2], list2[1]];
        return list2;
    };
    const declaration = rule => `color: ${rule.color}${rule.id === 'p' && state.important ? ' !important' : ''};`;

    function winner() {
        const active = ordered().filter(rule => rule.on);
        const imp = active.find(rule => rule.id === 'p' && state.important);
        if (imp) return { rule: imp, why: `Guanya p: !important passa per davant de tot, fins i tot de l’estil en línia i dels ids.` };
        if (inline.on) return { rule: inline, why: 'Guanya l’estil en línia (style="…"): té prioritat sobre qualsevol selector.' };
        if (!active.length) return null;
        let best = null;
        active.forEach(rule => { if (!best || fundCompareSpec(rule.spec, best.spec) >= 0) best = rule; });
        const tie = [...active].reverse().find(rule => rule !== best && fundCompareSpec(rule.spec, best.spec) === 0);
        if (tie) return { rule: best, why: `Guanya ${best.sel}: té la mateixa especificitat que ${tie.sel} ${fundSpecText(best.spec)} i està escrita més avall.` };
        const others = active.filter(rule => rule !== best).sort((a, b) => fundCompareSpec(b.spec, a.spec));
        if (!others.length) return { rule: best, why: `Guanya ${best.sel}: és l’única regla activada.` };
        return { rule: best, why: `Guanya ${best.sel}: la seva especificitat ${fundSpecText(best.spec)} és més alta que la de ${others[0].sel} ${fundSpecText(others[0].spec)}.` };
    }
    const cssText = () => ordered().filter(rule => rule.on).map(rule => fundRule(rule.sel, [declaration(rule)])).join('\n\n');
    const htmlText = () => `<p id="avis" class="nota destacada"${inline.on ? ` style="color: ${inline.color};"` : ''}>Quin color guanya?</p>`;

    function render() {
        fundPaint(root, FUND_CASCADE_BASE, cssText(), htmlText());
        const win = winner();
        const order = ordered().filter(rule => rule.on);
        rows.forEach(({ rule, badge, status, row }) => {
            const isInline = rule === inline;
            const pos = order.indexOf(rule);
            badge.textContent = isInline ? 'En línia (1,0,0,0)' : `${fundSpecText(rule.spec)}${pos >= 0 ? ` · regla ${pos + 1}` : ''}`;
            row.classList.toggle('fund-rule-lost', rule.on && win?.rule !== rule);
            row.classList.toggle('fund-rule-off', !rule.on);
            status.textContent = !rule.on ? 'Desactivada' : win?.rule === rule ? 'Guanya' : 'Perd';
        });
        verdict.textContent = win ? win.why : 'No hi ha cap regla activada: el text es veu amb el color per defecte (negre).';
        fundChanged();
    }
    function reset() {
        rules.forEach((rule, i) => { rule.on = i < 3; });
        inline.on = false;
        state.important = false;
        state.swap = false;
        rows.forEach(({ rule, check }) => { check.input.checked = rule.on; });
        important.input.checked = false;
        swap.input.checked = false;
        render();
    }
    return {
        stage,
        below: [verdict],
        controls: [fundPanel('Regles que competeixen', list), important.wrap, swap.wrap,
            fundEl('p', 'field-help', 'Ordre de la cascada: !important, estil en línia, especificitat i, si empaten, l’última regla escrita.')],
        getSource: () => ({ html: htmlText(), css: cssText() || '/* Cap regla activada */' }),
        reset,
        codeProperties: () => ['color']
    };
}

function fundCascadeInheritance() {
    const html = '<div class="pare">\n  <p>Soc un paràgraf fill.</p>\n  <a href="#">Soc un enllaç fill.</a>\n</div>';
    const props = [
        { css: 'color: #9333ea;', on: true, tag: 'S’hereta', note: 'El color del text passa als fills (menys a l’enllaç, que el navegador pinta de blau).' },
        { css: 'font-family: Georgia, serif;', on: false, tag: 'S’hereta', note: 'Les propietats de text com la tipografia passen als fills.' },
        { css: 'border: 2px solid #9333ea;', on: true, tag: 'No s’hereta', note: 'Cada element dibuixa la seva pròpia vora.' },
        { css: 'padding: 16px;', on: false, tag: 'No s’hereta', note: 'L’espai interior és només del pare.' }
    ];
    const state = { forceBorder: false, linkColor: false };
    const stage = fundEl('div', 'fund-stage');
    const root = fundShadow(stage);
    const notes = fundEl('ul', 'fund-notes');
    notes.setAttribute('aria-live', 'polite');
    const rows = props.map(prop => {
        const check = fundCheck('', on => { prop.on = on; render(); }, prop.css);
        const tag = fundEl('strong', prop.tag === 'S’hereta' ? 'fund-tag fund-tag-yes' : 'fund-tag', prop.tag);
        const row = fundEl('div', 'fund-inherit-row');
        row.append(check.wrap, tag, fundEl('span', 'field-help', prop.note));
        return { check, row };
    });
    const border = fundCheck('Força l’herència: .pare p { border: inherit; }', on => { state.forceBorder = on; render(); });
    const link = fundCheck('L’enllaç també: .pare a { color: inherit; }', on => { state.linkColor = on; render(); });

    function cssText() {
        const lines = props.filter(prop => prop.on).map(prop => prop.css);
        const rules = [fundRule('.pare', lines.length ? lines : ['/* Cap declaració activada */'])];
        if (state.forceBorder) rules.push(fundRule('.pare p', ['border: inherit;']));
        if (state.linkColor) rules.push(fundRule('.pare a', ['color: inherit;']));
        return rules.join('\n\n');
    }
    function render() {
        fundPaint(root, ':host { display: block; font: 16px/1.5 sans-serif; color: #17263c; }\np { margin: 0 0 6px; }', cssText(), html);
        const lines = [];
        const [color, font, borderProp, padding] = props;
        if (color.on) lines.push(state.linkColor ? 'Paràgraf i enllaç tenen el color del pare: a l’enllaç ho forcem amb inherit.' : 'El paràgraf hereta el color, però l’enllaç no: el navegador li dona el seu propi color.');
        if (font.on) lines.push('Paràgraf i enllaç hereten la tipografia.');
        if (borderProp.on) lines.push(state.forceBorder ? 'El paràgraf copia la vora del pare perquè ho demanem amb inherit.' : 'Els fills no tenen vora: border no s’hereta.');
        else if (state.forceBorder) lines.push('border: inherit no fa res: el pare no té vora per copiar.');
        if (padding.on) lines.push('Només el pare té espai interior: padding no s’hereta.');
        if (state.linkColor && !color.on) lines.push('color: inherit a l’enllaç no canvia res: el pare no té cap color definit.');
        if (!lines.length) lines.push('No hi ha cap declaració activada: tot es veu amb els estils per defecte.');
        notes.replaceChildren(...lines.map(text => fundEl('li', '', text)));
        fundChanged();
    }
    function reset() {
        props.forEach((prop, i) => { prop.on = i === 0 || i === 2; rows[i].check.input.checked = prop.on; });
        state.forceBorder = false;
        state.linkColor = false;
        border.input.checked = false;
        link.input.checked = false;
        render();
    }
    return {
        stage,
        below: [notes],
        controls: [fundPanel('Declaracions de .pare', ...rows.map(r => r.row)), fundPanel('Força l’herència', border.wrap, link.wrap)],
        getSource: () => ({ html, css: cssText() }),
        reset,
        codeProperties: () => ['color', 'font-family', 'border', 'padding']
    };
}

/* ---------- Units ---------- */

const FUND_UNIT_DEFAULTS = { px: 200, '%': 50, em: 10, rem: 10, vw: 20, ch: 20 };

function fundUnitWidth() {
    const state = { unit: 'px', value: 200, width: 400, size: 16 };
    const stage = fundEl('div', 'fund-stage fund-stage-scroll');
    const root = fundShadow(stage);
    const caption = fundEl('p', 'fund-caption');
    const readout = fundEl('p', 'fund-readout');
    readout.setAttribute('role', 'status');
    const explain = fundEl('p', 'fund-explain');
    const buttons = fundButtons(['px', '%', 'em', 'rem', 'vw', 'ch'].map(u => ({ value: u, label: u })), pickUnit, 'Unitat de l’amplada');
    const number = fundNumber('Valor de l’amplada de .exemple', value => {
        const parsed = parseFloat(value);
        if (Number.isNaN(parsed) || parsed < 0) return;
        state.value = Math.min(parsed, 2000);
        render();
    });
    number.input.step = '1';
    const width = fundRange('Amplada del contenidor', 200, 480, 400, 'px', v => { state.width = v; render(); });
    const size = fundRange('font-size del contenidor', 10, 28, 16, 'px', v => { state.size = v; render(); });
    let observer = null;

    const cssText = () => [
        fundRule('.contenidor', [`width: ${state.width}px;`, 'padding: 8px;', 'border: 2px dashed #94a3b8;', `font-size: ${state.size}px;`, 'font-family: sans-serif;']),
        fundRule('.exemple', [`width: ${state.value}${state.unit};`, 'height: 28px;', 'background: #2563eb;'])
    ].join('\n\n');
    const html = '<div class="contenidor">\n  <div class="exemple"></div>\n</div>';
    const measure = () => {
        const bar = root.querySelector('.exemple');
        const w = bar ? bar.getBoundingClientRect().width : 0;
        readout.textContent = `= ${Math.round(w * 10) / 10}px`;
    };
    function describe() {
        const rootSize = getComputedStyle(document.documentElement).fontSize;
        return {
            px: 'px: mida fixa en píxels, no depèn de res.',
            '%': 'El %: és un percentatge de l’amplada de l’element pare (aquí, el contenidor).',
            em: 'em: es calcula a partir del font-size d’aquest mateix element (aquí, el del contenidor, que hereta).',
            rem: `rem: es calcula a partir del font-size de l’arrel de la pàgina (<html>), ara ${rootSize}. Aquí no es pot canviar.`,
            vw: `vw: l’1% de l’amplada de la finestra del navegador (ara ${window.innerWidth}px).`,
            ch: 'ch: l’amplada del caràcter «0» en la tipografia de l’element.'
        }[state.unit];
    }
    function render() {
        fundPaint(root, ':host { display: block; }', cssText(), html);
        caption.textContent = `Contenidor: ${state.width}px d’ample · font-size ${state.size}px`;
        explain.textContent = describe();
        measure();
        if (typeof ResizeObserver !== 'undefined') {
            observer ||= new ResizeObserver(measure);
            observer.disconnect();
            const bar = root.querySelector('.exemple');
            if (bar) observer.observe(bar);
        }
        fundChanged();
    }
    function pickUnit(unit) {
        state.unit = unit;
        state.value = FUND_UNIT_DEFAULTS[unit];
        number.input.value = state.value;
        number.input.step = unit === 'em' || unit === 'rem' ? '0.5' : '1';
        buttons.mark(unit);
        render();
    }
    window.addEventListener('resize', () => { if (state.unit === 'vw') render(); });
    return {
        stage,
        below: [caption, readout, explain],
        controls: [fundPanel('Unitat', buttons.el), number.wrap, width.wrap, size.wrap],
        getSource: () => ({ html, css: cssText() }),
        reset: () => {
            state.width = 400; state.size = 16;
            width.set(400); size.set(16);
            pickUnit('px');
        },
        codeProperties: () => ['width', 'font-size']
    };
}

function fundUnitText() {
    const defaults = { px: 18, em: 1.2, rem: 1.2, '%': 120 };
    const limits = { px: [8, 60, 1], em: [0.5, 3, 0.1], rem: [0.5, 3, 0.1], '%': [50, 300, 10] };
    const notes = {
        px: 'px: la mida és fixa. Els tres nivells fan exactament el mateix.',
        em: 'em: es multiplica pel font-size del pare, així que els nivells creixen en cascada.',
        rem: 'rem: sempre es calcula a partir de l’arrel, per això els tres nivells són iguals.',
        '%': '%: també és relatiu al pare, així que, igual que em, es va acumulant.'
    };
    const state = { unit: 'em', value: 1.2 };
    const stage = fundEl('div', 'fund-stage');
    const root = fundShadow(stage);
    const sizes = fundEl('ul', 'fund-notes');
    sizes.setAttribute('aria-live', 'polite');
    const explain = fundEl('p', 'fund-explain');
    const buttons = fundButtons(['px', 'em', 'rem', '%'].map(u => ({ value: u, label: u })), pickUnit, 'Unitat del font-size');
    const number = fundNumber('Valor del font-size de .nivell', value => {
        const parsed = parseFloat(value);
        if (Number.isNaN(parsed) || parsed <= 0) return;
        const [min, max] = limits[state.unit];
        state.value = Math.min(Math.max(parsed, min), max * 2);
        render();
    });
    const html = '<div class="nivell">\n  Nivell 1\n  <div class="nivell">\n    Nivell 2\n    <div class="nivell">\n      Nivell 3\n    </div>\n  </div>\n</div>';
    const cssText = () => fundRule('.nivell', [`font-size: ${state.value}${state.unit};`, 'padding: 8px;', 'border: 1px solid #94a3b8;']);

    function render() {
        fundPaint(root, ':host { display: block; font-family: sans-serif; color: #17263c; }', cssText(), html);
        const boxes = [...root.querySelectorAll('.nivell')];
        sizes.replaceChildren(...boxes.map((box, i) => fundEl('li', '', `Nivell ${i + 1}: ${Math.round(parseFloat(getComputedStyle(box).fontSize) * 100) / 100}px`)));
        explain.textContent = notes[state.unit];
        fundChanged();
    }
    function pickUnit(unit) {
        state.unit = unit;
        state.value = defaults[unit];
        const [min, max, step] = limits[unit];
        Object.assign(number.input, { min, max, step });
        number.input.value = state.value;
        buttons.mark(unit);
        render();
    }
    return {
        stage,
        below: [sizes, explain],
        controls: [fundPanel('Unitat', buttons.el), number.wrap, fundEl('p', 'field-help', 'Tots els nivells tenen la mateixa declaració. Compara la mida calculada de cada un.')],
        getSource: () => ({ html, css: fundRule('.nivell', [`font-size: ${state.value}${state.unit};`, 'padding: 8px;', 'border: 1px solid #94a3b8;']) }),
        reset: () => pickUnit('em'),
        codeProperties: () => ['font-size']
    };
}

/* ---------- Colors ---------- */

const FUND_NAMES = [
    ['tomato', 255, 99, 71], ['gold', 255, 215, 0], ['teal', 0, 128, 128], ['rebeccapurple', 102, 51, 153],
    ['slategray', 112, 128, 144], ['black', 0, 0, 0], ['white', 255, 255, 255]
];
const FUND_NOTATIONS = [
    ['name', 'nom', 'Un nom en anglès, fàcil de recordar, però només n’hi ha unes 140.'],
    ['hex', 'hex', 'Una # i tres parelles de xifres hexadecimals (00–ff): vermell, verd i blau. Dues xifres més al final són l’opacitat.'],
    ['rgb', 'rgb()', 'Tres nombres de 0 a 255 per al vermell, el verd i el blau. Amb rgba() s’hi afegeix l’opacitat, de 0 a 1.'],
    ['hsl', 'hsl()', 'To (0–360, la roda de colors), saturació i claredat en %. Va bé per fer un color més clar o més apagat.']
];

function fundRgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    const l = (max + min) / 2;
    let h = 0;
    if (d) {
        if (max === r) h = ((g - b) / d) % 6;
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h = (h * 60 + 360) % 360;
    }
    const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
    return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}
function fundHslToRgb(h, s, l) {
    s /= 100; l /= 100;
    const k = n => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [f(0), f(8), f(4)].map(v => Math.round(v * 255));
}
function fundLuminance(rgb) {
    const [r, g, b] = rgb.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const fundContrast = (a, b) => { const [hi, lo] = [fundLuminance(a), fundLuminance(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
const fundHex2 = n => n.toString(16).padStart(2, '0');

function fundColors() {
    const state = { notation: 'hex' };
    const stage = fundEl('div', 'fund-stage');
    const checker = fundEl('div', 'fund-checker');
    const swatch = fundEl('div', 'fund-swatch', 'Text d’exemple');
    checker.append(swatch);
    stage.append(checker);
    const contrastText = fundEl('p', 'fund-count');
    contrastText.setAttribute('role', 'status');
    const table = fundEl('table', 'fund-table');
    table.innerHTML = '<caption>El mateix color, escrit de quatre maneres</caption><tbody></tbody>';
    const explain = fundEl('p', 'fund-explain');
    const notationButtons = fundButtons(FUND_NOTATIONS.map(n => ({ value: n[0], label: n[1] })), pick, 'Notació del color al codi');
    const nameButtons = fundButtons(FUND_NAMES.map(n => ({ value: n[0], label: n[0] })), name => {
        const entry = FUND_NAMES.find(n => n[0] === name);
        setRgb(entry[1], entry[2], entry[3]);
        render();
    }, 'Colors amb nom');
    const hue = fundRange('To (H)', 0, 360, 221, '°', () => fromHsl());
    const sat = fundRange('Saturació (S)', 0, 100, 83, '%', () => fromHsl());
    const light = fundRange('Claredat (L)', 0, 100, 53, '%', () => fromHsl());
    const alpha = fundRange('Opacitat', 0, 100, 100, '%', () => render());
    const red = fundRange('Vermell (R)', 0, 255, 37, '', () => fromRgb());
    const green = fundRange('Verd (G)', 0, 255, 99, '', () => fromRgb());
    const blue = fundRange('Blau (B)', 0, 255, 235, '', () => fromRgb());

    const getRgb = () => [red, green, blue].map(slider => Number(slider.input.value));
    function setRgb(r, g, b) {
        red.set(r); green.set(g); blue.set(b);
        syncHsl();
    }
    function syncHsl() {
        const [h, s, l] = fundRgbToHsl(...getRgb());
        if (s > 0) hue.set(h);
        sat.set(s);
        light.set(l);
    }
    function fromHsl() {
        const [r, g, b] = fundHslToRgb(Number(hue.input.value), Number(sat.input.value), Number(light.input.value));
        red.set(r); green.set(g); blue.set(b);
        render();
    }
    function fromRgb() { syncHsl(); render(); }

    function notations() {
        const rgb = getRgb();
        const a = Number(alpha.input.value);
        const alphaText = String(Math.round(a) / 100);
        const named = FUND_NAMES.find(n => n[1] === rgb[0] && n[2] === rgb[1] && n[3] === rgb[2]);
        const hex = `#${rgb.map(fundHex2).join('')}${a < 100 ? fundHex2(Math.round(a * 255 / 100)) : ''}`;
        const hsl = [hue, sat, light].map(slider => Number(slider.input.value));
        return {
            name: named && a === 100 ? named[0] : null,
            hex,
            rgb: a < 100 ? `rgba(${rgb.join(', ')}, ${alphaText})` : `rgb(${rgb.join(', ')})`,
            hsl: a < 100 ? `hsla(${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%, ${alphaText})` : `hsl(${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%)`
        };
    }
    const composite = () => { const a = Number(alpha.input.value) / 100; return getRgb().map(v => Math.round(v * a + 255 * (1 - a))); };
    const textColor = () => { const bg = composite(); return fundContrast([255, 255, 255], bg) >= fundContrast([0, 0, 0], bg) ? '#ffffff' : '#000000'; };
    const usedValue = n => (state.notation === 'name' && n.name ? n.name : state.notation === 'name' ? n.hex : n[state.notation]);

    function render() {
        const n = notations();
        const value = usedValue(n);
        swatch.style.backgroundColor = value;
        swatch.style.color = textColor();
        const bg = composite();
        const ratio = fundContrast(textColor() === '#ffffff' ? [255, 255, 255] : [0, 0, 0], bg);
        contrastText.textContent = `Contrast ${ratio.toFixed(1)}:1 · ${ratio >= 4.5 ? 'llegible' : 'poc contrast'}${Number(alpha.input.value) < 100 ? ' (calculat sobre fons blanc)' : ''}`;
        const used = state.notation === 'name' && !n.name ? 'hex' : state.notation;
        table.querySelector('tbody').replaceChildren(...FUND_NOTATIONS.map(([key, label]) => {
            const row = fundEl('tr', key === used ? 'fund-table-active' : '');
            row.append(fundEl('th', '', label), fundEl('td', '', n[key] || 'cap nom exacte'), fundEl('td', '', key === used ? '← en ús' : ''));
            return row;
        }));
        nameButtons.mark(n.name || FUND_NAMES.find(e => e[1] === getRgb()[0] && e[2] === getRgb()[1] && e[3] === getRgb()[2])?.[0] || null);
        const info = FUND_NOTATIONS.find(item => item[0] === state.notation)[2];
        explain.textContent = state.notation === 'name' && !n.name ? `${info} Aquest color (o la seva opacitat) no es pot dir amb un nom, així que s’escriu en hex.` : info;
        fundChanged();
    }
    function pick(notation) {
        state.notation = notation;
        notationButtons.mark(notation);
        render();
    }
    const cssText = () => fundRule('.exemple', [`background-color: ${usedValue(notations())};`, `color: ${textColor()};`]);
    return {
        stage,
        below: [contrastText, table, explain],
        controls: [fundPanel('Com s’escriu al codi', notationButtons.el), fundPanel('Colors amb nom', nameButtons.el),
            hue.wrap, sat.wrap, light.wrap, alpha.wrap, red.wrap, green.wrap, blue.wrap],
        getSource: () => ({ html: '<div class="exemple">Text d’exemple</div>', css: cssText() }),
        reset: () => {
            alpha.set(100);
            setRgb(37, 99, 235);
            pick('hex');
        },
        codeProperties: () => ['background-color', 'color']
    };
}

/* ---------- Variables ---------- */

function fundVariables() {
    const state = { main: '#2563eb', space: 16, radius: 8, override: false, alt: '#db2777' };
    const stage = fundEl('div', 'fund-stage');
    const root = fundShadow(stage);
    const main = fundColorInput('--color-principal', state.main, v => { state.main = v; render(); });
    const space = fundRange('--espai', 4, 32, 16, 'px', v => { state.space = v; render(); });
    const radius = fundRange('--radi', 0, 24, 8, 'px', v => { state.radius = v; render(); });
    const override = fundCheck('Redefineix la variable dins de .alternativa', on => { state.override = on; render(); });
    const alt = fundColorInput('--color-principal dins de .alternativa', state.alt, v => { state.alt = v; render(); });
    const help = fundEl('ul', 'fund-notes');
    ['Es declara amb dos guions, com --espai, normalment dins de :root perquè estigui disponible a tota la pàgina.',
        'S’usa amb var(--espai): si canvies el valor en un sol lloc, canvia a tot arreu.',
        'Si redefineixes la variable dins d’un element, només val per a ell i els seus descendents.',
        'var(--no-existeix, #64748b) usa el segon valor quan la variable no existeix (mira la insígnia).']
        .forEach(text => help.append(fundEl('li', '', text)));

    const html = ['Pla bàsic', 'Pla avançat'].map((title, i) => `<div class="targeta${i ? ' alternativa' : ''}">\n  <h3>${title}</h3>\n  <p>${i ? 'Per a equips petits.' : 'Per començar a provar.'}</p>\n  <span class="insignia">${i ? 'Popular' : 'Nou'}</span>\n  <button class="boto" type="button">Tria</button>\n</div>`).join('\n\n');
    const cssText = () => [
        fundRule(':root', [`--color-principal: ${state.main};`, `--espai: ${state.space}px;`, `--radi: ${state.radius}px;`]),
        fundRule('.targeta', ['padding: var(--espai);', 'border: 2px solid var(--color-principal);', 'border-radius: var(--radi);']),
        fundRule('.targeta h3', ['margin: 0 0 8px;', 'color: var(--color-principal);']),
        fundRule('.insignia', ['display: inline-block;', 'padding: 2px 8px;', 'border-radius: var(--radi);', 'background: var(--no-existeix, #64748b);', 'color: #ffffff;']),
        fundRule('.boto', ['padding: 8px 14px;', 'border: 0;', 'border-radius: var(--radi);', 'background: var(--color-principal);', 'color: #ffffff;']),
        ...(state.override ? [fundRule('.alternativa', [`--color-principal: ${state.alt};`])] : [])
    ].join('\n\n');
    function render() {
        // :root only exists in the page, so inside the shadow copy it becomes :host.
        fundPaint(root, ':host { display: block; font: 14px/1.4 sans-serif; color: #17263c; }\n.targeta { margin-bottom: 12px; }', cssText().replace(':root {', ':host {'), html);
        alt.input.disabled = !state.override;
        fundChanged();
    }
    return {
        stage,
        controls: [main.wrap, space.wrap, radius.wrap, override.wrap, alt.wrap, help],
        getSource: () => ({ html, css: cssText() }),
        reset: () => {
            Object.assign(state, { main: '#2563eb', space: 16, radius: 8, override: false, alt: '#db2777' });
            main.input.value = state.main; alt.input.value = state.alt; override.input.checked = false;
            space.set(16); radius.set(8);
            render();
        },
        codeProperties: () => ['--color-principal', '--espai', '--radi']
    };
}

/* ---------- Setup ---------- */

function setupFundamentals() {
    fundBuild('selectors', [], [fundSelectors]);
    fundBuild('cascade', ['Especificitat i ordre', 'Herència'], [fundCascadeSpecificity, fundCascadeInheritance]);
    fundBuild('units', ['Amplada', 'Mida del text'], [fundUnitWidth, fundUnitText]);
    fundBuild('colors', [], [fundColors]);
    fundBuild('variables', [], [fundVariables]);
}
