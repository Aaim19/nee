const envelopeBox = document.getElementById("envelope-box");
const openEnvelopeBtn = document.getElementById("open-envelope-btn");
const closeEnvelopeBtn = document.getElementById("close-envelope-btn");

const audio = document.getElementById("audio-player");
const cdDisc = document.getElementById("cd-disc");
const cdTrackNum = document.getElementById("cd-track-num");
const statusTag = document.getElementById("status-tag");
const currentTitle = document.getElementById("current-title");
const currentArtist = document.getElementById("current-artist");
const playPauseBtn = document.getElementById("play-pause-btn");
const timeDisplay = document.getElementById("time-display");
const seekBar = document.getElementById("seek-bar");
const songCards = document.querySelectorAll(".song-card");
const songVibe = document.getElementById("song-vibe");
const lyricsTrack = document.getElementById("lyrics-track");

const tracks = [
    {
        num: "01",
        title: "Constellation",
        artist: "Jade LeMac",
        src: "constellation.mp3",
        vibe: "The song you texted me one night",
        cues: [
            { time: 5, text: "Lights are turned off" },
            { time: 8, text: "Music is on" },
            { time: 11, text: "Minds are unlocked" },
            { time: 15, text: "This feeling is amazing" },
            { time: 18, text: "Hands on your waist" },
            { time: 20, text: "Liquor is all that we taste" },
            { time: 24, text: "Your freckles lead the way" },
            { time: 27, text: "I trace your constellations" },
            { time: 30, text: "I see it in your eyes, the wind blows west where the sun don’t rise" },
            { time: 36, text: "You’ve got a darker side, you know it’s a mess but you don’t need to hide" },
            { time: 43, text: "The sweat is dripping down, caresses your skin till it hits the ground" },
            { time: 50, text: "You’re digging deeper now, you’re biting your lip so you don’t make a sound" },
            { time: 56, text: "Lights are turned off" },
            { time: 59.5, text: "Music is on" },
            { time: 62, text: "Minds are unlocked" },
            { time: 65, text: "This feeling is amazing" },
            { time: 70, text: "Hands on your waist" },
            { time: 72, text: "Liquor is all that we taste" },
            { time: 75, text: "Your freckles lead the way" },
            { time: 79, text: "I trace your constellations" },
            { time: 82, text: "Now we’re four shots in, slowly getting sober from the taste of your skin" },
            { time: 88, text: "We bring the light to the sin, you pull my head up as you’re dripping down my chin" },
            { time: 94, text: "I feel your heart start to beat, when I hit the spot you know I hit it perfectly" },
            { time: 101, text: "And you taste so sweet, leave me wanting more soon as we get out the sheets" },
            { time: 107, text: "Lights are turned off" },
            { time: 110, text: "Music is on" },
            { time: 113, text: "Minds are unlocked" },
            { time: 117, text: "This feeling is amazing" },
            { time: 120, text: "Hands on your waist" },
            { time: 123, text: "Liquor is all that we taste" },
            { time: 127, text: "Your freckles lead the way" },
            { time: 130, text: "I trace your constellations" },
            { time: 133, text: "Now you’re gone in a blink of an eye, I try to remember what you look like" },
            { time: 138, text: "Orion’s belt in the sky, closest thing to you other than my mind" },
            { time: 144, text: "Now you’re gone in a blink of an eye, I try to remember what you taste like" },
            { time: 152, text: "Replaying in my head, the smell of your body still in my bed" },
            { time: 159, text: "Lights are turned off" },
            { time: 162, text: "Music is on" },
            { time: 165, text: "Minds are unlocked" },
            { time: 168, text: "This feeling is amazing" },
            { time: 172, text: "Hands on your waist" },
            { time: 174, text: "Liquor is all that we taste" },
            { time: 178, text: "Your freckles lead the way" },
            { time: 181, text: "I trace your constellations" },
            { time: 187, text: "I trace your constellations" }
        ]
    },
    {
        num: "02",
        title: "A Little Death",
        artist: "The Neighbourhood",
        src: "alittledeath.mp3",
        vibe: "one of my favourite song",
        cues: [
            { time: 0, text: "..." },
            { time: 4, text: "Vacancy was lit, the guests were checking in" },
            { time: 14, text: "The concierge was cold" },
            { time: 20, text: "The water pipes had mold all over them" },
            { time: 26, text: "The room was fit for two" },
            { time: 31, text: "The bed was left in ruins" },
            { time: 36, text: "The neighbor was knocking, yeah" },
            { time: 42, text: "But no one would let him in" },
            { time: 46, text: "Touch me, yeah" },
            { time: 50, text: "I want you to touch me there" },
            { time: 55, text: "Make me feel like I am breathing" },
            { time: 62, text: "Feel like I am human" },
            { time: 69, text: "Dancing through the night" },
            { time: 75, text: "A vodka and a sprite" },
            { time: 80, text: "A glimpse of the silhouettes" },
            { time: 86, text: "A night that they never forget" },
            { time: 90, text: "Touch me, yeah" },
            { time: 94, text: "I want you to touch me there" },
            { time: 99.25, text: "Make me feel like I am breathing" },
            { time: 105.5, text: "Feel like I am human" },
            { time: 111, text: "Touch me, yeah" },
            { time: 115.5, text: "I want you to touch me there" },
            { time: 121, text: "Make me feel like I am breathing" },
            { time: 128, text: "Feel like I am human" },
            { time: 133, text: "She sought death on a queen-sized bed" },
            { time: 144.5, text: "And he had said, \"Darling, your looks can kill," },
            { time: 152.5,text: "So now you're dead.\"" },
            { time: 158, text: "Touch me, yeah" },
            { time: 162.25, text: "I want you to touch me there" },
            { time: 168, text: "Make me feel like I am breathing" },
            { time: 173, text: "Feel like I am human" },
            { time: 180, text: "Touch me, yeah" },
            { time: 184, text: "I want you to touch me there" },
            { time: 189, text: "Make me feel like I am breathing" },
            { time: 195, text: "Feel like I am human, again" }
        ]
    },
    {
        num: "03",
        title: "Ojos Tristes",
        artist: "The Marías & Selena Gomez",
        src: "ojostristes.mp4",
        vibe: "our song ",
        cues: [
            { time: 0, text: "..." },
            { time: 17, text: "No, it's not hard to see" },
            { time: 21, text: "That you probably feel worse than me" },
            { time: 26, text: "It's not your fault I have to leave" },
            { time: 30, text: "Please don't you look that way, baby" },
            { time: 35, text: "Those sad eyes, sad eyes" },
            { time: 39, text: "You know I don't wanna say goodbye" },
            { time: 44, text: "Don't cry, don't cry" },
            { time: 48, text: "Just hold me for one last time" },
            { time: 52, text: "El muchacho de los ojos tristes" },
            { time: 56, text: "Vive solo y necesita amor" },
            { time: 61, text: "Como el aire, necesita verme" },
            { time: 65, text: "Como al sol, lo necesito yo" },
            { time: 70, text: "El muchacho de los ojos tristes (That boy is sad)" },
            { time: 74, text: "Ha encontrado al fin una razón (I wanna hold him)" },
            { time: 79, text: "Para hacer que su mirada ría (And seize the night)" },
            { time: 83, text: "Con mis besos y mi gran amor" },
            { time: 87, text: "Han pasado dos años" },
            { time: 89, text: "Te sigo pensando en todos mis sentidos" },
            { time: 94, text: "Antes eran tus ojos lloviendo en otoño" },
            { time: 99, text: "Y ahora son los míos" },
            { time: 104, text: "Cómo cambió, amor" },
            { time: 109, text: "Felices éramos los dos" },
            { time: 113, text: "Y ahora lloro, por Dios" },
            { time: 118, text: "Tristeza en mí amaneció" },
            { time: 122, text: "El muchacho de los ojos tristes" },
            { time: 126, text: "Vive solo y necesita amor" },
            { time: 131, text: "Como el aire, necesita verme" },
            { time: 135, text: "Como al sol, lo necesito yo" },
            { time: 140, text: "El muchacho de los ojos tristes (That boy is sad)" },
            { time: 144, text: "Ha encontrado al fin una razón (I wanna hold him)" },
            { time: 149, text: "Para hacer que su mirada ría (And seize the night)" },
            { time: 153, text: "Con mis besos y mi gran amor" },
            { time: 174, text: "La-da-da-da, da-da, da-da, da-da" },
            { time: 179, text: "La-da-da-da, da-da, da-da, da-da" },
            { time: 183, text: "La-da-da-da, da-da, da-da, da-da" },
        ]
    }
];

