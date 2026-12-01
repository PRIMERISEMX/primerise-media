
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

/* valores: panel abierto */
var vals=qa(".px-val");
function openVal(v){vals.forEach(function(x){x.classList.toggle("px-open",x===v)})}
if(vals.length){openVal(vals[0]);vals.forEach(function(v){v.addEventListener("mouseenter",function(){openVal(v)});v.addEventListener("focus",function(){openVal(v)});v.addEventListener("click",function(){openVal(v)})})}

/* red 3D: empresas, trabajadores y comercios */
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var G=(function(){var r=rng(11),E=[],T=[],C=[],i,j,k;
 function sph(rad){var u=r()*2-1,a=r()*6.2832,s=Math.sqrt(1-u*u);return[rad*s*Math.cos(a),rad*u*.85,rad*s*Math.sin(a)]}
 for(i=0;i<12;i++)E.push(sph(.85+r()*.4));
 var ew=[],wl=[],cl=[],ee=[];
 for(i=0;i<72;i++){var e=E[i%12];T.push([e[0]+(r()-.5)*.85,e[1]+(r()-.5)*.85,e[2]+(r()-.5)*.85]);wl.push([T[i],e])}
 for(i=0;i<20;i++)C.push(sph(1.45+r()*.25));
 function near(p,arr,n){return arr.map(function(q){var d=(p[0]-q[0])*(p[0]-q[0])+(p[1]-q[1])*(p[1]-q[1])+(p[2]-q[2])*(p[2]-q[2]);return[d,q]}).sort(function(a,b){return a[0]-b[0]}).slice(0,n).map(function(x){return x[1]})}
 C.forEach(function(c){near(c,E,1).forEach(function(q){cl.push([c,q])});near(c,T,2).forEach(function(q){cl.push([c,q])})});
 E.forEach(function(e){near(e,E.filter(function(x){return x!==e}),2).forEach(function(q){ee.push([e,q])})});
 return{E:E,T:T,C:C,wl:wl,cl:cl,ee:ee}})();
var stage=$("qs-stage"),c2=$("qs-2d"),c3=$("qs-3d");
function drawStatic(){
 var r=stage.getBoundingClientRect(),w=Math.floor(r.width),h=Math.floor(r.height);if(!w||!h)return;
 var dpr=Math.min(W.devicePixelRatio||1,2);c2.width=w*dpr;c2.height=h*dpr;var x=c2.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);
 var ay=.7,ax=.28,cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax),sc=Math.min(w,h)*.27;
 function P(p){var X=p[0]*cy+p[2]*sy,Z=-p[0]*sy+p[2]*cy,Y=p[1]*cx-Z*sx,Z2=p[1]*sx+Z*cx,f=4.2/(4.2-Z2);return[w/2+X*f*sc,h/2-Y*f*sc,f]}
 function L(a,col,al){x.strokeStyle=col.replace("A",al);x.lineWidth=.9;a.forEach(function(s){var p=P(s[0]),q=P(s[1]);x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()})}
 L(G.wl,"rgba(255,255,255,A)",.22);L(G.ee,"rgba(255,255,255,A)",.3);L(G.cl,"rgba(224,184,90,A)",.45);
 function D(arr,col,rad){x.fillStyle=col;arr.forEach(function(p){var q=P(p);x.beginPath();x.arc(q[0],q[1],rad*q[2],0,6.283);x.fill()})}
 D(G.T,"rgba(255,255,255,.9)",2);D(G.C,"rgba(143,178,238,.95)",3);D(G.E,"rgba(224,184,90,1)",5)}
drawStatic();
var rzs;W.addEventListener("resize",function(){clearTimeout(rzs);rzs=setTimeout(function(){if(!c3.classList.contains("px-on"))drawStatic()},200)});

