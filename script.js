const courses = [
  { code: "BCA 501", title: "Programming in Java", instructor: "Dr. Sunny Sharma", progress: 68, colors: ["#6250cf", "#8b72eb"] },
  { code: "BCA 502", title: "Web Designing & Development", instructor: "Mr. Anshuman Sharma", progress: 45, colors: ["#238d7b", "#42bd9e"] },
  { code: "BCA 503", title: "Software Engineering", instructor: "Dr. Manpreet Kaur", progress: 82, colors: ["#d77455", "#edaa70"] },
  { code: "SEC 3", title: "Server-side Programming", instructor: "Mr. Sandeep Gupta", progress: 56, colors: ["#3e7eba", "#67a9dd"] },
  { code: "LAB 1", title: "Server-side Programming Lab", instructor: "Mr. Sandeep Gupta", progress: 52, colors: ["#48709f", "#6c91bc"] },
  { code: "LAB 2", title: "Web Designing & Development Lab", instructor: "Mr. Anshuman Sharma", progress: 48, colors: ["#278770", "#54b59b"] },
  { code: "LAB 3", title: "Programming in Java Lab", instructor: "Dr. Sunny Sharma", progress: 64, colors: ["#7560c7", "#a28de8"] },
  { code: "AEC 5", title: "English - 5", instructor: "Hindu College Faculty", progress: 61, colors: ["#a6558d", "#d37aaf"] },
  { code: "FP 1", title: "Internship & Field Practice", instructor: "Industry Mentor", progress: 35, colors: ["#ba7c25", "#e6aa4e"] }
];

const schedule = [
  { time: "9:00 AM", title: "Programming in Java", location: "Computer Block · 60 min", color: "#6955db" },
  { time: "11:30 AM", title: "Web Designing", location: "Lab 2 · 90 min", color: "#28a17c" },
  { time: "2:00 PM", title: "Server-side Programming Lab", location: "Lab 1 · 120 min", color: "#e18b50" }
];

const deadlines = [
  { month: "Aug", day: "09", title: "Java Fundamentals Quiz", course: "Programming in Java", type: "Quiz" },
  { month: "Aug", day: "12", title: "Responsive Website", course: "Web Designing", type: "Assignment" },
  { month: "Aug", day: "15", title: "SDLC Models Quiz", course: "Software Engineering", type: "Quiz" }
];

const quizQuestions = [
  { topic: "HTML", question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink Text Management Language", "Home Tool Markup Language"], answer: 0 },
  { topic: "HTML", question: "Which element creates the largest heading?", options: ["<heading>", "<h6>", "<head>", "<h1>"], answer: 3 },
  { topic: "HTML", question: "Which element is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<nav>"], answer: 1 },
  { topic: "HTML", question: "Which attribute provides alternative text for an image?", options: ["title", "src", "alt", "aria"], answer: 2 },
  { topic: "HTML", question: "Which element represents the main navigation links?", options: ["<menu>", "<navigate>", "<nav>", "<links>"], answer: 2 },
  { topic: "HTML", question: "Which input type hides the entered characters?", options: ["hidden", "secret", "password", "private"], answer: 2 },
  { topic: "HTML", question: "Which element creates an ordered list?", options: ["<ul>", "<ol>", "<li>", "<dl>"], answer: 1 },
  { topic: "HTML", question: "Which semantic element contains the primary page content?", options: ["<section>", "<body>", "<main>", "<article>"], answer: 2 },
  { topic: "HTML", question: "Which attribute uniquely identifies an HTML element?", options: ["class", "name", "key", "id"], answer: 3 },
  { topic: "HTML", question: "Which element is used for a table row?", options: ["<td>", "<tr>", "<th>", "<row>"], answer: 1 },
  { topic: "CSS", question: "What does CSS stand for?", options: ["Creative Style System", "Cascading Style Sheets", "Computer Styled Sections", "Colourful Style Syntax"], answer: 1 },
  { topic: "CSS", question: "Which selector targets an element with id=\"header\"?", options: [".header", "*header", "#header", "header.id"], answer: 2 },
  { topic: "CSS", question: "Which property changes the text colour?", options: ["font-color", "text-color", "foreground", "color"], answer: 3 },
  { topic: "CSS", question: "Which declaration creates a flex container?", options: ["position: flex", "display: flex", "layout: flex", "flex: display"], answer: 1 },
  { topic: "CSS", question: "Which property controls the space inside an element's border?", options: ["margin", "gap", "padding", "spacing"], answer: 2 },
  { topic: "CSS", question: "Which unit is relative to the root element's font size?", options: ["em", "rem", "px", "vh"], answer: 1 },
  { topic: "CSS", question: "Which property rounds an element's corners?", options: ["corner-radius", "border-curve", "border-radius", "radius"], answer: 2 },
  { topic: "CSS", question: "Which pseudo-class applies when a pointer is over an element?", options: [":focus", ":active", ":visited", ":hover"], answer: 3 },
  { topic: "CSS", question: "Which rule is commonly used for responsive breakpoints?", options: ["@screen", "@media", "@responsive", "@viewport"], answer: 1 },
  { topic: "CSS", question: "Which property places an element above another on the z-axis?", options: ["layer", "position-level", "z-index", "stack"], answer: 2 },
  { topic: "JavaScript", question: "Which keyword declares a block-scoped variable that can be reassigned?", options: ["var", "const", "let", "static"], answer: 2 },
  { topic: "JavaScript", question: "Which method selects an element by its id?", options: ["document.queryId()", "document.getElementById()", "document.findElement()", "document.selectId()"], answer: 1 },
  { topic: "JavaScript", question: "Which operator checks both value and type equality?", options: ["==", "=", "===", "!="], answer: 2 }
];

