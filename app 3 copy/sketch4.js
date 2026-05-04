let circles = [];
function setup() {
  createCanvas(windowWidth, windowHeight);
  for (let i = 0; i < 30; i++) {
    circles.push({
      x: random(width),
      y: random(height),
      size: random(20, 80),
      growthRate: random(0.2, 0.5),
      maxSize: random(100, 200),
      minSize: random(20, 80),
      growing: true,
      color: [255, 182, 193, 40],
    });
  }
}

function draw() {
  clear();
  setGradient(0, 0, width, height, color(230, 230, 250), color(173, 216, 230));

  circles.forEach((circle) => {
    if (circle.growing) {
      circle.size += circle.growthRate;
      if (circle.size >= circle.maxSize) {
        circle.growing = false;
      }
    } else {
      circle.size -= circle.growthRate;
      if (circle.size <= circle.minSize) {
        circle.growing = true;
      }
    }

    fill(circle.color[0], circle.color[1], circle.color[2], circle.color[3]);
    noStroke();
    ellipse(circle.x, circle.y, circle.size, circle.size);
  });
}

function setGradient(x, y, w, h, c1, c2) {
  noFill();
  for (let i = y; i <= y + h; i++) {
    let inter = map(i, y, y + h, 0, 1);
    let c = lerpColor(c1, c2, inter);
    stroke(c);
    line(x, i, x + w, i);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
