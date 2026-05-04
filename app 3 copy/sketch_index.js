let shapes = [];

function setup() {
  createCanvas(windowWidth, windowHeight);

  // Create some shapes
  for (let i = 0; i < 10; i++) {
    shapes.push(new Shape(random(width), random(height)));
  }
}

function draw() {
  setGradient(color("#FFC0CB"), color("#ADD8E6")); // Example: pink to light blue gradient

  shapes.forEach((shape) => {
    shape.update();
    shape.display();
  });
}

// Shape class
class Shape {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = random(20, 50);
    this.type = random(["circle", "square", "triangle"]);
    this.color = color(random(255), 100, 100, 100);
    this.xSpeed = random(-2, 2);
    this.ySpeed = random(-2, 2);
  }

  update() {
    this.x += this.xSpeed;
    this.y += this.ySpeed;

    // Bounce off walls
    if (this.x < 0 || this.x > width) this.xSpeed *= -1;
    if (this.y < 0 || this.y > height) this.ySpeed *= -1;
  }

  display() {
    fill(this.color);
    noStroke();
    switch (this.type) {
      case "circle":
        circle(this.x, this.y, this.size);
        break;
      case "square":
        square(this.x, this.y, this.size);
        break;
      case "triangle":
        triangle(
          this.x,
          this.y,
          this.x + this.size,
          this.y,
          this.x + this.size / 2,
          this.y - this.size
        );
        break;
    }
  }
}

// Function for drawing a vertical gradient
function setGradient(topColor, bottomColor) {
  for (let y = 0; y < height; y++) {
    let inter = map(y, 0, height, 0, 1);
    let c = lerpColor(topColor, bottomColor, inter);
    fill(c);
    noStroke();
    rect(0, y, width, 1);
  }
}
