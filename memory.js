const breezeGarden = document.getElementById("breeze-garden");

// Put your exact PNG filenames from the Nee folder here
const flowerImages = [
    "flower1.jpg",
    "flower2.jpg",
    "flower3.jpg"
];

function createBlowingFlower(index) {
    const img = document.createElement("img");
    img.className = "blowing-flower";
    img.src = flowerImages[index % flowerImages.length];
    img.alt = "";

    const startLeft = (Math.random() * 105 - 5).toFixed(1);
    const startTop = (15 + Math.random() * 95).toFixed(1);

    const driftX = (Math.random() * 260 - 90).toFixed(0) + "px";
    const driftY = (-480 - Math.random() * 380).toFixed(0) + "px";
    const spin = (Math.random() * 220 - 110).toFixed(0) + "deg";
    const duration = (2.6 + Math.random() * 1.4).toFixed(2) + "s";
    const delay = (index * 0.045).toFixed(2) + "s";

    const width = (95 + Math.random() * 95).toFixed(0) + "px";

    img.style.left = startLeft + "%";
    img.style.top = startTop + "%";
    img.style.width = width;
    img.style.height = "auto";
    img.style.setProperty("--drift-x", driftX);
    img.style.setProperty("--drift-y", driftY);
    img.style.setProperty("--spin", spin);
    img.style.setProperty("--duration", duration);
    img.style.setProperty("--delay", delay);

    breezeGarden.appendChild(img);
}

for (let i = 0; i < 45; i++) {
    createBlowingFlower(i);
}

setTimeout(() => {
    if (breezeGarden) {
        breezeGarden.remove();
    }
}, 5200);
