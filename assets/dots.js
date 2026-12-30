/* Floating dots behind the whole page, in the title animation's colours. They drift slowly, move a little with the scroll,
   step away from the mouse and fade behind text. Completely still for visitors who ask for reduced motion. */
(()=>{const D=document,still=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=D.createElement('canvas'),g=cv.getContext('2d'),ab=D.querySelector('.ab');
cv.setAttribute('aria-hidden','true');cv.className='dots';D.head.insertAdjacentHTML('beforeend','<style>.dots{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}.w{position:relative;z-index:1}</style>');D.body.prepend(cv);
const LIGHT=['#0c7f78','#0c7f78','#0c7f78','#f5b92e','#c4202e'],DARK=['#7fc9c2','#7fc9c2','#7fc9c2','#f5b92e','#f08a92'],AL=[.3,.3,.3,.5,.26];
let w,h,dp,P=[],words=[],T=0,seen=0;const m={x:-999,y:-999};
const make=()=>{w=D.documentElement.clientWidth;h=innerHeight;dp=Math.min(2,devicePixelRatio||1);cv.width=w*dp;cv.height=h*dp;const n=Math.round(w*h/5200);while(P.length<n)P.push({x:Math.random(),y:Math.random(),k:Math.random()*5|0,r:1.8+Math.random()*1.1,z:.12+Math.random()*.35,v:3+Math.random()*6,s:Math.random()*6.3,dx:0,dy:0,o:0});P.length=n};
/* where the words are, in page coordinates */
const read=()=>{const y=scrollY,r=D.createRange();words=[];for(const e of D.querySelectorAll('h1,h2,h3,p,li,td,header b,nav a,.links a,.q>button')){const b=e.getBoundingClientRect();if(!b.width||b.bottom<-h||b.top>2*h)continue;r.selectNodeContents(e);for(const q of r.getClientRects())if(q.width>2)words.push([q.left-5,q.top+y-2,q.right+5,q.bottom+y+2])}};
function draw(d){T+=d;g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,w,h);const sy=scrollY,b=ab?ab.getBoundingClientRect():{top:9e9,bottom:9e9},H=h+40;
for(const p of P){const bx=p.x*w+Math.sin(T*.35+p.s)*16,raw=p.y*H-T*p.v-(still?0:sy*p.z),by=((raw%H)+H)%H-20;
const ex=bx+p.dx-m.x,ey=by+p.dy-m.y,e=Math.hypot(ex,ey)||1,f=!still&&e<80?(80-e)*4:0;p.dx+=(ex/e*f-p.dx*1.6)*d;p.dy+=(ey/e*f-p.dy*1.6)*d;
const x=bx+p.dx,y=by+p.dy,over=words.some(q=>x>q[0]&&x<q[2]&&y+sy>q[1]&&y+sy<q[3]),want=over?.22:1;p.o=d?p.o+(want-p.o)*Math.min(1,d*6):want;
const dark=y>b.top&&y<b.bottom;g.globalAlpha=AL[p.k]*p.o;g.fillStyle=(dark?DARK:LIGHT)[p.k];g.beginPath();g.arc(x,y,p.r,0,6.3);g.fill()}}
cv.peek=()=>P.map(p=>p.o);
make();read();draw(0);const again=()=>{make();read();if(still)draw(0)};addEventListener('resize',again);D.fonts.ready.then(again);
if(still){addEventListener('scroll',()=>{read();draw(0)},{passive:true});D.addEventListener('click',()=>setTimeout(()=>{read();draw(0)},400));return}
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){m.x=e.clientX;m.y=e.clientY}});D.documentElement.addEventListener('pointerleave',()=>m.x=m.y=-999);
let a=performance.now();(function f(n){requestAnimationFrame(f);if(n-a<28)return;const d=Math.min(.05,(n-a)/1000);a=n;if(n-seen>400){seen=n;read()}draw(d)})(a)})();
