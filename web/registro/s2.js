
(function(){
var D=document,W=window,R=D.getElementById("px-root");var reduce=W.matchMedia&&W.matchMedia("(prefers-reduced-motion: reduce)").matches;function $(i){return D.getElementById(i)}function qa(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))}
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



/* registro: pasos, validacion visible y avance */
(function(){
var f=D.querySelector("form.jetpack-contact-form__form");if(!f)return;
function fld(s){return f.querySelector('[name$="-'+s+'"]')}
function wrap(el){return el?el.closest(".grunion-field-wrap"):null}
var G={1:["quineres"],2:["nombre","empresaonegocio","girooactividad","personasdadasdealtaenelimss"],3:["correoelectrnico","estado","ciudad044municipiooalcalda"],4:["autorizoaprimeriseacontactarmeporcorreo044llamada044smsowhatsappsobrelaafiliacin-puedodarmedebajacuandoquiera","heledoyaceptoelavisodeprivacidad","heledoyaceptolostrminosycondiciones","aceptoqueesteregistrofuncionacomocartadeintencinnovinculanteparaafiliarmealaredprimerise044sincostoysinexclusividad","declaroquelosdatosqueproporcionosonverdaderos"]};
var HEAD={2:"Tu empresa o negocio",3:"Cómo te contactamos",4:"Confirma y envía"};
var FIRST={2:"nombre",3:"correoelectrnico",4:"autorizoaprimeriseacontactarmeporcorreo044llamada044smsowhatsappsobrelaafiliacin-puedodarmedebajacuandoquiera"};
Object.keys(HEAD).forEach(function(n){var w=wrap(fld(FIRST[n]));if(!w)return;var h=D.createElement("p");h.className="px-grp";h.setAttribute("aria-hidden","true");h.innerHTML="<i>"+n+"</i>"+HEAD[n];w.parentNode.insertBefore(h,w)});
var mailRx=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function state(w,k){var el=k==="quineres"?f.querySelector('input[type=radio]:checked'):fld(k);var req=k==="quineres"?true:(el&&(el.required||el.getAttribute("aria-required")==="true"));var v=k==="quineres"?(el?"x":""):(el.type==="checkbox"?(el.checked?"x":""):String(el.value||"").trim());
 var ok=true,msg="";if(req&&!v){ok=false;msg=(el&&el.type==="checkbox")?"Marca esta casilla para continuar.":(k==="quineres"?"Elige una opción.":"Completa este dato.")}
 else if(v&&el.type==="email"&&!mailRx.test(v)){ok=false;msg="Escribe un correo válido, por ejemplo nombre@empresa.com."}
 else if(v&&el.type==="tel"){var d=v.replace(/\D/g,"");if(d.length<10){ok=false;msg="Escribe 10 dígitos, con lada."}}
 return {ok:ok,msg:msg,has:!!v,req:!!req}}
function paint(k,show){var el=k==="quineres"?f.querySelector('input[type=radio]'):fld(k);var w=wrap(el);if(!w)return true;var s=state(w,k);
 var m=w.querySelector(".px-vmsg");if(!m){m=D.createElement("p");m.className="px-vmsg";m.setAttribute("role","status");w.appendChild(m)}
 w.classList.toggle("px-ok",s.ok&&s.has&&show);w.classList.toggle("px-bad",!s.ok&&show);m.textContent=(!s.ok&&show)?s.msg:"";return s.ok}
var all=[];Object.keys(G).forEach(function(n){G[n].forEach(function(k){all.push([n,k])})});
var touched={};
function reqKeys(n){return G[n].filter(function(k){if(k==="quineres")return true;var e=fld(k);return e&&(e.required||e.getAttribute("aria-required")==="true")})}
function groupDone(n){return reqKeys(n).every(function(k){var el=k==="quineres"?f.querySelector('input[type=radio]'):fld(k);return state(wrap(el),k).ok&&(k==="quineres"?!!f.querySelector('input[type=radio]:checked'):true)&&(function(){var e=k==="quineres"?1:fld(k);return k==="quineres"||(e.type==="checkbox"?e.checked:String(e.value||"").trim().length>0)})()})}
var sum=null,focusN=0,sts=qa(".px-st"),line=$("px-steps4"),bar=$("px-regbar"),cnt=$("px-count");
function update(){var done=0,first=0;for(var n=1;n<=4;n++){if(groupDone(n))done++;else if(!first)first=n}
 var now=focusN&&!groupDone(focusN)?focusN:first;
 sts.forEach(function(el,i){var n=i+1,d=groupDone(n);el.classList.toggle("px-done",d);el.classList.toggle("px-now",!d&&n===now)});
 var tot=0,ok=0;all.forEach(function(p){var k=p[1];var el=k==="quineres"?f.querySelector('input[type=radio]'):fld(k);if(!el)return;if(k==="quineres"||el.required||el.getAttribute("aria-required")==="true"){tot++;var st=state(wrap(el),k);if(st.ok&&st.has)ok++}});
 if(bar)bar.style.transform="scaleX("+(tot?ok/tot:0)+")";
 if(line)line.style.setProperty("--fill",String(Math.min(done,3)/3));
 if(typeof sum!=="undefined"&&sum&&tot&&ok===tot)sum.classList.remove("px-show");
 if(cnt)cnt.innerHTML="<b>"+ok+"</b> de "+tot+" datos obligatorios listos"}
function keyOf(el){var n=el.getAttribute("name")||"";var m=n.match(/^g\d+-(.*)$/);return m?m[1]:""}
function groupOf(k){for(var n in G){if(G[n].indexOf(k)>-1)return +n}return 0}
f.addEventListener("input",function(e){var k=keyOf(e.target);if(!k)return;paint(k,touched[k]||false);if(touched[k])paint(k,true);update()});
f.addEventListener("change",function(e){var k=keyOf(e.target);if(!k)return;touched[k]=true;paint(k,true);update()});
f.addEventListener("focusout",function(e){var k=keyOf(e.target);if(!k)return;touched[k]=true;paint(k,true);update();focusN=0;setTimeout(update,0)});
f.addEventListener("focusin",function(e){var k=keyOf(e.target);focusN=k?groupOf(k):0;update()});
sum=D.createElement("p");sum.className="px-vsum";sum.id="px-vsum";sum.setAttribute("role","alert");var bw=f.querySelector(".wp-block-jetpack-button");if(bw)bw.parentNode.insertBefore(sum,bw);
D.addEventListener("submit",function(e){if(e.target!==f)return;var bad=[],firstEl=null;all.forEach(function(p){var k=p[1];var el=k==="quineres"?f.querySelector('input[type=radio]'):fld(k);if(!el)return;touched[k]=true;var ok=paint(k,true);if(!ok){bad.push(k);if(!firstEl)firstEl=el}});
 update();if(bad.length){sum.textContent="Faltan "+bad.length+(bad.length===1?" dato obligatorio":" datos obligatorios")+". Revisa lo marcado en rojo.";sum.classList.remove("px-show");void sum.offsetWidth;sum.classList.add("px-show");if(firstEl&&firstEl.scrollIntoView)firstEl.scrollIntoView({behavior:reduce?"auto":"smooth",block:"center"})}else{sum.classList.remove("px-show")}},true);
update();
})();

})();
