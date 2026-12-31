
// ===================================
// PERSONALIZE YOUR BIRTHDAY WEBSITE
// ===================================

// Change the name here
const PERSON_NAME = "My Special Person";

// Type your birthday message here
const DEFAULT_MESSAGE = `Happy Aniverseary! ❤️

I don't know how to put all my feelings into words,
but I want you to know that you are truly special.

May your life be filled with endless happiness,
beautiful memories and everything your heart wishes for.

Never stop smiling. You deserve all the wonderful
things this world has to offer.

Today is your day. Keep shining! ✨

Once again, Happy Aniversary! ♡`;

// ===================================
// ELEMENTS
// ===================================

const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");

const enterBtn = document.getElementById("enterBtn");

const photoUpload = document.getElementById("photoUpload");
const aniversaryPhoto = document.getElementById("aniversearyPhoto");
const photoPlaceholder = document.getElementById("photoPlaceholder");

const messageInput = document.getElementById("messageInput");
const openLetter = document.getElementById("openLetter");

const letterOutput = document.getElementById("letterOutput");
const finalMessage = document.getElementById("finalMessage");

// ===================================
// SET PERSONAL DETAILS
// ===================================

document.getElementById("personName").textContent = PERSON_NAME;

messageInput.value = DEFAULT_MESSAGE;

// ===================================
// INTRO ANIMATION
// ===================================

enterBtn.addEventListener("click", function() {

    intro.classList.add("hidden");

    mainContent.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ===================================
// PHOTO UPLOAD
// ===================================

photoUpload.addEventListener("change", function() {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please choose an image file.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

       aniversaryPhoto.src = event.target.result;

        aniversearyPhoto.style.display = "block";

        photoPlaceholder.style.display = "none";

    };

    reader.readAsDataURL(file);

});

// ===============================================
// OPEN ANIVERSARY LETTER WORDS COME FROM MY HEART
// ===============================================

openMYHEART.addEventListener("click", function() {

    const message = messageInput.value.trim();

    if (message.length === 0) {

        alert("Please write your Aniversary message first! ❤️");

        return;

    }

    finalMessage.textContent = message;

    letterOutput.classList.remove("hidden");

    openMYHEART.textContent = "Your Letter Is Open ♡";

    letterOutput.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

// ===================================
// CINEMATIC STARS
// ===================================

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 65; i++) {

    const star = document.createElement("span");

    star.className = "star";

    star.textContent = Math.random() > 0.5 ? "✦" : "·";

    star.style.left = Math.random() * 100 + "%";

    star.style.top = Math.random() * 100 + "%";

    star.style.fontSize = (Math.random() * 12 + 5) + "px";

    star.style.animationDelay = Math.random() * 4 + "s";

    star.style.animationDuration =
        (Math.random() * 3 + 2) + "s";

    starsContainer.appendChild(star);

}

// ===================================
// PHOTO ERROR HANDLING
// ===================================

aniversearyPhoto.addEventListener("error", function() {

    aniversearyPhoto.style.display = "none";

    photoPlaceholder.style.display = "flex";

});
