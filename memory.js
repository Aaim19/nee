const breezeGarden = document.getElementById("breeze-garden");
const SVG_NS = "http://www.w3.org/2000/svg";

const PALETTES = [
    { outer: "#e88ca5", mid: "#f4b6c8", core: "#f5c542" },
    { outer: "#d96b8b", mid: "#f2a7be", core: "#f7d060" },
    { outer: "#f0a396", mid: "#fad0c4", core: "#e8b44c" }
];

function createBloomingFlowerSvg(palette) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "-60 -60 120 120");
    svg.setAttribute("class", "blowing-flower");
    svg.setAttribute("aria-hidden", "true");

    // Outer peony petals
    for (let i = 0; i < 8; i++) {
        const petal = document.createElementNS(SVG_NS, "ellipse");
        petal.setAttribute("cx", "0");
        petal.setAttribute("cy", "-28");
        petal.setAttribute("rx", "17");
        petal.setAttribute("ry", "26");
        petal.setAttribute("fill", palette.outer);
        petal.setAttribute("transform", `rotate(${i * 45})`);
        svg.appendChild(petal);
    }

    // Inner ruffled petals
    for (let i = 0; i < 6; i++) {
        const inner = document.createElementNS(SVG_NS, "ellipse");
        inner.setAttribute("cx", "0");
        inner.setAttribute("cy", "-16");
        inner.setAttribute("rx", "12");
        inner.setAttribute("ry", "18");
        inner.setAttribute("fill", palette.mid);
        inner.setAttribute("transform", `rotate(${i * 60 + 22})`);
        svg.appendChild(inner);
    }

    // Center bud
    const center = document.createElementNS(SVG_NS, "circle");
    center.setAttribute("cx", "0");
    center.setAttribute("cy", "0");
    center.setAttribute("r", "10");
    center.setAttribute("fill", palette.core);
    svg.appendChild(center);

    return svg;
}

function createBlowingFlower(index) {
    const palette = PALETTES[index % PALETTES.length];
    const flower = createBloomingFlowerSvg(palette);

    const startLeft = (Math.random() * 104 - 2).toFixed(1);
    const startTop = (20 + Math.random() * 90).toFixed(1);

    const driftX = (Math.random() * 240 - 80).toFixed(0) + "px";
    const driftY = (-460 - Math.random() * 340).toFixed(0) + "px";
    const spin = (Math.random() * 200 - 100).toFixed(0) + "deg";
    const duration = (2.2 + Math.random() * 1.1).toFixed(2) + "s";
    const delay = (index * 0.04).toFixed(2) + "s";
    const size = (64 + Math.random() * 68).toFixed(0) + "px";

    flower.style.left = startLeft + "%";
    flower.style.top = startTop + "%";
    flower.style.width = size;
    flower.style.height = size;
    flower.style.setProperty("--drift-x", driftX);
    flower.style.setProperty("--drift-y", driftY);
    flower.style.setProperty("--spin", spin);
    flower.style.setProperty("--duration", duration);
    flower.style.setProperty("--delay", delay);

    breezeGarden.appendChild(flower);
}

if (breezeGarden) {
    for (let i = 0; i < 36; i++) {
        createBlowingFlower(i);
    }

    // Gradually fade the whole flower layer out into the letter
    setTimeout(() => {
        breezeGarden.classList.add("is-fading");
    }, 2400);

    setTimeout(() => {
        if (breezeGarden.parentNode) {
            breezeGarden.remove();
        }
    }, 3600);
}
