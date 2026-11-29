var ballx = 300; // width/2 ?
var bally = 300;
var ballSize = 40;
var score =0;
var img1, img2;

function preload() {

  img1 = loadImage('https://montejanoangela615-coder.github.io/images/money.png');
    img2 = loadImage('https://montejanoangela615-coder.github.io/images/bank.jpg');
}

function setup() {
  createCanvas(600, 600);
  textAlign(CENTER);
  textSize(20);
} // end of setup


function draw() {
  background(img2);

  levelOne();
  
  text(("Score: " + score), width/2, 40);

} // end of draw

function levelOne(){
  text("level 1", width/2, height-20);
  var distToBall = dist(ballx+20, bally+20, mouseX, mouseY);
  if (distToBall<ballSize/2){
    ballx= random(width);
    bally = random(height);
    score = score +1;
  } // end if
  if (score>=5){
//    background(random(255));
  }
  
  line(ballx+20, bally+20, mouseX, mouseY);
  
//  ellipse(ballx, bally, ballSize, ballSize);

   image(img1, ballx, bally, 100, 100);
  
  
} // end of level 1
