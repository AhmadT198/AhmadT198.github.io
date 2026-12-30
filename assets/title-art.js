/* The particles beside the title: a solid "AI" on top, server cabinets underneath. Requests rise, the server turns red and a queue builds up,
   more servers arrive, the queue spreads over them and the load drops. It plays once when the page opens and ends on the finished picture,
   which stays softly alive (completely still for visitors who ask for reduced motion).
   The button stops it early (also gliding to the finished picture) or replays it. The particles still move away from the mouse. */
(()=>{const D=document,h1=D.querySelector('h1'),why=D.querySelector('.why'),W=h1.parentElement,rtl=D.documentElement.dir==='rtl',still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const RED=['#e0505b','#d5323f','#c4202e','#b01c29','#9a1722'],SIDE='#6f0f18',TEAL='#0c7f78',FRAME='#085a55',GOLD='#f5b92e',BG='#f3f1ec',U=5/* units in a cabinet */;
D.head.insertAdjacentHTML('beforeend',`<style>.w:has(>h1){position:relative}h1,.why{position:relative;z-index:1}.why{max-width:22em}@media(min-width:700px){[dir=rtl] h1{font-size:clamp(40px,5.1vw,78px)!important}}
.art{position:absolute;z-index:0}.art canvas{position:absolute;inset:0;width:100%;height:100%}
.pz{all:unset;box-sizing:border-box;position:absolute;z-index:2;inset-inline-end:0;width:44px;height:44px;border-radius:8px;border:2px solid var(--ink);display:grid;place-items:center;cursor:pointer;background:var(--bg);transition:transform .15s}.pz:active{transform:scale(.94)}.pz svg{width:20px;height:20px;margin:0;fill:var(--ink)}.pz:focus-visible{outline:3px solid var(--ink);outline-offset:3px}</style>`);
const art=D.createElement('div'),cv=D.createElement('canvas'),g=cv.getContext('2d'),pz=D.createElement('button');art.className='art';art.setAttribute('aria-hidden','true');art.append(cv);pz.className='pz';pz.type='button';W.append(art,pz);
const TX=window.ART_TEXT||['Stop the animation','Replay the animation'];
let on=!still;const face=()=>{pz.innerHTML=on?'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:var(--ink);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>'/* Lucide rotate-ccw */;pz.setAttribute('aria-label',TX[on?0:1])};face();pz.onclick=()=>{on=!on;if(on){ph=2;t=0;R=[]}face()};

/* space: beside the measured title on wide screens, under the intro line on phones */
const m={x:0,y:0,t:-9e9,in:false};let phone,w,h,x0,end,cx,rw,dp,px,py,top0;
function box(){const b=W.getBoundingClientRect(),r=D.createRange();r.selectNodeContents(h1);phone=b.width<700;why.style.marginBottom=phone?'372px':'';
const t=h1.getBoundingClientRect(),y=why.getBoundingClientRect(),e=Math.max(...[...r.getClientRects()].filter(q=>q.width>2).map(q=>rtl?b.right-q.left:q.right-b.left)),bh=phone?332:y.bottom-t.top+14;
w=D.documentElement.clientWidth;h=bh+(phone?0:24);x0=b.left;end=phone?-60:e+22+x0;rw=phone?w-40:b.width-e-22;cx=phone?w/2:end+rw/2;if(rtl)cx=w-cx;top0=phone?y.bottom-b.top+16:t.top-b.top-14;px=rtl?x0:x0+b.width-44;py=bh-44;dp=Math.min(2,devicePixelRatio||1);
Object.assign(art.style,{insetInlineStart:-x0+'px',top:top0+'px',width:w+'px',height:h+'px'});pz.style.top=top0+py+'px';cv.width=w*dp;cv.height=h*dp}
addEventListener('pointermove',e=>{const b=W.getBoundingClientRect();m.x=e.clientX;m.y=e.clientY-b.top-top0;m.in=m.y>-20&&m.y<h+20;if(m.in)m.t=performance.now()});

/* one dot: faint behind the words, never on the pause button */
const spr=new Map(),dot=(x,y,r,col,a)=>{if(y>py-r-6&&y<py+50+r&&x>px-r-6&&x<px+50+r)return;const e=rtl?w-x:x;a*=e>end+34?1:e<end-6?.17:.17+.83*(e-end+6)/40;if(a<.03)return;const q=Math.max(1,Math.round(r*2*dp)),id=col+q;let c=spr.get(id);if(!c){c=D.createElement('canvas');c.width=c.height=q;const x=c.getContext('2d');x.fillStyle=col;x.arc(q/2,q/2,q/2,0,7);x.fill();spr.set(id,c)}if(g.globalAlpha!==a)g.globalAlpha=a;g.drawImage(c,x-r,y-r,2*r,2*r)};

/* the letters as a mask to pack dots into */
const letters=(w,h)=>{const c=D.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),font=f=>{x.font=`900 ${f}px "Big Shoulders",sans-serif`};let f=h*1.3;font(f);const a=x.measureText('AI');f*=Math.min(h*.98/a.actualBoundingBoxAscent,w*.96/(a.width*1.06));font(f);x.letterSpacing=f*.05+'px';const n=x.measureText('AI');x.fillText('AI',(w-n.width+f*.05)/2,(h+n.actualBoundingBoxAscent)/2);const d=x.getImageData(0,0,w,h).data;return(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[((y|0)*w+(x|0))*4+3]>120};

/* [cabinets, seconds, what happens]; a replay starts from "one cabinet", so the AI never falls apart */
const steps=[[0,.15],[0,1],[1,2.2,'calm'],[1,3.6,'over'],[3,3.4,'share'],[3,3.4,'over'],[5,4,'share']],LAST=steps.length-1,FILL=1.3/* seconds until full */,ARRIVE=1.1/* seconds until new cabinets take work */;
let P=[],cab=[],ai,cabY,gap,rad,ph=still?LAST:0,t=0,lv=Array(5).fill(still?.4:0),R=[]/* requests */,due=0,seen=0,sh=0/* shine */,rest=0/* seconds since the end */,cw,idle=0,touched=!still;
const add=(x,y,o)=>P.push(Object.assign({tx:x,ty:y,x:0,y:0,vx:0,vy:0,o:1,sx:Math.random(),sy:Math.random(),dl:Math.random()*.32},o));
function lay(){box();const old=P;P=[];const H=h-(phone?58:80),lft=phone?0:42,RW=rw-lft,X0=cx+(rtl?-1:1)*lft/2,ah=Math.round(H*.48),aw=Math.round(Math.min(RW,ah*1.25)),dep=ah*.055,M=letters(aw,ah),ax=X0-aw/2-dep/2,ay=3;gap=Math.max(3.7,ah/46);ai={x:X0,y:ay+ah+dep,w:aw};
const pack=f=>{for(let j=0,y=gap/2;y<ah+dep*1.2;y+=gap*.87,j++)for(let x=j%2?gap:gap/2;x<aw+dep*1.2;x+=gap)f(x,y)};pack((x,y)=>{if(!M(x,y)&&(M(x-dep,y-dep)||M(x-dep*.5,y-dep*.5)))add(ax+x,ay+y,{g:0,c:SIDE})});pack((x,y)=>{if(M(x,y))add(ax+x,ay+y,{g:0,s:(x/aw+y/ah)/2})});
cabY=ai.y+(phone?42:50);const ch=H-cabY;cw=Math.min(RW/5-10,ch*.72),nx=Math.max(8,Math.round(cw/(gap*1.08))),ny=U*4+1,sy=ch/ny;cab=[2,1,3,0,4].map(i=>X0+(i-2)*(cw+10));
cab.forEach((X,c)=>{for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=X-cw/2+(i+.5)*cw/nx,y=cabY+(j+.5)*sy,edge=i===0||i===nx-1,line=j===0||j===ny-1;if(edge||line){if(!(edge&&line))add(x,y,{g:c+1,c:FRAME})}else if(j%4&&!(nx>10&&(i===1||i===nx-2)))add(x,y,{g:c+1,u:U-1-(j-1>>2),led:j%4===2&&i===(nx>10?3:2)})}});rad=Math.min(gap,sy,cw/nx)*.46;
P.forEach((p,i)=>{p.lx=p.sx*w;p.ly=p.sy*h;const q=old[i];if(q&&old.length===P.length){p.x=q.x;p.y=q.y;p.o=q.o}else if(still||old.length){p.x=p.tx;p.y=p.ty;p.o=0}else{p.x=p.lx;p.y=p.ly}});idle=0;R=[];frame(0,0,0)}

function frame(d,T,n){if(on)touched=true;const hot=touched&&n-m.t<1500&&m.in;if(!on&&still&&!hot&&idle>40&&d)return;const soft=!on&&!still;rest=on?0:rest+d;sh+=d*(on?.22:.12);g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,w,h);
if(on){t+=d;if(d&&t>steps[ph][1]){t=0;if(ph===LAST){on=false;face()}else ph++}}const [num,,act]=on?steps[ph]:[5,0,'share'],over=act==='over',jam=over&&t>FILL,arriving=on&&act==='share'&&t<ARRIVE;
/* how full each cabinet is: the old ones stay red until the new ones are standing, then all of them even out */
const was=ph>3&&on?steps[ph-1][0]:num,full=[];for(let c=0;c<5;c++){const v=c>=num?0:!on?(soft?.42+Math.sin(T*.7+c*1.9)*.17:.4):over?.4+.6*Math.min(1,t/FILL):arriving?(c<was?1:0):act==='calm'?.3:.42+Math.sin(T*1.7+c)*.06;lv[c]+=(v-lv[c])*(d?Math.min(1,d*(over?9:4)):1);full[c]=lv[c]>.93}
const K=on?95:26,Z=on?14:9.6;let move=0;
for(const p of P){const go=(!on||ph>0)&&p.g<=num&&!(on&&t<p.dl&&p.o>.6);let tx=p.tx,ty=p.ty,hotc=p.g&&full[p.g-1],k=K,q=Z;if(soft&&!p.g)ty+=Math.sin(T*.9)*2.5;if(!go){tx=p.lx+Math.sin(T*.7+p.sy*9)*22;ty=p.ly+Math.cos(T*.6+p.sx*9)*18;k=12;q=6}
if(go&&hotc&&on)tx+=Math.sin(T*42+p.g)*1.1;if(d){let ax=(tx-p.x)*k,ay=(ty-p.y)*k;if(hot){const dx=p.x-m.x,dy=p.y-m.y,e=Math.hypot(dx,dy)||1;if(e<54){const f=(54-e)/e*2*K;ax+=dx*f;ay+=dy*f}}p.vx+=(ax-p.vx*q)*d;p.vy+=(ay-p.vy*q)*d;p.x+=p.vx*d;p.y+=p.vy*d;p.o+=((go?0:1)-p.o)*Math.min(1,d*6);move=Math.max(move,Math.abs(p.vx)+Math.abs(p.vy))}
const lit=p.g?Math.round(lv[p.g-1]*U):0;let c=hotc&&p.c?RED[4]:p.c;if(!c){if(p.g===0){const b=on||soft?Math.abs(p.s-sh%1.5):1;c=RED[Math.min(4,Math.max(0,(p.s*4.2|0)+(b<.05?-2:b<.09?-1:0)))]}else c=p.led?(p.u<lit?BG:GOLD):p.u<lit?(hotc?RED[2]:GOLD):TEAL}const al=1-p.o*(p.g?.82:.3);
if(soft&&p.u!==undefined){/* the load level and the lights fade instead of switching */const v=Math.max(0,Math.min(1,lv[p.g-1]*U-p.u)),e=v*v*(3-2*v);if(p.led){dot(p.x,p.y,rad,GOLD,al*(1-e)*(.6+.4*Math.sin(T*1.8+p.u*2.1+p.g*1.3)))}else{if(e<1)dot(p.x,p.y,rad,TEAL,al);if(e>0)dot(p.x,p.y,rad,GOLD,al*e)}}
else dot(p.x,p.y,p.g?rad:gap*.47,c,al)}
idle=!on&&move<1.5?idle+1:0;
/* requests: they fall from the AI into a cabinet; when every cabinet is full they wait in a growing queue above it */
const gapQ=7.5,cols=Math.floor((num*(cw+10)+(num===1?34:0))/gapQ),rows=Math.max(3,Math.floor((cabY-ai.y-10)/gapQ)),room=cols*rows,wait=R.filter(q=>q.s>=0).length;
if((on&&num||soft&&rest>1.5)&&d){due+=d*(soft?3:jam?Math.max(26,room/1.5):over?12+22*t/FILL:arriving?0:act==='calm'?5:9*num);while(due>1){due--;if(jam&&wait+R.filter(q=>q.w).length>=room+20)continue;R.push({x:ai.x+(Math.random()-.5)*ai.w*.6,y:ai.y+2,c:Math.random()*num|0,s:-1,k:Math.random(),a:0,z:Math.random()*.7})}}
if(jam){let n=wait;R.forEach(q=>{if(q.s<0&&!q.in&&n<room){q.s=n++;q.qx=cab[0]+(q.s%cols-(cols-1)/2)*gapQ;q.qy=cabY-7-(q.s/cols|0)*gapQ}})}
else if(!arriving)R.forEach(q=>{if(q.s>=0){if((q.z-=d)<0){q.s=-1;q.c=Math.random()*num|0;q.in=true}}});
R=R.filter(q=>{let X,Y,v=on?130:soft?75:0;if(q.s>=0){X=q.qx;Y=q.qy;v=190}else{X=cab[Math.min(q.c,Math.max(0,num-1))]+(q.k-.5)*cw*.6;Y=cabY+4;if(q.in)v=230}
const dx=X-q.x,dy=Y-q.y,e=Math.hypot(dx,dy),mv=Math.min(e,v*d);if(e>.01){q.x+=dx/e*mv;q.y+=dy/e*mv}q.a+=(((on||soft)&&num?1:0)-q.a)*Math.min(1,d*8);if(q.a>.02)dot(q.x,q.y,2.8,q.s>=0?RED[1]:GOLD,q.a);return on||soft?!(q.s<0&&e<3):q.a>.02});seen=wait}
art.peek=()=>({P,ph,lv,t,seen,n:R.length,on});
let tm,a=performance.now(),T=0;D.fonts.load('900 40px "Big Shoulders"','AI').catch(()=>{}).then(()=>D.fonts.ready).then(()=>{lay();addEventListener('resize',()=>{clearTimeout(tm);tm=setTimeout(lay,120)});a=performance.now();(function f(n){/* the soft idle is slow, so it needs only half the frames */if(!on&&n-m.t>1500&&n-a<28){requestAnimationFrame(f);return}const d=Math.max(0,Math.min(.05,(n-a)/1000));a=n;if(d&&scrollY<top0+h+80){if(on||!still)T+=d;frame(d,T,n)}requestAnimationFrame(f)})(a)})})();
