const LANGUAGES = [
    { lang: "Dhivehi", country: "Maldives", phrase: "theena dheke loabi vei" },
    { lang: "English", country: "Global", phrase: "I love you" },
    { lang: "Spanish", country: "Spain / Mexico", phrase: "Te amo" },
    { lang: "French", country: "France", phrase: "Je t’aime" },
    { lang: "Italian", country: "Italy", phrase: "Ti amo" },
    { lang: "Portuguese", country: "Brazil / Portugal", phrase: "Eu te amo" },
    { lang: "German", country: "Germany", phrase: "Ich liebe dich" },
    { lang: "Dutch", country: "Netherlands", phrase: "Ik hou van jou" },
    { lang: "Swedish", country: "Sweden", phrase: "Jag älskar dig" },
    { lang: "Norwegian", country: "Norway", phrase: "Jeg elsker deg" },
    { lang: "Danish", country: "Denmark", phrase: "Jeg elsker dig" },
    { lang: "Finnish", country: "Finland", phrase: "Minä rakastan sinua" },
    { lang: "Icelandic", country: "Iceland", phrase: "Ég elska þig" },
    { lang: "Polish", country: "Poland", phrase: "Kocham cię" },
    { lang: "Czech", country: "Czechia", phrase: "Miluji tě" },
    { lang: "Slovak", country: "Slovakia", phrase: "Ľúbim ťa" },
    { lang: "Hungarian", country: "Hungary", phrase: "Szeretlek" },
    { lang: "Romanian", country: "Romania", phrase: "Te iubesc" },
    { lang: "Bulgarian", country: "Bulgaria", phrase: "Обичам те" },
    { lang: "Greek", country: "Greece", phrase: "Σ’ αγαπώ" },
    { lang: "Russian", country: "Russia", phrase: "Я тебя люблю" },
    { lang: "Ukrainian", country: "Ukraine", phrase: "Я тебе кохаю" },
    { lang: "Serbian", country: "Serbia", phrase: "Волим те" },
    { lang: "Croatian", country: "Croatia", phrase: "Volim te" },
    { lang: "Turkish", country: "Turkey", phrase: "Seni seviyorum" },
    { lang: "Arabic", country: "MENA", phrase: "أحبك" },
    { lang: "Persian", country: "Iran", phrase: "دوستت دارم" },
    { lang: "Hebrew", country: "Israel", phrase: "אני אוהב אותך" },
    { lang: "Hindi", country: "India", phrase: "मैं तुमसे प्यार करता हूँ" },
    { lang: "Bengali", country: "Bangladesh / India", phrase: "আমি তোমাকে ভালোবাসি" },
    { lang: "Tamil", country: "Sri Lanka / India", phrase: "நான் உன்னை காதலிக்கிறேன்" },
    { lang: "Telugu", country: "India", phrase: "నేను నిన్ను ప్రేమిస్తున్నాను" },
    { lang: "Urdu", country: "Pakistan", phrase: "میں تم سے پیار کرتا ہوں" },
    { lang: "Nepali", country: "Nepal", phrase: "म तिमीलाई माया गर्छु" },
    { lang: "Sinhala", country: "Sri Lanka", phrase: "මම ඔයාට ආදරෙයි" },
    { lang: "Japanese", country: "Japan", phrase: "愛してる" },
    { lang: "Korean", country: "South Korea", phrase: "사랑해" },
    { lang: "Mandarin", country: "China / Taiwan", phrase: "我爱你" },
    { lang: "Cantonese", country: "Hong Kong", phrase: "我鍾意你" },
    { lang: "Vietnamese", country: "Vietnam", phrase: "Anh yêu em" },
    { lang: "Thai", country: "Thailand", phrase: "ฉันรักคุณ" },
    { lang: "Indonesian", country: "Indonesia", phrase: "Aku cinta kamu" },
    { lang: "Malay", country: "Malaysia", phrase: "Saya sayang kamu" },
    { lang: "Tagalog", country: "Philippines", phrase: "Mahal kita" },
    { lang: "Khmer", country: "Cambodia", phrase: "បងស្រឡាញ់អូន" },
    { lang: "Swahili", country: "East Africa", phrase: "Nakupenda" },
    { lang: "Amharic", country: "Ethiopia", phrase: "እወድሃለሁ" },
    { lang: "Yoruba", country: "Nigeria", phrase: "Mo nifẹ rẹ" },
    { lang: "Zulu", country: "South Africa", phrase: "Ngiyakuthanda" },
    { lang: "Afrikaans", country: "South Africa", phrase: "Ek is lief vir jou" },
    { lang: "Irish", country: "Ireland", phrase: "Tá grá agam ort" },
    { lang: "Scottish Gaelic", country: "Scotland", phrase: "Tha gaol agam ort" },
    { lang: "Welsh", country: "Wales", phrase: "Rwy'n dy garu di" },
    { lang: "Basque", country: "Basque Country", phrase: "Maite zaitut" },
    { lang: "Catalan", country: "Catalonia", phrase: "T’estimo" },
    { lang: "Estonian", country: "Estonia", phrase: "Ma armastan sind" },
    { lang: "Latvian", country: "Latvia", phrase: "Es tevi mīlu" },
    { lang: "Lithuanian", country: "Lithuania", phrase: "Aš tave myliu" }
];

