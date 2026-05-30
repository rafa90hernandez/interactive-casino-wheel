const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
const spinButton = document.getElementById("spinButton");
const result = document.getElementById("result");
const spinSound = new Audio("assets/spin.mp3");
const winnerSound = new Audio("assets/winner.mp3");
const pointer = document.querySelector(".pointer");

const prizes = [
    "€10 Bonus",
    "Free Drink",
    "VIP Entry",
    "€25 Bonus",
    "Mystery Prize",
    "Jackpot Spin",
    "Lucky Draw",
    "Free Credits"
];

const colors = [
    "#f94144",
    "#f3722c",
    "#f8961e",
    "#f9c74f",
    "#90be6d",
    "#43aa8b",
    "#577590",
    "#9b5de5"
];

const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
const radius = 230;
const sliceAngle = (2 * Math.PI) / prizes.length;

let currentRotation = 0;
let isSpinning = false;

function drawWheel() {
    prizes.forEach((prize, index) => {
        const startAngle = index * sliceAngle;
        const endAngle = startAngle + sliceAngle;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = colors[index];
        ctx.fill();

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + sliceAngle / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 18px Arial";
        ctx.fillText(prize, radius - 20, 8);
        ctx.restore();
    });

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.lineWidth = 12;
    ctx.strokeStyle = "#ffd700";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(centerX, centerY, 55, 0, 2 * Math.PI);
    ctx.fillStyle = "#111111";
    ctx.fill();

    ctx.fillStyle = "#ffd700";
    ctx.font = "bold 20px Arial";
    ctx.textAlign = "center";
    ctx.fillText("SPIN", centerX, centerY + 7);
}

function spinWheel() {
    if (isSpinning) return;

    isSpinning = true;
    spinButton.disabled = true;

    pointer.classList.add("spinning");
    result.textContent = "Spinning...";

    spinSound.currentTime = 0;
    spinSound.play();

    const randomSpin = Math.floor(Math.random() * 360);
    const fullSpins = 360 * 18;
    const finalRotation = currentRotation + fullSpins + randomSpin;

    canvas.style.transform = `rotate(${finalRotation}deg)`;

    setTimeout(() => {
        const normalizedRotation = finalRotation % 360;
        const pointerAngle = (360 - normalizedRotation + 270) % 360;
        const winningIndex = Math.floor(pointerAngle / (360 / prizes.length));
        const selectedPrize = prizes[winningIndex];

        result.innerHTML = `🎉 Congratulations! 🎉 <br> You won: ${selectedPrize}`;
        winnerSound.currentTime = 0;
        winnerSound.play();

        confetti({
            particleCount: 180,
            spread: 90,
            origin: { y: 0.6 }
        });

        pointer.classList.remove("spinning");
        currentRotation = finalRotation;
        isSpinning = false;
        spinButton.disabled = false;
    }, 9000);
}

drawWheel();

spinButton.addEventListener("click", spinWheel);