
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



/* ===== calculo: misma logica del sitio actual ===== */
var EX=3519.30;
var f=new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN"});
var cv=$("px-conf"),cx=cv.getContext("2d"),parts=[],craf=0;
function confetti(){if(reduce)return;var box=$("px-outc"),r=box.getBoundingClientRect(),dpr=Math.min(W.devicePixelRatio||1,2);cv.width=r.width*dpr;cv.height=r.height*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
 var tr=$("ag-total").getBoundingClientRect(),ox=Math.min(r.width-40,Math.max(40,tr.left-r.left+Math.min(tr.width,260)/2)),oy=tr.top-r.top+tr.height/2;parts=[];
 for(var i=0;i<44;i++){var a=-Math.PI/2+(Math.random()-.5)*2.4,v=4+Math.random()*5;parts.push({x:ox,y:oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,w:4+Math.random()*4,h:2+Math.random()*3,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:Math.random()<.78?"#E0B85A":"#C9962F",life:0})}
 cancelAnimationFrame(craf);var t0=0;function st(ts){if(!t0)t0=ts;var e=ts-t0;cx.clearRect(0,0,r.width,r.height);var alive=false;parts.forEach(function(p){p.vy+=.22;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;var al=Math.max(0,1-e/1500);if(al>0&&p.y<r.height+20){alive=true;cx.save();cx.globalAlpha=al;cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);cx.restore()}});if(alive&&e<1600){craf=requestAnimationFrame(st)}else{cx.clearRect(0,0,r.width,r.height)}}craf=requestAnimationFrame(st)}
var tk=0;
function countTo(el,to,done){cancelAnimationFrame(tk);if(reduce){el.textContent=f.format(to);done&&done();return}var t0=null,dur=1300;function st(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/dur),e=1-Math.pow(1-p,4);el.textContent=f.format(to*e);if(p<1){tk=requestAnimationFrame(st)}else{el.textContent=f.format(to);done&&done()}}tk=requestAnimationFrame(st)}
function calc(){
 var tipo=$("ag-tipo").value,s=parseFloat($("ag-sueldo").value),d=parseFloat($("ag-dias").value)||15,fal=Math.max(0,parseInt($("ag-faltas").value,10)||0),smin=$("ag-min").checked;
 if(!(s>0)){$("ag-ph").textContent="Escribe un sueldo válido para calcular.";$("ag-ph").style.display="block";$("ag-res").classList.remove("on");return}
 if(d<15){d=15;$("ag-dias").value=15}
 var sd=tipo==="m"?s/30:(tipo==="q"?s/15:s);
 var ini=new Date(2026,0,1),fin=new Date(2026,11,31),dias=365;
 var v=$("ag-ingreso").value;
 if(v){var p=v.split("-");var fi=new Date(+p[0],+p[1]-1,+p[2]);if(fi>ini){dias=Math.max(0,Math.round((fin-fi)/86400000)+1)}}
 if(dias>365){dias=365}
 dias=Math.max(0,dias-fal);
 var tot=sd*d*dias/365,lim=EX;
 if(smin){lim=Math.max(EX,sd*15*dias/365)}
 var ex=Math.min(tot,lim),gr=Math.max(0,tot-lim);
 $("ag-sd").textContent=f.format(sd);$("ag-dt").textContent=dias+" de 365";$("ag-ex").textContent=f.format(ex);$("ag-gr").textContent=f.format(gr);
 $("ag-exl").textContent=smin?"Parte exenta de ISR (salario mínimo)":"Parte exenta de ISR (30 UMA, criterio SAT)";
 $("ag-ph").style.display="none";$("ag-res").classList.add("on");
 $("ag-total-sr").textContent="Aguinaldo estimado: "+f.format(tot);
 /* animacion: contador, barra de reparto y confeti dorado discreto */
 var se=$("px-se"),sg=$("px-sg");se.style.transition=sg.style.transition="none";se.style.width=sg.style.width="0%";void se.offsetWidth;se.style.transition=sg.style.transition="";
 var pe=tot>0?ex/tot*100:0;requestAnimationFrame(function(){se.style.width=pe.toFixed(1)+"%";sg.style.width=(tot>0?100-pe:0).toFixed(1)+"%"});
 countTo($("ag-total"),tot,function(){if(tot>0)confetti()});
}
$("ag-calc").addEventListener("click",calc);
["ag-sueldo","ag-dias","ag-faltas"].forEach(function(i){$(i).addEventListener("keydown",function(e){if(e.key==="Enter"){calc()}})});
qa(".px-faq details").forEach(function(d){d.addEventListener("toggle",function(){if(d.open){qa(".px-faq details").forEach(function(o){if(o!==d)o.open=false})}})});

})();