const stage = document.getElementById("canvas-stage");
const flowerEl = document.getElementById("ascii-flower");
const nodeLayer = document.getElementById("node-layer");
const hudLang = document.getElementById("hud-lang");
const hudPhrase = document.getElementById("hud-phrase");

const COLS = 112;
const ROWS = 48;

const PALETTES = {
    blush: ["#ff7aa2", "#ff9ebb", "#ffc4d6", "#ffe3ec"],
    rose: ["#d93872", "#f25c92", "#ff8ab5", "#ffb8d1"],
    peach: ["#f2845c", "#ff9f7a", "#ffc2a3", "#ffe1cf"],
    lilac: ["#a879ff", "#c49eff", "#dec6ff", "#f2e6ff"],
    gold: ["#e09f1f", "#f7be38", "#ffd86b", "#fff0a8"],
    leaf: ["#2d6a4f", "#40916c", "#74c69d", "#b7e4c7"],
    stem: ["#2b593f", "#52b788"]
};

const RAMP = " .:-=+*#%@";
const POINTS = [];

function addPeony(cx, cy, cz, scale, paletteKey) {
    const pal = PALETTES[paletteKey];
    const rings = [
        { radius: 0.22, count: 6, lift: 0.04, cup: 0.24, colorIdx: 3 },
        { radius: 0.45, count: 8, lift: -0.04, cup: 0.34, colorIdx: 2 },
        { radius: 0.70, count: 10, lift: -0.11, cup: 0.30, colorIdx: 1 },
        { radius: 0.96, count: 12, lift: -0.04, cup: 0.22, colorIdx: 0 }
    ];

    rings.forEach((ring, rIdx) => {
        for (let p = 0; p < ring.count; p++) {
            const baseAngle = (p / ring.count) * Math.PI * 2 + rIdx * 0.48;
            const steps = 12;

            for (let s = 0; s <= steps; s++) {
                const u = s / steps;
                const arc = (u - 0.5) * (0.92 / (1 + rIdx * 0.14));
                const angle = baseAngle + arc;
                const notch = Math.pow(Math.sin(u * Math.PI), 0.65);
                const ruffle = Math.sin(u * Math.PI * 3 + p * 1.7) * 0.055 * scale;
                const rad = (ring.radius * (0.45 + 0.55 * notch)) * scale;

                const px = cx + Math.cos(angle) * rad;
                const pz = cz + Math.sin(angle) * rad;
                const py = cy + (ring.lift - notch * ring.cup + ruffle) * scale;

                const shade = Math.min(1, 0.25 + u * 0.55 + (rIdx / rings.length) * 0.2);
                const color = pal[Math.min(pal.length - 1, ring.colorIdx + (s > 8 ? 0 : -1 < 0 ? 0 : 0))];
                POINTS.push({ x: px, y: py, z: pz, kind: "petal", color, shade });
            }
        }
    });

    // Golden stamen core in center of bloom
    for (let k = 0; k < 48; k++) {
        const ang = k * 2.39996;
        const rad = Math.sqrt(k / 48) * 0.18 * scale;
        POINTS.push({
            x: cx + Math.cos(ang) * rad,
            y: cy + 0.08 * scale,
            z: cz + Math.sin(ang) * rad,
            kind: "core",
            color: PALETTES.gold[2 + (k % 2)],
            shade: 0.9
        });
    }
}

