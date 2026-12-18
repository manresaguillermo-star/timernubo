/* Scripts de Nubo: se cargan desde el body de Empretienda */

/* 1. Aviso que senala el timer al abrir el carrito */
(function(){
  var css=document.createElement("style");
  css.textContent="@keyframes nuboFoco{0%,100%{box-shadow:0 0 0 0 rgba(53,152,219,0)}50%{box-shadow:0 0 0 4px rgba(53,152,219,.9),0 0 28px 6px rgba(53,152,219,.7)}}"+
  ".nubo-foco{animation:nuboFoco .9s ease-in-out 4 !important}"+
  "#nubo-aviso-timer{position:fixed;top:104px;left:50%;transform:translate(-50%,-6px);z-index:1000001;background:#3598db;color:#000;font:700 14px/1.3 Roboto,sans-serif;padding:9px 14px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.35);opacity:0;transition:opacity .3s,transform .3s;pointer-events:none;white-space:nowrap}"+
  "#nubo-aviso-timer:before{content:'';position:absolute;top:-7px;left:50%;margin-left:-7px;border:7px solid transparent;border-top:0;border-bottom-color:#3598db}"+
  "#nubo-aviso-timer.ver{opacity:1;transform:translate(-50%,0)}";
  document.head.appendChild(css);
  function yaVisto(){try{return sessionStorage.getItem("nuboAvisoTimer")==="1";}catch(e){return false;}}
  function marcar(){try{sessionStorage.setItem("nuboAvisoTimer","1");}catch(e){}}
  function mostrar(){
    if(yaVisto())return; marcar();
    var f=document.querySelector('iframe[src*="timernubo"]'); if(!f)return;
    var a=document.createElement("div"); a.id="nubo-aviso-timer";
    a.textContent="Mir\u00e1 el contador: te dice cu\u00e1ndo te llega tu pedido";
    a.style.top=(f.offsetHeight+9)+"px";
    document.body.appendChild(a);
    f.classList.remove("nubo-foco"); void f.offsetWidth; f.classList.add("nubo-foco");
    setTimeout(function(){a.classList.add("ver");},50);
    setTimeout(function(){a.classList.remove("ver");},5000);
    setTimeout(function(){a.remove();f.classList.remove("nubo-foco");},5500);
  }
  var cart=document.querySelector(".cart-sidenav");
  if(cart)cart.addEventListener("shown",mostrar);
})();

/* 2. Recuadro de la ficha de producto (envio, pago al recibir, FAQ) */
(function(){
  var DIAS=["domingo","lunes","martes","mi\u00e9rcoles","jueves","viernes","s\u00e1bado"],H=null;
  function ahoraAR(){return new Date(new Date().toLocaleString("en-US",{timeZone:"America/Argentina/Buenos_Aires"}));}
  function hhmm(d){return String(Math.floor(d)).padStart(2,"0")+":"+String(Math.round((d%1)*60)).padStart(2,"0");}
  function calcular(){
    var now=ahoraAR(),dia=now.getDay(),hora=now.getHours()+now.getMinutes()/60,suma=0,obj=dia,lim=parseFloat(H[dia]);
    if(lim===0||hora>=lim-20/60){suma=1;obj=(dia+1)%7;while(parseFloat(H[obj])===0){suma++;obj=(obj+1)%7;}}
    var corte=parseFloat(H[obj]),t=new Date(now);t.setDate(now.getDate()+suma);
    t.setHours(Math.floor(corte),Math.round((corte%1)*60),0,0);t.setMinutes(t.getMinutes()-20);
    return {ms:t-now,suma:suma,dia:DIAS[obj],desde:hhmm(corte),hasta:hhmm(corte+3),limite:hhmm(corte-20/60)};
  }
  function textoEnvio(){
    if(!H)return '<span class="nb-neg">Env\u00edo en el d\u00eda</span>';
    var r=calcular(),h=Math.floor(r.ms/36e5),m=Math.floor(r.ms%36e5/6e4),falta=(h>0?h+" h ":"")+m+" min";
    var cuando=r.suma===0?"hoy":(r.suma===1?"ma\u00f1ana":"el "+r.dia);
    var limite=r.suma===0?"antes de las "+r.limite:(r.suma===1?"antes de ma\u00f1ana "+r.limite:"antes del "+r.dia+" "+r.limite);
    return 'Lo recib\u00eds <span class="nb-neg">'+cuando+' entre '+r.desde+' y '+r.hasta+' h</span> si ped\u00eds envío '+limite+' <span class="nb-falta">(faltan '+falta+')</span>';
  }
  function pintar(){
    var form=document.getElementById("add_to_cart-form");if(!form)return;
    var d=document.getElementById("nubo-ficha-trust");
    if(!d){d=document.createElement("div");d.id="nubo-ficha-trust";
      d.innerHTML=
        '<p class="nb-envio"><i>\ud83d\ude80</i><span><span id="nb-envio-txt"></span><span class="nb-zonas">Cipolletti, Neuqu\u00e9n y F. Oro</span></span></p>'+
        '<p><i>\ud83d\udcb5</i><span><span class="nb-neg">Pod\u00e9s pagar al recibir</span> tu pedido</span></p>'+
        '<p><i>\u2753</i><span>\u00bfDudas? <a href="/#nubo-faq">Mir\u00e1 las preguntas frecuentes o contactanos</a></span></p>';
      form.parentNode.insertBefore(d,form.nextSibling);}
    var t=document.getElementById("nb-envio-txt");var nuevo=textoEnvio();if(t&&t.innerHTML!==nuevo)t.innerHTML=nuevo;
  }
  function irAlFaq(){
    if(location.hash!=="#nubo-faq")return;
    var faq=document.getElementById("nubo-faq");if(!faq)return;
    var f=document.querySelector('iframe[src*="timernubo"]');var tope=f?f.offsetHeight:0;
    window.scrollTo({top:faq.getBoundingClientRect().top+window.pageYOffset-tope-10,behavior:"smooth"});
  }
  var css=document.createElement("style");
  css.textContent="#nubo-ficha-trust{margin:14px 0 4px;padding:12px 14px;border-radius:12px;background:#f1f7fd;border:1px solid #d6e8f8;font:14px/1.4 Roboto,sans-serif;color:#1f2d3d}#nubo-ficha-trust p{display:flex;gap:9px;align-items:flex-start;margin:0;padding:4px 0}#nubo-ficha-trust i{font-style:normal;flex-shrink:0}#nubo-ficha-trust .nb-neg{font-weight:700;color:#111}#nubo-ficha-trust a{color:#2a86d1;font-weight:700;text-decoration:underline}#nubo-ficha-trust .nb-envio{background:#0b0b0b;color:#fff;margin:-4px -6px 6px;padding:10px 12px;border-radius:9px;border:1px solid #3598db}#nubo-ficha-trust .nb-envio .nb-neg{color:#5fb8f5}#nubo-ficha-trust .nb-falta{color:#25d366;font-weight:700;white-space:nowrap}#nubo-ficha-trust .nb-zonas{display:block;font-size:12px;color:#a5a5a5;margin-top:3px}";
  document.head.appendChild(css);
  pintar();
  new MutationObserver(function(){if(!document.getElementById("nubo-ficha-trust"))pintar();}).observe(document.body,{childList:true,subtree:true});
  fetch("https://manresaguillermo-star.github.io/timernubo/horarios.json?t="+Date.now()).then(function(r){return r.json();}).then(function(j){H=j;pintar();setInterval(pintar,30000);});
  if(document.readyState==="complete")setTimeout(irAlFaq,400);else window.addEventListener("load",function(){setTimeout(irAlFaq,400);});
})();

