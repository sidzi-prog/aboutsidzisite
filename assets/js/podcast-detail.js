/* Podcast detail page interactions */
(() => {
  "use strict";

  const audio = document.getElementById("episode-audio");

  // Keep the native audio controls available. If no source is assigned,
  // the browser simply has nothing to play until an episode is connected.
  if (audio && !audio.querySelector("source") && !audio.getAttribute("src")) {
    audio.setAttribute("aria-label", "Podcast episode audio player");
  }

  // Add a small visual cue when an audio source is eventually provided.
  if (audio) {
    audio.addEventListener("play", () => {
      document.documentElement.classList.add("audio-playing");
    });

    audio.addEventListener("pause", () => {
      document.documentElement.classList.remove("audio-playing");
    });

    audio.addEventListener("ended", () => {
      document.documentElement.classList.remove("audio-playing");
    });
  }
})();
