function play(userChoice) {
    const choices = ["piedra", "papel", "tijera"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    document.getElementById("user-choice").innerText = "Tu elección: " + userChoice;
    document.getElementById("computer-choice").innerText = "Computadora eligió: " + computerChoice;

    let winner = "";

    if (userChoice === computerChoice) {
        winner = "¡Es un empate!";
    } else if (
        (userChoice === "piedra" && computerChoice === "tijera") ||
        (userChoice === "papel" && computerChoice === "piedra") ||
        (userChoice === "tijera" && computerChoice === "papel")
    ) {
        winner = "🎉 ¡Ganaste!";
    } else {
        winner = "😢 Perdiste";
    }

    document.getElementById("winner").innerText = winner;
}
