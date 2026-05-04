window.onload = function () {
  var images = JSON.parse(localStorage.getItem("uploadedImages")) || [];
  if (images.length > 0) {
    var randomIndex = Number(localStorage.getItem("index"));
    var img = document.createElement("img");
    img.src = images[randomIndex];
    img.className = "img";
    document.getElementById("imageContainer5").appendChild(img);
  } else {
    // Handle case where no images are stored
    document.getElementById("imageContainer5").innerText =
      "No images uploaded.";
  }
};

// Apply bold and italic styling to localStorage texts
var selectedWordText = localStorage.getItem("selectedWord");
var timeText = localStorage.getItem("time");

var selectedWordElement = document.getElementById("selected-word5");
var timeElement = document.getElementById("time5");
selectedWordElement.innerHTML = `You selected: <b><i>${selectedWordText}</i></b>`;
timeElement.innerHTML = `You selected: <b><i>${timeText}</i></b>`;
// document.getElementById("selected-word").textContent = "You selected: " + localStorage.getItem("selectedWord");
// document.getElementById("time").textContent = "You selected: " + localStorage.getItem("time");

let myform = document.getElementById("myform");

myform.addEventListener("submit", (e) => {
  e.preventDefault();
  const clickedButton = e.submitter;

  var story = document.getElementById("userInput");
  // var shoulab = document.getElementById("showlabel");

  // 根据按钮的值执行不同的操作
  if (clickedButton.value === "Submit to see your story") {
    localStorage.setItem("userinput", story.value);
    window.location.href = "sixth.html";
  }
});
