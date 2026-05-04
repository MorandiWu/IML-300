// Array of words to drop
const expressions = [
  "24 hours ago",
  "last month",
  "a year ago",
  "yesterday",
  "last week",
  "an hour ago",
  "a minute ago",
  "five years ago",
  "last century",
  "a decade ago",
  "last night",
  "this morning",
  "two months ago",
  "three weeks ago",
  "ten minutes ago",
];

const fallingWordsContainer = document.getElementById("falling-words");

// Function to create a word div and set it falling
function createAndDropWord(wordText) {
  const wordDiv = document.createElement("div");
  wordDiv.classList.add("word");
  wordDiv.textContent = wordText;
  wordDiv.style.left = `${Math.random() * 80}%`;
  wordDiv.onclick = function () {
    selectWord(wordText);
  };
  fallingWordsContainer.appendChild(wordDiv);
}

// Function to start dropping words at intervals
function startDroppingWords() {
  expressions.forEach((word, index) => {
    setTimeout(() => {
      createAndDropWord(word);
    }, index * 2000);
  });
}

function selectWord(word) {
  // Store the selected word in local storage
  localStorage.setItem("selectedWord", word);
  // Redirect to the next page
  window.location.href = "second.html";
}

document.addEventListener("DOMContentLoaded", startDroppingWords);
