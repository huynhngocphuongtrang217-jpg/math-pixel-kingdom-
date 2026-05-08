let player = {x:100,y:100};
let hp = 3;
let score = 0;
let currentNPC = null;

function startGame(){
  document.getElementById("menu").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");
}

document.addEventListener("keydown",(e)=>{
  const step = 20;

  if(e.key==="ArrowUp") player.y-=step;
  if(e.key==="ArrowDown") player.y+=step;
  if(e.key==="ArrowLeft") player.x-=step;
  if(e.key==="ArrowRight") player.x+=step;

  const p = document.getElementById("player");
  p.style.left = player.x + "px";
  p.style.top = player.y + "px";

  checkCollision();
});

function checkCollision(){
  const npcs = document.querySelectorAll(".npc");

  npcs.forEach(npc=>{
    const rect = npc.getBoundingClientRect();
    const p = document.getElementById("player").getBoundingClientRect();

    if(
      p.left < rect.right &&
      p.right > rect.left &&
      p.top < rect.bottom &&
      p.bottom > rect.top
    ){
      currentNPC = npc;
      openQuestion(npc.dataset.question);
    }
  });
}

function openQuestion(q){
  document.getElementById("questionBox").classList.remove("hidden");
  document.getElementById("questionText").innerText = q;
}

function submitAnswer(){
  const input = document.getElementById("answerInput").value.trim();
  const correct = currentNPC.dataset.answer;

  if(input.toLowerCase() === correct.toLowerCase()){
    alert("🎉 Chính xác!");
    score += 10;
    document.getElementById("score").innerText = score;
    currentNPC.remove();
  }else{
    alert("💥 Sai rồi!");
    hp--;
    document.getElementById("hp").innerText = hp;

    if(hp<=0){
      alert("Game Over 😭");
      location.reload();
    }
  }

  document.getElementById("questionBox").classList.add("hidden");
  document.getElementById("answerInput").value = "";
}
