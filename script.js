// Quiz Game Data
const quizQuestions = [
    {
        question: "What is the capital of France?",
        options: ["London", "Paris", "Berlin", "Madrid"],
        correct: 1
    },
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correct: 1
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "How many continents are there?",
        options: ["5", "6", "7", "8"],
        correct: 2
    },
    {
        question: "What is the largest ocean?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correct: 3
    }
];

let currentQuestionIndex = 0;
let quizScore = 0;

// Memory Game Data
const memorySymbols = ['🎮', '🎯', '🎨', '🎭', '🎪', '🎸', '🎺', '🎻'];
let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;

// Clicker Game Data
let clicks = 0;
let clickerTimer = null;
let clickerTimeLeft = 10;

// Number Guess Game Data
let secretNumber = 0;
let guessAttempts = 0;

// Modal Functions
function openModal() {
    document.getElementById('gameModal').style.display = 'block';
}

function closeGame() {
    document.getElementById('gameModal').style.display = 'none';
    document.getElementById('gameArea').innerHTML = '';
    // Reset game states
    currentQuestionIndex = 0;
    quizScore = 0;
    clicks = 0;
    if (clickerTimer) clearInterval(clickerTimer);
}

// Quiz Game
function startQuiz() {
    openModal();
    currentQuestionIndex = 0;
    quizScore = 0;
    showQuestion();
}

function showQuestion() {
    const gameArea = document.getElementById('gameArea');
    const question = quizQuestions[currentQuestionIndex];
    
    let html = `
        <h2>Quick Quiz</h2>
        <div class="game-stats">Score: ${quizScore} | Question ${currentQuestionIndex + 1}/${quizQuestions.length}</div>
        <div class="quiz-question">${question.question}</div>
        <div class="quiz-options">
    `;
    
    question.options.forEach((option, index) => {
        html += `<div class="quiz-option" onclick="checkAnswer(${index})">${option}</div>`;
    });
    
    html += `</div>`;
    gameArea.innerHTML = html;
}

function checkAnswer(selectedIndex) {
    const question = quizQuestions[currentQuestionIndex];
    
    if (selectedIndex === question.correct) {
        quizScore += 10;
        alert('Correct! +10 points');
    } else {
        alert('Wrong! The correct answer was: ' + question.options[question.correct]);
    }
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizQuestions.length) {
        showQuestion();
    } else {
        document.getElementById('gameArea').innerHTML = `
            <h2>Quiz Complete!</h2>
            <div class="game-stats">Final Score: ${quizScore}/${quizQuestions.length * 10}</div>
            <button class="play-btn" onclick="startQuiz()">Play Again</button>
        `;
    }
}

// Memory Match Game
function startMemory() {
    openModal();
    matchedPairs = 0;
    flippedCards = [];
    
    // Create pairs of cards
    memoryCards = [...memorySymbols, ...memorySymbols]
        .sort(() => Math.random() - 0.5)
        .map((symbol, index) => ({
            id: index,
            symbol: symbol,
            flipped: false,
            matched: false
        }));
    
    renderMemoryGame();
}

function renderMemoryGame() {
    const gameArea = document.getElementById('gameArea');
    
    let html = `
        <h2>Memory Match</h2>
        <div class="game-stats">Matched: ${matchedPairs}/${memorySymbols.length}</div>
        <div class="memory-grid">
    `;
    
    memoryCards.forEach(card => {
        const showSymbol = card.flipped || card.matched;
        html += `
            <div class="memory-card ${showSymbol ? 'flipped' : ''}" 
                 onclick="flipCard(${card.id})">
                ${showSymbol ? card.symbol : '?'}
            </div>
        `;
    });
    
    html += `</div>`;
    gameArea.innerHTML = html;
}

function flipCard(cardId) {
    const card = memoryCards[cardId];
    
    if (card.matched || card.flipped || flippedCards.length >= 2) {
        return;
    }
    
    card.flipped = true;
    flippedCards.push(card);
    renderMemoryGame();
    
    if (flippedCards.length === 2) {
        setTimeout(checkMatch, 500);
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    
    if (card1.symbol === card2.symbol) {
        card1.matched = true;
        card2.matched = true;
        matchedPairs++;
        
        if (matchedPairs === memorySymbols.length) {
            setTimeout(() => {
                alert('Congratulations! You found all pairs!');
            }, 300);
        }
    } else {
        card1.flipped = false;
        card2.flipped = false;
    }
    
    flippedCards = [];
    renderMemoryGame();
}

// Speed Clicker Game
function startClicker() {
    openModal();
    clicks = 0;
    clickerTimeLeft = 10;
    
    renderClickerGame();
    
    clickerTimer = setInterval(() => {
        clickerTimeLeft--;
        renderClickerGame();
        
        if (clickerTimeLeft <= 0) {
            clearInterval(clickerTimer);
            document.getElementById('gameArea').innerHTML = `
                <h2>Time's Up!</h2>
                <div class="game-stats">You clicked ${clicks} times!</div>
                <button class="play-btn" onclick="startClicker()">Play Again</button>
            `;
        }
    }, 1000);
}

function renderClickerGame() {
    const gameArea = document.getElementById('gameArea');
    gameArea.innerHTML = `
        <h2>Speed Clicker</h2>
        <div class="game-stats">Time: ${clickerTimeLeft}s | Clicks: ${clicks}</div>
        <div class="clicker-area">
            <button class="click-button" onclick="incrementClicks()">CLICK ME!</button>
        </div>
    `;
}

function incrementClicks() {
    clicks++;
    renderClickerGame();
}

// Number Guess Game
function startGuess() {
    openModal();
    secretNumber = Math.floor(Math.random() * 100) + 1;
    guessAttempts = 0;
    
    renderGuessGame('');
}

function renderGuessGame(feedback) {
    const gameArea = document.getElementById('gameArea');
    
    let html = `
        <h2>Number Guess</h2>
        <div class="game-stats">Attempts: ${guessAttempts}</div>
        <p>I'm thinking of a number between 1 and 100...</p>
        <input type="number" id="guessInput" class="guess-input" 
               placeholder="Enter your guess" min="1" max="100">
        <button class="guess-button" onclick="makeGuess()">Guess!</button>
    `;
    
    if (feedback) {
        html += `<div class="guess-feedback ${feedback.includes('higher') || feedback.includes('lower') ? 'hot' : 'cold'}">${feedback}</div>`;
    }
    
    gameArea.innerHTML = html;
    
    // Add enter key support
    document.getElementById('guessInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            makeGuess();
        }
    });
}

function makeGuess() {
    const input = document.getElementById('guessInput');
    const guess = parseInt(input.value);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        alert('Please enter a number between 1 and 100');
        return;
    }
    
    guessAttempts++;
    
    if (guess === secretNumber) {
        document.getElementById('gameArea').innerHTML = `
            <h2>🎉 Congratulations!</h2>
            <div class="game-stats">You guessed the number ${secretNumber} in ${guessAttempts} attempts!</div>
            <button class="play-btn" onclick="startGuess()">Play Again</button>
        `;
    } else if (guess < secretNumber) {
        renderGuessGame('Too low! Try a higher number.');
    } else {
        renderGuessGame('Too high! Try a lower number.');
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('gameModal');
    if (event.target === modal) {
        closeGame();
    }
}