const courseIcon = `
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M9 9h34a6 6 0 0 1 6 6v40H15a6 6 0 0 1-6-6V9Zm6 8v30c0-1.8 2-3 4-3h22V17H15Z"/>
    <path d="M22 24h13v4H22zm0 8h13v4H22z"/>
  </svg>`;

document.querySelector("#courseList").innerHTML = courses.map((course) => `
  <article class="course-card" tabindex="0" data-title="${course.title}">
    <div class="course-cover" style="background:linear-gradient(135deg,${course.colors[0]},${course.colors[1]})">
      <span class="course-code">${course.code}</span>${courseIcon}
    </div>
    <div class="course-body">
      <h3>${course.title}</h3>
      <span>${course.instructor}</span>
      <div class="progress-meta"><span>Course progress</span><b>${course.progress}%</b></div>
      <div class="progress-bar"><i style="width:${course.progress}%"></i></div>
    </div>
  </article>
`).join("");

document.querySelector("#timeline").innerHTML = schedule.map((event) => `
  <div class="schedule-item" style="color:${event.color}">
    <span class="schedule-time">${event.time}</span>
    <i class="timeline-dot" style="background:${event.color}"></i>
    <div class="schedule-detail">
      <strong>${event.title}</strong>
      <span>${event.location}</span>
    </div>
  </div>
`).join("");

document.querySelector("#deadlineList").innerHTML = deadlines.map((item) => `
  <div class="deadline-item">
    <div class="date-box"><span>${item.month}</span><strong>${item.day}</strong></div>
    <div class="deadline-info"><strong>${item.title}</strong><span>${item.course}</span></div>
    <span class="deadline-type type-${item.type.toLowerCase()}">${item.type}</span>
  </div>
`).join("");

// Create deterministic, dependency-free avatar illustrations from each name.
document.querySelectorAll(".avatar").forEach((avatar) => {
  const name = avatar.dataset.name || "Student";
  const initials = name.split(" ").map((part) => part[0]).slice(0, 2).join("");
  const hue = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 360;
  avatar.style.background = `linear-gradient(145deg, hsl(${hue} 65% 68%), hsl(${(hue + 45) % 360} 52% 43%))`;
  avatar.textContent = initials;
  avatar.title = name;
});

const sidebar = document.querySelector("#sidebar");
const overlay = document.querySelector("#sidebarOverlay");
const toast = document.querySelector("#toast");
let toastTimer;

function updateLiveClock() {
  document.querySelector("#liveTime").textContent = new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  }).format(new Date());
}

updateLiveClock();
setInterval(updateLiveClock, 1000);

function toggleSidebar(force) {
  const shouldOpen = force ?? !sidebar.classList.contains("open");
  sidebar.classList.toggle("open", shouldOpen);
  overlay.classList.toggle("show", shouldOpen);
  document.body.style.overflow = shouldOpen ? "hidden" : "";
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelector("#menuButton").addEventListener("click", () => toggleSidebar());
overlay.addEventListener("click", () => toggleSidebar(false));

document.querySelectorAll(".nav-item").forEach((link) => {
  link.addEventListener("click", (event) => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    if (link.dataset.section === "quizzes") {
      event.preventDefault();
      document.querySelector("#dashboard").hidden = true;
      document.querySelector("#quiz-page").hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.querySelector("#dashboard").hidden = false;
      document.querySelector("#quiz-page").hidden = true;
    }
    if (window.innerWidth <= 820) toggleSidebar(false);
  });
});

document.querySelector("#scheduleButton").addEventListener("click", () => {
  document.querySelector(".schedule-panel").scrollIntoView({ behavior: "smooth", block: "center" });
});

document.querySelector("#aiButton").addEventListener("click", () => {
  showToast("Campus AI will be available in the next update.");
});

document.querySelector(".pay-button").addEventListener("click", () => {
  showToast("Opening secure payment center…");
});

document.querySelectorAll(".course-card").forEach((card) => {
  const openCourse = () => showToast(`Opening ${card.dataset.title}…`);
  card.addEventListener("click", openCourse);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") openCourse();
  });
});

const searchInput = document.querySelector("#searchInput");
searchInput.addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  document.querySelectorAll(".course-card").forEach((card) => {
    card.style.display = card.textContent.toLowerCase().includes(query) || !query ? "" : "none";
  });
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape") {
    searchInput.blur();
    toggleSidebar(false);
  }
});

