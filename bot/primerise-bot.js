/* PRIME RISE · Asistente del sitio (gratuito, sin IA ni servicios de pago).
   Respuestas aprobadas, captura con consentimiento -> Zoho CRM (Web-to-Lead) y paso a WhatsApp. */
(function () {
  if (window.__prBot) { return; }
  window.__prBot = true;

  var WA_NUM = "529613213015";
  var WA_TXT = "961 321 3015";
  var PRIV = "https://primerise.com.mx/aviso-de-privacidad/";
  var Z = {
    a: "https://crm.zoho.com/crm/WebToLeadForm",
    k1: "ed85de89572021e79e35d5f658aebec9f159d7cc6057378c74cc1f41e8eb9275",
    k2: "fcb95ef32caad4c27aa3a9bfe1f401637bb816ff60468db0f6d6be5cba114c1130a82c6ebc077cbb6b47fb7d2f0f1838",
    t: "TGVhZHM=",
    r: "https://primerise.com.mx/?enviado=1#contacto"
  };

  var css = [
    ".prb{font-family:Manrope,system-ui,sans-serif}.prb *{box-sizing:border-box}",
    ".prb-btn{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:max(18px,env(safe-area-inset-bottom,0px));z-index:9990;display:flex;align-items:center;gap:10px;padding:10px 18px 10px 10px;border-radius:999px;border:1px solid rgba(224,184,90,.6);background:linear-gradient(150deg,#13305c,#0E2547);color:#fff;font:800 15px Manrope,sans-serif;cursor:pointer;box-shadow:0 14px 34px rgba(8,22,48,.45)}",
    ".prb-btn i{width:38px;height:38px;border-radius:50%;background:#E0B85A;display:grid;place-items:center;flex:0 0 auto}",
    ".prb-btn i svg{width:20px;height:20px;stroke:#0E2547;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}",
    ".prb-btn:hover{border-color:#E0B85A}",
    ".prb-pan{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:calc(max(18px,env(safe-area-inset-bottom,0px)) + 70px);z-index:9991;width:390px;max-width:calc(100vw - 36px);height:min(640px,calc(100vh - 120px));display:flex;flex-direction:column;border-radius:24px;overflow:hidden;background:linear-gradient(170deg,#13305c,#0a1c37);border:1px solid rgba(224,184,90,.45);box-shadow:0 30px 70px rgba(8,22,48,.55);color:#fff}",
    ".prb-pan[hidden]{display:none!important}",
    ".prb-hd{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid rgba(255,255,255,.12)}",
    ".prb-av{width:40px;height:40px;border-radius:12px;background:#E0B85A;display:grid;place-items:center;flex:0 0 auto}",
    ".prb-av svg{width:22px;height:22px;stroke:#0E2547;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}",
    ".prb-hd b{display:block;font-size:16px;font-weight:800}.prb-hd small{display:block;font-size:12.5px;color:#9FE3B5}",
    ".prb-hd small:before{content:'';display:inline-block;width:7px;height:7px;border-radius:50%;background:#3DDC84;margin-right:6px;vertical-align:1px}",
    ".prb-x,.prb-rs{width:34px;height:34px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:transparent;color:#fff;font-size:18px;line-height:1;cursor:pointer}",
    ".prb-x{margin-left:6px}.prb-rs{margin-left:auto;font-size:15px}",
    ".prb-body{flex:1;overflow-y:auto;padding:14px 14px 6px;min-height:0;scroll-behavior:smooth}",
    ".prb-m{max-width:88%;border-radius:16px 16px 16px 4px;padding:11px 13px;font-size:14.5px;line-height:1.55;margin:0 0 10px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);color:#E6EBF3;animation:prbIn .25s ease}",
    ".prb-m a{color:#E0B85A;font-weight:800}",
    ".prb-u{margin-left:auto;background:#E0B85A;color:#0E2547;border:0;border-radius:16px 16px 4px 16px;font-weight:700}",
    ".prb-row{display:flex}",
    ".prb-ty{display:inline-flex;gap:4px;padding:12px 14px}.prb-ty i{width:7px;height:7px;border-radius:50%;background:#C5CAD3;opacity:.4;animation:prbDot 1s infinite}.prb-ty i:nth-child(2){animation-delay:.2s}.prb-ty i:nth-child(3){animation-delay:.4s}",
    ".prb-ch{display:flex;flex-wrap:wrap;gap:7px;margin:2px 0 12px}",
    ".prb-c{padding:9px 13px;border-radius:999px;border:1px solid rgba(224,184,90,.55);background:rgba(255,255,255,.04);color:#fff;font:700 13.5px Manrope,sans-serif;cursor:pointer;text-align:left}",
    ".prb-c:hover{background:rgba(224,184,90,.16);border-color:#E0B85A}",
    ".prb-c{text-decoration:none}.prb-c.wa{background:#25D366;border-color:#25D366;color:#053b1d}",
    ".prb-c.gold{background:#E0B85A;border-color:#E0B85A;color:#0E2547}",
    ".prb-in[hidden]{display:none!important}.prb-in{display:flex;gap:8px;padding:10px 12px;border-top:1px solid rgba(255,255,255,.1)}",
    ".prb-in input{flex:1;min-width:0;background:#06142d;color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:999px;padding:11px 14px;font:500 14.5px Manrope,sans-serif;outline:none}",
    ".prb-in input:focus{border-color:#E0B85A}",
    ".prb-in button{width:44px;height:44px;border-radius:50%;border:0;background:#E0B85A;cursor:pointer;display:grid;place-items:center;flex:0 0 auto}",
    ".prb-in button svg{width:20px;height:20px;fill:#0E2547}",
    ".prb-ft{padding:6px 14px 10px;font-size:11px;line-height:1.45;color:#8E9BB2}",
    ".prb-ft a{color:#C5CAD3}",
    "@keyframes prbIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}",
    "@keyframes prbDot{0%,100%{opacity:.3}50%{opacity:1}}",
    "@media (max-width:520px){.prb-btn span{display:none}.prb-btn{padding:8px}.prb-pan{right:10px;left:10px;width:auto;max-width:none;bottom:calc(max(10px,env(safe-area-inset-bottom,0px)) + 66px);height:calc(100vh - 100px)}}",
    "@media (prefers-reduced-motion:reduce){.prb-m{animation:none}.prb-body{scroll-behavior:auto}}"
  ].join("\n");

  var A_PRIV = "<a href='" + PRIV + "' target='_blank' rel='noopener'>aviso de privacidad</a>";
  var TEMAS = [
    { id: "gen", t: "Sobre PRIME RISE", qs: [
      ["¿Qué es PRIME RISE?", "Es una red de afiliación. Las empresas afiliadas dan a su equipo una prestación: el trabajador adquiere lo que su casa necesita con comercios afiliados de su zona, al precio de contado, y lo cubre en partes por retención vía nómina, siempre con su autorización."],
      ["¿Qué ofrecen exactamente?", "Afiliaciones. Afiliamos a empresas, comercios y despachos de servicios a nuestra red de prestaciones para el trabajador. PRIME RISE no te pide dinero para afiliarte."],
      ["¿Afiliarse tiene costo?", "No. La afiliación de empresas, comercios y despachos de servicios no tiene costo."],
      ["¿Quiénes pueden afiliarse?", "Empresas formales que quieren dar una prestación a su equipo, comercios que quieren nuevos clientes y despachos que dan servicios a empresas (contabilidad, nómina, recursos humanos, reclutamiento, sistemas y cumplimiento)."],
      ["¿En qué ciudades están?", "Arrancamos en la Ciudad de México y su área metropolitana."],
      ["¿Cómo empiezo?", "Toca «Quiero afiliarme» aquí mismo, llena el formulario «Afíliate» de la página o escríbenos por WhatsApp al " + WA_TXT + ". Te contactamos en un máximo de dos días hábiles."],
      ["¿Tengo que ir a sus oficinas?", "No. Vamos a tu oficina o lo platicamos por videollamada, como te acomode. La firma es digital, desde el celular."],
      ["¿Qué es una prestación?", "Es un beneficio que la empresa da a su personal además del sueldo. Con PRIME RISE, la prestación es que el trabajador pueda adquirir bienes para su casa con comercios afiliados y cubrirlos en partes, con su autorización."],
      ["¿Cuál es su horario?", "Lunes a viernes de 9:00 a 18:00 y sábados de 9:00 a 14:00. Fuera de horario puedes dejar tus datos aquí y te contactamos el siguiente día hábil."],
      ["¿Cómo hablo con una persona?", "Escríbenos por WhatsApp al " + WA_TXT + " o a contacto@primerise.com.mx. Con gusto te atendemos."]
    ]},
    { id: "emp", t: "Para empresas", qs: [
      ["¿Le cuesta algo a mi empresa?", "No. Afiliar a tu empresa no tiene costo."],
      ["¿Mi empresa queda como aval?", "No. Tu empresa no es aval ni responde por lo que adquiera cada trabajador. Su participación es aplicar en nómina la retención que cada trabajador autoriza."],
      ["¿Qué gana mi empresa?", "Una prestación sin costo que tu equipo valora, que ayuda a atraer y retener personal, y que no te quita tiempo: Recursos Humanos solo aplica lo que cada trabajador autoriza."],
      ["¿Qué tiene que hacer Recursos Humanos?", "Aplicar en la nómina la retención que cada trabajador autorizó y entregarla conforme al convenio. Nosotros te damos los formatos y te acompañamos en cada paso."],
      ["¿Qué requisitos pide mi empresa?", "Ser una empresa formal, con su personal dado de alta en el IMSS y nómina timbrada (CFDI). En la reunión revisamos tu caso."],
      ["¿Hay un contrato?", "Sí. Firmamos un convenio de afiliación claro, de forma digital. Tu área legal o tu contador pueden revisarlo antes de firmar."],
      ["¿Qué pasa si un trabajador deja la empresa?", "Tu empresa no es aval. Solo aplica retenciones mientras el trabajador está en nómina; si sale, nos avisas y nosotros atendemos lo demás con él."],
      ["¿Mi empresa comparte datos del personal?", "Solo lo necesario para aplicar la retención que cada trabajador autoriza, con su consentimiento y conforme a nuestro " + A_PRIV + "."],
      ["¿Afecta mi nómina o mis impuestos?", "La retención aparece en el recibo de nómina como una deducción autorizada por el trabajador. Si tu contador tiene dudas, lo revisamos juntos en la reunión."],
      ["¿Puedo dar por terminada la afiliación?", "Sí. El convenio dice cómo hacerlo, sin complicaciones."]
    ]},
    { id: "com", t: "Para comercios", qs: [
      ["¿Qué gana mi comercio?", "Nuevos clientes: los trabajadores de las empresas afiliadas de tu zona, que te compran a tu precio de contado."],
      ["¿Cuesta afiliar mi comercio?", "No. Afiliarte no tiene costo. Las condiciones comerciales te las explicamos en persona y quedan por escrito en tu convenio."],
      ["¿Tengo que subir precios o pedir enganche?", "No. Vendes a tu precio de contado y no le pides enganche al trabajador."],
      ["¿Cuándo y cómo recibo el pago?", "Los tiempos y la forma de pago se explican en la visita y quedan por escrito en tu convenio."],
      ["¿Qué tipo de comercios buscan?", "Comercios de bienes para el hogar: línea blanca, electrónica, celulares, cómputo, muebles, colchones, motocicletas y bicicletas, entre otros."],
      ["¿Qué necesito para afiliar mi comercio?", "Ser un negocio formal que emita factura (CFDI). Te visitamos para conocer tu negocio y explicarte cómo funciona."],
      ["¿Cómo me encuentran los trabajadores?", "Te sumamos a la red de comercios afiliados que conocen los trabajadores de las empresas afiliadas cerca de ti."]
    ]},
    { id: "tra", t: "Para el trabajador", qs: [
      ["¿Cómo obtengo el beneficio?", "Tu empresa debe estar afiliada a PRIME RISE. Si todavía no lo está, pídele a Recursos Humanos que nos contacte o recomiéndala aquí mismo."],
      ["¿Qué puedo adquirir?", "Bienes para tu casa con los comercios afiliados de tu zona: línea blanca, electrónica, celulares, cómputo, muebles, colchones, motocicletas y bicicletas."],
      ["¿Cómo lo cubro?", "En partes, cada quincena, por retención vía nómina, sin filas y sin ir a pagar a ningún lado. Nada se aplica sin tu autorización, que firmas desde tu celular."],
      ["¿Cuánto me retienen?", "Lo que tú autorices. Antes de firmar ves el monto de cada retención, tus condiciones y tu tabla de pagos."],
      ["¿Me cuesta más que de contado?", "El comercio afiliado respeta su precio de contado y no te pide enganche. El beneficio tiene un costo que se te informa con claridad antes de firmar; revisa siempre tus condiciones, tu CAT y tu tabla de pagos."],
      ["¿Qué es el CAT?", "Es el Costo Anual Total: reúne en un solo número el costo total y sirve para comparar opciones. Lo ves antes de firmar, junto con tu tabla de pagos."],
      ["¿Quién otorga el beneficio?", "El beneficio para adquirir bienes lo otorga una entidad financiera, sujeto a aprobación. Las condiciones se informan antes de firmar."],
      ["¿Tengo que ir a una oficina?", "No. Todo se hace desde tu celular, incluida la firma. Solo vas al comercio afiliado por lo que elegiste."],
      ["¿Mi empresa sabrá lo que compré?", "Recursos Humanos solo recibe lo necesario para aplicar la retención que autorizaste."],
      ["¿Qué pasa si cambio de trabajo?", "Avísanos y te explicamos tus opciones para cubrir lo que quede pendiente."],
      ["Mi empresa no está afiliada, ¿qué hago?", "Recomiéndala aquí mismo con el botón «Recomendar a mi empresa» y nosotros visitamos a Recursos Humanos. Para la empresa no tiene costo."]
    ]},
    { id: "ser", t: "Para despachos", qs: [
      ["¿Qué despachos pueden afiliarse?", "Despachos y proveedores de servicios para empresas: contabilidad, nómina, recursos humanos, reclutamiento, sistemas y cumplimiento."],
      ["¿Qué gana mi despacho?", "Apareces frente a las empresas de la red PRIME RISE y puedes ofrecer a tus clientes una prestación sin costo para su equipo."],
      ["¿Cuesta afiliar mi despacho?", "No. La afiliación no tiene costo."],
      ["¿Puedo recomendar a mis clientes?", "Sí. Si tus clientes son PyMEs formales, puedes presentarnos y te acompañamos en la reunión."]
    ]},
    { id: "seg", t: "Seguridad y datos", qs: [
      ["¿Piden depósitos o anticipos?", "Nunca. PRIME RISE no te pide depósitos, anticipos ni contraseñas para afiliarte."],
      ["¿Cómo sé que es PRIME RISE de verdad?", "Solo te contactamos desde correos @primerise.com.mx o desde el WhatsApp " + WA_TXT + ", y nuestra página es primerise.com.mx."],
      ["¿Qué hago si me piden dinero a su nombre?", "No pagues nada. Avísanos de inmediato por WhatsApp al " + WA_TXT + " o a contacto@primerise.com.mx."],
      ["¿Cómo cuidan mis datos?", "Los usamos solo para atender tu solicitud y no los vendemos. Consulta nuestro " + A_PRIV + "."],
      ["¿Cómo pido que borren mis datos?", "Escribe a contacto@primerise.com.mx para ejercer tus derechos de acceso, rectificación, cancelación u oposición, como indica nuestro " + A_PRIV + "."],
      ["¿Dejan de escribirme si lo pido?", "Sí. Responde BAJA a cualquier mensaje nuestro y no volvemos a escribirte."],
      ["¿Es una tanda o algo parecido?", "No. PRIME RISE no recibe dinero de nadie para afiliarse ni promete ganancias. Es una red de afiliación para dar una prestación al trabajador."]
    ]}
  ];

  var PERFIL = {
    empresa: {
      etiqueta: "Empresa",
      txt: ["La afiliación de tu empresa no tiene costo y no la convierte en aval.", "Le das a tu equipo una prestación: el trabajador adquiere lo que su casa necesita con comercios afiliados de su zona, al precio de contado, y lo cubre en partes por retención vía nómina, siempre con su autorización. Recursos Humanos solo aplica lo que cada trabajador autoriza."],
      cta: "Quiero afiliar mi empresa"
    },
    comercio: {
      etiqueta: "Comercio",
      txt: ["Al afiliar tu comercio recibes nuevos clientes: los trabajadores de las empresas afiliadas de tu zona, que te compran a tu precio de contado.", "Afiliarte no tiene costo. Te visitamos y te explicamos las condiciones en persona."],
      cta: "Quiero afiliar mi comercio"
    },
    trabajador: {
      etiqueta: "Trabajador",
      txt: ["El beneficio llega a través de tu empresa: debe estar afiliada a PRIME RISE.", "Si todavía no lo está, déjanos sus datos y nosotros visitamos a Recursos Humanos. Para la empresa no tiene costo."],
      cta: "Recomendar a mi empresa"
    },
    servicios: {
      etiqueta: "Servicios",
      txt: ["Trabajamos con despachos de contabilidad, nómina, recursos humanos, reclutamiento, sistemas y cumplimiento que atienden a PyMEs.", "Al afiliarte apareces frente a las empresas de la red PRIME RISE, sin costo."],
      cta: "Quiero afiliar mi despacho"
    }
  };

  var st = { perfil: "", paso: "", d: {}, enviado: false, abierto: false };
  var root, pan, body, inp, form;

  function el(t, c, h) { var e = document.createElement(t); if (c) { e.className = c; } if (h !== undefined) { e.innerHTML = h; } return e; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  function bajar() { body.scrollTop = body.scrollHeight; }
  function waUrl(t) { return "https://wa.me/" + WA_NUM + "?text=" + encodeURIComponent(t); }

  var cola = Promise.resolve();
  function bot(html, ms) {
    cola = cola.then(function () {
      return new Promise(function (ok) {
        var ty = el("div", "prb-m prb-ty", "<i></i><i></i><i></i>");
        body.appendChild(ty); bajar();
        setTimeout(function () { ty.remove(); var m = el("div", "prb-m", html); body.appendChild(m); bajar(); ok(); }, ms === undefined ? 550 : ms);
      });
    });
    return cola;
  }
  function yo(t) { var r = el("div", "prb-row"); r.appendChild(el("div", "prb-m prb-u", esc(t))); body.appendChild(r); bajar(); }
  function chips(lista) {
    cola = cola.then(function () {
      var w = el("div", "prb-ch");
      lista.forEach(function (c) {
        var b;
        if (c.wa) { b = el("a", "prb-c wa", esc(c.t)); b.href = waUrl(c.wa); b.target = "_blank"; b.rel = "noopener"; }
        else { b = el("button", "prb-c" + (c.gold ? " gold" : ""), esc(c.t)); b.type = "button"; b.onclick = function () { w.remove(); yo(c.t); c.f(); }; }
        w.appendChild(b);
      });
      body.appendChild(w); bajar();
    });
  }
  function quitarChips() { body.querySelectorAll(".prb-ch").forEach(function (x) { x.remove(); }); }

  function inicio() {
    st.perfil = ""; st.paso = ""; st.d = {};
    bot("¡Hola! Soy el asistente de PRIME RISE. Afiliamos sin costo a empresas, comercios y despachos de servicios a nuestra red de prestaciones para el trabajador.", 400);
    bot("¿Quién eres?", 350);
    chips([
      { t: "Tengo una empresa", f: function () { perfil("empresa"); } },
      { t: "Tengo un comercio", f: function () { perfil("comercio"); } },
      { t: "Soy trabajador", f: function () { perfil("trabajador"); } },
      { t: "Tengo un despacho de servicios", f: function () { perfil("servicios"); } },
      { t: "Tengo una pregunta", f: preguntas },
      { t: "Hablar con una persona", wa: "Hola, quiero información de la afiliación a PRIME RISE." }
    ]);
  }
  function perfil(k) {
    st.perfil = k; var p = PERFIL[k];
    p.txt.forEach(function (t) { bot(t); });
    menuPerfil();
  }
  var TEMA_DE = { empresa: "emp", comercio: "com", trabajador: "tra", servicios: "ser" };
  function ctaAfiliar() { return { t: st.perfil ? PERFIL[st.perfil].cta : "Quiero afiliarme", gold: true, f: st.perfil ? consentimiento : elegirPerfilAfiliar }; }
  function menuPerfil() {
    var p = PERFIL[st.perfil];
    chips([
      { t: p.cta, gold: true, f: consentimiento },
      { t: "Ver preguntas frecuentes", f: function () { tema(TEMA_DE[st.perfil]); } },
      { t: "Hablar por WhatsApp", wa: "Hola, me interesa la afiliación a PRIME RISE (" + p.etiqueta.toLowerCase() + ")." },
      { t: "Volver al inicio", f: inicio }
    ]);
  }
  function preguntas() {
    bot("¿De qué tema es tu pregunta?", 400);
    var l = TEMAS.map(function (tm) { return { t: tm.t, f: function () { tema(tm.id); } }; });
    l.push({ t: "Volver al inicio", f: inicio });
    chips(l);
  }
  function tema(id) {
    var tm = TEMAS.filter(function (x) { return x.id === id; })[0];
    bot("Elige tu pregunta:", 350);
    var l = tm.qs.map(function (q, i) { return { t: q[0], f: function () { responder(id, i); } }; });
    l.push({ t: "Ver otros temas", f: preguntas });
    chips(l);
  }
  function responder(id, i) {
    var tm = TEMAS.filter(function (x) { return x.id === id; })[0], q = tm.qs[i];
    bot(q[1]);
    var l = [];
    if (!st.enviado) { l.push(ctaAfiliar()); }
    l.push({ t: "Otra pregunta de este tema", f: function () { tema(id); } });
    l.push({ t: "Ver otros temas", f: preguntas });
    l.push({ t: "Hablar por WhatsApp", wa: "Hola, tengo una pregunta sobre PRIME RISE: " + q[0] });
    chips(l);
  }
  function elegirPerfilAfiliar() {
    bot("¿Qué quieres afiliar?");
    chips([
      { t: "Mi empresa", f: function () { st.perfil = "empresa"; consentimiento(); } },
      { t: "Mi comercio", f: function () { st.perfil = "comercio"; consentimiento(); } },
      { t: "Mi despacho de servicios", f: function () { st.perfil = "servicios"; consentimiento(); } },
      { t: "Soy trabajador y quiero recomendar a mi empresa", f: function () { st.perfil = "trabajador"; consentimiento(); } }
    ]);
  }
  function consentimiento() {
    if (st.enviado) { bot("Ya recibimos tus datos; te contactamos muy pronto. Si quieres adelantar, escríbenos por WhatsApp."); chips([{ t: "Abrir WhatsApp", wa: "Hola, ya dejé mis datos en el asistente de primerise.com.mx." }]); return; }
    bot("Para preparar tu afiliación te pediré tu nombre, " + (st.perfil === "trabajador" ? "la empresa donde trabajas" : "tu empresa o negocio") + ", un teléfono y tu alcaldía o municipio. Los usamos solo para contactarte, conforme a nuestro <a href='" + PRIV + "' target='_blank' rel='noopener'>aviso de privacidad</a>.");
    chips([
      { t: "Acepto", gold: true, f: function () { st.d.consent = true; pedir("nombre"); } },
      { t: "Prefiero WhatsApp", wa: "Hola, quiero afiliarme a PRIME RISE (" + PERFIL[st.perfil].etiqueta.toLowerCase() + ")." }
    ]);
  }

  var PASOS = {
    nombre: { q: "¿Cuál es tu nombre?", ph: "Tu nombre" },
    empresa: { q: "", ph: "Nombre de la empresa o negocio" },
    tel: { q: "¿A qué teléfono o WhatsApp te contactamos? (10 dígitos)", ph: "Ej. 55 1234 5678" },
    correo: { q: "¿Y tu correo? Es opcional.", ph: "correo@empresa.com" },
    ciudad: { q: "¿En qué alcaldía o municipio está?", ph: "Ej. Iztapalapa" }
  };
  function pedir(p) {
    st.paso = p;
    var q = PASOS[p].q;
    if (p === "empresa") { q = st.perfil === "trabajador" ? "¿En qué empresa trabajas?" : (st.perfil === "comercio" ? "¿Cómo se llama tu comercio?" : (st.perfil === "servicios" ? "¿Cómo se llama tu despacho?" : "¿Cómo se llama tu empresa?")); }
    bot(q, 450);
    if (p === "correo") { chips([{ t: "Omitir", f: function () { st.d.correo = ""; siguiente(); } }]); }
    cola.then(function () { form.hidden = false; inp.placeholder = PASOS[p].ph; inp.type = p === "tel" ? "tel" : (p === "correo" ? "email" : "text"); inp.focus({ preventScroll: true }); });
  }
  function siguiente() {
    var orden = ["nombre", "empresa", "tel", "correo", "ciudad"];
    var i = orden.indexOf(st.paso);
    if (i > -1) { if (i < orden.length - 1) { pedir(orden[i + 1]); return; } }
    st.paso = ""; form.hidden = true; inp.type = "text";
    if (st.perfil === "empresa") {
      bot("Última: ¿cuántas personas tiene dadas de alta en el IMSS?");
      chips(["1 a 10", "11 a 50", "51 a 100", "101 a 250", "Más de 250"].map(function (r) { return { t: r, f: function () { st.d.imss = r; enviar(); } }; }));
    } else { enviar(); }
  }
  function validar(p, v) {
    if (p === "tel") { var n = v.replace(/\D/g, ""); if (n.length < 10) { return "El teléfono debe tener 10 dígitos. ¿Me lo compartes de nuevo?"; } }
    if (p === "correo") { if (v) { if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { return "Ese correo no parece completo. Escríbelo de nuevo o toca Omitir."; } } }
    if (p === "nombre" || p === "empresa" || p === "ciudad") { if (v.length < 2) { return "¿Me lo escribes completo, por favor?"; } }
    return "";
  }

  function enviar() {
    var d = st.d, p = PERFIL[st.perfil];
    var lineas = ["Perfil: " + p.etiqueta, "Origen: Asistente (chatbot) del sitio", "Aviso de privacidad: aceptado en el chat", "Fecha: " + new Date().toLocaleString("es-MX", { timeZone: "America/Mexico_City" })];
    if (d.imss) { lineas.push("Personas en el IMSS: " + d.imss); }
    if (st.perfil === "trabajador") { lineas.push("Empresa donde trabaja: " + d.empresa); }
    var campos = {
      xnQsjsdp: Z.k1, zc_gad: "", xmIwtLD: Z.k2, actionType: Z.t, returnURL: Z.r,
      "Last Name": d.nombre || "Sin nombre", "Company": d.empresa || "Sin dato", "Email": d.correo || "", "Phone": d.tel || "",
      "LEADCF1": p.etiqueta, "LEADCF4": d.ciudad || "", "LEADCF5": "Página web", "Description": lineas.join(String.fromCharCode(10)), aG9uZXlwb3Q: "", "LEADCF52": "on"
    };
    if (st.perfil === "trabajador") { campos.LEADCF7 = d.empresa; }
    try {
      var fr = document.getElementById("pr-zf");
      if (!fr) { fr = document.createElement("iframe"); fr.id = "pr-zf"; fr.name = "pr-zf"; fr.title = "crm"; fr.setAttribute("aria-hidden", "true"); fr.style.cssText = "position:absolute;width:1px;height:1px;border:0;left:-9999px;top:0"; document.body.appendChild(fr); }
      var x = document.createElement("form"); x.method = "post"; x.action = Z.a; x.target = "pr-zf"; x.acceptCharset = "UTF-8"; x.style.display = "none";
      Object.keys(campos).forEach(function (k) { var i = document.createElement("input"); i.type = "hidden"; i.name = k; i.value = campos[k]; x.appendChild(i); });
      document.body.appendChild(x); x.submit(); setTimeout(function () { if (x.parentNode) { x.parentNode.removeChild(x); } }, 4000);
    } catch (e) { }
    st.enviado = true;
    var nom = (d.nombre || "").split(" ")[0];
    bot("¡Listo" + (nom ? ", " + esc(nom) : "") + "! Recibimos tus datos y te contactamos en un máximo de dos días hábiles.");
    var resumen = "Hola, soy " + (d.nombre || "") + (d.empresa ? " (" + d.empresa + ")" : "") + ". Dejé mis datos en el asistente de primerise.com.mx; quiero afiliarme como " + p.etiqueta.toLowerCase() + ".";
    bot("Si quieres adelantar, escríbenos ahora por WhatsApp; ya va el mensaje listo.", 400);
    chips([{ t: "Abrir WhatsApp", wa: resumen }, { t: "Tengo otra pregunta", f: preguntas }]);
  }

  function alEnviar(ev) {
    ev.preventDefault();
    var v = inp.value.trim(); if (!v) { return; }
    inp.value = ""; quitarChips(); yo(v);
    if (st.paso) {
      var err = validar(st.paso, v);
      if (err) { bot(err); return; }
      st.d[st.paso] = st.paso === "tel" ? v.replace(/\D/g, "").slice(-10) : v.slice(0, 120);
      siguiente(); return;
    }
  }

  function abrir() { pan.hidden = false; btn.setAttribute("aria-expanded", "true"); if (!st.abierto) { st.abierto = true; inicio(); } }
  function cerrar() { pan.hidden = true; btn.setAttribute("aria-expanded", "false"); }
  var btn;

  function montar() {
    if (document.getElementById("prb")) { return; }
    var old = document.getElementById("pb"); if (old) { old.remove(); }
    var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
    root = el("div", "prb"); root.id = "prb";
    root.innerHTML =
      '<button class="prb-btn" type="button" aria-expanded="false" aria-controls="prb-pan"><i><svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.4M12 16.5v.01"/></svg></i><span>¿Tienes dudas?</span></button>' +
      '<div class="prb-pan" id="prb-pan" role="dialog" aria-label="Asistente PRIME RISE" hidden>' +
      '<div class="prb-hd"><div class="prb-av"><svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg></div><div><b>Asistente PRIME RISE</b><small>Responde al instante</small></div>' +
      '<button class="prb-rs" type="button" aria-label="Empezar de nuevo" title="Empezar de nuevo">↺</button><button class="prb-x" type="button" aria-label="Cerrar">×</button></div>' +
      '<div class="prb-body" id="prb-body" aria-live="polite"></div>' +
      '<form class="prb-in" autocomplete="on" hidden><input type="text" maxlength="120" placeholder="Escribe aquí" aria-label="Escribe tu respuesta"><button type="submit" aria-label="Enviar"><svg viewBox="0 0 24 24"><path d="M3 20.5 21 12 3 3.5l.01 6.6L15 12 3.01 13.9z"/></svg></button></form>' +
      '<div class="prb-ft">Respuestas informativas. Si tu duda no aparece, te atiende una persona por WhatsApp. <a href="' + PRIV + '" target="_blank" rel="noopener">Aviso de privacidad</a>.</div>' +
      '</div>';
    document.body.appendChild(root);
    btn = root.querySelector(".prb-btn"); pan = root.querySelector(".prb-pan"); body = root.querySelector(".prb-body");
    form = root.querySelector(".prb-in"); inp = form.querySelector("input");
    btn.onclick = function () { if (pan.hidden) { abrir(); } else { cerrar(); } };
    root.querySelector(".prb-x").onclick = cerrar;
    root.querySelector(".prb-rs").onclick = function () { body.innerHTML = ""; cola = Promise.resolve(); form.hidden = true; inicio(); };
    form.addEventListener("submit", alEnviar);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { if (!pan.hidden) { cerrar(); } } });
    document.querySelectorAll('a[href="#asistente"]').forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); abrir(); }); });
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", montar); } else { montar(); }
})();
