let tg = window.Telegram.WebApp;
tg.expand();

let coins = 0;
let xp = 0;

const ball = document.getElementById("ball");
const commentary = document.getElementById("commentary");
const stats = document.getElementById("stats");

function play(action) {
  let msg = "";
  let xpGain = 0;
  let coinGain = 0;

  if (action === "kick") {
    animateBall();
    msg = "🥅 GOAL! What a strike!";
    xpGain = 30; coinGain = 100;
  } else if (action === "dribble") {
    msg = "💨 Smooth dribble past defender!";
    xpGain = 20; coinGain = 60;
  } else if (action === "defend") {
    msg = "🧤 Great save!";
    xpGain = 15; coinGain = 50;
  }

  coins += coinGain;
  xp += xpGain;
  stats.innerText = `💰 Coins: ${coins} | 🎯 XP: ${xp}`;
  commentary.innerText = msg;

  tg.sendData(JSON.stringify({ action, xpGain, coinGain }));
}

function animateBall() {
  ball.style.transform = "translateX(250px) translateY(-100px)";
  setTimeout(() => {
    ball.style.transform = "translateX(0px) translateY(0px)";
  }, 400);
}
