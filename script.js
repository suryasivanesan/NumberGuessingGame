document.addEventListener("DOMContentLoaded", function () {
    let randomNumber;
    let attemptsLeft;
    let gameActive = true;

    function startGame() {
        randomNumber = Math.floor(Math.random() * 100) + 1;
        attemptsLeft = 10;
        gameActive = true;

        document.getElementById("hint").textContent = "";
        document.getElementById("result").textContent = "";
        document.getElementById("attempts").textContent = `Attempts Left: ${attemptsLeft}`;
        document.getElementById("userGuess").value = "";
    }

    document.getElementById("submitGuess").addEventListener("click", function () {
        if (!gameActive) return;

        let guess = parseInt(document.getElementById("userGuess").value);

        if (isNaN(guess) || guess < 1 || guess > 100) {
            document.getElementById("hint").textContent = "Please enter a number between 1 and 100.";
            return;
        }

        attemptsLeft--;
        document.getElementById("attempts").textContent = `Attempts Left: ${attemptsLeft}`;

        if (guess === randomNumber) {
            document.getElementById("result").textContent = " You won the game!";
            document.getElementById("result").className = "success";
            gameActive = false;
            setTimeout(startGame, 3000);
        } 
        else if (attemptsLeft === 0) {
            document.getElementById("result").textContent = ` Try again! The number was ${randomNumber}.`;
            document.getElementById("result").className = "fail";
            gameActive = false;
            setTimeout(startGame, 3000);
        } 
        else {
            if (guess < randomNumber) {
                document.getElementById("hint").textContent = " Your number is lesser";
            } else {
                document.getElementById("hint").textContent = " Your number is greater ";
            }
        }

        document.getElementById("userGuess").value = "";
    });

    startGame();
});