var big=W.matchMedia&&W.matchMedia("(min-width:900px) and (hover:hover)").matches;
var saver=navigator.connection&&navigator.connection.saveData;
function start3D(){
 if(!W.THREE)return;var T=W.THREE;
 try{
  var ren=new T.WebGLRenderer({canvas:c3,antialias:true,alpha:true});
  ren.setPixelRatio(Math.min(W.devicePixelRatio||1,1.75));
  var scn=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.1,50);cam.position.z=3.7;
  var grp=new T.Group();scn.add(grp);
  var cv=D.createElement("canvas");cv.width=cv.height=64;var cx=cv.getContext("2d"),gr=cx.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,"rgba(255,255,255,1)");gr.addColorStop(.35,"rgba(255,255,255,.9)");gr.addColorStop(1,"rgba(255,255,255,0)");cx.fillStyle=gr;cx.fillRect(0,0,64,64);
  var tex=new T.CanvasTexture(cv);
  function pts(arr,color,size){var g=new T.BufferGeometry(),a=new Float32Array(arr.length*3);arr.forEach(function(p,i){a[i*3]=p[0];a[i*3+1]=p[1];a[i*3+2]=p[2]});g.setAttribute("position",new T.BufferAttribute(a,3));var m=new T.PointsMaterial({color:color,size:size,map:tex,transparent:true,depthWrite:false,sizeAttenuation:true,blending:T.AdditiveBlending});var o=new T.Points(g,m);grp.add(o);return o}
  function lines(arr,color,op){var g=new T.BufferGeometry(),a=new Float32Array(arr.length*6);arr.forEach(function(s,i){a.set(s[0],i*6);a.set(s[1],i*6+3)});g.setAttribute("position",new T.BufferAttribute(a,3));var m=new T.LineBasicMaterial({color:color,transparent:true,opacity:op,depthWrite:false});var o=new T.LineSegments(g,m);grp.add(o);return o}
  var pE=pts(G.E,0xE0B85A,.2),pT=pts(G.T,0xffffff,.085),pC=pts(G.C,0x8FB2EE,.13);
  var lW=lines(G.wl,0xffffff,.2),lE=lines(G.ee,0xffffff,.3),lC=lines(G.cl,0xE0B85A,.42);
  var groups=[[pE],[pT,lW],[pC,lC]],base=new Map();
  groups.forEach(function(g){g.forEach(function(o){base.set(o,o.material.opacity)})});
  /* pulsos dorados que viajan por las lineas */
  var edges=G.cl.concat(G.ee),NP=26,pul=[],pg=new T.BufferGeometry(),pa=new Float32Array(NP*3);
  for(var i=0;i<NP;i++)pul.push({e:edges[(Math.random()*edges.length)|0],t:Math.random(),s:.004+Math.random()*.006});
  pg.setAttribute("position",new T.BufferAttribute(pa,3));
  var pm=new T.PointsMaterial({color:0xFFE9A8,size:.11,map:tex,transparent:true,depthWrite:false,blending:T.AdditiveBlending});grp.add(new T.Points(pg,pm));
  var mx=0,my=0,rx=0,ry=0,vis=true,hl=-1,hot=[1,1,1];
  stage.addEventListener("pointermove",function(e){var r=stage.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*2-1;my=(e.clientY-r.top)/r.height*2-1});
  stage.addEventListener("pointerleave",function(){mx=0;my=0});
  function size(){var r=stage.getBoundingClientRect(),w=Math.max(2,r.width),h=Math.max(2,r.height);ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  size();W.addEventListener("resize",size);
  var btns=qa(".px-leg button");
  btns.forEach(function(b){b.addEventListener("click",function(){var g=+b.getAttribute("data-g");hl=hl===g?-1:g;btns.forEach(function(x){x.setAttribute("aria-pressed",String(+x.getAttribute("data-g")===hl))})})});
  var io3=new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!run)loop()},{rootMargin:"80px"});io3.observe(stage);
  var run=false,ay=0;
  function loop(){run=false;if(!vis||D.hidden)return;run=true;
   ay+=.0016;ry+=((mx*.55)-ry)*.05;rx+=((my*.35)-rx)*.05;
   grp.rotation.y=ay+ry+.4;grp.rotation.x=rx+.18;
   groups.forEach(function(g,i){var t=hl<0?1:(hl===i?1:.12);hot[i]+=(t-hot[i])*.12;g.forEach(function(o){o.material.opacity=base.get(o)*hot[i]})});
   for(var i=0;i<NP;i++){var p=pul[i];p.t+=p.s;if(p.t>1){p.t=0;p.e=edges[(Math.random()*edges.length)|0]}var a=p.e[0],b=p.e[1];pa[i*3]=a[0]+(b[0]-a[0])*p.t;pa[i*3+1]=a[1]+(b[1]-a[1])*p.t;pa[i*3+2]=a[2]+(b[2]-a[2])*p.t}
   pg.attributes.position.needsUpdate=true;
   ren.render(scn,cam);requestAnimationFrame(loop)}
  D.addEventListener("visibilitychange",function(){if(!D.hidden&&!run)loop()});
  c3.classList.add("px-on");c2.style.opacity=0;c2.style.transition="opacity 1s";loop();
 }catch(err){}
}
if(big&&!reduce&&!saver){
 var go=function(){setTimeout(function(){var s=D.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js";s.onload=start3D;D.head.appendChild(s)},400)};
 if(D.readyState==="complete")go();else W.addEventListener("load",go);
}

})();
