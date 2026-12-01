
const steps = document.querySelectorAll(".step");
const progressBar = document.getElementById("progressBar");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const noMessage = document.getElementById("noMessage");

const goOutBtn = document.getElementById("goOutBtn");
const stayHomeBtn = document.getElementById("stayHomeBtn");

const optionList = document.getElementById("optionList");
const customChoice = document.getElementById("customChoice");
const choiceNext = document.getElementById("choiceNext");

const dateInput = document.getElementById("dateInput");
const timeInput = document.getElementById("timeInput");
const finishBtn = document.getElementById("finishBtn");

let dateType = "";
let selectedChoice = "";

// DATE OPTIONS
const dateOptions = {
  "Go Out": [
    { emoji: "☕", name: "Coffee Shop" },
    { emoji: "🍝", name: "Restaurant" },
    { emoji: "🎬", name: "Cinema" },
    { emoji: "🛍️", name: "Mall Date" },
    { emoji: "🌅", name: "Beach Date" },
    { emoji: "🌳", name: "Park Date" }
  ],

  "Stay Home": [
    { emoji: "🎬", name: "Movie Night" },
    { emoji: "🍳", name: "Cook Together" },
    { emoji: "🎮", name: "Gaming Together" },
    { emoji: "🧸", name: "Cuddle Time" },
    { emoji: "🍕", name: "Food and Chill" },
    { emoji: "🎨", name: "Arts and Crafts" }
  ]
};

// SHOW A PARTICULAR STEP
function showStep(number) {
  steps.forEach((step, index) => {
    step.classList.toggle("active", index === number - 1);
  });

  progressBar.style.width = `${number * 20}%`;
}

// YES BUTTON
// Immediately goes to Go Out / Stay Home.
yesBtn.addEventListener("click", () => {
  showStep(2);
});

// NO BUTTON DODGES THE CURSOR
function dodgeNo(event) {
  event.preventDefault();

  const x = Math.round(Math.random() * 240 - 120);
  const y = Math.round(Math.random() * 130 - 65);

  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  const messages = [
    "Hehe, try the YES button! 💗",
    "The YES button is waiting! 🌷",
    "Please say yes, love! 🥺",
    "A date with me sounds nice, right? 💕"
  ];

  noMessage.textContent =
    messages[Math.floor(Math.random() * messages.length)];
}

noBtn.addEventListener("pointerenter", dodgeNo);
noBtn.addEventListener("pointerdown", dodgeNo);
noBtn.addEventListener("click", dodgeNo);
noBtn.addEventListener("focus", dodgeNo);

// SELECT GO OUT
goOutBtn.addEventListener("click", () => {
  dateType = "Go Out";
  openChoices();
});

// SELECT STAY HOME
stayHomeBtn.addEventListener("click", () => {
  dateType = "Stay Home";
  openChoices();
});

// LOAD CHOICES BASED ON DATE TYPE
function openChoices() {
  const title = document.getElementById("choiceTitle");
  const subtitle = document.getElementById("choiceSubtitle");
  const emoji = document.getElementById("choiceEmoji");

  if (dateType === "Go Out") {
    title.innerHTML = "Where should<br><em>we go?</em>";
    subtitle.textContent = "Choose somewhere special for us.";
    emoji.textContent = "🌷";
  } else {
    title.innerHTML = "What should<br><em>we do together?</em>";
    subtitle.textContent = "Let's have a cozy time together.";
    emoji.textContent = "🧸";
  }

  selectedChoice = "";
  customChoice.value = "";
  choiceNext.disabled = true;

  optionList.innerHTML = "";

  dateOptions[dateType].forEach(option => {
    const button = document.createElement("button");

    button.className = "option-card";
    button.innerHTML = `
      <span>${option.emoji}</span>
      <strong>${option.name}</strong>
    `;

    button.addEventListener("click", () => {
      document.querySelectorAll("#optionList .option-card")
        .forEach(item => item.classList.remove("selected"));

      button.classList.add("selected");

      selectedChoice = option.name;
      customChoice.value = "";
      choiceNext.disabled = false;
    });

    optionList.appendChild(button);
  });

  showStep(3);
}

// CUSTOM CHOICE
customChoice.addEventListener("input", () => {
  if (customChoice.value.trim()) {
    selectedChoice = "";
    document.querySelectorAll("#optionList .option-card")
      .forEach(item => item.classList.remove("selected"));
  }

  choiceNext.disabled =
    !(selectedChoice || customChoice.value.trim());
});

// NEXT TO DATE AND TIME
choiceNext.addEventListener("click", () => {
  selectedChoice = customChoice.value.trim() || selectedChoice;
  showStep(4);
});

// PREVENT PAST DATES
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;

// VALIDATE DATE AND TIME
function validateDateTime() {
  finishBtn.disabled = !(dateInput.value && timeInput.value);
}

dateInput.addEventListener("change", validateDateTime);
timeInput.addEventListener("change", validateDateTime);

// CONFIRM DATE
finishBtn.addEventListener("click", () => {
  const selectedDate = new Date(dateInput.value + "T00:00:00");

  const formattedDate = selectedDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const [hours, minutes] = timeInput.value.split(":").map(Number);

  const formattedTime = new Date(
    2000, 0, 1, hours, minutes
  ).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit"
  });

  document.getElementById("summaryType").textContent = dateType;
  document.getElementById("summaryChoice").textContent = selectedChoice;
  document.getElementById("summaryDate").textContent = formattedDate;
  document.getElementById("summaryTime").textContent = formattedTime;

  showStep(5);
  heartCelebration();
});

// BACK BUTTONS
document.querySelectorAll(".back-btn[data-back]").forEach(button => {
  button.addEventListener("click", () => {
    showStep(Number(button.dataset.back));
  });
});

// HEART CELEBRATION
function heartCelebration() {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("span");

    heart.textContent = Math.random() > 0.5 ? "♥" : "🌸";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = 20 + Math.random() * 20 + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "100";
    heart.style.transition = "transform 3s ease, opacity 3s ease";

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
      heart.style.transform =
        `translateY(-110vh) rotate(${Math.random() * 360}deg)`;
      heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 3500);
  }
}

// RESTART
document.getElementById("restartBtn").addEventListener("click", () => {
  dateType = "";
  selectedChoice = "";

  customChoice.value = "";
  dateInput.value = "";
  timeInput.value = "";

  choiceNext.disabled = true;
  finishBtn.disabled = true;

  noBtn.style.transform = "";
  noMessage.textContent = "Choose wisely... 🥺";

  showStep(1);
});
