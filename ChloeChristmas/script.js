// ---------- Clock ----------
const YEAR = 2026;
const TEST_DATE = null; // e.g. "2026-12-05T23:59:50" to watch midnight happen

// Fake clock that still ticks: real time shifted by a fixed offset
const OFFSET = TEST_DATE ? new Date(TEST_DATE) - Date.now() : 0;
function now() {
  return new Date(Date.now() + OFFSET);
}

// How many days are open right now?
function unlockedThrough() {
  const d = now();
  if (d.getFullYear() > YEAR) return 31;
  if (d.getFullYear() < YEAR || d.getMonth() < 11) return 0; // 11 = December
  return d.getDate();
}

// ---------- Popup ----------
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");

function openDay(day) {
  const entry = DAYS[day];
  modalBody.innerHTML = entry
    ? `<h2>${entry.title}</h2>${entry.html}`
    : `<p>Nothing here yet 👀</p>`;
  modal.classList.remove("hidden");

  if (entry && entry.init) entry.init();   // NEW: run day-specific JS
}
function closeModal() { modal.classList.add("hidden"); }

document.getElementById("close-btn").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

// ---------- Calendar ----------
const calendar = document.getElementById("calendar");
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
let lastUnlocked = -1;

function render() {
  calendar.innerHTML = "";
  const unlocked = unlockedThrough();

  // 1. Weekday header row
  for (const name of WEEKDAYS) {
    const h = document.createElement("div");
    h.className = "weekday";
    h.textContent = name;
    calendar.appendChild(h);
  }

  // 2. Blank cells so Dec 1 lands under the right weekday
  const firstWeekday = new Date(YEAR, 11, 1).getDay(); // 0 = Sun; Dec 1 2026 → 2 (Tue)
  for (let i = 0; i < firstWeekday; i++) {
    calendar.appendChild(document.createElement("div"));
  }

  // 3. The 31 days
  for (let day = 1; day <= 31; day++) {
    const cell = document.createElement("button");
    cell.className = "day";
    cell.innerHTML = `<span class="num">${day}</span>`;

    if (day > unlocked) {
      cell.classList.add("locked");
      cell.disabled = true;
      cell.innerHTML += `<span class="icon">🔒</span>`;
    } else {
      cell.classList.add(day === unlocked ? "today" : "past");
      cell.addEventListener("click", () => openDay(day));
    }
    calendar.appendChild(cell);
  }

  lastUnlocked = unlocked;
}

// ---------- Countdown ----------
const countdownEl = document.getElementById("countdown");
const pad = (n) => String(n).padStart(2, "0");

function tick() {
  // Day changed since last render? (midnight passed, laptop woke up, etc.)
  if (unlockedThrough() !== lastUnlocked) render();

  if (lastUnlocked >= 31) {
    countdownEl.textContent = "Every day is open ❤️";
    return;
  }

  const n = now();
  const target = lastUnlocked === 0
    ? new Date(YEAR, 11, 1)                                      // before December
    : new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1);  // next midnight

  const t = Math.floor((target - n) / 1000); // seconds left
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;

  countdownEl.textContent = `Day ${lastUnlocked + 1} unlocks in ${pad(h)}:${pad(m)}:${pad(s)}`;
}

// ---------- Picture popup ----------
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function showPic(src) {
  lightboxImg.src = src;
  lightbox.classList.remove("hidden");
}

lightbox.addEventListener("click", () => lightbox.classList.add("hidden"));

tick();
setInterval(tick, 1000);

//----- Monkey -----
const textBox = document.getElementById("textBox");
const msgBox = document.getElementById("msgBox");

function showTextBox() {
  msgBox.textContent = "Poopy Fart Face";
  textBox.classList.remove("hidden");
}

textBox.addEventListener("click", () => showTextBox());
