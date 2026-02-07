let secretNumber;
let attemptsLeft;
let maxNumber;

function setDifficulty(level) {
    if (level === 1) {
        maxNumber = 50;
        attemptsLeft = 10;
    } else if (level === 2) {
        maxNumber = 100;
        attemptsLeft = 7;
    } else {
        maxNumber = 200;
        attemptsLeft = 5;
    }

    secretNumber = Math.floor(Math.random() * maxNumber) + 1;
    document.getElementById("message").textContent =
        `I'm thinking of a number between 1 and ${maxNumber}`;
    updateAttempts();
}

function checkGuess() {
    let guess = Number(document.getElementById("guessInput").value);

    if (!guess) {
        alert("Please enter a number!");
        return;
    }

    attemptsLeft--;

    if (guess < secretNumber) {
        message.textContent = "Too low 📉";
    } else if (guess > secretNumber) {
        message.textContent = "Too high 📈";
    } else {
        message.textContent = `🎉 Correct! The number was ${secretNumber}`;
        return;
    }

    if (attemptsLeft === 0) {
        message.textContent = `😢 Game over! Number was ${secretNumber}`;
    }

    updateAttempts();
}

function updateAttempts() {
    document.getElementById("attempts").textContent =
        `Attempts left: ${attemptsLeft}`;
}

function resetGame() {
    location.reload();
}
function correctGuessAnimation() {
    const message = document.getElementById("message");
    message.classList.add("success");
}
function wrongGuessAnimation() {
    const input = document.getElementById("guessInput");
    input.classList.add("shake");

    setTimeout(() => {
        input.classList.remove("shake");
    }, 400);
}
