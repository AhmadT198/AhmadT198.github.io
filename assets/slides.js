/* A slideshow for each project. It moves only when the visitor moves it: arrows, swipe, or the arrow keys. */
(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.sl').forEach(s=>{const t=s.querySelector('.tr'),I=[...t.children],[prev,next]=s.querySelectorAll('button'),box=s.querySelector('.cp'),cap=box.appendChild(document.createElement('span')),num=s.querySelector('.no');let i=0,goal=null,tm;
/* every caption sits unseen in the same place, so the space always fits the longest one and nothing below moves */
I.forEach(m=>{const g=box.appendChild(document.createElement('span'));g.textContent=m.alt;g.ariaHidden='true'});
const show=k=>{i=k;cap.textContent=I[k].alt;num.textContent=`${k+1} / ${I.length}`;prev.disabled=k===0;next.disabled=k===I.length-1};
const pos=k=>I[k].offsetLeft-I[0].offsetLeft,go=k=>{k=Math.max(0,Math.min(I.length-1,k));if(k===i)return;goal=k;show(k);t.scrollTo({left:pos(k),behavior:calm?'auto':'smooth'})};
/* a disabled button loses the keyboard focus, so hand it to the other one */
prev.onclick=()=>{go(i-1);if(prev.disabled)next.focus()};next.onclick=()=>{go(i+1);if(next.disabled)prev.focus()};
t.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(!d)return;e.preventDefault();go(i+(document.documentElement.dir==='rtl'?-d:d))});
t.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>goal=null,140);if(goal!==null)return;const x=t.scrollLeft;let b=0;I.forEach((_,k)=>{if(Math.abs(pos(k)-x)<Math.abs(pos(b)-x))b=k});if(b!==i)show(b)},{passive:true});
addEventListener('resize',()=>t.scrollTo({left:pos(i),behavior:'instant'}));show(0)})})();
