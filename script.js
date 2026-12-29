// Edit this list to add your own questions.
// "answer" is the position of the correct option, starting from 0.
const questions = [
  { q: "What does HTML stand for?",
    options: ["HyperText Markup Language", "HighText Machine Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"],
    answer: 0 },
  { q: "Which CSS property changes text colour?",
    options: ["font-color", "color", "text-style", "background"],
    answer: 1 },
  { q: "Which keyword declares a variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 2 },
  { q: "Which planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Saturn", "Mars"],
    answer: 3 },
  { q: "What is the capital of India?",
    options: ["Mumbai", "New Delhi", "Chennai", "Kolkata"],
    answer: 1 }
];

const $ = (id) => document.getElementById(id);
let current = 0;
let score = 0;

function showQuestion() {
  const item = questions[current];
  $("progress").textContent = `Question ${current + 1} of ${questions.length}`;
  $("bar").value = current / questions.length;
  $("question").textContent = item.q;
  $("feedback").textContent = "";
  $("next").hidden = true;
  $("options").innerHTML = "";

  item.options.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = text;
    btn.addEventListener("click", () => checkAnswer(i));
    $("options").appendChild(btn);
  });
}

function checkAnswer(choice) {
  const { answer, options } = questions[current];
  const buttons = $("options").children;

  for (const btn of buttons) btn.disabled = true;
  buttons[answer].classList.add("correct");

  if (choice === answer) {
    score++;
    $("feedback").textContent = "Correct!";
  } else {
    buttons[choice].classList.add("wrong");
    $("feedback").textContent = `Wrong. The answer is ${options[answer]}.`;
  }

  $("next").textContent = current === questions.length - 1 ? "See result" : "Next question";
  $("next").hidden = false;
}

function showResult() {
  $("question-screen").hidden = true;
  $("result-screen").hidden = false;
  $("score").textContent = `You scored ${score} out of ${questions.length}`;
  const ratio = score / questions.length;
  $("message").textContent =
    ratio === 1 ? "Perfect score!" : ratio >= 0.6 ? "Good job!" : "Keep practising and try again.";
}

$("next").addEventListener("click", () => {
  current++;
  current < questions.length ? showQuestion() : showResult();
});

$("restart").addEventListener("click", () => {
  current = 0;
  score = 0;
  $("result-screen").hidden = true;
  $("question-screen").hidden = false;
  showQuestion();
});

showQuestion();
