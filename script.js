const target = new Date("2026-12-15T13:00:00+05:45").getTime();
const fields = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};
function updateCountdown(){
  let diff = Math.max(0, target - Date.now());
  const day = Math.floor(diff / 86400000); diff %= 86400000;
  const hour = Math.floor(diff / 3600000); diff %= 3600000;
  const minute = Math.floor(diff / 60000); diff %= 60000;
  const second = Math.floor(diff / 1000);
  fields.days.textContent = String(day).padStart(2,"0");
  fields.hours.textContent = String(hour).padStart(2,"0");
  fields.minutes.textContent = String(minute).padStart(2,"0");
  fields.seconds.textContent = String(second).padStart(2,"0");
  if (target <= Date.now()) document.querySelector(".countdown-note").textContent = "कार्यक्रम सुरु हुँदैछ!";
}
updateCountdown(); setInterval(updateCountdown,1000);
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle.addEventListener("click",()=>{
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded",String(open));
  toggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); toggle.textContent="☰";
}));


// Background anniversary music: browsers require a visitor gesture before sound can play.
const music = document.getElementById("anniversaryMusic");
const welcome = document.getElementById("musicWelcome");
const startMusicButton = document.getElementById("startMusic");
const enterQuietButton = document.getElementById("enterQuiet");
const musicToggle = document.getElementById("musicToggle");

function refreshMusicButton(){
  const playing = !music.paused;
  musicToggle.classList.toggle("playing", playing);
  musicToggle.querySelector(".music-text").textContent = playing ? "सङ्गीत बन्द" : "सङ्गीत";
  musicToggle.setAttribute("aria-label", playing ? "सङ्गीत बन्द गर्नुहोस्" : "सङ्गीत चलाउनुहोस्");
  musicToggle.title = playing ? "सङ्गीत बन्द गर्नुहोस्" : "सङ्गीत चलाउनुहोस्";
}
async function beginMusic(){
  try {
    music.volume = 0.35;
    await music.play();
  } catch (error) {
    // The on-page music button remains available if playback is blocked.
  }
  welcome.classList.add("hidden");
  refreshMusicButton();
}
startMusicButton.addEventListener("click", beginMusic);
enterQuietButton.addEventListener("click", () => {
  welcome.classList.add("hidden");
});
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try { music.volume = 0.35; await music.play(); } catch (error) {}
  } else {
    music.pause();
  }
  refreshMusicButton();
});
music.addEventListener("play", refreshMusicButton);
music.addEventListener("pause", refreshMusicButton);