function addStem(x0, y0, z0, x1, y1, z1, bendX) {
    for (let i = 0; i <= 55; i++) {
        const t = i / 55;
        const x = x0 + (x1 - x0) * t + Math.sin(t * Math.PI) * bendX;
        const y = y0 + (y1 - y0) * t;
        const z = z0 + (z1 - z0) * t;
        POINTS.push({
            x,
            y,
            z,
            kind: "stem",
            color: PALETTES.stem[i % 2],
            shade: 0.55
        });
    }
}

function addLeaf(ax, ay, az, dx, dy, len, width) {
    for (let i = 0; i <= 16; i++) {
        const u = i / 16;
        const rx = ax + dx * len * u;
        const ry = ay + dy * len * u - Math.sin(u * Math.PI) * 0.08;
        const span = Math.sin(u * Math.PI) * width;

        for (let j = -6; j <= 6; j++) {
            const v = j / 6;
            const cIdx = Math.min(3, Math.floor((1 - Math.abs(v)) * 3.9));
            POINTS.push({
                x: rx - dy * v * span,
                y: ry + dx * v * span * 0.42,
                z: az + Math.sin(u * Math.PI) * 0.1,
                kind: "leaf",
                color: PALETTES.leaf[cIdx],
                shade: 0.45 + (1 - Math.abs(v)) * 0.45
            });
        }
    }
}

// 3 distinct multi-color peonies + stems + leaves
addPeony(0.0, -0.68, 0.16, 1.05, "blush");
addPeony(-1.05, -0.32, -0.18, 0.78, "rose");
addPeony(1.05, -0.28, -0.14, 0.80, "peach");

addStem(0.0, -0.36, 0.16, 0.0, 1.55, 0.02, 0.04);
addStem(-1.05, -0.06, -0.18, -0.10, 1.55, 0.02, -0.12);
addStem(1.05, -0.02, -0.14, 0.10, 1.55, 0.02, 0.12);

addLeaf(-0.06, 0.48, 0.08, -0.95, -0.16, 0.85, 0.25);
addLeaf(0.08, 0.62, 0.08, 0.96, -0.12, 0.90, 0.26);
addLeaf(-0.48, 0.92, 0.02, -0.85, 0.16, 0.68, 0.20);
addLeaf(0.50, 0.98, 0.02, 0.85, 0.18, 0.70, 0.20);

// Build cached DOM grid once (no innerHTML wipe per frame)
const cellSpans = [];
flowerEl.innerHTML = "";
for (let r = 0; r < ROWS; r++) {
    const rowDiv = document.createElement("span");
    rowDiv.className = "ascii-row";
    for (let c = 0; c < COLS; c++) {
        const sp = document.createElement("span");
        sp.className = "ascii-cell";
        sp.textContent = " ";
        rowDiv.appendChild(sp);
        cellSpans.push(sp);
    }
    flowerEl.appendChild(rowDiv);
}

// Clickable language nodes across the bouquet
const NODE_COUNT = 16;
const nodes = [];
const NODE_ANCHORS = [
    { x: 0.0, y: -1.16, z: 0.45 },
    { x: -0.78, y: -0.86, z: 0.42 },
    { x: 0.78, y: -0.84, z: 0.42 },
    { x: -1.42, y: -0.58, z: 0.22 },
    { x: 1.42, y: -0.54, z: 0.22 },
    { x: 0.0, y: -0.52, z: 0.72 },
    { x: -0.98, y: -0.12, z: 0.35 },
    { x: 0.98, y: -0.10, z: 0.35 },
    { x: -0.45, y: 0.18, z: 0.45 },
    { x: 0.45, y: 0.20, z: 0.45 },
    { x: -1.12, y: 0.56, z: 0.18 },
    { x: 1.12, y: 0.58, z: 0.18 },
    { x: -0.56, y: 0.96, z: 0.16 },
    { x: 0.56, y: 0.98, z: 0.16 },
    { x: 0.0, y: 1.18, z: 0.22 },
    { x: 0.0, y: 1.48, z: 0.18 }
];

for (let i = 0; i < NODE_COUNT; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "flower-node";
    btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = Number(btn.dataset.idx);
        if (!Number.isNaN(idx)) setActiveLanguage(idx);
    });
    nodeLayer.appendChild(btn);
    nodes.push({ btn, basePt: NODE_ANCHORS[i] });
}

