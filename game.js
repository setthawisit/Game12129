const canvas=document.getElementById("game");
const ctx=canvas.getContext("2d");
const scoreEl=document.getElementById("score"), bestEl=document.getElementById("best"),
      timeEl=document.getElementById("time"), hpEl=document.getElementById("hp"), coinsEl=document.getElementById("coins");
const overlay=document.getElementById("overlay"), overlayTitle=document.getElementById("overlayTitle"),
      overlayText=document.getElementById("overlayText"), startBtn=document.getElementById("startBtn");
const bgm=document.getElementById("bgm"), musicBtn=document.getElementById("musicBtn");

const TRACKS=[
  // Put legally obtained audio files in assets/music/ and use these exact filenames.
  "assets/music/Attention.mp3","assets/music/Hype-Boy.mp3","assets/music/Cookie.mp3",
  "assets/music/Hurt.mp3","assets/music/Ditto.mp3","assets/music/OMG.mp3",
  "assets/music/New-Jeans.mp3","assets/music/Super-Shy.mp3","assets/music/ETA.mp3",
  "assets/music/Cool-With-You.mp3","assets/music/ASAP.mp3","assets/music/Get-Up.mp3",
  "assets/music/Zero.mp3","assets/music/Be-Who-You-Are.mp3","assets/music/GODS.mp3",
  "assets/music/How-Sweet.mp3","assets/music/Bubble-Gum.mp3","assets/music/Supernatural.mp3",
  "assets/music/Right-Now.mp3"
];

let W=960,H=540,dpr=1;
let state="idle", score=0,best=Number(localStorage.getItem("psa-best")||0),hp=3,coins=0,startTime=0,last=0;
let player={x:150,y:270,vy:0};
let objects=[],spawnTimer=0,musicOn=false,currentTrack=-1;

bestEl.textContent=best;

function resize(){
  const r=canvas.getBoundingClientRect();
  dpr=Math.min(devicePixelRatio||1,2); W=r.width; H=r.width*9/16;
  canvas.width=Math.round(W*dpr); canvas.height=Math.round(H*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
}
addEventListener("resize",resize); resize();

const bg=new Image(); bg.src="assets/sky-academy-bg.png";

function reset(){
  state="playing";score=0;hp=3;coins=0;objects=[];spawnTimer=.2;
  player={x:W*.18,y:H*.5,vy:0};startTime=performance.now();last=startTime;
  updateHud();overlay.classList.add("hidden");requestAnimationFrame(loop);
  if(musicOn) playRandomTrack();
}
function updateHud(){
  scoreEl.textContent=score; bestEl.textContent=best; coinsEl.textContent=coins;
  hpEl.textContent="♥".repeat(hp)+"♡".repeat(3-hp);
}
function spawn(){
  const good=Math.random()<.76;
  objects.push({x:W+50,y:60+Math.random()*(H-120),r:good?18:24,
    type:good?(Math.random()<.3?"coin":"item"):"bug",vy:(Math.random()-.5)*25});
}
function hit(a,b){
  return Math.hypot(a.x-b.x,a.y-b.y)<a.r+b.r;
}
function collectSound(){
  const ac=new (window.AudioContext||window.webkitAudioContext)();
  const o=ac.createOscillator(),g=ac.createGain();
  o.type="sine";o.frequency.setValueAtTime(720,ac.currentTime);o.frequency.exponentialRampToValueAtTime(1180,ac.currentTime+.11);
  g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.exponentialRampToValueAtTime(.13,ac.currentTime+.01);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.14);
  o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.15);
}
function damageSound(){
  const ac=new (window.AudioContext||window.webkitAudioContext)();
  const o=ac.createOscillator(),g=ac.createGain();
  o.type="sawtooth";o.frequency.setValueAtTime(180,ac.currentTime);o.frequency.exponentialRampToValueAtTime(75,ac.currentTime+.18);
  g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.exponentialRampToValueAtTime(.18,ac.currentTime+.01);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.2);
  o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.21);
}
function move(dir){if(state!=="playing")return;player.vy+=dir*55}
function pause(){
  if(state==="playing"){state="paused";showOverlay("พักเกม","กดปุ่มเพื่อเล่นต่อ");}
  else if(state==="paused"){overlay.classList.add("hidden");state="playing";last=performance.now();requestAnimationFrame(loop);}
}
function showOverlay(t,p){overlayTitle.textContent=t;overlayText.textContent=p;startBtn.textContent=state==="paused"?"เล่นต่อ":"เริ่มเกม";overlay.classList.remove("hidden")}
function end(){
  state="gameover";const elapsed=(performance.now()-startTime)/1000;
  if(score>best){best=score;localStorage.setItem("psa-best",best)}
  showOverlay("จบเกม",`คะแนน ${score} • เวลา ${elapsed.toFixed(1)} วินาที • เหรียญ ${coins}`);
  startBtn.textContent="เล่นใหม่";updateHud();
}
function playRandomTrack(){
  if(!TRACKS.length)return;
  let n=Math.floor(Math.random()*TRACKS.length);if(TRACKS.length>1&&n===currentTrack)n=(n+1)%TRACKS.length;
  currentTrack=n;bgm.src=TRACKS[n];bgm.volume=.28;
  bgm.play().catch(()=>{});
}
bgm.addEventListener("ended",()=>{if(musicOn)playRandomTrack()});
musicBtn.addEventListener("click",()=>{
  musicOn=!musicOn;musicBtn.classList.toggle("on",musicOn);
  if(musicOn)playRandomTrack();else bgm.pause();
});

