// The glasses on LimitBar's front page: each holds what is left of one limit, a tap asks and drains it.
{
const S=[{k:'C',n:'Claude',left:62,c:'#E0734C',back:155},{k:'G',n:'ChatGPT',left:78,c:'#15A57B',back:185},{k:'P',n:'Perplexity',left:90,c:'#2A8C9C',back:1440}];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,$=s=>document.querySelector(s);
const dur=m=>m>=1440?`${Math.floor(m/1440)}d`:`${Math.floor(m/60)}h ${m%60}m`,at=m=>new Date(Date.now()+m*6e4).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
class Spring{constructor(v,k=120,c=14){Object.assign(this,{v,to:v,d:0,k,c})}step(t){if(calm){this.v=this.to;return this.v}const n=Math.ceil(t/.008);for(let i=0;i<n;i++){const h=t/n;this.d+=((this.to-this.v)*this.k-this.d*this.c)*h;this.v+=this.d*h}return this.v}}
function show(){for(const s of S){const e=$('#v'+s.k);if(!e)return;e.textContent=`${s.k} ${Math.round(s.left)}%`;e.className=s.left<20?'low':''}}
$('.vals').innerHTML=S.map(s=>`<span id="v${s.k}"></span>`).join('');const tick=()=>$('#clock').textContent=at(0);tick();setInterval(tick,2e4);
function loop(el,f){let on=false,last=0;const go=t=>{if(!on)return;f(clamp((t-last)/1e3,.001,.034),t/1e3);last=t;requestAnimationFrame(go)};new IntersectionObserver(([e])=>{if(e.isIntersecting&&!on){on=true;last=performance.now();requestAnimationFrame(go)}else if(!e.isIntersecting)on=false}).observe(el)}
const hero=$('.hero'),cv=$('canvas'),x=cv.getContext('2d'),N=26;let W,H,gw,gh,gy;
const Q=['Fix this bug','Why?','Shorter','In French','Explain','One more','Again','Draft it','Plan my week'];
const G=S.map((s,i)=>({...s,s,i,lv:new Spring(0,38,7),y:new Float32Array(N+1),v:new Float32Array(N+1),dry:0,bub:[],talk:[],q:i*2}));

const label=g=>{const t=g.dry?`Back in ${dur(g.back)}`:g.s.left<20?`Only ${Math.round(g.s.left)}% left`:`${Math.round(g.s.left)}% left`;$('#c'+g.i+' span').textContent=t;$('#g'+g.i).setAttribute('aria-label',`Ask ${g.n}. ${t}`);g.lv.to=g.s.left/100;show()};
const size=()=>{W=hero.clientWidth;H=hero.clientHeight;const d=Math.min(devicePixelRatio||1,2);cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);gw=Math.min(235,(W-32)/3-Math.max(10,W*.025));const low=W<600?182:Math.max(150,H*.19),tp=$('.say').offsetTop+$('.say').offsetHeight+Math.min(70,H*.08);gh=Math.min(H-low-tp,gw*2.1);gy=H-gh-low;const gap=Math.min(70,W*.035),x0=(W-gw*3-gap*2)/2;
 G.forEach((g,i)=>{g.x=x0+i*(gw+gap);Object.assign($('#g'+i).style,{left:g.x+'px',top:gy+'px',width:gw+'px',height:gh+'px'});Object.assign($('#c'+i).style,{left:g.x-8+'px',top:gy+gh+14+'px',width:gw+16+'px'})})};
