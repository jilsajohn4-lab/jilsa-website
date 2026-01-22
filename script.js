function sayHello() {
    alert("Hello Jilsa! Welcome to your website 😊");
}

let score = 0;

function increaseScore() {
    score++;
    document.getElementById("score").innerText = "Score: " + score;
}
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
let randomNumber = Math.floor(Math.random() * 10) + 1;

function checkGuess() {
    let userGuess = document.getElementById("guess").value;
    let result = document.getElementById("gameResult");

    if (userGuess == randomNumber) {
        result.innerText = "🎉 Correct! You win!";
        randomNumber = Math.floor(Math.random() * 10) + 1;
    } else {
        result.innerText = "❌ Try again!";
    }
}

}
