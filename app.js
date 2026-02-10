// Variables principales del partido

const ptsAEl = document.getElementById("ptsA");
const ptsBEl = document.getElementById("ptsB");
const msgEl = document.getElementById("msg");

const qText = document.getElementById("qText");
const timeText = document.getElementById("timeText");

let ptsA = 0;
let ptsB = 0;
let quarter = 1;
let seconds = 10 * 60;

// Muestra mensajes debajo del marcador
function setMsg(text, type) {
  msgEl.textContent = text;
  msgEl.classList.remove("ok", "warn", "bad");
  if (type) msgEl.classList.add(type);
}

// Formato mm:ss para el tiempo
function showTime() {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  timeText.textContent = `${m}:${String(s).padStart(2, "0")}`;
}

// Muestra el cuarto actual
function showQuarter() {
  qText.textContent = quarter <= 4 ? `Q${quarter}` : `OT${quarter - 4}`;
}

// Refresca el marcador
function paintScore() {
  ptsAEl.textContent = ptsA;
  ptsBEl.textContent = ptsB;

  if (ptsA === ptsB) {
    setMsg(`Empate (${ptsA}-${ptsB})`, "warn");
  } else if (ptsA > ptsB) {
    setMsg(`Gana el Local (+${ptsA - ptsB})`, "ok");
  } else {
    setMsg(`Gana el Visitante (+${ptsB - ptsA})`, "ok");
  }
}

// Suma puntos
function addPoints(team, points, text) {
  if (team === "A") ptsA += points;
  else ptsB += points;

  paintScore();
  setMsg(text, "ok");
}

// Botones Local
document.getElementById("a1").addEventListener("click", () => addPoints("A", 1, "Tiro libre del Local"));
document.getElementById("a2").addEventListener("click", () => addPoints("A", 2, "Canasta del Local"));
document.getElementById("a3").addEventListener("click", () => addPoints("A", 3, "Triple del Local"));

// Botones Visitante
document.getElementById("b1").addEventListener("click", () => addPoints("B", 1, "Tiro libre del Visitante"));
document.getElementById("b2").addEventListener("click", () => addPoints("B", 2, "Canasta del Visitante"));
document.getElementById("b3").addEventListener("click", () => addPoints("B", 3, "Triple del Visitante"));

// Reinicia todo
document.getElementById("btnReset").addEventListener("click", () => {
  ptsA = 0;
  ptsB = 0;
  quarter = 1;
  seconds = 10 * 60;
  showQuarter();
  showTime();
  setMsg("Partido reiniciado", "warn");
});

// Fin de cuarto
document.getElementById("btnQuarter").addEventListener("click", () => {
  quarter++;
  seconds = 10 * 60;
  showQuarter();
  showTime();
  setMsg("Cambio de cuarto", "warn");
});

// Resta 10 segundos
document.getElementById("btnTick").addEventListener("click", () => {
  if (seconds > 0) seconds -= 10;
  showTime();
});

// Reset del tiempo
document.getElementById("btnResetTime").addEventListener("click", () => {
  seconds = 10 * 60;
  showTime();
});

// ===== Jugadores =====
// Evitamos nombres repetidos

const form = document.getElementById("form");
const input = document.getElementById("playerName");
const teamSel = document.getElementById("playerTeam");
const fb = document.getElementById("fb");

const listA = document.getElementById("listA");
const listB = document.getElementById("listB");

const names = new Set();

// Normaliza texto
function norm(text) {
  return text.trim().toLowerCase();
}

// Mensajes del formulario
function feedback(text, type) {
  fb.textContent = text;
  fb.classList.remove("ok", "warn", "bad");
  if (type) fb.classList.add(type);
}

// Crea un jugador en la lista
function makeItem(name, key) {
  const li = document.createElement("li");
  li.textContent = name;

  const btn = document.createElement("button");
  btn.textContent = "Eliminar";
  btn.className = "smallBtn";

  btn.addEventListener("click", () => {
    names.delete(key);
    li.remove();
    feedback("Jugador eliminado", "warn");
  });

  li.appendChild(btn);
  return li;
}

// Añadir jugador
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const raw = input.value;
  const key = norm(raw);

  if (!key) {
    feedback("Nombre vacío", "bad");
    return;
  }

  if (names.has(key)) {
    feedback("Jugador repetido", "bad");
    return;
  }

  names.add(key);
  const li = makeItem(raw.trim(), key);

  if (teamSel.value === "A") listA.appendChild(li);
  else listB.appendChild(li);

  feedback("Jugador añadido", "ok");
  input.value = "";
});

// Estado inicial
showQuarter();
showTime();
setMsg("Arrancamos cuando queráis.", null);
