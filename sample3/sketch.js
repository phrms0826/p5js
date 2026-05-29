let eye = 1;
let col1;
let col2;
let col3;


function setup() {
  createCanvas(600,400);
  background(230,230,230);
}

function draw() {
  
  if(mouseIsPressed) {
    eye = 0.1;
  } else {
    eye = 1;
  }
  
  ///몸통
  fill(28,42,88);
  noStroke();
  rect(165,310,270,120,18);
  ///목
  fill(240,195,155);
  rect(270,280,55,55);
  ///얼굴
  fill(240,195,155);
  ellipse(300,210,160,185);
  ///귀
  fill(235,190,150);
  ellipse(220,215,22,32);
  ellipse(380,215,22,32);
  ///머리
  fill(28,22,18);
  arc(300,200,170,180,PI, TWO_PI);
  ///눈
  fill(255);
  stroke(50,35,20);
  strokeWeight(1);
  ellipse(270,215,34,22*eye);
  ellipse(330,215,34,22*eye);
  ///눈동자
  fill(35,25,18);
  noStroke();
  ellipse(270,216,16,17*eye);
  ellipse(330,216,16,17*eye);
  
  fill(255);
  ellipse(275,210,5,5*eye);
  ellipse(335,210,5,5*eye);
  ///코
  stroke(190,145,115);
  strokeWeight(1);
  noFill();
  arc(300,240,20,16,0,PI);
  line(290,230,290,245);
  line(310,230,310,245);
  ///입
  stroke(180,100,90);
  strokeWeight(1.5);
  noFill();
  arc(300,260,35,15,0,PI);
  stroke(200,130,110);
  line(285,260,318,262);
  ///점
  fill(75,50,45);
  noStroke()
  ellipse(332,250,2.5,2.5);
  ///손
  fill(240,195,155);
  stroke(190,150,120);
  strokeWeight(1);
  ellipse(405,330,45,35);
  ellipse(385,315,15,22);
  ellipse(400,310,15,20);
  ellipse(415,310,12,20);
  ellipse(425,315,10,18);
  ellipse(390,332,30,15);
  ///피크
  fill(col1,col2,col3);
  noStroke();
  ellipse(408,322,16,12);
  triangle(400,326,416,326,408,340);
  
  fill(255,235,130);
  ellipse(406,319,4,5);
}

function keyPressed() {
  if (key === "s") {
    saveGif('20191460박현근_과제3', 5);
  } else {
    col1 = random(100,255);
    col2 = random(100,255);
    col3 = random(100,255);
  }
}