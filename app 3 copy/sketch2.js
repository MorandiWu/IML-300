function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
}

function draw() {
  // 定义莫兰迪色系中的两种颜色
  let colorFrom = color("#E0BBE4"); // 淡粉色
  let colorTo = color("#957DAD"); // 淡灰蓝色

  // 绘制渐变背景
  for (let i = 0; i <= height; i++) {
    let inter = map(i, 0, height, 0, 1);
    let c = lerpColor(colorFrom, colorTo, inter);
    stroke(c);
    line(0, i, width, i);
  }

  let circleCount = 100;
  let maxSize = 40;

  for (let i = 0; i < circleCount; i++) {
    let angle = (TWO_PI / circleCount) * i;
    let x = width / 2 + cos(angle) * 200;
    let y = height / 2 + sin(angle) * 200;
    let size = maxSize * (1 - dist(mouseX, mouseY, x, y) / 200);
    size = max(size, 2);
    let col = map(size, 2, maxSize, 255, 0);

    fill(col, 100, 200);
    ellipse(x, y, size, size);
  }
}
