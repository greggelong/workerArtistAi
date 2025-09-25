let waa = ['👷','🎨','🤖']; // Worker, Artist, AI
let agents = [];

class WaaAgent{
  constructor(x,y){
    this.x = x;
    this.y = y;
    this.kind = floor(random(3))
    this.spx = random(-5,5);
    this.spy = random(-5,5);
  } 
  
  move(){
    this.x += this.spx;
    this.y += this.spy;
  }
  
  edges(){
    if(this.x > width){ this.x = 0; }
    if(this.x < 0){ this.x = width; }
    if(this.y > height){ this.y = 0; }
    if(this.y < 0){ this.y = height; }
  }
  
  show(){
    text(waa[this.kind], this.x, this.y);
  }
  
  hit(other){
    let d = dist(this.x, this.y, other.x, other.y);
    
    if (d < 40){
      // 0 Worker vs 1 Artist -> Worker wins (Artist becomes Worker)
      if (this.kind == 0 && other.kind == 1){
        other.kind = 0;
      }
      // 1 Artist vs 2 AI -> Artist wins (AI becomes Artist)
      else if (this.kind == 1 && other.kind == 2){
        other.kind = 1;
      }
      // 2 AI vs 0 Worker -> AI wins (Worker becomes AI)
      else if (this.kind == 2 && other.kind == 0){
        other.kind = 2;
      }
    }
  }
}

function setup() {
  let cnv = createCanvas(800,800);
  cnv.parent("canvas-container"); // attach canvas to container
  frameRate(30);
  textSize(40);
  textAlign(CENTER, CENTER);
  
  for (let i=0; i<30; i++){
    agents[i] = new WaaAgent(random(width), random(height));
  }
}

function draw() {
  background(220);
  for(let i=0; i<agents.length; i++){
    agents[i].move();
    agents[i].edges();
    agents[i].show();
    for (let j=0; j<agents.length; j++){
      if(i != j){
        agents[i].hit(agents[j]);
      }
    }
  }
}

