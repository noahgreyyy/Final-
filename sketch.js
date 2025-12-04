let columSize, rowSize;
let col = [];
let row = [];

let angle1 = 0;
let angle2 = 0;
let angle3 = 0;
let angle4 = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);

  columSize = width / 8;
  rowSize = height / 8;

  for (let i = 0; i < 8; i++) {
    col[i] = columSize * i;
    row[i] = rowSize * i;
  }
}

function draw() {
  background(11, 60, 94);

  // Moving grid lines
  stroke(255, 50);
  strokeWeight(1);
  for (let i = 0; i < 8; i++) {
    line(col[i] + (sin(frameCount+i*10)*5), 0, col[i], height);
    line(0, row[i] + (cos(frameCount+i*10)*5), width, row[i]);
  }

  noStroke();

  // Background shapes
  fill(94, 13, 11, 200);
  triangle(0, 0, 0, height, width, height);

  fill(114, 168, 128, 230);
  triangle(col[3], row[3], width, row[3], width, height);

  fill(158, 30, 12, 220);
  rect(0, row[6], col[5], rowSize * 2);

  fill(18, 88, 158, 200);
  rect(0, row[3], col[3], rowSize * 3);

  // Large rotating rectangle (responds to mouse)
  push();
  translate(col[4], row[3] + rowSize / 2);
  fill(224 + sin(frameCount)*20, 95, 39);
  rectMode(CENTER);
  rotate(angle1 + map(mouseX, 0, width, -20, 20));
  rect(0, 0, columSize * 3, rowSize * 4);
  pop();

  // Medium rotating rectangle
  push();
  translate(col[4], row[5]);
  rectMode(CENTER);
  fill(224, 95 + sin(frameCount*2)*40, 39);
  rotate(angle2 + map(mouseY, 0, height, -30, 30));
  rect(0, 0, columSize * 2, rowSize * 3);
  pop();

  // Orbiting circle + pointer arm
  push();
  stroke(0);
  strokeWeight(4);

  let circSize = rowSize * 1.8;
  translate(col[7], row[1]);

  circle(0, 0, circSize);

  rotate(angle3);
  line(0, 0, circSize / 2, 0);

  // a small orbiting dot
  fill(255, 180, 0);
  noStroke();
  let x = (circSize / 2) * cos(angle3);
  let y = (circSize / 2) * sin(angle3);
  circle(x, y, 15);
  pop();

  // Animations
  angle1 += 0.7;
  angle2 -= 0.5;
  angle3 += 2;
  angle4 += 0.3;
}
