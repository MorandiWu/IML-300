let audio;
let fft;
let form;

function preload() {
  //audio = loadSound('nishuixiaodao.mp3');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  //audio.loop();
  fft = new p5.FFT();
  form = new Form();
}

function draw() {
  // 绘制渐变背景
  setGradient(0, 0, width, height, color(255, 183, 178), color(131, 205, 193));

  let spectrum = fft.analyze();
  let energy = fft.getEnergy("highMid"); // 获取中高音频的能量

  form.update(energy);
  form.display();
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

class Form {
  constructor() {
    this.forms = Array(6).fill().map(() => new MovingForm());
  }
  
  update(energy) {
    this.forms.forEach(form => {
      form.update(energy);
    });
  }
  
  display() {
    this.forms.forEach(form => {
      form.display();
    });
  }
}

class MovingForm {
  constructor() {
    this.position = createVector(random(width), random(height));
    this.velocity = p5.Vector.random2D();
    this.size = random(10, 30);
    this.trail = [];
  }
  
  update(energy) {
    this.position.add(this.velocity);
    this.velocity.add(p5.Vector.random2D().mult(0.5)); // Randomized movement
    this.size = map(energy, 0, 255, 10, 100); // Map energy to size

    // Add position to trail and keep last 10
    this.trail.push(this.position.copy());
    if (this.trail.length > 10) {
      this.trail.shift();
    }
  }
  
  display() {
    // Draw form
    fill(255, 255, 100, 180); // Yellow-green with some transparency
    noStroke();
    ellipse(this.position.x, this.position.y, this.size);

    // Draw trail
    beginShape();
    this.trail.forEach((pos, idx) => {
      fill(255, 255, 100, map(idx, 0, this.trail.length, 0, 180));
      ellipse(pos.x, pos.y, this.size * (idx / this.trail.length));
    });
    endShape();
  }
}
