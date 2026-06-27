/* ============================================================
   Lógica del simulacro de examen
   ============================================================ */

// Elementos
const startScreen  = document.getElementById("start-screen");
const quizScreen   = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const totalCountEl  = document.getElementById("total-count");
const extraCountEl  = document.getElementById("extra-count");
const numSelect     = document.getElementById("num-questions");
const shuffleCheck  = document.getElementById("shuffle");
const startBtn      = document.getElementById("start-btn");
const startExtraBtn = document.getElementById("start-extra-btn");

const progressText  = document.getElementById("progress-text");
const categoryTag   = document.getElementById("category-tag");
const progressFill  = document.getElementById("progress-fill");
const questionText  = document.getElementById("question-text");
const optionsEl     = document.getElementById("options");
const nextBtn       = document.getElementById("next-btn");
const prevBtn       = document.getElementById("prev-btn");
const homeBtn       = document.getElementById("home-btn");

const scoreCircle   = document.getElementById("score-circle");
const scorePercent  = document.getElementById("score-percent");
const scoreDetail   = document.getElementById("score-detail");
const verdictEl     = document.getElementById("verdict");
const reviewEl      = document.getElementById("review");
const retryBtn      = document.getElementById("retry-btn");
const reviewWrongBtn= document.getElementById("review-wrong-btn");

const LETTERS = ["A", "B", "C", "D", "E", "F"];

let examQuestions = [];   // preguntas de este intento (con opciones barajadas)
let current = 0;
let answers = [];         // índice elegido por el usuario en cada pregunta

totalCountEl.textContent = QUESTIONS.length;
extraCountEl.textContent = QUESTIONS_EXTRA.length;

/* ---- Utilidades ---- */
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Prepara una pregunta barajando sus opciones y guardando cuál es la correcta
function prepareQuestion(item) {
  const correctText = item.opts[item.a];
  const shuffledOpts = shuffle(item.opts);
  return {
    cat: item.cat,
    q: item.q,
    opts: shuffledOpts,
    a: shuffledOpts.indexOf(correctText)
  };
}

/* ---- Inicio del examen ---- */
function startExam(bank) {
  let pool = (bank || QUESTIONS).slice();
  if (shuffleCheck.checked) pool = shuffle(pool);

  const n = parseInt(numSelect.value, 10);
  if (n > 0) pool = pool.slice(0, n);

  examQuestions = pool.map(prepareQuestion);
  answers = new Array(examQuestions.length).fill(null);
  current = 0;

  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  renderQuestion();
}

/* ---- Render de una pregunta ---- */
function renderQuestion() {
  const item = examQuestions[current];

  progressText.textContent = `Pregunta ${current + 1} de ${examQuestions.length}`;
  categoryTag.textContent = item.cat;
  progressFill.style.width = ((current) / examQuestions.length * 100) + "%";

  questionText.textContent = item.q;
  optionsEl.innerHTML = "";

  item.opts.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.innerHTML = `<span class="letter">${LETTERS[i]}</span><span>${opt}</span>`;
    btn.addEventListener("click", () => selectOption(i));
    if (answers[current] === i) btn.classList.add("selected");
    optionsEl.appendChild(btn);
  });

  nextBtn.disabled = answers[current] === null;
  nextBtn.textContent = current === examQuestions.length - 1 ? "Finalizar ✔" : "Siguiente →";
  prevBtn.disabled = current === 0;
}

function prevQuestion() {
  if (current > 0) {
    current--;
    renderQuestion();
  }
}

function selectOption(i) {
  answers[current] = i;
  [...optionsEl.children].forEach((c, idx) =>
    c.classList.toggle("selected", idx === i));
  nextBtn.disabled = false;
}

/* ---- Avanzar / finalizar ---- */
function nextQuestion() {
  if (answers[current] === null) return;
  if (current < examQuestions.length - 1) {
    current++;
    renderQuestion();
  } else {
    showResults();
  }
}

/* ---- Resultados ---- */
function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  let correct = 0;
  examQuestions.forEach((item, i) => { if (answers[i] === item.a) correct++; });

  const total = examQuestions.length;
  const pct = Math.round((correct / total) * 100);

  scorePercent.textContent = pct + "%";
  scoreDetail.textContent = `Acertaste ${correct} de ${total} preguntas.`;

  // Color del círculo según resultado
  const color = pct >= 80 ? "#22c55e" : pct >= 60 ? "#f59e0b" : "#ef4444";
  scoreCircle.style.background =
    `conic-gradient(${color} ${pct}%, var(--bg-soft) ${pct}%)`;

  if (pct >= 80) verdictEl.textContent = "¡Aprobado! 🎉 Vas muy bien.";
  else if (pct >= 60) verdictEl.textContent = "Casi lo logras 💪 Repasa los errores.";
  else verdictEl.textContent = "Sigue practicando 📚 Repasa los temas marcados.";

  buildReview(false);
}

function buildReview(onlyWrong) {
  reviewEl.innerHTML = "";
  examQuestions.forEach((item, i) => {
    const userIdx = answers[i];
    const ok = userIdx === item.a;
    if (onlyWrong && ok) return;

    const div = document.createElement("div");
    div.className = "review-item " + (ok ? "ok" : "bad");

    let html = `<div class="review-q">${i + 1}. ${item.q} <span class="tag">${item.cat}</span></div>`;
    if (ok) {
      html += `<div class="review-line right">✔ Correcta: ${item.opts[item.a]}</div>`;
    } else {
      const yourAns = userIdx !== null ? item.opts[userIdx] : "Sin responder";
      html += `<div class="review-line your-wrong">✗ Tu respuesta: ${yourAns}</div>`;
      html += `<div class="review-line right">✔ Respuesta correcta: ${item.opts[item.a]}</div>`;
    }
    div.innerHTML = html;
    reviewEl.appendChild(div);
  });

  if (reviewEl.children.length === 0) {
    reviewEl.innerHTML = `<p class="review-line right">¡Perfecto! No tuviste respuestas incorrectas. 🎯</p>`;
  }
}

/* ---- Eventos ---- */
startBtn.addEventListener("click", () => startExam(QUESTIONS));
startExtraBtn.addEventListener("click", () => startExam(QUESTIONS_EXTRA));
nextBtn.addEventListener("click", nextQuestion);
prevBtn.addEventListener("click", prevQuestion);
homeBtn.addEventListener("click", () => {
  if (confirm("¿Volver al inicio? Se perderá el progreso de este examen.")) {
    quizScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
  }
});
retryBtn.addEventListener("click", () => {
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});
reviewWrongBtn.addEventListener("click", () => buildReview(true));
