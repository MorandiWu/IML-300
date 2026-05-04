let colorFrom;
let colorTo;

function setup() {
  createCanvas(windowWidth, windowHeight);
  // 定义渐变色的起始和结束颜色
  colorFrom = color('#FFD8A9');
  colorTo = color('#B8E986');
  // noLoop(); // 如果想要静态背景，请启用这一行
}

function draw() {
  // 计算当前渐变色
  let lerpAmt = map(sin(frameCount * 0.01), -1, 1, 0, 1);
  let currentColor = lerpColor(colorFrom, colorTo, lerpAmt);
  
  // 绘制渐变背景
  for (let i = 0; i <= height; i++) {
    let inter = map(i, 0, height, 0, 1);
    let c = lerpColor(colorFrom, currentColor, inter);
    stroke(c);
    line(0, i, width, i);
  }
}

// 如果你想让背景动态改变，请注释掉 setup() 中的 noLoop(); 然后取消注释下面的函数

function mousePressed() {
  loop(); // 点击鼠标开始动态变化
}

function mouseReleased() {
  noLoop(); // 松开鼠标停止变化
}