const poke=(g,at,f)=>{for(let j=0;j<=N;j++)g.v[j]+=f*Math.exp(-((j/N-at)**2)*40)};
const ask=(g,at=.5)=>{if(g.dry)return;if(calm)g.talk=[];g.s.left=Math.max(0,g.s.left-(7+Math.random()*4));poke(g,at,260);g.talk.push({t:Q[g.q++%Q.length],x:at*.5+.25,a:0});if(!calm)for(let i=0;i<7;i++)g.bub.push({x:at+(Math.random()-.5)*.3,y:0,r:2+Math.random()*5});if(g.s.left<2){g.s.left=0;g.dry=3.2}label(g)};
let hold;G.forEach((g,i)=>{const b=$('#g'+i);const stop=()=>clearInterval(hold);b.onpointerdown=e=>{const r=b.getBoundingClientRect(),a=clamp((e.clientX-r.left)/r.width,.1,.9);ask(g,a);stop();hold=setInterval(()=>ask(g,a),260)};b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onclick=e=>{if(!e.detail)ask(g)};b.oncontextmenu=e=>e.preventDefault();label(g)});
let px;hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;if(px!==undefined)for(const g of G){const a=(X-g.x)/gw;if(a>0&&a<1&&Y>gy&&Y<gy+gh)poke(g,a,clamp((X-px)*3,-70,70))}px=X});
const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a,b);x.lineTo(a,b+h-r);x.quadraticCurveTo(a,b+h,a+r,b+h);x.lineTo(a+w-r,b+h);x.quadraticCurveTo(a+w,b+h,a+w,b+h-r);x.lineTo(a+w,b);x.closePath()};
const draw=(dt,t)=>{x.clearRect(0,0,W,H);
 x.fillStyle='#F4A37F';x.beginPath();x.ellipse(W/2,H+H*.12,W*.95,H*.44,0,0,7);x.fill();
 for(const g of G){const r=gw*.2,low=g.lv.v<.2;g.lv.step(dt);
  if(g.dry){g.dry-=dt;if(g.dry<=0){g.dry=0;g.s.left=100;label(g);poke(g,.5,-400)}}
  if(!calm)for(let n=0;n<3;n++){for(let j=0;j<=N;j++){const a=g.y[Math.max(0,j-1)],b=g.y[Math.min(N,j+1)];g.v[j]+=((a+b-2*g.y[j])*520-g.y[j]*26-g.v[j]*1.5)*dt/3}for(let j=0;j<=N;j++)g.y[j]=clamp(g.y[j]+g.v[j]*dt/3,-34,34)}
  x.save();x.globalAlpha=.2;x.fillStyle='#8E3217';x.beginPath();x.ellipse(g.x+gw*.56,gy+gh+3,gw*.56,gw*.075,0,0,7);x.fill();x.restore();
  rr(g.x,gy,gw,gh,r);x.fillStyle='rgba(255,255,255,.42)';x.fill();
  x.save();const m=gw*.055;rr(g.x+m,gy,gw-2*m,gh-m,r*.8);x.clip();
  const iw=gw-2*m,ix=g.x+m,sy=gy+gh-m-(gh*.9)*Math.max(0,g.lv.v),Y=j=>sy+g.y[j]+(calm?0:Math.sin(t*1.7+j*.35+g.i*2)*1.8);
  if(g.lv.v>.004){for(const k of[1,0]){x.beginPath();x.moveTo(ix,H);for(let j=0;j<=N;j++)x.lineTo(ix+iw*j/N,k?Y(N-j)-gw*.045:Y(j));x.lineTo(ix+iw,H);x.closePath();const c=low?'#D92B2B':g.c;if(k){x.globalAlpha=.45;x.fillStyle=c;x.fill();x.globalAlpha=1}else{x.fillStyle=c;x.fill();const q=x.createLinearGradient(0,sy,0,gy+gh);q.addColorStop(0,'rgba(255,255,255,.34)');q.addColorStop(.35,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(60,10,20,.28)');x.fillStyle=q;x.fill();x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=2.5;x.beginPath();for(let j=0;j<=N;j++)x.lineTo(ix+iw*j/N,Y(j));x.stroke()}}
   if(!calm&&Math.random()<dt*2.4)g.bub.push({x:.1+Math.random()*.8,y:0,r:1.5+Math.random()*3.5})}
  if(!g.dry&&g.lv.to-g.lv.v>.03&&!calm){x.fillStyle=g.c;const w=gw*.09;x.fillRect(g.x+gw/2-w/2,gy,w,sy-gy+8)}
  g.bub=g.bub.filter(b=>{b.y+=dt*(50+b.r*9);const by=gy+gh-m-b.y;if(by<sy+b.r+4)return false;x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.arc(ix+iw*clamp(b.x,.06,.94)+Math.sin(t*4+b.r*9)*3,by,b.r,0,7);x.fill();return true});
  x.restore();
  if(!g.dry&&g.lv.to-g.lv.v>.03&&!calm){x.fillStyle=g.c;const w=gw*.09;x.fillRect(g.x+gw/2-w/2,gy-gh*.3,w,gh*.3+1);x.beginPath();x.arc(g.x+gw/2,gy-gh*.3,w/2,Math.PI,0);x.fill()}
  rr(g.x+1.5,gy,gw-3,gh-1.5,r);x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=3;x.stroke();
  const s=x.createLinearGradient(g.x,0,g.x+gw,0);s.addColorStop(.07,'rgba(255,255,255,0)');s.addColorStop(.12,'rgba(255,255,255,.62)');s.addColorStop(.21,'rgba(255,255,255,.5)');s.addColorStop(.23,'rgba(255,255,255,0)');s.addColorStop(.86,'rgba(255,255,255,0)');s.addColorStop(.9,'rgba(255,255,255,.35)');s.addColorStop(.93,'rgba(255,255,255,0)');x.fillStyle=s;rr(g.x,gy+gh*.05,gw,gh*.83,r);x.fill();
  x.textAlign='center';x.textBaseline='middle';x.font=`900 ${gw*.36}px Figtree,system-ui`;x.fillStyle=g.lv.v>.48?'#fff':'#3A1710';x.fillText(Math.round(g.lv.v*100)+'%',g.x+gw/2,gy+gh*.56);
  g.talk=g.talk.filter(k=>{k.a+=dt/(calm?1:1.25);if(k.a>=1)return false;const f=calm?1:Math.min(1,k.a*6),ky=mix(sy,gy-gh*.26,calm?.82:1-(1-k.a)**2.2),fs=clamp(gw*.1,13,18);x.save();x.translate(g.x+gw*mix(.5,k.x,.6),ky);x.scale(f,f);x.globalAlpha=clamp((1-k.a)*3);x.font=`700 ${fs}px Figtree,system-ui`;const w=x.measureText(k.t).width+fs*1.5,h=fs*2.1;x.fillStyle='#3A1710';x.beginPath();x.roundRect(-w/2,-h/2,w,h,h/2);x.fill();x.fillStyle='#fff';x.fillText(k.t,0,1);x.restore();return true})}};
const ro=new ResizeObserver(size);ro.observe(hero);size();loop(hero,draw)
}
