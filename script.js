let audio = new Audio("audio/music.mp3");
let img = document.getElementById("dance-mankey");
let src = img.src;
let mButton = document.querySelector("#music-button");

mButton.addEventListener("click", () => {
  if (!audio.paused) {
    img.src = "imgs/stop.png";
    audio.pause();
    document
      .querySelector("#play-btn i")
      .classList.replace("bi-pause-fill", "bi-play-fill");
  } else {
    audio.play();
    img.src = src;

    document
      .querySelector("#play-btn i")
      .classList.replace("bi-play-fill", "bi-pause-fill");
  }
});
