document
    .getElementById("imageUpload")
    .addEventListener("change", function (event) {
        Array.from(event.target.files).forEach((file) => {
            var reader = new FileReader();
            reader.onload = function (e) {
                var img = document.createElement("img");
                img.src = e.target.result;

                // Randomize position and size
                var maxWidth = window.innerWidth - 100;
                var maxHeight = window.innerHeight - 100;
                var minSize = 100;
                var maxSize = 400;
                var width = Math.random() * (maxSize - minSize) + minSize;
                var x = Math.random() * (maxWidth - width);
                var y = Math.random() * (maxHeight - width);

                img.style.width = width + "px";
                img.style.top = y + "px";
                img.style.left = x + "px";

                document.getElementById("imageContainer").appendChild(img);

                // Store image data in localStorage for next page
                var images = JSON.parse(localStorage.getItem("uploadedImages")) || [];
                images.push(e.target.result); // Store Base64 image string
                localStorage.setItem("uploadedImages", JSON.stringify(images));
            };
            reader.readAsDataURL(file);
        });
    });


// Retrieve the selected word from local storage
let word = localStorage.getItem("selectedWord");
document.getElementById("selected-word").textContent = "You selected: " + word;
