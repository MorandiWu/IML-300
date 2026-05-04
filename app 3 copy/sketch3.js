let particles = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0, 0, 50);
}

function draw() {
  background(0, 0, 50, 10);

  // Mimic the audio level for demonstration purposes
  let level = noise(frameCount * 0.01);
  let newParticles = map(level, 0, 1, 0, 20);

  for (let i = 0; i < newParticles; i++) {
    let p = new Particle(random(width), random(height));
    particles.push(p);
  }

  particles.forEach((p, index) => {
    p.applyForce(p5.Vector.random2D().mult(0.5));
    p.update();
    p.display();
    p.edges();

    if (p.velocity.mag() < 1) {
      particles.splice(index, 1);
    }
  });
}

class Particle {
  constructor(x, y) {
    this.position = createVector(x, y);
    this.velocity = p5.Vector.random2D();
    this.velocity.mult(random(1, 5));
    this.acceleration = createVector(0, 0);
    this.size = random(5, 20);
  }

  update() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.acceleration.mult(0);
  }

  applyForce(force) {
    this.acceleration.add(force);
  }

  display() {
    noStroke();
    fill(255, 100);
    ellipse(this.position.x, this.position.y, this.size);
  }

  edges() {
    if (this.position.x < 0 || this.position.x > width) {
      this.velocity.x *= -1;
    }
    if (this.position.y < 0 || this.position.y > height) {
      this.velocity.y *= -1;
    }
  }
}
