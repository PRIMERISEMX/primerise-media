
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

/* mapa de Mexico: contorno de Natural Earth (dominio publico, world-atlas 2.0.2), simplificado */
var RINGS=[[-117.13,32.53,-114.72,32.72,-114.84,32.51,-111.04,31.33,-108.22,31.33,-108.21,31.78,-106.44,31.77,-106.15,31.45,-106.02,31.4,-105.52,30.98,-104.92,30.58,-104.68,30.13,-104.68,29.99,-104.62,29.85,-104.4,29.57,-103.99,29.32,-103.85,29.29,-103.26,29,-103.17,29,-103.09,29.04,-103.02,29.13,-102.89,29.22,-102.83,29.44,-102.73,29.64,-102.61,29.75,-102.39,29.81,-102.34,29.87,-102.27,29.87,-101.99,29.8,-101.75,29.78,-101.55,29.81,-101.54,29.78,-101.38,29.74,-101.3,29.63,-101.04,29.46,-101.02,29.4,-100.76,29.18,-100.66,29.07,-100.55,28.82,-100.33,28.5,-100.35,28.49,-100.3,28.33,-100.11,28.17,-99.76,27.73,-99.51,27.55,-99.49,27.4,-99.51,27.34,-99.44,27.17,-99.46,27.06,-99.23,26.76,-99.11,26.45,-98.77,26.34,-98.69,26.28,-98.38,26.18,-98.28,26.11,-97.8,26.04,-97.59,25.98,-97.38,25.87,-97.28,25.94,-97.15,25.96,-97.16,25.75,-97.22,25.59,-97.42,25.23,-97.51,25.01,-97.67,24.39,-97.74,23.76,-97.75,22.94,-97.86,22.62,-97.84,22.51,-97.76,22.11,-97.58,21.81,-97.31,21.56,-97.41,21.27,-97.43,21.46,-97.38,21.57,-97.59,21.76,-97.75,22.03,-97.64,21.6,-97.52,21.48,-97.5,21.4,-97.12,20.62,-96.71,20.19,-96.46,19.87,-96.29,19.34,-96.12,19.2,-96.07,19.11,-95.99,19.05,-95.91,18.9,-95.78,18.81,-95.93,18.85,-95.92,18.82,-95.63,18.69,-95.58,18.69,-95.7,18.78,-95.56,18.72,-95.18,18.7,-95.01,18.57,-94.8,18.52,-94.55,18.17,-94.19,18.2,-93.55,18.43,-93.13,18.42,-92.89,18.47,-92.77,18.52,-92.71,18.61,-92.44,18.67,-91.98,18.72,-91.88,18.64,-91.88,18.6,-91.94,18.56,-91.91,18.53,-91.8,18.47,-91.53,18.46,-91.44,18.54,-91.27,18.62,-91.28,18.72,-91.37,18.81,-91.34,18.9,-91.45,18.83,-91.47,18.83,-91.44,18.89,-90.96,19.15,-90.74,19.35,-90.69,19.73,-90.49,19.95,-90.49,20.56,-90.35,21.01,-90.18,21.12,-89.82,21.28,-88.88,21.41,-88.47,21.57,-88.25,21.57,-88.13,21.62,-88.01,21.6,-87.48,21.47,-87.25,21.45,-87.19,21.48,-87.17,21.51,-87.19,21.55,-87.3,21.53,-87.39,21.55,-87.37,21.57,-87.22,21.58,-87.13,21.62,-87.04,21.59,-86.91,21.46,-86.82,21.42,-86.82,21.23,-86.77,21.15,-86.92,20.79,-87.06,20.63,-87.22,20.51,-87.42,20.23,-87.47,20.1,-87.43,19.9,-87.46,19.82,-87.59,19.78,-87.69,19.64,-87.69,19.59,-87.64,19.55,-87.43,19.58,-87.44,19.5,-87.48,19.44,-87.66,19.35,-87.66,19.26,-87.62,19.25,-87.55,19.32,-87.51,19.32,-87.5,19.29,-87.65,18.8,-87.73,18.66,-87.76,18.45,-87.85,18.27,-87.88,18.27,-87.96,18.44,-88.04,18.48,-88.01,18.73,-88.03,18.84,-88.07,18.83,-88.2,18.72,-88.2,18.64,-88.3,18.47,-88.46,18.48,-88.52,18.45,-88.59,18.29,-88.81,17.96,-88.9,17.91,-89.05,18,-89.14,17.97,-89.16,17.82,-90.99,17.82,-90.99,17.25,-91.41,17.26,-90.97,16.87,-90.71,16.71,-90.63,16.57,-90.63,16.51,-90.42,16.39,-90.46,16.16,-90.45,16.07,-91.74,16.07,-92.21,15.28,-92.21,15.24,-92.08,15.07,-92.16,14.96,-92.19,14.82,-92.16,14.69,-92.23,14.54,-92.92,15.24,-93.92,16.05,-94.37,16.28,-94.41,16.29,-94.43,16.23,-94.19,16.15,-94.03,16.06,-94,16.02,-94.47,16.19,-94.66,16.2,-94.68,16.23,-94.59,16.32,-94.62,16.35,-94.79,16.29,-94.79,16.36,-94.9,16.42,-95.02,16.31,-95.02,16.28,-94.79,16.23,-94.8,16.21,-95.13,16.18,-95.46,15.98,-95.77,15.89,-96.21,15.69,-96.51,15.65,-96.81,15.73,-97.18,15.91,-97.75,15.97,-98.14,16.21,-98.52,16.31,-98.76,16.53,-99.69,16.72,-100.03,16.92,-100.85,17.2,-101.39,17.51,-101.49,17.62,-101.6,17.65,-101.85,17.92,-101.92,17.96,-102.22,17.96,-102.7,18.06,-103.44,18.33,-103.7,18.63,-103.91,18.83,-104.41,19.09,-104.94,19.31,-105.11,19.56,-105.28,19.71,-105.48,19.98,-105.57,20.23,-105.67,20.38,-105.54,20.5,-105.38,20.51,-105.26,20.58,-105.25,20.67,-105.33,20.75,-105.49,20.78,-105.51,20.81,-105.24,21.12,-105.21,21.49,-105.43,21.62,-105.65,21.99,-105.64,22.33,-105.79,22.63,-106.4,23.2,-106.57,23.45,-106.94,23.88,-107.08,24.02,-107.77,24.47,-107.53,24.36,-107.5,24.37,-107.49,24.42,-107.51,24.49,-107.82,24.54,-107.95,24.62,-108.01,24.69,-108.01,24.78,-108.28,25.08,-108.14,25.02,-108.04,25.04,-108.05,25.07,-108.37,25.19,-108.7,25.38,-108.75,25.42,-108.79,25.54,-109.03,25.48,-109.07,25.55,-108.97,25.59,-108.88,25.73,-109.08,25.62,-109.2,25.59,-109.31,25.63,-109.39,25.73,-109.42,26.03,-109.2,26.3,-109.12,26.25,-109.22,26.35,-109.28,26.53,-109.48,26.71,-109.76,26.7,-109.89,26.88,-109.94,27.08,-110.28,27.16,-110.48,27.32,-110.56,27.45,-110.62,27.65,-110.53,27.86,-110.76,27.92,-110.92,27.89,-111.12,27.97,-111.28,28.12,-111.47,28.38,-111.68,28.47,-111.94,28.82,-112.16,29.02,-112.22,29.27,-112.38,29.35,-112.41,29.54,-112.57,29.72,-112.74,29.98,-112.82,30.3,-113.06,30.65,-113.11,30.79,-113.09,30.94,-113.12,31.05,-113.11,31.08,-113.07,31.06,-113.04,31.09,-113.05,31.18,-113.23,31.26,-113.62,31.35,-113.63,31.47,-113.76,31.56,-113.95,31.63,-114,31.52,-114.15,31.51,-114.55,31.73,-114.93,31.9,-114.84,31.8,-114.79,31.65,-114.85,31.54,-114.88,31.16,-114.76,30.96,-114.63,30.51,-114.63,30.16,-114.55,30.02,-114.4,29.9,-114.37,29.83,-114.18,29.73,-113.76,29.37,-113.55,29.1,-113.5,28.93,-113.38,28.95,-113.32,28.81,-113.2,28.8,-113.09,28.51,-112.87,28.42,-112.87,28.29,-112.79,28.21,-112.81,28.09,-112.75,28,-112.73,27.83,-112.55,27.66,-112.33,27.52,-112.28,27.35,-112.19,27.19,-112,27.08,-112.01,26.97,-111.88,26.84,-111.86,26.68,-111.75,26.57,-111.7,26.58,-111.82,26.76,-111.82,26.87,-111.79,26.88,-111.57,26.71,-111.55,26.58,-111.47,26.51,-111.47,26.41,-111.33,26.13,-111.29,25.79,-111.15,25.57,-111.03,25.53,-110.89,25.14,-110.76,24.99,-110.69,24.87,-110.68,24.79,-110.74,24.59,-110.66,24.34,-110.55,24.21,-110.4,24.17,-110.41,24.13,-110.37,24.1,-110.3,24.2,-110.32,24.31,-110.26,24.34,-110.02,24.17,-109.81,23.94,-109.71,23.8,-109.68,23.66,-109.51,23.6,-109.42,23.48,-109.46,23.21,-109.5,23.16,-109.82,22.92,-109.92,22.89,-110,22.89,-110.09,23.01,-110.18,23.34,-110.36,23.61,-110.63,23.74,-111.04,24.11,-111.42,24.33,-111.68,24.56,-111.8,24.54,-111.85,24.67,-112.07,24.84,-112.13,25.04,-112.06,25.49,-112.07,25.57,-112.11,25.63,-112.12,25.77,-112.18,25.91,-112.38,26.21,-112.66,26.32,-113.02,26.58,-113.12,26.72,-113.15,26.95,-113.27,26.79,-113.42,26.8,-113.6,26.72,-113.7,26.79,-113.84,26.97,-114,26.99,-114.11,27.11,-114.33,27.16,-114.45,27.22,-114.54,27.43,-114.99,27.74,-115.04,27.84,-114.57,27.78,-114.45,27.8,-114.3,27.87,-114.3,27.77,-114.14,27.67,-114.07,27.68,-114.13,27.73,-114.18,27.83,-114.16,27.92,-114.25,27.91,-114.27,27.93,-114.18,28.01,-114.05,28.43,-114.14,28.6,-114.31,28.73,-114.94,29.35,-115.17,29.43,-115.67,29.76,-115.75,29.94,-115.81,29.96,-115.79,30.08,-115.81,30.3,-115.86,30.36,-115.99,30.41,-116.06,30.8,-116.3,30.97,-116.33,31.2,-116.66,31.56,-116.67,31.7,-116.72,31.73,-116.62,31.76,-116.62,31.85,-116.85,32,-116.91,32.2,-117.06,32.34,-117.13,32.53],[-113.15,29.05,-113.27,29.1,-113.58,29.41,-113.59,29.57,-113.51,29.56,-113.37,29.42,-113.37,29.34,-113.2,29.3,-113.15,29.05],[-112.2,29.01,-112.28,28.77,-112.36,28.77,-112.51,28.85,-112.53,28.89,-112.47,29.17,-112.28,29.24,-112.2,29.01]];
var CITIES=[[-99.13,19.43,.30],[-100.31,25.69,.24],[-103.35,20.67,.24],[-98.2,19.04,.17],[-117.04,32.53,.20],[-89.62,20.97,.17],[-101.68,21.12,.15],[-100.39,20.59,.15],[-99.66,19.29,.12],[-86.85,21.16,.14],[-96.13,19.18,.13],[-106.09,28.63,.15],[-110.96,29.07,.12],[-107.39,24.8,.12],[-115.47,32.66,.11],[-101.0,25.42,.12],[-100.98,22.15,.14],[-102.3,21.88,.12],[-101.19,19.7,.12],[-96.73,17.06,.12],[-92.93,17.99,.11],[-97.86,22.23,.11],[-103.43,25.54,.13],[-104.67,24.02,.10],[-102.57,22.77,.09],[-99.23,18.92,.10],[-99.89,16.86,.10],[-110.31,24.14,.08],[-106.49,31.69,.15],[-98.28,26.08,.11],[-104.89,21.5,.08],[-103.72,19.24,.08],[-90.53,19.85,.08],[-88.3,18.5,.07],[-98.74,20.12,.09],[-96.92,19.54,.08],[-106.42,23.22,.10]];
var LONC=-102.5,LATC=23.6,KX=Math.cos(LATC*Math.PI/180),UN=14.6;
function gU(lon){return(lon-LONC)*KX/UN}function gV(lat){return(lat-LATC)/UN}
var RG=RINGS.map(function(f){var r=[];for(var i=0;i<f.length;i+=2)r.push([gU(f[i]),gV(f[i+1])]);return r});
function inRing(r,x,y){var c=false;for(var i=0,j=r.length-1;i<r.length;j=i++){var xi=r[i][0],yi=r[i][1],xj=r[j][0],yj=r[j][1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function inMX(x,y){for(var k=0;k<RG.length;k++)if(inRing(RG[k],x,y))return true;return false}
function seedR(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function makeDots(su){var rnd=seedR(5),d=[];for(var v=-.66;v<=.66;v+=su){for(var u=-1.04;u<=1.04;u+=su){var uu=u+(Math.floor((v+1)/su)%2?su/2:0);if(inMX(uu,v))d.push([uu,v,rnd(),rnd()])}}return d}
var CT=CITIES.map(function(c){return{u:gU(c[0]),v:gV(c[1]),h:c[2]}});
/* arcos: casi todas desde las ciudades grandes, mas algunos pares cercanos */
var ARCS=[];(function(){var hub=[0,1,2,4,5],i,j;for(i=1;i<CT.length;i++){ARCS.push([0,i])}
 for(i=0;i<CT.length;i++){var best=-1,bd=9;for(j=0;j<CT.length;j++){if(j===i||hub.indexOf(j)<0||j===0)continue;var d=Math.hypot(CT[i].u-CT[j].u,CT[i].v-CT[j].v);if(d<bd){bd=d;best=j}}if(best>0&&i>5&&bd<.5)ARCS.push([i,best])}})();
function arcPts(a,b,n){var A=CT[a],B=CT[b],mu=(A.u+B.u)/2,mv=(A.v+B.v)/2,L=Math.hypot(A.u-B.u,A.v-B.v),mh=Math.max(A.h,B.h)+L*.42,o=[];for(var i=0;i<=n;i++){var t=i/n,s=1-t;o.push([s*s*A.u+2*s*t*mu+t*t*B.u,s*s*A.v+2*s*t*mv+t*t*B.v,s*s*A.h+2*s*t*mh+t*t*B.h])}return o}

var stage=$("rc-map"),c2=$("rc-cv"),cg=$("rc-gl"),nEl=$("rc-n");
/* contador de estados */
var counted=false;function countUp(){if(counted)return;counted=true;if(reduce)return;var t0=performance.now();nEl.textContent="0";(function f(n){var p=Math.min(1,(n-t0)/1800),e=1-Math.pow(1-p,3);nEl.textContent=String(Math.round(32*e));if(p<1)requestAnimationFrame(f)})(t0)}

/* ===== version 2D (celular, movimiento reducido, respaldo) ===== */
var S2={on:true,vis:false,raf:0,last:0};
var YAW=.40,TLT=.66,sT=Math.sin(TLT),cT=Math.cos(TLT),cY=Math.cos(YAW),sY=Math.sin(YAW);
function px(u,v,h){var xr=u*cY-v*sY,yr=u*sY+v*cY;return[xr,-(yr*sT)-h*cT]}
function build2D(){
 var r=stage.getBoundingClientRect(),w=Math.floor(r.width),h=Math.floor(r.height);if(!w||!h)return;
 var dpr=Math.min(W.devicePixelRatio||1,2);c2.width=w*dpr;c2.height=h*dpr;S2.w=w;S2.h=h;S2.dpr=dpr;
 var xs=[],ys=[];[[-1,-.64],[1,-.64],[-1,.64],[1,.64]].forEach(function(c){var p=px(c[0],c[1],0);xs.push(p[0]);ys.push(p[1])});var q=px(0,.6,.32);ys.push(q[1]);
 var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys);
 var sc=Math.min(w*.96/(x1-x0),h*.92/(y1-y0));S2.sc=sc;S2.ox=w/2-(x0+x1)/2*sc;S2.oy=h/2-(y0+y1)/2*sc;
 var su=w<520?.0165:.0105;S2.dots=makeDots(su);
 var off=D.createElement("canvas");off.width=w*dpr;off.height=h*dpr;var o=off.getContext("2d");o.setTransform(dpr,0,0,dpr,0,0);
 S2.dots.forEach(function(d){var p=S2.P(d[0],d[1],0),b=.16+d[2]*.34;o.fillStyle="rgba(255,255,255,"+b.toFixed(2)+")";o.beginPath();o.arc(p[0],p[1],.55+d[3]*.5,0,6.283);o.fill()});
 /* contorno */
 o.strokeStyle="rgba(224,184,90,.55)";o.lineWidth=1;RG.forEach(function(ring){o.beginPath();ring.forEach(function(pt,i){var p=S2.P(pt[0],pt[1],0);i?o.lineTo(p[0],p[1]):o.moveTo(p[0],p[1])});o.closePath();o.stroke()});
 /* arcos base tenues */
 S2.arcs=ARCS.map(function(a,i){return{pts:arcPts(a[0],a[1],26).map(function(p){return S2.P(p[0],p[1],p[2])}),ph:(i*.137)%1,sp:.07+(i%5)*.012}});
 o.lineWidth=.8;o.strokeStyle="rgba(224,184,90,.16)";S2.arcs.forEach(function(a){o.beginPath();a.pts.forEach(function(p,i){i?o.lineTo(p[0],p[1]):o.moveTo(p[0],p[1])});o.stroke()});
 /* columnas */
 CT.forEach(function(c){var b=S2.P(c.u,c.v,0),t=S2.P(c.u,c.v,c.h),g=o.createLinearGradient(0,b[1],0,t[1]);g.addColorStop(0,"rgba(224,184,90,.15)");g.addColorStop(1,"rgba(255,226,150,.95)");o.strokeStyle=g;o.lineWidth=1.6;o.beginPath();o.moveTo(b[0],b[1]);o.lineTo(t[0],t[1]);o.stroke()});
 S2.off=off;draw2D(0)}
S2.P=function(u,v,h){var p=px(u,v,h);return[S2.ox+p[0]*S2.sc,S2.oy+p[1]*S2.sc]};
function draw2D(t){
 if(!S2.off)return;var x=c2.getContext("2d");x.setTransform(S2.dpr,0,0,S2.dpr,0,0);x.clearRect(0,0,S2.w,S2.h);x.drawImage(S2.off,0,0,S2.w,S2.h);
 x.lineWidth=1.8;
 S2.arcs.forEach(function(a){var n=a.pts.length,head=((t*a.sp+a.ph)%1)*(n+8),i0=Math.max(1,Math.floor(head-8)),i1=Math.min(n-1,Math.floor(head));
  for(var i=i0;i<=i1;i++){var al=1-(head-i)/8;if(al<=0)continue;x.strokeStyle="rgba(255,222,140,"+(al*.9).toFixed(2)+")";x.beginPath();x.moveTo(a.pts[i-1][0],a.pts[i-1][1]);x.lineTo(a.pts[i][0],a.pts[i][1]);x.stroke()}});
 CT.forEach(function(c,i){var p=S2.P(c.u,c.v,c.h),k=.5+.5*Math.sin(t*1.6+i);var g=x.createRadialGradient(p[0],p[1],0,p[0],p[1],9);g.addColorStop(0,"rgba(255,226,150,"+(.55+.4*k).toFixed(2)+")");g.addColorStop(1,"rgba(224,184,90,0)");x.fillStyle=g;x.beginPath();x.arc(p[0],p[1],9,0,6.283);x.fill();x.fillStyle="#fff";x.beginPath();x.arc(p[0],p[1],1.5,0,6.283);x.fill()})}
var T0=performance.now();
function loop2(ts){S2.raf=0;if(!S2.on||!S2.vis||D.hidden)return;if(ts-S2.last>=42){S2.last=ts;draw2D((ts-T0)/1000)}S2.raf=requestAnimationFrame(loop2)}
function wake2(){if(S2.raf||!S2.on||reduce||!S2.vis||D.hidden)return;S2.raf=requestAnimationFrame(loop2)}
build2D();
if(reduce){draw2D(3.1)}
var rz2;W.addEventListener("resize",function(){clearTimeout(rz2);rz2=setTimeout(function(){build2D()},200)});
var vis0=false;
if("IntersectionObserver" in W){new IntersectionObserver(function(es){S2.vis=es[0].isIntersecting;if(S2.vis){countUp();wake2();vis0=true}},{rootMargin:"100px"}).observe(stage)}else{S2.vis=true;countUp();wake2()}
D.addEventListener("visibilitychange",function(){if(!D.hidden)wake2()});

/* ===== version 3D (solo escritorio) ===== */
var big=W.matchMedia&&W.matchMedia("(min-width:900px) and (hover:hover)").matches;
var saver=navigator.connection&&navigator.connection.saveData;
function start3D(){
 if(!W.THREE)return;var T=W.THREE;
 try{
  var ren=new T.WebGLRenderer({canvas:cg,antialias:true,alpha:true});var PR=Math.min(W.devicePixelRatio||1,1.75);ren.setPixelRatio(PR);
  var scn=new T.Scene(),cam=new T.PerspectiveCamera(30,1.3,.1,30),root=new T.Group();scn.add(root);
  var dots=makeDots(.0092),nD=dots.length,pos=new Float32Array(nD*3),ph=new Float32Array(nD),sz=new Float32Array(nD);
  dots.forEach(function(d,i){pos[i*3]=d[0];pos[i*3+1]=0;pos[i*3+2]=-d[1];ph[i]=d[2];sz[i]=d[3]});
  var g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(pos,3));g.setAttribute("aPh",new T.BufferAttribute(ph,1));g.setAttribute("aS",new T.BufferAttribute(sz,1));
  var rip=[];for(var i=0;i<6;i++)rip.push(new T.Vector3(0,0,-100));
  var U={uTime:{value:0},uPR:{value:PR},uRip:{value:rip}};
  var dm=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:"attribute float aPh;attribute float aS;uniform float uTime;uniform float uPR;uniform vec3 uRip[6];varying float vB;void main(){vec3 p=position;float b=.17+.13*sin(uTime*.9+aPh*6.283)+aS*.10;for(int i=0;i<6;i++){float age=uTime-uRip[i].z;if(age>0.&&age<3.6){float d=distance(p.xz,uRip[i].xy);float e=(d-age*.5)/.06;b+=exp(-e*e)*(1.-age/3.6)*.55;}}vB=b;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uPR*(1.5+aS*.7+b*2.2)*(3.1/-mv.z);gl_Position=projectionMatrix*mv;}",
   fragmentShader:"varying float vB;void main(){vec2 c=gl_PointCoord-.5;float d=length(c);if(d>.5)discard;float a=smoothstep(.5,.1,d)*clamp(vB,0.,1.);vec3 col=mix(vec3(.82,.88,1.),vec3(1.,.82,.42),clamp((vB-.55)*1.6,0.,1.));gl_FragColor=vec4(col,a);}"});
  root.add(new T.Points(g,dm));
  /* contorno */
  RG.forEach(function(ring){var a=new Float32Array(ring.length*3);ring.forEach(function(p,i){a[i*3]=p[0];a[i*3+1]=0;a[i*3+2]=-p[1]});var gg=new T.BufferGeometry();gg.setAttribute("position",new T.BufferAttribute(a,3));root.add(new T.LineLoop(gg,new T.LineBasicMaterial({color:0xE0B85A,transparent:true,opacity:.5,depthWrite:false})))});
  /* sprite */
  var cv=D.createElement("canvas");cv.width=cv.height=64;var cx=cv.getContext("2d"),gr=cx.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,"rgba(255,255,255,1)");gr.addColorStop(.3,"rgba(255,255,255,.8)");gr.addColorStop(1,"rgba(255,255,255,0)");cx.fillStyle=gr;cx.fillRect(0,0,64,64);var tex=new T.CanvasTexture(cv);
  /* columnas */
  var NC=CT.length,cyl=new T.CylinderGeometry(1,1,1,6,1,true);cyl.translate(0,.5,0);
  var cm1=new T.MeshBasicMaterial({color:0xFFD98A,transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}),cm2=new T.MeshBasicMaterial({color:0xE0B85A,transparent:true,opacity:.16,blending:T.AdditiveBlending,depthWrite:false});
  var im1=new T.InstancedMesh(cyl,cm1,NC),im2=new T.InstancedMesh(cyl,cm2,NC);root.add(im1);root.add(im2);
  var topA=new Float32Array(NC*3),baseA=new Float32Array(NC*3);
  var tg=new T.BufferGeometry();tg.setAttribute("position",new T.BufferAttribute(topA,3));var tp=new T.Points(tg,new T.PointsMaterial({color:0xFFE9A8,size:.07,map:tex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,sizeAttenuation:true}));root.add(tp);
  CT.forEach(function(c,i){baseA[i*3]=c.u;baseA[i*3+1]=.002;baseA[i*3+2]=-c.v});
  var bg=new T.BufferGeometry();bg.setAttribute("position",new T.BufferAttribute(baseA,3));root.add(new T.Points(bg,new T.PointsMaterial({color:0xE0B85A,size:.09,map:tex,transparent:true,opacity:.7,depthWrite:false,blending:T.AdditiveBlending,sizeAttenuation:true})));
  var m4=new T.Matrix4(),q=new T.Quaternion(),v3=new T.Vector3(),s3=new T.Vector3();
  /* arcos animados */
  var N=44,ap=[],au=[],aph=[],asp=[];
  ARCS.forEach(function(a,k){var pts=arcPts(a[0],a[1],N),p0=((k*.137)%1),sp=.07+(k%5)*.012;for(var i=0;i<N;i++){var A=pts[i],B=pts[i+1];ap.push(A[0],A[2],-A[1],B[0],B[2],-B[1]);au.push(i/N,(i+1)/N);aph.push(p0,p0);asp.push(sp,sp)}});
  var ag=new T.BufferGeometry();ag.setAttribute("position",new T.BufferAttribute(new Float32Array(ap),3));ag.setAttribute("aU",new T.BufferAttribute(new Float32Array(au),1));ag.setAttribute("aPh",new T.BufferAttribute(new Float32Array(aph),1));ag.setAttribute("aSp",new T.BufferAttribute(new Float32Array(asp),1));
  var am=new T.ShaderMaterial({uniforms:{uTime:U.uTime},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:"attribute float aU;attribute float aPh;attribute float aSp;uniform float uTime;varying float vA;void main(){float head=fract(uTime*aSp+aPh)*1.25;float d=head-aU;float tr=(d>0.&&d<.4)?1.-d/.4:0.;vA=.12+tr*.95;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
   fragmentShader:"varying float vA;void main(){gl_FragColor=vec4(1.,.85,.45,vA);}"});
  root.add(new T.LineSegments(ag,am));
  /* camara */
  var yaw=.0,cyaw=0,celev=0,tyaw=0,telev=0,asp0=1.3;
  function placeCam(){var e=.80+celev,d=3.0/(Math.tan(.2618)*asp0)*.33;d=Math.max(d,2.2);cam.position.set(0,Math.sin(e)*d,Math.cos(e)*d);cam.lookAt(0,.06,.02)}
  function size(){var r=stage.getBoundingClientRect(),w=Math.max(2,r.width),h=Math.max(2,r.height);ren.setSize(w,h,false);asp0=w/h;cam.aspect=asp0;cam.updateProjectionMatrix();placeCam()}
  size();W.addEventListener("resize",size);
  var rc=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,1,0),0),hit=new T.Vector3(),ndc=new T.Vector2(),ri=0,lastR=0;
  function addRip(x,z,t){rip[ri].set(x,z,t);ri=(ri+1)%6}
  stage.addEventListener("pointermove",function(e){var r=stage.getBoundingClientRect();var nx=(e.clientX-r.left)/r.width*2-1,ny=(e.clientY-r.top)/r.height*2-1;tyaw=nx*.30;telev=-ny*.07;var now=performance.now();if(now-lastR>380){lastR=now;ndc.set(nx,-ny);rc.setFromCamera(ndc,cam);root.updateMatrixWorld();if(rc.ray.intersectPlane(pl,hit)){root.worldToLocal(hit);addRip(hit.x,hit.z,U.uTime.value)}}});
  stage.addEventListener("pointerleave",function(){tyaw=0;telev=0});
  var vis=true,run=false,t00=performance.now(),nextR=0;
  var io3=new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!run)loop()},{rootMargin:"80px"});io3.observe(stage);
  function loop(){run=false;if(!vis||D.hidden)return;run=true;
   var t=(performance.now()-t00)/1000;U.uTime.value=t;
   cyaw+=(tyaw-cyaw)*.05;celev+=(telev-celev)*.05;root.rotation.y=-.34+cyaw+Math.sin(t*.12)*.05;placeCam();
   if(t>nextR){nextR=t+.9;var c=CT[(Math.random()*NC)|0];addRip(c.u,-c.v,t)}
   for(var i=0;i<NC;i++){var c=CT[i],gw=Math.min(1,Math.max(0,(t-.3-i*.06)/1.3));gw=1-Math.pow(1-gw,3);var hh=c.h*gw*(1+.07*Math.sin(t*1.6+i));
    v3.set(c.u,0,-c.v);s3.set(.0045,Math.max(.0001,hh),.0045);m4.compose(v3,q,s3);im1.setMatrixAt(i,m4);s3.set(.014,Math.max(.0001,hh),.014);m4.compose(v3,q,s3);im2.setMatrixAt(i,m4);topA[i*3]=c.u;topA[i*3+1]=hh;topA[i*3+2]=-c.v}
   im1.instanceMatrix.needsUpdate=true;im2.instanceMatrix.needsUpdate=true;tg.attributes.position.needsUpdate=true;
   ren.render(scn,cam);requestAnimationFrame(loop)}
  D.addEventListener("visibilitychange",function(){if(!D.hidden&&!run)loop()});
  S2.on=false;cg.classList.add("px-on");c2.style.transition="opacity 1s";c2.style.opacity=0;loop();
 }catch(err){S2.on=true}
}
if(big&&!reduce&&!saver){var go=function(){setTimeout(function(){var s=D.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js";s.onload=start3D;D.head.appendChild(s)},300)};if(D.readyState==="complete")go();else W.addEventListener("load",go)}

})();
