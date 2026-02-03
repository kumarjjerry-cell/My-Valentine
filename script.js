const messages = [
    "Are you sure?",
    "Pakka??👀",
    "Pookie please..🥺",
    "Maan jao naa mere Billu😿",
    "Aise na karo yawwr… 🥺",
    "Buggu naraz ho jaunga 😿",
    "Mera dil thoru sa toot raha hai 💔",
    "Sirf aapke liye hi toh poocha hai ❤️",
    "A surprise is waiting for you🫣, say yes please!❤️"
];

let messageIndex = 0;
const music = document.getElementById("bg-music");

// 🎚️ volume
music.volume = 0.4;

// ▶️ restore song time
const savedTime = localStorage.getItem("musicTime");
if (savedTime) {
    music.currentTime = savedTime;
}

// 💾 save song time
setInterval(() => {
    localStorage.setItem("musicTime", music.currentTime);
}, 400);

// ▶️ play music on first interaction (browser rule)
document.addEventListener("click", function playMusicOnce() {
    if (music.paused) {
        music.play().catch(() => {});
    }
    document.removeEventListener("click", playMusicOnce);
});

function handleNoClick() {
    const noBtn = document.querySelector(".no-button");
    const yesBtn = document.querySelector(".yes-button");

    noBtn.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;

    const size = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = `${size * 1.4}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}