let currentQuestion = 0;
const selectedAnswers = Array(quizQuestions.length).fill(null);
const questionContainer = document.querySelector("#questionContainer");
const questionPalette = document.querySelector("#questionPalette");
document.querySelector("#totalQuestions").textContent = quizQuestions.length;
document.querySelector("#quizQuestionCount").textContent = quizQuestions.length;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  })[character]);
}

function renderQuiz() {
  const item = quizQuestions[currentQuestion];
  document.querySelector("#questionNumber").textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
  document.querySelector("#quizTopic").textContent = item.topic;
  document.querySelector("#quizProgress").style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;
  questionContainer.innerHTML = `
    <h2 class="question-title">${escapeHtml(item.question)}</h2>
    <div class="answer-list">
      ${item.options.map((option, index) => `
        <label class="answer-option ${selectedAnswers[currentQuestion] === index ? "selected" : ""}">
          <input type="radio" name="answer" value="${index}" ${selectedAnswers[currentQuestion] === index ? "checked" : ""}>
          <span class="answer-letter">${String.fromCharCode(65 + index)}</span>
          <span>${escapeHtml(option)}</span>
        </label>
      `).join("")}
    </div>
  `;
  questionContainer.querySelectorAll("input").forEach((input) => {
    input.addEventListener("change", () => {
      selectedAnswers[currentQuestion] = Number(input.value);
      renderQuiz();
    });
  });

  questionPalette.innerHTML = quizQuestions.map((_, index) => `
    <button class="${index === currentQuestion ? "current" : ""} ${selectedAnswers[index] !== null ? "answered" : ""}" data-question="${index}" type="button">${index + 1}</button>
  `).join("");
  questionPalette.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      currentQuestion = Number(button.dataset.question);
      renderQuiz();
    });
  });

  document.querySelector("#answeredCount").textContent = selectedAnswers.filter((answer) => answer !== null).length;
  document.querySelector("#previousQuestion").disabled = currentQuestion === 0;
  document.querySelector("#nextQuestion").textContent = currentQuestion === quizQuestions.length - 1 ? "Review answers" : "Next question →";
}

document.querySelector("#previousQuestion").addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion -= 1;
    renderQuiz();
  }
});

document.querySelector("#nextQuestion").addEventListener("click", () => {
  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion += 1;
    renderQuiz();
  } else {
    showToast("Review your answers, then submit the quiz.");
  }
});

document.querySelector("#submitQuiz").addEventListener("click", () => {
  const unanswered = selectedAnswers.filter((answer) => answer === null).length;
  if (unanswered) {
    showToast(`Please answer ${unanswered} remaining question${unanswered > 1 ? "s" : ""}.`);
    return;
  }
  const score = selectedAnswers.reduce((total, answer, index) => total + (answer === quizQuestions[index].answer ? 1 : 0), 0);
  const percentage = Math.round((score / quizQuestions.length) * 100);
  const passed = percentage >= 60;
  const result = document.querySelector("#quizResult");
  const questionView = document.querySelector("#quizQuestionView");

  questionView.hidden = true;
  result.hidden = false;
  document.querySelector("#submitQuiz").hidden = true;
  result.innerHTML = `
    <div class="result-score" style="--score:${percentage};--result-color:${passed ? "#22a677" : "#e46262"}">
      <span>${percentage}%<small>Final score</small></span>
    </div>
    <h2>${passed ? "Quiz passed!" : "Keep practising"}</h2>
    <p>${passed ? "Great work! You have a strong grasp of web fundamentals." : "Review the answers below and try again when you are ready."}</p>
    <div class="result-summary">
      <div><strong>${score}</strong><span>Correct</span></div>
      <div><strong>${quizQuestions.length - score}</strong><span>Incorrect</span></div>
      <div><strong>${quizQuestions.length}</strong><span>Total questions</span></div>
    </div>
    <div class="result-review">
      ${quizQuestions.map((question, index) => {
        const isCorrect = selectedAnswers[index] === question.answer;
        return `
          <div class="review-item">
            <i class="review-status ${isCorrect ? "correct" : "incorrect"}">${isCorrect ? "✓" : "×"}</i>
            <div>
              <strong>${index + 1}. ${escapeHtml(question.question)}</strong>
              <span>Your answer: ${escapeHtml(question.options[selectedAnswers[index]])}</span>
              ${isCorrect ? "" : `<span class="correct-answer">Correct answer: ${escapeHtml(question.options[question.answer])}</span>`}
            </div>
          </div>
        `;
      }).join("")}
    </div>
    <button class="primary-button retake-quiz" id="retakeQuiz" type="button">Retake quiz</button>
  `;

  document.querySelector("#retakeQuiz").addEventListener("click", () => {
    selectedAnswers.fill(null);
    currentQuestion = 0;
    result.hidden = true;
    questionView.hidden = false;
    document.querySelector("#submitQuiz").hidden = false;
    renderQuiz();
    document.querySelector(".quiz-card").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  result.scrollIntoView({ behavior: "smooth", block: "center" });
});

renderQuiz();
