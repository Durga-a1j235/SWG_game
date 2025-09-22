let humanScore = 0;
let compScore = 0;

let humanDisplay = document.getElementById("hum");
let compDisplay = document.getElementById("comp-score");
let messageBox = document.querySelector(".message-box");

// Choices available
let choices = ["snake", "water", "gun"];

// Add event listeners for user clicks
document.querySelectorAll(".choice").forEach(choice => {
    choice.addEventListener("click", function () {
        let userChoice = this.id; // player choice
        let compChoice = choices[Math.floor(Math.random() * 3)]; // computer choice

        playRound(userChoice, compChoice);
    });
});

// Function to play one round
function playRound(user, comp) {
    if (user === comp) {
        messageBox.textContent = `Both chose ${user}. It's a Draw! 🤝`;
        return;
    }
    if (user === "snake" && comp === "water") {
        humanScore++;
        messageBox.textContent = "Snake drinks Water 🐍💧 You Win!";
    } else if (user === "water" && comp === "gun") {
        humanScore++;
        messageBox.textContent = "Water absorbs Gun 💧🔫 You Win!";
    } else if (user === "gun" && comp === "snake") {
        humanScore++;
        messageBox.textContent = "Gun kills Snake 🔫🐍 You Win!";
    } else {
        compScore++;
        messageBox.textContent = `Computer chose ${comp.toUpperCase()} 🖥️ → Computer Wins!`;
    }

    humanDisplay.textContent = humanScore;
    compDisplay.textContent = compScore;
}
