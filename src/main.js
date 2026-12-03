import { Game } from './game.js';
const game=new Game(document.querySelector('#game'));
const overlay=document.querySelector('#overlay'),start=document.querySelector('#start');
start.addEventListener('click',()=>{overlay.classList.add('hidden');game.start();});
game.onState=state=>{
 document.querySelector('#p1-health').style.width=state.p1+'%';
 document.querySelector('#p2-health').style.width=state.p2+'%';
 document.querySelector('#round').textContent=String(state.round).padStart(2,'0');
 document.querySelector('#status').textContent=state.label;
 if(state.finished){overlay.classList.remove('hidden');overlay.querySelector('h2').textContent=state.winner;overlay.querySelector('.panel p:not(.eyebrow)').innerHTML='The arena remembers this victory.<br>Ready for another duel?';start.textContent='PLAY AGAIN';}
};
game.render();