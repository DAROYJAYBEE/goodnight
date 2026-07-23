// ===============================
// Generate Twinkling Stars
// ===============================

const stars = document.getElementById("stars");

for (let i = 0; i < 180; i++) {

    const star = document.createElement("span");
    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.animationDuration = (2 + Math.random() * 3) + "s";

    stars.appendChild(star);
}



// ===============================
// Floating Hearts
// ===============================

const heartsContainer = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "💜";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (18 + Math.random() * 18) + "px";

    heart.style.animationDuration = (5 + Math.random() * 4) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);

}

// Hearts continuously float
setInterval(createHeart, 700);



// ===============================
// Sleep Well Button
// ===============================

const loveBtn = document.getElementById("loveBtn");
const loveMessage = document.getElementById("loveMessage");

loveBtn.addEventListener("click", () => {

    // Smoothly hide button
    loveBtn.style.transition = "0.5s";
    loveBtn.style.opacity = "0";
    loveBtn.style.transform = "scale(0.8)";

    setTimeout(() => {

        loveBtn.style.display = "none";

        // Show hidden message
        loveMessage.style.display = "block";

    }, 500);


    // Heart burst
    for (let i = 0; i < 40; i++) {

        setTimeout(createHeart, i * 80);

    }

});