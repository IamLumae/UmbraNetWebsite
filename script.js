// Sounds PreLoaden
const clickSound = new Audio("src/audio/click.ogg");

// Volume
clickSound.volume = 0.5;

/* ------------------
        Global Click
------------------ */

document.addEventListener("click", () => {
    clickSound.currentTime = 0;
    clickSound.play();
});