
// =================================
// NEXUS GAMING - JAVASCRIPT
// =================================

// GAME 1: TIC TAC TOE

let board = [];
let turn = "X";
let playing = false;

function scrollToGame() {
    document.getElementById("playArea")
        .scrollIntoView({ behavior: "smooth" });
}

function startTicTacToe() {
    board = ["", "", "", "", "", "", "", "", ""];
    turn = "X";
    playing = true;

    document.getElementById("status").textContent =
        "Player X's turn";

    drawBoard();
    scrollToGame();
}

function drawBoard() {
    let html = '<div id="board">';

    board.forEach((value, i) => {
        html += `<div class="cell" onclick="move(${i})">${value}</div>`;
    });

    html += '</div><button onclick="startTicTacToe()">RESTART</button>';

    document.getElementById("game").innerHTML = html;
}

function move(i) {
    if (!playing || board[i] !== "") return;

    board[i] = turn;

    let wins = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

    if (wins.some(w => w.every(x => board[x] === turn))) {
        document.getElementById("status").textContent =
            "🎉 Player " + turn + " WINS!";

        playing = false;
    }

    else if (board.every(Boolean)) {
        document.getElementById("status").textContent =
            "It's a DRAW!";

        playing = false;
    }

    else {
        turn = turn === "X" ? "O" : "X";

        document.getElementById("status").textContent =
            "Player " + turn + "'s turn";
    }

    drawBoard();
}


// GAME 2: BRAIN QUIZ

const questions = [
    { q: "What is 5 + 7?", a: "12" },
    { q: "Which planet is called the Red Planet?", a: "mars" },
    { q: "How many days are in a week?", a: "7" },
    { q: "What is the largest ocean?", a: "pacific" },
    { q: "How many sides does a triangle have?", a: "3" }
];


function startQuiz() {
    const q = questions[
        Math.floor(Math.random() * questions.length)
    ];

    document.getElementById("status").textContent = q.q;

    document.getElementById("game").innerHTML = `
        <input id="answer" placeholder="Enter your answer">
        <button onclick="checkAnswer('${q.a}')">SUBMIT</button>
    `;

    scrollToGame();
}

function checkAnswer(correct) {
    let answer = document.getElementById("answer")
        .value.trim().toLowerCase();

    document.getElementById("status").textContent =
        answer === correct
        ? "🎉 CORRECT ANSWER!"
        : "❌ WRONG ANSWER!";

    document.getElementById("game").innerHTML += `
        <br><br>
        <button onclick="startQuiz()">🔄 RETRY</button>
    `;
}



// GAME 3: CLICK CHALLENGE

let clicks = 0;
let clickTimer;
let active = false;

function startClickGame() {
    clicks = 0;
    active = true;

    document.getElementById("status").textContent =
        "Click as fast as possible for 5 seconds!";

    document.getElementById("game").innerHTML = `
        <h2 id="count">0</h2>
        <button id="clicker">CLICK ME!</button>
    `;

    document.getElementById("clicker").onclick = function() {
        if (active) {
            clicks++;
            document.getElementById("count").textContent = clicks;
        }
    };

    clearTimeout(clickTimer);

    clickTimer = setTimeout(() => {
        active = false;

        document.getElementById("status").textContent =
            "🏆 TIME UP! Your score: " + clicks;

        document.getElementById("game").innerHTML += `
            <br><br>
            <button onclick="startClickGame()">🔄 RETRY</button>
        `;
    }, 5000);
    
    scrollToGame();
}


    scrollToGame();
console.log("NEXUS GAMING LOADED SUCCESSFULLY!");

// DARK / LIGHT MODE SWITCH

function toggleTheme() {
    document.body.classList.toggle("light-mode");

    const isLight =
        document.body.classList.contains("light-mode");

    localStorage.setItem("nexusTheme", isLight ? "light" : "dark");

    updateThemeButton();
}

function updateThemeButton() {
    const button = document.getElementById("themeToggle");

    if (button) {
        const isLight =
            document.body.classList.contains("light-mode");

        button.textContent = isLight
            ? "🌙 DARK MODE"
            : "☀️ LIGHT MODE";
    }
}

const savedTheme = localStorage.getItem("nexusTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

updateThemeButton();

// =================================
// NEXUS GAMING - PARTICLE ANIMATION
// =================================

(function () {
    const canvas = document.getElementById("particleCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let particles = [];
    const particleCount = 65;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createParticles() {
        particles = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.7,
                speedY: (Math.random() - 0.5) * 0.7
            });
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const lightMode =
            document.body.classList.contains("light-mode");

        particles.forEach((p, i) => {
            p.x += p.speedX;
            p.y += p.speedY;

            if (p.x < 0 || p.x > canvas.width) {
                p.speedX *= -1;
            }

            if (p.y < 0 || p.y > canvas.height) {
                p.speedY *= -1;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

            ctx.fillStyle = lightMode
                ? "rgba(120, 40, 190, 0.7)"
                : "rgba(190, 100, 255, 0.8)";

            ctx.shadowBlur = 12;
            ctx.shadowColor = "#a855f7";
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const other = particles[j];

                const dx = p.x - other.x;
                const dy = p.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 110) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(other.x, other.y);

                    ctx.strokeStyle = lightMode
                        ? "rgba(120, 40, 190, 0.15)"
                        : "rgba(168, 85, 247, 0.2)";

                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        });

        requestAnimationFrame(animateParticles);
    }

    resizeCanvas();
    createParticles();
    animateParticles();

    window.addEventListener("resize", () => {
        resizeCanvas();
        createParticles();
    });
})();


    
// LOADING SCREEN

window.addEventListener("load", function () {
    const loadingScreen =
        document.getElementById("loadingScreen");

    if (loadingScreen) {
        setTimeout(function () {
            loadingScreen.classList.add("hide");
        }, 2700);
    }

    // Keep homepage at the top when it opens
    window.scrollTo(0, 0);
});
