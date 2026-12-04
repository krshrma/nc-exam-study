// ---------- Saved data ----------
// "mistakes" is a list of question ids she got wrong and hasn't fixed yet.
// It is kept in the browser's storage, so it survives closing the page.
let mistakes = JSON.parse(localStorage.getItem("mistakes")) || [];

function saveMistakes() {
  localStorage.setItem("mistakes", JSON.stringify(mistakes));
}

// ---------- Session state ----------
let queue = [];      // the questions in this session
let position = 0;    // which question we're on
let score = 0;       // how many right this session
let reviewMode = false;

// ---------- Page elements ----------
const screens = {
  home: document.getElementById("home-screen"),
  quiz: document.getElementById("quiz-screen"),
  done: document.getElementById("done-screen"),
};
const topicSelect = document.getElementById("topic-select");
const reviewBtn = document.getElementById("review-btn");
const choicesBox = document.getElementById("choices");
const feedback = document.getElementById("feedback");

// ---------- Helpers ----------
function show(name) {
  for (const key in screens) screens[key].hidden = key !== name;
  window.scrollTo(0, 0);
}

// Mix up the order of a list (so questions come in a random order)
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ---------- Home screen ----------
function fillTopics() {
  const topics = [...new Set(QUESTIONS.map((q) => q.topic))];
  topicSelect.innerHTML = `<option value="all">All topics (${QUESTIONS.length})</option>`;
  topics.forEach((t) => {
    const count = QUESTIONS.filter((q) => q.topic === t).length;
    topicSelect.innerHTML += `<option value="${t}">${t} (${count})</option>`;
  });
}

function showHome() {
  // Drop any saved mistakes whose question no longer exists
  mistakes = mistakes.filter((id) => QUESTIONS.some((q) => q.id === id));
  saveMistakes();

  reviewBtn.textContent = `Review my mistakes (${mistakes.length})`;
  reviewBtn.disabled = mistakes.length === 0;
  document.getElementById("home-stats").textContent =
    mistakes.length === 0
      ? "No mistakes to review yet."
      : `${mistakes.length} question(s) to review until you get them right.`;
  show("home");
}

// ---------- Starting a session ----------
function startPractice() {
  const topic = topicSelect.value;
  const pool = topic === "all" ? QUESTIONS : QUESTIONS.filter((q) => q.topic === topic);
  startSession(pool, false);
}

function startReview() {
  const pool = QUESTIONS.filter((q) => mistakes.includes(q.id));
  startSession(pool, true);
}

function startSession(pool, isReview) {
  queue = shuffle(pool);
  position = 0;
  score = 0;
  reviewMode = isReview;
  showQuestion();
  show("quiz");
}

// ---------- Showing and answering a question ----------
function showQuestion() {
  const q = queue[position];
  document.getElementById("progress").textContent =
    (reviewMode ? "Reviewing mistakes · " : "") + `Question ${position + 1} of ${queue.length}`;
  document.getElementById("topic-tag").textContent = q.topic;
  document.getElementById("question-text").textContent = q.q;

  choicesBox.innerHTML = "";
  q.choices.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = text;
    btn.addEventListener("click", () => answer(i));
    choicesBox.append(btn);
  });

  feedback.hidden = true;
}

function answer(picked) {
  const q = queue[position];
  const buttons = choicesBox.querySelectorAll(".choice");
  const isRight = picked === q.answer;

  // Lock the buttons and colour them
  buttons.forEach((b) => (b.disabled = true));
  buttons[q.answer].classList.add("correct");
  if (!isRight) buttons[picked].classList.add("wrong");

  // Update the mistakes list
  if (isRight) {
    score++;
    mistakes = mistakes.filter((id) => id !== q.id); // fixed it, remove
  } else if (!mistakes.includes(q.id)) {
    mistakes.push(q.id); // got it wrong, remember it
  }
  saveMistakes();

  const result = document.getElementById("result-text");
  result.textContent = isRight ? "✓ Correct!" : "✗ Not quite";
  result.className = isRight ? "right-text" : "wrong-text";
  document.getElementById("why-text").textContent = q.why;
  document.getElementById("next-btn").textContent =
    position + 1 < queue.length ? "Next" : "See results";
  feedback.hidden = false;
}

function next() {
  position++;
  if (position < queue.length) {
    showQuestion();
    window.scrollTo(0, 0);
  } else {
    finish();
  }
}

// ---------- End of session ----------
function finish() {
  const percent = Math.round((score / queue.length) * 100);
  document.getElementById("score-text").textContent =
    `${score} / ${queue.length} (${percent}%)`;
  document.getElementById("done-message").textContent =
    percent >= 70
      ? "That's at or above the 70% passing mark. Nice work!"
      : "Below the 70% passing mark. Review your mistakes and try again.";
  show("done");
}

// ---------- Wire up the buttons ----------
document.getElementById("start-btn").addEventListener("click", startPractice);
reviewBtn.addEventListener("click", startReview);
document.getElementById("next-btn").addEventListener("click", next);
document.getElementById("quit-btn").addEventListener("click", showHome);
document.getElementById("home-btn").addEventListener("click", showHome);

fillTopics();
showHome();
