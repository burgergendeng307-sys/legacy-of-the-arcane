import { clamp } from './combat.js';
const FLOOR=435,WIDTH=960;
export class Fighter{
 constructor(x,kind){this.x=x;this.y=FLOOR-104;this.w=68;this.h=104;this.kind=kind;this.health=100;this.face=kind==='kael'?1:-1;this.attack=0;this.cool=0;this.flash=0;this.burst=0;this.vy=0;this.magicReady=true;}
 get color(){return this.kind==='kael'?'#52d8b5':'#d78cff';}
 get hitbox(){return{x:this.face===1?this.x+this.w:this.x-34,y:this.y+26,w:38,h:48};}
 update(input,keys,enemy,projectiles){
  if(this.health<=0)return;this.face=enemy.x>this.x?1:-1;
  const dx=(input.has(keys.right)?1:0)-(input.has(keys.left)?1:0);this.x=clamp(this.x+dx*3.6,24,WIDTH-this.w-24);
  if(input.has(keys.jump)&&this.y>=FLOOR-this.h-1)this.vy=-12;this.vy+=.6;this.y=Math.min(FLOOR-this.h,this.y+this.vy);if(this.y>=FLOOR-this.h)this.vy=0;
  if(this.cool>0)this.cool--;if(this.attack>0)this.attack--;if(this.flash>0)this.flash--;if(this.burst>0)this.burst--;
  if(input.has(keys.hit)&&this.cool===0){this.attack=13;this.cool=28;}
  if(!input.has(keys.magic))this.magicReady=true;
  if(input.has(keys.magic)&&this.magicReady&&this.burst===0){projectiles.push({x:this.x+(this.face===1?this.w:-22),y:this.y+42,vx:this.face*7,life:42,color:this.color,owner:this.kind});this.burst=100;this.magicReady=false;}
 }
 draw(ctx){
  const sprite=document.getElementById(this.kind);if(!sprite?.complete||!sprite.naturalWidth)return;
  ctx.save();if(this.flash%2)ctx.globalAlpha=.45;
  if(this.face===-1){ctx.translate(this.x+this.w,0);ctx.scale(-1,1);ctx.drawImage(sprite,0,this.y,this.w,this.h);}else ctx.drawImage(sprite,this.x,this.y,this.w,this.h);ctx.restore();
  if(this.attack>0){ctx.fillStyle=this.color;ctx.globalAlpha=.55;ctx.fillRect(this.face===1?this.x+this.w:this.x-30,this.y+34,30,22);ctx.globalAlpha=1;}
 }
}