let currentTrackIndex = 0;
let isPlaying = false;
let lyricIndex = -1;

// Open envelope
openEnvelopeBtn.addEventListener("click", () => {
    envelopeBox.classList.add("is-open");
    setTimeout(() => {
        envelopeBox.classList.add("is-revealed");
    }, 320);
});

// Close envelope
closeEnvelopeBtn.addEventListener("click", () => {
    pausePlayback();
    envelopeBox.classList.remove("is-revealed");
    setTimeout(() => {
        envelopeBox.classList.remove("is-open");
    }, 300);
});

function renderLyrics(cues) {
    lyricsTrack.innerHTML = "";
    lyricIndex = 0;

    cues.forEach((cue, idx) => {
        const p = document.createElement("p");
        p.className = "lyric-line" + (idx === 0 ? " is-current" : "");
        p.textContent = cue.text;
        lyricsTrack.appendChild(p);
    });

    lyricsTrack.style.transform = "translateY(0px)";
}

function syncLyrics(currentTime) {
    const cues = tracks[currentTrackIndex].cues;
    if (!cues || !cues.length) return;

    let activeIdx = 0;
    for (let i = 0; i < cues.length; i++) {
        if (currentTime >= cues[i].time) {
            activeIdx = i;
        } else {
            break;
        }
    }

    if (activeIdx !== lyricIndex) {
        lyricIndex = activeIdx;
        const lineEls = lyricsTrack.querySelectorAll(".lyric-line");
        lineEls.forEach((el, i) => {
            el.classList.toggle("is-current", i === lyricIndex);
        });

        const currentEl = lineEls[lyricIndex];
        if (currentEl) {
            const offset = Math.max(0, currentEl.offsetTop - 42);
            lyricsTrack.style.transform = `translateY(-${offset}px)`;
        }
    }
}

