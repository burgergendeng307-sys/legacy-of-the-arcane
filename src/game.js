import { Input } from './input.js';
import { Fighter } from './fighter.js';
import { overlaps } from './combat.js';
const W=960,H=540,FLOOR=435;
export class Game{
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.input=new Input();this.reset();this.running=false;this.onState=()=>{};}
 reset(){this.p1=new Fighter(190,'kael');this.p2=new Fighter(700,'lyra');this.projectiles=[];this.round=1;this.label='FIGHT!';}
 start(){this.reset();this.running=true;this.onState({p1:100,p2:100,round:1,label:'FIGHT!',finished:false});requestAnimationFrame(()=>this.loop());}
 loop(){if(!this.running)return;this.update();this.render();if(this.running)requestAnimationFrame(()=>this.loop());}
 update(){
  this.p1.update(this.input,{left:'a',right:'d',jump:'w',hit:'f',magic:'g'},this.p2,this.projectiles);
  this.p2.update(this.input,{left:'arrowleft',right:'arrowright',jump:'arrowup',hit:'k',magic:'l'},this.p1,this.projectiles);
  for(const shot of this.projectiles){shot.x+=shot.vx;shot.life--;const target=shot.owner==='kael'?this.p2:this.p1;if(shot.life>0&&overlaps({x:shot.x,y:shot.y,w:22,h:10},{x:target.x,y:target.y,w:target.w,h:target.h})){target.health=Math.max(0,target.health-12);target.flash=10;shot.life=0;}}
  this.projectiles=this.projectiles.filter(s=>s.life>0&&s.x>-30&&s.x<W+30);
  this.resolveMelee(this.p1,this.p2);this.resolveMelee(this.p2,this.p1);
  if(this.p1.health===0||this.p2.health===0){this.running=false;this.onState({p1:this.p1.health,p2:this.p2.health,round:this.round,label:'FINISH',finished:true,winner:this.p1.health>0?'KAEL WINS!':'LYRA WINS!'});}
  else this.onState({p1:this.p1.health,p2:this.p2.health,round:this.round,label:this.label,finished:false});
 }
 resolveMelee(a,b){if(a.attack===8&&overlaps(a.hitbox,{x:b.x,y:b.y+10,w:b.w,h:b.h-10})){b.health=Math.max(0,b.health-7);b.flash=9;}}
 render(){
  const c=this.ctx;c.clearRect(0,0,W,H);const bg=document.getElementById('arena');
  if(bg?.complete&&bg.naturalWidth)c.drawImage(bg,0,0,W,H);else{c.fillStyle='#302044';c.fillRect(0,0,W,H);}
  c.fillStyle='#171126';c.fillRect(0,FLOOR,W,H-FLOOR);c.fillStyle='#49365b';for(let x=0;x<W;x+=48)c.fillRect(x,FLOOR+8,24,5);
  this.p1.draw(c);this.p2.draw(c);for(const s of this.projectiles){c.fillStyle=s.color;c.fillRect(s.x,s.y,22,10);c.fillStyle='#fff2c9';c.fillRect(s.x+4,s.y+2,10,4);}
  c.fillStyle='#e6d4fa';c.font='12px monospace';c.fillText('THE SHATTERED SANCTUM',20,28);
 }
}