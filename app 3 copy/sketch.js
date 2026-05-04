// The inspiration for this project comes from rainy days. The goal is to use short blue lines and ellipses of different sizes to abstractly represent a rainy day scene in coding art. However, in the process of coding, the project evolved beyond just depicting rain, as the combination of short lines and infinite ellipses proved aesthetically pleasing.
// Press "1" to draw ripples (by clicking or dragging the mouse).
// Press "2" to draw raindrops (by clicking or dragging the mouse).
// The technique for drawing ellipses that continuously change in size was learned from YouTube videos. The use of the "for" structure was taught in a coding class, IML288.

let ripples = [];
let rainDrops = [];
let mode = "ripple"; // 'ripple' mode or 'rain' mode

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(131, 177, 211);

  // ripples
  for (let i = 0; i < ripples.length; i++) {
    let ripple = ripples[i];
    let elapsed = millis() - ripple.startTime;
    ripple.radius = elapsed / 20; // add radius length as time elapses

    noFill();
    stroke(ripple.color);
    ellipse(ripple.x, ripple.y, ripple.radius * 2);
  }

  // raindrops
  for (let i = 0; i < rainDrops.length; i++) {
    let sdrop = rainDrops[i];
    stroke(sdrop.color);
    strokeWeight(sdrop.weight);
    line(sdrop.x, sdrop.y, sdrop.x, sdrop.y + sdrop.length);
  }
}

function mouseMoved(){
  addRipple(mouseX, mouseY);
}

// function mousePressed() {
//   if (mode === "ripple") {
//     addRipple(mouseX, mouseY);
//   }
// }

function mouseDragged() {
  if (mode === "rain") {
    addRainDrop(mouseX, mouseY);
  } else {
    addRipple(mouseX, mouseY);
  }
}

function keyPressed() {
  if (key === "1") {
    mode = "ripple";
  } else if (key === "2") {
    mode = "rain";
  }
}

function addRipple(x, y) {
  let newRipple = {
    x: x,
    y: y,
    radius: 0,
    color: color(random(255), random(255), random(255), 100),
    startTime: millis(), // record creation time
  };
  ripples.push(newRipple);
}

function addRainDrop(x, y) {
  let rainDropLength = random(10, 20);
  let rainDropWeight = random(1, 3);
  let rainDropColor = color(0, 0, random(100, 255));
  rainDrops.push({
    x,
    y,
    length: rainDropLength,
    weight: rainDropWeight,
    color: rainDropColor,
  });
}
