// 1. HEART + "HEY MILOVE!" POPS UP FIRST, GRADUALLY FADES AWAY, THEN REVEALS THE LOCK SCREEN
window.addEventListener("DOMContentLoaded", () => {
    const introLayer = document.getElementById("heart-intro");
    const lockContainer = document.getElementById("lock-container");
    const grid = document.getElementById("pixel-heart-grid");

    const heartMap = [
        [0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0],
        [0, 1, 2, 2, 1, 1, 0, 1, 1, 1, 1, 1, 0],
        [1, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
        [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
        [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
        [0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0]
    ];

    heartMap.forEach((row, rIdx) => {
        row.forEach((cell, cIdx) => {
            const div = document.createElement("div");
            div.classList.add("pixel-cell");

            if (cell > 0) {
                div.classList.add("pixel-block");
                if (cell === 2) div.classList.add("highlight");
                div.style.animationDelay = `${(rIdx + cIdx) * 0.035}s`;
            }

            grid.appendChild(div);
        });
    });

    // Gradually fade out the heart + "Hey Milove!"
    setTimeout(() => {
        if (introLayer) introLayer.classList.add("fade-out");
    }, 1350);

    // Gradually fade in the lock screen right after
    setTimeout(() => {
        if (lockContainer) lockContainer.classList.add("is-visible");
    }, 1750);

    // Clean up the intro element once completely faded
    setTimeout(() => {
        if (introLayer) introLayer.remove();
    }, 2350);
});

// 2. PASSCODE LOGIC
let currentCode = "";

function addDigit(digit) {
    if (currentCode.length < 4) {
        currentCode = currentCode + digit;
        updateDisplay();
    }
}

function clearCode() {
    currentCode = "";
    updateDisplay();
}

function updateDisplay() {
    let displayBox = document.getElementById("code-display");

    if (currentCode === "") {
        displayBox.innerText = "_ _ _ _";
    } else {
        let remaining = 4 - currentCode.length;
        let blanks = " _".repeat(remaining);
        displayBox.innerText = currentCode + blanks;
    }
}

function checkPasscode() {
    let secretCode = "1202";

    if (currentCode === secretCode) {
        window.location.href = "birthday.html";
    } else {
        let card = document.getElementById("parchment-card");
        card.classList.remove("shake");
        void card.offsetWidth;
        card.classList.add("shake");

        document.getElementById("wrong-popup").classList.add("show");
        clearCode();
    }
}

function closePopup() {
    document.getElementById("wrong-popup").classList.remove("show");
}
