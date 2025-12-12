const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

let playerName = "";
let clickCount = 0;
const totalClicks = 88;
let startTime;

const stages = ["images/seed.png","images/sprout.png","images/rose.png"];

document.getElementById("startBtn").addEventListener("click", () => {
  playerName = document.getElementById("playerName").value.trim();
  if (!playerName) { alert("Please enter your name"); return; }

  document.getElementById("input-section").classList.add("hidden");
  document.getElementById("game-section").classList.remove("hidden");

  clickCount = 0;
  startTime = Date.now();
  updateFlower();
});

document.getElementById("waterBtn").addEventListener("click", () => {
  clickCount++;
  updateFlower();
  if (clickCount >= totalClicks) endGame();
});

function updateFlower() {
  const progress = clickCount / totalClicks;
  const flower = document.getElementById("flower");

  if (progress < 0.33) flower.src = stages[0];
  else if (progress < 0.66) flower.src = stages[1];
  else flower.src = stages[2];

  flower.style.transform = `scale(${0.7 + progress})`;
}

function endGame() {
  document.getElementById("game-section").classList.add("hidden");
  document.getElementById("result-section").classList.remove("hidden");

  const timeTaken = (Date.now() - startTime) / 1000;
  db.ref("players/" + playerName).set(timeTaken);

  loadLeaderboard();
}

function loadLeaderboard() {
  db.ref("players").orderByValue().limitToFirst(5).on("value", snapshot => {
    const list = document.getElementById("leaderboard");
    list.innerHTML = "";
    snapshot.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `${item.key} - ${item.val().toFixed(2)}s`;
      list.appendChild(li);
    });
  });
}