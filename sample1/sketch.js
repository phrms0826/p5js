function setup() {
  createCanvas(600,400);
  textSize(20);
  fill(0);
}

function draw() {
  background(22,88,10);
  text("X: "+ mouseX + "   Y: "+ mouseY ,0,20);
  
  noStroke();
  fill(18,72,168);
  rect(0,0,600,48);
  fill(70,125,206);
  rect(0,48,600,46);
  fill(132,176,226);
  rect(0,94,600,46);
  fill(165,204,235);
  rect(0,140,600,46);
  fill(184,219,241);
  rect(0,185,600,54);

  fill(22,88,10);
  arc(315,490,870,500,PI,TWO_PI);
  fill(55,132,30);
  arc(250,450,810,430,PI,TWO_PI);
  fill(90,162,48);
  arc(220,430,735,360,PI,TWO_PI);
  
  fill(150,215,78,100);
  arc(210,360,545,170,PI,TWO_PI);
  
  fill(18,82,8);
  rect(0,355,600,45);
  fill(36,110,18);
  rect(0,340,600,20);
  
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