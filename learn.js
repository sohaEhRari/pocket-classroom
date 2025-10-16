// learn section
document.addEventListener("DOMContentLoaded", () => {
    const learnSection = document.getElementById("learning");
    if (!learnSection) return; // فقط در صفحه learn کار کند
  
    const searchInput = learnSection.querySelector("#learnSearch");
    const contentBox = learnSection.querySelector("#learnContent");
    const buttons = learnSection.querySelectorAll(".learn-btn");
  
    let modeIndex = 0;
    const modes = ["flashcards", "notes", "quiz"];
  
    const flashcards = [
      { front: "HTML", back: "Structure of webpages" },
      { front: "CSS", back: "Styling webpages" },
      { front: "JavaScript", back: "Adding interactivity" }
    ];
    let flashIndex = 0;
  
    const notes = `
      <h4>Notes</h4>
      <p><b>HTML:</b> Defines webpage structure with tags.</p>
      <p><b>CSS:</b> Styles HTML elements with colors, fonts, layout.</p>
      <p><b>JavaScript:</b> Makes webpages interactive.</p>
    `;
  
    const quiz = [
      {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "HighText Machine Language", "Hyperlinks Markup", "None"],
        answer: 0
      },
      {
        question: "CSS is used for?",
        options: ["Styling", "Programming", "Database", "None"],
        answer: 0
      }
    ];
    let quizIndex = 0;
  // render flashcards
    const renderFlashcard = () => {
      const f = flashcards[flashIndex];
      contentBox.innerHTML = `
        <div class="flashcard" id="flashcard">
          <div class="flashcard-inner">
            <div class="flashcard-front">
              <h3>${f.front}</h3>
              <button id="flipBtn" class="btn btn-primary mt-3">Flip</button>
            </div>
            <div class="flashcard-back">
              <p>${f.back}</p>
            </div>
          </div>
        </div>
        <div class="mt-3">
          <button class="btn btn-secondary" id="prevFlash">Prev</button>
          <button class="btn btn-secondary" id="nextFlash">Next</button>
        </div>
      `;
  
      const flashcard = document.getElementById("flashcard");
      document.getElementById("flipBtn").onclick = () => flashcard.classList.toggle("flipped");
      document.getElementById("prevFlash").onclick = () => {
        flashIndex = (flashIndex - 1 + flashcards.length) % flashcards.length;
        renderFlashcard();
      };
      document.getElementById("nextFlash").onclick = () => {
        flashIndex = (flashIndex + 1) % flashcards.length;
        renderFlashcard();
      };
    };
  
    const renderNotes = () => {
      contentBox.innerHTML = notes;
    };
  
    const renderQuiz = () => {
      const q = quiz[quizIndex];
      contentBox.innerHTML = `
        <div class="quiz">
          <h4>${q.question}</h4>
          ${q.options
            .map((opt, i) => `<button class="btn btn-outline-primary d-block m-2 quizOpt" data-index="${i}">${opt}</button>`)
            .join("")}
        </div>
      `;
      contentBox.querySelectorAll(".quizOpt").forEach(btn => {
        btn.onclick = () => {
          if (parseInt(btn.dataset.index) === q.answer) {
            alert("آفرین 🎉 جواب درست است!");
            quizIndex = (quizIndex + 1) % quiz.length;
            renderQuiz();
          } else {
            alert("غلطه 😅 دوباره امتحان کن!");
          }
        };
      });
    };
  
    const renderMode = (mode) => {
      if (mode === "flashcards") renderFlashcard();
      if (mode === "notes") renderNotes();
      if (mode === "quiz") renderQuiz();
    };
  
    buttons.forEach((btn, i) => {
      btn.onclick = () => {
        modeIndex = i;
        renderMode(modes[i]);
      };
    });
    // using barakets 
    document.addEventListener("keydown", (e) => {
      if (e.key === "[") {
        modeIndex = (modeIndex - 1 + modes.length) % modes.length;
        renderMode(modes[modeIndex]);
      }
      if (e.key === "]") {
        modeIndex = (modeIndex + 1) % modes.length;
        renderMode(modes[modeIndex]);
      }
    });
  

    renderMode("flashcards");
  });