function loadTrack(index, autoPlay) {
    currentTrackIndex = index;
    const track = tracks[index];

    songCards.forEach((c, idx) => {
        c.classList.toggle("active", idx === index);
    });

    cdTrackNum.textContent = track.num;
    currentTitle.textContent = track.title;
    currentArtist.textContent = track.artist;
    songVibe.textContent = track.vibe;

    renderLyrics(track.cues);

    audio.src = track.src;
    audio.currentTime = 0;
    seekBar.value = 0;
    timeDisplay.textContent = "0:00";

    if (autoPlay) {
        startPlayback();
    } else {
        pausePlayback();
    }
}

function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function setSpinningState(spinning) {
    isPlaying = spinning;
    if (spinning) {
        cdDisc.classList.add("is-spinning");
        playPauseBtn.textContent = "❚❚ Pause";
        statusTag.textContent = "SPINNING";
    } else {
        cdDisc.classList.remove("is-spinning");
        playPauseBtn.textContent = "▶ Play";
        statusTag.textContent = "PAUSED";
    }
}

function startPlayback() {
    const playPromise = audio.play();
    if (playPromise !== undefined) {
        playPromise
            .then(() => setSpinningState(true))
            .catch(() => setSpinningState(false));
    } else {
        setSpinningState(true);
    }
}

function pausePlayback() {
    audio.pause();
    setSpinningState(false);
}

playPauseBtn.addEventListener("click", () => {
    if (isPlaying) {
        pausePlayback();
    } else {
        startPlayback();
    }
});

songCards.forEach((card) => {
    card.addEventListener("click", () => {
        const idx = Number(card.dataset.track);
        loadTrack(idx, true);
    });
});

audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        seekBar.value = Math.floor((audio.currentTime / audio.duration) * 100);
        timeDisplay.textContent = formatTime(audio.currentTime);
    }
    syncLyrics(audio.currentTime);
});

seekBar.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime = (seekBar.value / 100) * audio.duration;
        syncLyrics(audio.currentTime);
    }
});

audio.addEventListener("ended", () => {
    setSpinningState(false);
    seekBar.value = 0;
    timeDisplay.textContent = "0:00";
});

// Initialize first track on load
loadTrack(0, false);
