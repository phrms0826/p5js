function setup() {
  createCanvas(600, 400);
  textSize(20);
}

function draw() {
  
  // 노을
  let R = map(frameCount * 0.001, -1, 1, 20, 120);
  let G = map(sin(frameCount * 0.01), -1, 1, 80, 180);
  let B = map(sin(frameCount * 0.01), -1, 1, 120, 255);
  
  background(R, G, B);

  text("X: " + mouseX + "   Y: " + mouseY, 0, 20);

  // 하늘 배경
  noStroke();
  fill(18,72,168,120);
  rect(0,0,600,48);

  fill(70,125,206,120);
  rect(0,48,600,46);

  fill(132,176,226,120);
  rect(0,94,600,46);

  fill(165,204,235,120);
  rect(0,140,600,46);

  fill(184,219,241,120);
  rect(0,185,600,54);

  // 산
  fill(22,88,10);
  arc(315,490,870,500,PI,TWO_PI);

  fill(55,132,30);
  arc(250,450,810,430,PI,TWO_PI);

  fill(90,162,48);
  arc(220,430,735,360,PI,TWO_PI);

  // 땅
  fill(18,82,8);
  rect(0,355,600,45);

  fill(36,110,18);
  rect(0,340,600,20);

  // 태양
  let sunX = map(frameCount % 600, 0, 600, 650, -50);
  let sunY = 0.002 * pow(sunX - 300, 2) + 40;
  let sunColor = color(255, map(sin(frameCount * 0.02), -1, 1, 150, 255),0);
  fill(sunColor);
  let sunSize = 70 + sin(frameCount * 0.05) * 10;

  ellipse(sunX, sunY, sunSize, sunSize);

  // 구름
  fill(255,255,255);

  ellipse(88,84,132,60);
  ellipse(143,68,112,58);
  ellipse(178,78,74,44);
  ellipse(60,95,80,50);
  ellipse(138,100,100,50);

  ellipse(310,60,115,55);
  ellipse(360,47,90,50);
  ellipse(285,67,75,40);
  ellipse(388,61,60,35);

  ellipse(488,95,120,45);
  ellipse(535,85,90,40);
  ellipse(560,97,55,30);

  fill(192,208,228,150);

  ellipse(113,100,115,30);
  ellipse(318,70,95,25);
  ellipse(494,108,105,20);
  ellipse(155,88,80,20);
}

function keyPressed() {
  if (key === 's') {
    saveGif('assignment4',8);
  }
}