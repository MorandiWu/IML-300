const wordsList = [
  "Whispers of the ancient forest",
  "Midnight last shadow",
  "Echoes from a forgotten world",
  "A message in a bottle",
  "A mysterious giant",
  "The smallest giant",
  "A mysterious stranger",
  "A talking parrot",
  "The fastest superhero",
  "A talking pizza",
  "An undercover spy",
  "A disco-dancing robot",
];

let intervalId;

document.getElementById("startButton").addEventListener("click", function () {
  this.style.display = "none";
  document.getElementById("stopButton").style.display = "";
  intervalId = setInterval(() => {
    const randomIndex = Math.floor(Math.random() * wordsList.length);
    document.getElementById("timeExpression").textContent =
      wordsList[randomIndex];
    localStorage.setItem("time", wordsList[randomIndex]);
  }, 50); // Change the interval time as needed
});

document.getElementById("stopButton").addEventListener("click", function () {
  clearInterval(intervalId);
  this.style.display = "none";
  document.getElementById("startButton").style.display = "";
});