let activeIdx = 0;
let rotX = -14;
let rotY = 0;
let isDragging = false;
let lastX = 0;
let lastY = 0;

function setActiveLanguage(idx) {
    activeIdx = (idx + LANGUAGES.length) % LANGUAGES.length;
    const item = LANGUAGES[activeIdx];
    hudLang.textContent = `${item.lang} · ${item.country}`;
    hudPhrase.textContent = item.phrase;
}

function rotate3D(p, rx, ry) {
    const cosY = Math.cos(ry);
    const sinY = Math.sin(ry);
    const x1 = p.x * cosY + p.z * sinY;
    const z1 = -p.x * sinY + p.z * cosY;

    const cosX = Math.cos(rx);
    const sinX = Math.sin(rx);
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = p.y * sinX + z1 * cosX;
    return { x: x1, y: y2, z: z2 };
}

function renderFrame() {
    const zBuf = new Float32Array(COLS * ROWS).fill(-Infinity);
    const chBuf = new Array(COLS * ROWS).fill(" ");
    const colBuf = new Array(COLS * ROWS).fill("transparent");

    const rx = (rotX * Math.PI) / 180;
    const ry = (rotY * Math.PI) / 180;
    const fov = 2.85;

    for (let i = 0; i < POINTS.length; i++) {
        const src = POINTS[i];
        const pt = rotate3D(src, rx, ry);
        const depth = pt.z + fov;
        if (depth <= 0.3) continue;

        const col = Math.round((pt.x / depth) * 58 + COLS * 0.5);
        const row = Math.round((pt.y / depth) * 26 + ROWS * 0.54);
        if (col < 0 || col >= COLS || row < 0 || row >= ROWS) continue;

        const idx = row * COLS + col;
        if (pt.z > zBuf[idx]) {
            zBuf[idx] = pt.z;
            const depthNorm = Math.max(0, Math.min(1, (pt.z + 1.3) / 2.6));
            const rIdx = Math.min(RAMP.length - 1, Math.floor((depthNorm * 0.65 + src.shade * 0.35) * (RAMP.length - 1)));
            chBuf[idx] = src.kind === "stem" ? (depthNorm > 0.5 ? "|" : ":") : src.kind === "core" ? "*" : RAMP[rIdx];
            colBuf[idx] = src.color;
        }
    }

    for (let i = 0; i < COLS * ROWS; i++) {
        const sp = cellSpans[i];
        const ch = chBuf[i];
        if (sp.textContent !== ch) sp.textContent = ch;
        if (sp.style.color !== colBuf[i]) sp.style.color = colBuf[i];
    }

    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < nodes.length; i++) {
        const { btn, basePt } = nodes[i];
        const pt = rotate3D(basePt, rx, ry);
        const depth = pt.z + fov;
        if (depth <= 0.3) {
            btn.style.visibility = "hidden";
            continue;
        }

        const px = ((pt.x / depth) * 0.92 + 0.5) * w;
        const py = ((pt.y / depth) * 0.92 + 0.54) * h;
        const langIdx = (activeIdx - Math.floor(NODE_COUNT / 2) + i + LANGUAGES.length * 4) % LANGUAGES.length;

        btn.style.visibility = "visible";
        btn.style.left = `${px}px`;
        btn.style.top = `${py}px`;
        btn.style.opacity = String(Math.max(0.45, Math.min(1, 1.55 - depth * 0.22)));
        btn.dataset.idx = String(langIdx);
        btn.textContent = LANGUAGES[langIdx].lang;
        btn.classList.toggle("is-active", langIdx === activeIdx);
    }
}

stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".flower-node") || e.target.closest(".back-btn")) return;
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
});

window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    rotY += (e.clientX - lastX) * 0.45;
    rotX = Math.max(-70, Math.min(70, rotX - (e.clientY - lastY) * 0.4));
    lastX = e.clientX;
    lastY = e.clientY;
});

window.addEventListener("pointerup", () => {
    isDragging = false;
});

function loop() {
    if (!isDragging) {
        rotY = (rotY + 0.32) % 360;
    }
    renderFrame();
    requestAnimationFrame(loop);
}

setActiveLanguage(0);
requestAnimationFrame(loop);