/* 3. Horario de entrega en el checkout, arriba de las opciones de "Envíos en el día" */
(function(){
  var DIAS=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],H=null;
  function ahoraAR(){return new Date(new Date().toLocaleString("en-US",{timeZone:"America/Argentina/Buenos_Aires"}));}
  function hhmm(d){return String(Math.floor(d)).padStart(2,"0")+":"+String(Math.round((d%1)*60)).padStart(2,"0");}
  function calcular(){
    var now=ahoraAR(),dia=now.getDay(),hora=now.getHours()+now.getMinutes()/60,suma=0,obj=dia,lim=parseFloat(H[dia]);
    if(lim===0||hora>=lim-20/60){suma=1;obj=(dia+1)%7;while(parseFloat(H[obj])===0){suma++;obj=(obj+1)%7;}}
    var corte=parseFloat(H[obj]);
    return {suma:suma,dia:DIAS[obj],desde:hhmm(corte),hasta:hhmm(corte+3),limite:hhmm(corte-20/60)};
  }
  function texto(){
    var r=calcular(),cuando=r.suma===0?"hoy":(r.suma===1?"mañana":"el "+r.dia);
    var antes=r.suma===0?"si confirmás antes de las "+r.limite:"(pedidos hasta "+(r.suma===1?"mañana":"el "+r.dia)+" "+r.limite+")";
    return '🚀 Lo recibís <span class="nb-neg">'+cuando+' entre '+r.desde+' y '+r.hasta+' h</span> '+antes+'<span class="nb-sub">Después de confirmar te escribimos por WhatsApp para coordinar.</span>';
  }
  function pintarCheckout(){
    if(!H)return;
    /* Lista completa abierta: el recuadro va arriba de "Envios en el dia" */
    var ancla=document.querySelector(".checkout__shipment-result-list--other");
    /* Lista plegada despues de elegir: va arriba de la opcion elegida, si es un envio en el dia */
    if(!ancla){
      var r=document.querySelector("input.shipment_option_radio:checked"),li=r&&r.closest("li");
      if(li&&li.querySelector('img[src*="custom-shipment-icon"]'))ancla=r.closest(".checkout__shipment-result-list");
    }
    var el=document.getElementById("nubo-checkout-envio");
    if(!ancla){if(el)el.remove();return;}
    if(!el||el.nextElementSibling!==ancla){if(el)el.remove();el=document.createElement("div");el.id="nubo-checkout-envio";ancla.parentNode.insertBefore(el,ancla);}
    var n=texto();if(el.innerHTML!==n)el.innerHTML=n;
  }
  if(location.pathname.indexOf("/checkout")!==0)return;
  var css=document.createElement("style");
  css.textContent="#nubo-checkout-envio{margin:6px 0 10px;padding:10px 12px;border-radius:10px;background:#0b0b0b;color:#fff;border:1px solid #3598db;font:14px/1.4 Roboto,sans-serif}#nubo-checkout-envio .nb-neg{color:#5fb8f5;font-weight:700}#nubo-checkout-envio .nb-sub{display:block;font-size:12px;color:#a5a5a5;margin-top:4px}";
  document.head.appendChild(css);
  fetch("https://manresaguillermo-star.github.io/timernubo/horarios.json?t="+Date.now()).then(function(r){return r.json();}).then(function(j){
    H=j;pintarCheckout();setInterval(pintarCheckout,30000);
    new MutationObserver(pintarCheckout).observe(document.body,{childList:true,subtree:true});
  });
})();
