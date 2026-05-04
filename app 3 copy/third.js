window.onload = function () {
  var images = JSON.parse(localStorage.getItem("uploadedImages")) || [];
  if (images.length > 0) {
    var randomIndex = Math.floor(Math.random() * images.length);
    var img = document.createElement("img");
    img.src = images[randomIndex];
    document.getElementById("imageContainer").appendChild(img);
  } else {
    // Handle case where no images are stored
    document.getElementById("imageContainer").innerText = "No images uploaded.";
  }
  localStorage.setItem("index", randomIndex.toString());
};
