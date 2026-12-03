export class Input {
 constructor(){this.down=new Set();window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();this.down.add(k);});window.addEventListener('keyup',e=>this.down.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>this.down.clear());}
 has(key){return this.down.has(key);}
}