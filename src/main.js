import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { createWorld } from './world.js';
import { BadmintonGame } from './game.js';

const canvas=document.querySelector('#game');
const loading=document.querySelector('#loading');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.15;

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x142b29);
scene.fog=new THREE.Fog(0x142b29,22,55);
const camera=new THREE.PerspectiveCamera(47,1,.1,100);
const world=createWorld(THREE,scene);
const game=new BadmintonGame(THREE,scene,camera,world);
let running=true,last=0;

function resize(){
 const w=innerWidth,h=innerHeight;
 renderer.setSize(w,h,false);
 camera.aspect=w/h;camera.updateProjectionMatrix();
 game.resize(w,h);
}
addEventListener('resize',resize);resize();

function frame(t){
 requestAnimationFrame(frame);
 const dt=Math.min((t-last)/1000||0,.033);last=t;
 game.update(dt);
 renderer.render(scene,camera);
}
requestAnimationFrame(frame);
loading.classList.add('hidden');

const $=id=>document.getElementById(id);
const startScreen=$('startScreen'),pauseScreen=$('pauseScreen'),resultScreen=$('resultScreen');
$('play').addEventListener('click',()=>{
 game.setDifficulty($('difficulty').value);
 game.setGraphics($('graphics').value);
 game.start();
 startScreen.classList.add('hidden');
});
$('pause').addEventListener('click',()=>{game.pause();pauseScreen.classList.remove('hidden')});
$('resume').addEventListener('click',()=>{game.resume();pauseScreen.classList.add('hidden')});
$('restart').addEventListener('click',()=>{game.restart();pauseScreen.classList.add('hidden')});
$('home').addEventListener('click',()=>{game.pause();pauseScreen.classList.add('hidden');startScreen.classList.remove('hidden')});
$('again').addEventListener('click',()=>{game.restart();resultScreen.classList.add('hidden')});
$('resultHome').addEventListener('click',()=>{resultScreen.classList.add('hidden');startScreen.classList.remove('hidden')});
game.onScore=(a,b)=>{$('scoreYou').textContent=a;$('scoreCpu').textContent=b};
game.onToast=s=>{$('toast').textContent=s;$('rallyLabel').textContent=s};
game.onResult=(winner,a,b)=>{$('resultTitle').textContent=winner==='you'?'YOU WIN!':'CPU WINS';$('resultText').textContent=`${a}  —  ${b}`;resultScreen.classList.remove('hidden')};

const joy=$('joystick'),knob=$('joyKnob');let pointer=null;
function joystickMove(e){
 const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 let dx=e.clientX-cx,dy=e.clientY-cy,max=r.width*.29,len=Math.hypot(dx,dy);
 if(len>max){dx=dx/len*max;dy=dy/len*max}
 knob.style.transform=`translate(${dx}px,${dy}px)`;
 game.setMove(dx/max,-dy/max);
}
joy.addEventListener('pointerdown',e=>{pointer=e.pointerId;joy.setPointerCapture(pointer);joystickMove(e)});
joy.addEventListener('pointermove',e=>{if(e.pointerId===pointer)joystickMove(e)});
function joyEnd(){pointer=null;knob.style.transform='translate(0,0)';game.setMove(0,0)}
joy.addEventListener('pointerup',joyEnd);joy.addEventListener('pointercancel',joyEnd);
document.querySelectorAll('[data-shot]').forEach(btn=>btn.addEventListener('pointerdown',e=>{e.preventDefault();game.shoot(btn.dataset.shot)}));
addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='a')game.setKey('x',-1);if(e.key==='ArrowRight'||e.key==='d')game.setKey('x',1);if(e.key==='ArrowUp'||e.key==='w')game.setKey('y',1);if(e.key==='ArrowDown'||e.key==='s')game.setKey('y',-1);if(e.code==='Space')game.shoot('clear')});
addEventListener('keyup',e=>{if(['ArrowLeft','ArrowRight','a','d'].includes(e.key))game.setKey('x',0);if(['ArrowUp','ArrowDown','w','s'].includes(e.key))game.setKey('y',0)});

let deferredPrompt;
const installBtn=$('install');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;installBtn.classList.remove('hidden')});
installBtn.addEventListener('click',async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installBtn.classList.add('hidden')});
if('serviceWorker' in navigator) addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(console.warn));
