
(function(){
var Z={a:"https://crm.zoho.com/crm/WebToLeadForm",k1:"ed85de89572021e79e35d5f658aebec9f159d7cc6057378c74cc1f41e8eb9275",k2:"fcb95ef32caad4c27aa3a9bfe1f401637bb816ff60468db0f6d6be5cba114c1130a82c6ebc077cbb6b47fb7d2f0f1838",t:"TGVhZHM=",r:"https://primerise.com.mx/?enviado=1#contacto"};
function val(f,s){var e=f.querySelector('[name$="-'+s+'"]');if(!e){return ""}return String(e.value||"").trim()}
function perfil(f){var r=f.querySelector('input[type=radio]:checked');if(!r){return ""}var lb=r.labels?r.labels[0]:null;var l=String(lb?lb.innerText:r.value).toLowerCase();if(l.indexOf("trabajador")>-1){return "Trabajador"}if(l.indexOf("comercio")>-1){return "Comercio"}if(l.indexOf("servicio")>-1){return "Servicios"}if(l.indexOf("empresa")>-1){return "Empresa"}return ""}
function send(f){
 var hp=f.querySelector('[name=ak_hp_textarea]');if(hp){if(String(hp.value||"").length>0){return}}
 var fr=document.getElementById("pr-zf");if(!fr){fr=document.createElement("iframe");fr.id="pr-zf";fr.name="pr-zf";fr.title="crm";fr.setAttribute("aria-hidden","true");fr.style.cssText="position:absolute;width:1px;height:1px;border:0;left:-9999px;top:0";document.body.appendChild(fr)}
 var p=perfil(f),emp=val(f,"empresaonegocio"),ciu=val(f,"ciudad044municipiooalcalda"),edo=val(f,"estado"),msg=val(f,"mensajeopcional");
 var rfc=val(f,"rfcdelaempresaonegocioopcional").toUpperCase(),pue=val(f,"tupuesto"),gir=val(f,"girooactividad"),imss=val(f,"personasdadasdealtaenelimss"),ant=val(f,"aosdeoperacin"),nom=val(f,"periodicidaddelanmina");
 var mi=f.querySelector('[name$="-meinteresaconoceryevaluarprimeriseparamiempresaonegocio-esteregistronomeobligaanada"]');var int=false;if(mi){if(mi.checked){int=true}}
 var av=f.querySelector('[name$="-heledoyaceptoelavisodeprivacidad"]');var ok=false;if(av){if(av.checked){ok=true}}
 var ca=f.querySelector('[name*="-autorizoaprimeriseacontactarme"]');var con=false;if(ca){if(ca.checked){con=true}}
 var lineas=["Perfil: "+(p||"Sin dato")];if(p==="Trabajador"){lineas.push("Empresa donde trabaja: "+emp)}lineas.push("RFC: "+(rfc||"Sin dato"));lineas.push("Puesto: "+(pue||"Sin dato"));lineas.push("Giro: "+(gir||"Sin dato"));lineas.push("Personas en el IMSS: "+(imss||"Sin dato"));lineas.push("Años de operación: "+(ant||"Sin dato"));lineas.push("Periodicidad de nómina: "+(nom||"Sin dato"));lineas.push("Manifestó interés sin compromiso: "+(int?"sí":"no"));lineas.push("Alcaldía o municipio: "+ciu);lineas.push("Estado: "+edo);lineas.push("Origen: Página web");lineas.push("Aviso de privacidad: "+(ok?"aceptado":"no marcado"));lineas.push("Autoriza contacto por correo, llamada, SMS o WhatsApp: "+(con?"sí":"no"));lineas.push("Fecha: "+new Date().toLocaleString("es-MX",{timeZone:"America/Mexico_City"}));if(msg){lineas.push("");lineas.push("Mensaje: "+msg)}
 var __dm=((val(f,"correoelectrnico")||"").toLowerCase().split("@")[1]||"");var __tp=" gmail.com googlemail.com hotmail.com hotmail.es outlook.com outlook.es live.com live.com.mx msn.com yahoo.com yahoo.com.mx yahoo.es ymail.com icloud.com me.com mac.com aol.com protonmail.com proton.me gmx.com gmx.es zoho.com prodigy.net.mx terra.com.mx mail.com ".indexOf(" "+__dm+" ")>-1?"Personal (gratuito)":"Empresarial: PRIORIDAD";lineas.unshift("Tipo de correo: "+__tp);var d={xnQsjsdp:Z.k1,zc_gad:"",xmIwtLD:Z.k2,actionType:Z.t,returnURL:Z.r,"Last Name":val(f,"nombre")||"Sin nombre","Company":emp||"Sin dato","Email":val(f,"correoelectrnico"),"Phone":val(f,"telfonoowhatsapp"),"LEADCF1":p,"LEADCF4":ciu+(edo?", "+edo:""),"LEADCF5":"Página web","Description":lineas.join(String.fromCharCode(10)),aG9uZXlwb3Q:""};
 if(p==="Trabajador"){d.LEADCF7=emp}
 var x=document.createElement("form");x.method="post";x.action=Z.a;x.target="pr-zf";x.acceptCharset="UTF-8";x.style.display="none";
 Object.keys(d).forEach(function(k){var i=document.createElement("input");i.type="hidden";i.name=k;i.value=d[k];x.appendChild(i)});
 if(ok){var c=document.createElement("input");c.type="hidden";c.name="LEADCF52";c.value="on";x.appendChild(c)}
 document.body.appendChild(x);x.submit();setTimeout(function(){if(x.parentNode){x.parentNode.removeChild(x)}},3000);
}
function nz(s){return String(s||"").normalize("NFD").replace(new RegExp("["+String.fromCharCode(768)+"-"+String.fromCharCode(879)+"]","g"),"").toLowerCase().trim()}
var GK="";
var ISO={AGU:"Aguascalientes",BCN:"Baja California",BCS:"Baja California Sur",CAM:"Campeche",CHP:"Chiapas",CHH:"Chihuahua",COA:"Coahuila",COL:"Colima",CMX:"Ciudad de México",DIF:"Ciudad de México",DUR:"Durango",GUA:"Guanajuato",GRO:"Guerrero",HID:"Hidalgo",JAL:"Jalisco",MEX:"Estado de México",MIC:"Michoacán",MOR:"Morelos",NAY:"Nayarit",NLE:"Nuevo León",OAX:"Oaxaca",PUE:"Puebla",QUE:"Querétaro",ROO:"Quintana Roo",SLP:"San Luis Potosí",SIN:"Sinaloa",SON:"Sonora",TAB:"Tabasco",TAM:"Tamaulipas",TLA:"Tlaxcala",VER:"Veracruz",YUC:"Yucatán",ZAC:"Zacatecas"};
function geo(){
 var f=document.querySelector("form.jetpack-contact-form__form");if(!f){return}
 var se=f.querySelector('[name$="-estado"]');var ci=f.querySelector('[name$="-ciudad044municipiooalcalda"]');if(!se){return}if(!ci){return}
 if(!("geolocation" in navigator)){return}if(document.getElementById("pr-geo")){return}
 var w=document.createElement("div");w.id="pr-geo";w.style.cssText="grid-column:1/-1;flex-basis:100%;width:100%;margin:-6px 0 14px;font:600 13px Manrope,sans-serif;color:#0E2547";
 var bt=document.createElement("button");bt.type="button";bt.textContent="Usar mi ubicación";bt.style.cssText="background:transparent;color:#0E2547;border:1px solid #C9962F;border-radius:6px;padding:5px 10px;font:700 11.5px Manrope,sans-serif;cursor:pointer";
 var st=document.createElement("span");st.style.cssText="display:block;margin-top:4px;font-weight:500;font-size:11.5px;color:#4A5568";st.textContent="Llena estado y ciudad en automático. Te pediremos permiso; la ubicación solo se usa para eso.";
 w.appendChild(bt);w.appendChild(st);
 var cont=ci.closest(".grunion-field-wrap")||ci.parentNode;cont.parentNode.insertBefore(w,cont.nextSibling);
 var sw=se.closest(".grunion-field-wrap")||se;function alin(){w.style.paddingLeft="0px";var d=Math.round(sw.getBoundingClientRect().left-w.getBoundingClientRect().left);w.style.paddingLeft=(d>0?d:0)+"px"}alin();window.addEventListener("resize",alin);
 function poner(code,nombre,cty){
  var meta=ISO[String(code||"").replace("MX-","")]||"";var sub=nz(meta||nombre);if(sub==="mexico"){sub="estado de mexico"}
  var best=null,bl=0;Array.prototype.forEach.call(se.options,function(o){var n=nz(o.value||o.text);if(n.length>0){if(sub.indexOf(n)>-1){if(n.length>bl){best=o;bl=n.length}}}});
  if(!best){return false}
  se.value=best.value;se.dispatchEvent(new Event("change",{bubbles:true}));
  if(cty){if(!ci.value){ci.value=cty;ci.dispatchEvent(new Event("input",{bubbles:true}))}}
  st.textContent="Listo: "+best.text+(cty?", "+cty:"")+". Revisa que sea correcto.";return true;
 }
 function falla(){st.textContent="No pudimos identificar tu ubicación; elige estado y ciudad a mano."}
 bt.addEventListener("click",function(){
  st.textContent="Buscando tu ubicación…";
  navigator.geolocation.getCurrentPosition(function(pos){
   var la=pos.coords.latitude,lo=pos.coords.longitude;
   function osm(){fetch("https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&accept-language=es&lat="+la+"&lon="+lo).then(function(r){return r.json()}).then(function(j){var a=j.address||{};var c=a.city||a.town||a.municipality||a.county||a.village||"";if(!poner(a["ISO3166-2-lvl4"],a.state,c)){falla()}}).catch(falla)}
   function bdc(){fetch("https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=es&latitude="+la+"&longitude="+lo).then(function(r){return r.json()}).then(function(j){if(!poner(j.principalSubdivisionCode,j.principalSubdivision,j.city||j.locality||"")){osm()}}).catch(osm)}
   if(!GK){bdc();return}
   fetch("https://maps.googleapis.com/maps/api/geocode/json?language=es&latlng="+la+","+lo+"&key="+GK).then(function(r){return r.json()}).then(function(j){var edo="",cty="";(j.results||[]).forEach(function(res){(res.address_components||[]).forEach(function(c){var ty=c.types||[];if(ty.indexOf("administrative_area_level_1")>-1){if(!edo){edo=c.long_name}}if(ty.indexOf("locality")>-1){if(!cty){cty=c.long_name}}})});if(!poner("",edo,cty)){bdc()}}).catch(bdc);
  },function(){st.textContent="Sin permiso de ubicación; llena los campos a mano."},{enableHighAccuracy:false,timeout:12000,maximumAge:600000});
 });
}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",geo)}else{geo()}
document.addEventListener("submit",function(e){var f=e.target;if(!f){return}if(!f.classList){return}if(!f.classList.contains("jetpack-contact-form__form")){return}if(typeof f.checkValidity==="function"){if(!f.checkValidity()){return}}if(f.__pz){return}f.__pz=1;try{send(f)}catch(err){}setTimeout(function(){f.__pz=0},8000)},true);
})();