function draw(){
  ctx.clearRect(0,0,W,H);
  if(bg.complete)ctx.drawImage(bg,0,0,W,H); else {ctx.fillStyle="#17375b";ctx.fillRect(0,0,W,H)}
  // atmospheric play-area tint
  ctx.fillStyle="rgba(6,17,40,.10)";ctx.fillRect(0,0,W,H);
  // player
  ctx.save();ctx.translate(player.x,player.y);ctx.rotate(Math.max(-.35,Math.min(.35,player.vy/180)));
  ctx.fillStyle="#ff735f";ctx.beginPath();ctx.moveTo(-28,6);ctx.lineTo(-48,18);ctx.lineTo(-25,0);ctx.closePath();ctx.fill();
  ctx.fillStyle="#1bb6c9";ctx.fillRect(-18,-13,42,26);ctx.fillStyle="#fff1d6";ctx.fillRect(-3,-8,19,16);
  ctx.fillStyle="#ff9d45";ctx.fillRect(17,-10,12,20);ctx.fillStyle="#09213d";ctx.fillRect(2,-4,9,7);
  ctx.restore();
  // objects
  for(const o of objects){
    ctx.save();ctx.translate(o.x,o.y);
    if(o.type==="bug"){
      ctx.fillStyle="#25214b";ctx.beginPath();ctx.arc(0,0,o.r,0,Math.PI*2);ctx.fill();
      ctx.fillStyle="#ff5f6d";ctx.fillRect(-11,-3,7,4);ctx.fillRect(4,-3,7,4);
      ctx.strokeStyle="#ff4e63";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-8,15);ctx.lineTo(-2,22);ctx.moveTo(9,15);ctx.lineTo(4,22);ctx.stroke();
    }else if(o.type==="coin"){
      ctx.fillStyle="#ffd451";ctx.beginPath();ctx.arc(0,0,o.r,0,Math.PI*2);ctx.fill();
      ctx.fillStyle="#a86d16";ctx.font=`bold ${o.r}px sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("★",0,1);
    }else{
      ctx.fillStyle="#4ee3ff";ctx.beginPath();ctx.moveTo(0,-o.r);ctx.lineTo(o.r*.8,0);ctx.lineTo(0,o.r);ctx.lineTo(-o.r*.8,0);ctx.closePath();ctx.fill();
      ctx.fillStyle="#09213d";ctx.font=`bold ${o.r*.8}px sans-serif`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("P",0,1);
    }
    ctx.restore();
  }
}
function loop(now){
  if(state!=="playing")return;
  const dt=Math.min((now-last)/1000,.035);last=now;
  player.vy+=dt*120;player.vy*=.985;player.y+=player.vy*dt;
  if(player.y<35){player.y=35;player.vy=20}
  if(player.y>H-35){player.y=H-35;player.vy=-20}
  spawnTimer-=dt;if(spawnTimer<=0){spawn();spawnTimer=Math.max(.42,1.05-score/180)}
  for(const o of objects)o.x-=dt*(245+Math.min(score,150));
  for(let i=objects.length-1;i>=0;i--){
    const o=objects[i];
    if(hit({x:player.x,y:player.y,r:18},o)){
      if(o.type==="bug"){hp--;damageSound(); if(hp<=0){objects.splice(i,1);end();return}}
      else {score+=o.type==="coin"?15:10;if(o.type==="coin")coins++;collectSound()}
      objects.splice(i,1);updateHud();
    }else if(o.x<-70)objects.splice(i,1);
  }
  score+=dt*2;
  timeEl.textContent=((now-startTime)/1000).toFixed(1)+"s";scoreEl.textContent=Math.floor(score);
  draw();requestAnimationFrame(loop);
}

startBtn.addEventListener("click",()=>{
  if(state==="paused"){overlay.classList.add("hidden");state="playing";last=performance.now();requestAnimationFrame(loop)}
  else reset();
});
document.getElementById("upBtn").addEventListener("pointerdown",()=>move(-1));
document.getElementById("downBtn").addEventListener("pointerdown",()=>move(1));
document.getElementById("pauseBtn").addEventListener("click",pause);
addEventListener("keydown",e=>{
  if(["ArrowUp","ArrowDown"," "].includes(e.key))e.preventDefault();
  if(e.key==="ArrowUp")move(-1); if(e.key==="ArrowDown")move(1);
  if(e.key===" ") {if(state==="idle"||state==="gameover")reset();else pause()}
  if(e.key.toLowerCase()==="m")musicBtn.click();
});
draw();updateHud();
