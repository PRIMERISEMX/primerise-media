
(function(){
"use strict";
var D=document,W=window,R=D.getElementById("px-root");
var reduce=W.matchMedia&&W.matchMedia("(prefers-reduced-motion: reduce)").matches;
function $(i){return D.getElementById(i)}
function qa(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))}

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



var body=D.querySelector(".px-ent .wp-block-post-content")||$("px-ent-body"),words=(body.textContent||"").trim().split(/\s+/).length,min=Math.max(1,Math.ceil(words/200));
$("px-ent-read").textContent="Lectura de "+min+(min===1?" minuto":" minutos");
$("px-ent-read").style.setProperty("--pe-read",Math.min(100,min*10)+"%");
var pr=$("px-ent-prog");function sc(){var r=body.getBoundingClientRect(),t=body.offsetHeight-W.innerHeight*.5;var p=Math.max(0,Math.min(1,(-r.top+W.innerHeight*.3)/Math.max(1,t)));pr.style.transform="scaleX("+p+")"}
W.addEventListener("scroll",sc,{passive:true});sc();

})();
