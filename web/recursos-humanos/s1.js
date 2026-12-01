
(function(){
"use strict";
var D=document,W=window,R=D.getElementById("px-root");
var reduce=W.matchMedia&&W.matchMedia("(prefers-reduced-motion: reduce)").matches;
function $(i){return D.getElementById(i)}
function qa(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))}
R.classList.add("px-js");
/* menu movil */
var bg=$("px-burger"),nav=$("px-nav");
bg.addEventListener("click",function(){var o=nav.classList.toggle("px-open");bg.setAttribute("aria-expanded",o);bg.setAttribute("aria-label",o?"Cerrar menú":"Abrir menú")});
qa("a",nav).forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("px-open");bg.setAttribute("aria-expanded","false")})});

/* progreso de lectura */
var prog=$("px-prog");
function onScroll(){var h=D.documentElement.scrollHeight-W.innerHeight;prog.style.transform="scaleX("+(h>0?Math.min(1,W.scrollY/h):0)+")"}
W.addEventListener("scroll",onScroll,{passive:true});onScroll();

/* constelaciones en franjas azules: un solo bucle, 30 fps, pausa fuera de pantalla */
var scenes=[],raf=0,last=0,STEP=1000/30,MAXD=120;
function Scene(host){
 var c=D.createElement("canvas");c.className="px-stars";c.setAttribute("aria-hidden","true");host.insertBefore(c,host.firstChild);
 var x=c.getContext("2d"),w=0,h=0,pts=[],s={vis:false};
 function size(){var r=host.getBoundingClientRect();var nw=Math.floor(r.width),nh=Math.floor(r.height);if(!nw||!nh||(Math.abs(nw-w)<2&&Math.abs(nh-h)<2&&pts.length))return;w=nw;h=nh;var dpr=Math.min(W.devicePixelRatio||1,2);c.width=w*dpr;c.height=h*dpr;x.setTransform(dpr,0,0,dpr,0,0);var n=Math.max(16,Math.min(80,Math.round(w*h/15000)));pts=[];for(var k=0;k<n;k++){pts.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.38,vy:(Math.random()-.5)*.38,r:Math.random()*1.3+.6,g:Math.random()<.14})}draw(true)}
 function draw(still){x.clearRect(0,0,w,h);var n=pts.length,i,j,a,b,dx,dy,d;
  for(i=0;i<n;i++){a=pts[i];if(!still&&!reduce){a.x+=a.vx;a.y+=a.vy;if(a.x<0)a.x=w;if(a.x>w)a.x=0;if(a.y<0)a.y=h;if(a.y>h)a.y=0}}
  for(i=0;i<n;i++){a=pts[i];for(j=i+1;j<n;j++){b=pts[j];dx=a.x-b.x;dy=a.y-b.y;if(dx>MAXD||dx<-MAXD)continue;d=dx*dx+dy*dy;if(d<MAXD*MAXD){var al=(1-Math.sqrt(d)/MAXD)*.42;x.strokeStyle=(a.g||b.g)?"rgba(224,184,90,"+al*1.1+")":"rgba(255,255,255,"+al*.75+")";x.lineWidth=.8;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}}
  for(i=0;i<n;i++){a=pts[i];x.fillStyle=a.g?"rgba(224,184,90,.95)":"rgba(255,255,255,.85)";x.beginPath();x.arc(a.x,a.y,a.r+(a.g?.5:0),0,6.283);x.fill()}}
 s.draw=draw;s.size=size;host.__s=s;scenes.push(s);size();return s}
function anyVis(){return scenes.some(function(s){return s.vis})}
function loop(ts){raf=0;if(D.hidden)return;if(ts-last>=STEP){last=ts;scenes.forEach(function(s){if(s.vis)s.draw()})}if(anyVis())raf=requestAnimationFrame(loop)}
function wake(){if(raf||reduce||D.hidden||!anyVis())return;raf=requestAnimationFrame(loop)}
var hosts=qa(".px-sky");hosts.forEach(function(h){Scene(h)});
if("IntersectionObserver" in W){var io=new IntersectionObserver(function(es){es.forEach(function(e){var s=e.target.__s;if(s){s.vis=e.isIntersecting}});wake()},{rootMargin:"120px 0px"});hosts.forEach(function(h){io.observe(h)})}else{scenes.forEach(function(s){s.vis=true});wake()}
D.addEventListener("visibilitychange",function(){if(D.hidden&&raf){cancelAnimationFrame(raf);raf=0}else{last=0;wake()}});
var rz;W.addEventListener("resize",function(){clearTimeout(rz);rz=setTimeout(function(){scenes.forEach(function(s){s.size()})},180)});


/* revelado de imagenes */
var clips=qa(".px-clip");
if("IntersectionObserver" in W){var ci=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("px-seen");ci.unobserve(e.target)}})},{threshold:.15});clips.forEach(function(c){ci.observe(c)})}else{clips.forEach(function(c){c.classList.add("px-seen")})}

/* tarjetas que se apilan */
var cards=qa(".px-sc");
function loadG(cb){if(W.gsap&&W.ScrollTrigger)return cb();var n=0;function one(src){var s=D.createElement("script");s.src=src;s.onload=function(){if(++n===2)cb()};D.head.appendChild(s)}
 var a=D.createElement("script");a.src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js";a.onload=function(){var b=D.createElement("script");b.src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js";b.onload=cb;D.head.appendChild(b)};D.head.appendChild(a)}
function initG(){
 var g=W.gsap,ST=W.ScrollTrigger;g.registerPlugin(ST);
 var desk=W.innerWidth>=900;
 cards.forEach(function(c,i){if(i>=cards.length-1)return;
  var nxt=cards[i+1];
  g.to(c,{scale:.93-(0.0*i),"--dim":.45,ease:"none",scrollTrigger:{trigger:nxt,start:"top 85%",end:"top "+(88+(i+1)*14+20)+"px",scrub:true}})});
 var pl=$("rh-pl"),steps=qa(".px-pstep"),horiz=W.innerWidth>=900;
 ST.create({trigger:"#rh-proc",start:"top 75%",end:"bottom 55%",scrub:.4,onUpdate:function(s){var p=s.progress;pl.style.transform=horiz?"scaleX("+p+")":"scaleY("+p+")";steps.forEach(function(st,i){st.classList.toggle("px-on",p>=(i/steps.length)-.001+(horiz?0.02:0.0))})}})
}
if(!reduce){var go=function(){loadG(initG)};if(D.readyState==="complete")go();else W.addEventListener("load",go)}
else{qa(".px-pstep").forEach(function(s){s.classList.add("px-on")});var pl0=$("rh-pl");if(pl0)pl0.style.transform="scale(1)"}

})();
