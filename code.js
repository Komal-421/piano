let piano = document.querySelector(".piano");
piano.focus();
console.log(piano);
piano.addEventListener("keydown", (event) => {
    let sound = document.getElementById(event.key.toLowerCase());
    sound.currentTime = 0;
    sound.play();
})