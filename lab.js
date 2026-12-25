const $=i=>document.getElementById(i),pad=$('pad'),res=$('res');
const best=(k,v,low)=>{let o=null;try{o=localStorage['lab_'+k]}catch{}const n=o==null||(low?v<+o:v>+o);if(n)try{localStorage['lab_'+k]=v}catch{}return n?'New best!':'Your best: '+o};
const say=(big,small)=>{pad.innerHTML='<b></b><span></span>';pad.children[0].textContent=big;pad.children[1].textContent=small};
