/* VSV Consult kavand · tigeraft. No cookies, no tracking, no form data stored. */
(function(){
"use strict";
var EN=window.VSV_EN||{};
var EMAIL="info@vsvconsult.ee";
var doc=document.documentElement;
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var lang="et";

/* ---------- language ---------- */
var etText=new Map(),etAttr=new Map();
var TITLE_ET=document.title,TITLE_EN=doc.getAttribute("data-title-en")||TITLE_ET;
function attrsOf(el){return el.getAttributeNames().filter(function(n){return n.indexOf("data-ia-")===0})}
function setLang(l,save){
 lang=l==="en"?"en":"et";
 $$("[data-i]").forEach(function(el){
  if(!etText.has(el))etText.set(el,el.innerHTML);
  var en=EN[el.getAttribute("data-i")];
  el.innerHTML=lang==="en"&&en!=null?en:etText.get(el);
 });
 $$("body *").forEach(function(el){
  attrsOf(el).forEach(function(n){
   var a=n.slice(8),k=el.getAttribute(n),key=n+"|"+k;
   if(!etAttr.has(el))etAttr.set(el,{});
   var m=etAttr.get(el);if(!(a in m))m[a]=el.getAttribute(a);
   el.setAttribute(a,lang==="en"&&EN[k]!=null?EN[k]:m[a]);
  });
 });
 doc.lang=lang;
 document.title=lang==="en"?TITLE_EN:TITLE_ET;
 $$(".lang button").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-l")===lang))});
 $$("[data-mail]").forEach(function(a){a.href="mailto:"+EMAIL+"?subject="+encodeURIComponent(lang==="en"?"Enquiry":"Päring")});
 if(save){try{localStorage.setItem("vsv-lang",lang)}catch(e){}}
 if(typeof pick==="function"&&$("#picker"))pick();
 if(slider)slider.label();
}
var stored=null;
try{stored=localStorage.getItem("vsv-lang")}catch(e){}
var qp=new URLSearchParams(location.search);
if(qp.get("lang")==="en"||qp.get("lang")==="et")stored=qp.get("lang");
$$(".lang button").forEach(function(b){b.addEventListener("click",function(){setLang(b.getAttribute("data-l"),true)})});

/* ---------- mobile menu ---------- */
var mb=$(".menu-btn"),dr=$(".drawer");
function closeMenu(focus){if(!dr)return;dr.classList.remove("open");mb.setAttribute("aria-expanded","false");document.body.style.overflow="";if(focus)mb.focus()}
if(mb&&dr){
 mb.addEventListener("click",function(){var o=!dr.classList.contains("open");dr.classList.toggle("open",o);mb.setAttribute("aria-expanded",String(o));document.body.style.overflow=o?"hidden":""});
 dr.addEventListener("click",function(e){if(e.target.closest("a"))closeMenu(false)});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&dr.classList.contains("open"))closeMenu(true)});
 window.addEventListener("resize",function(){if(innerWidth>1080&&dr.classList.contains("open"))closeMenu(false)});
}

/* ---------- hero slideshow ---------- */
var slider=null;
(function(){
 var hero=$(".hero");if(!hero)return;
 var slides=$$(".slide",hero),bars=$$(".bars button",hero),cnt=$(".count",hero),pb=$(".ctrl-btn.pp",hero);
 if(slides.length<2)return;
 var DUR=6000,i=0,timer=null,hover=false;
 var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 var playing=!reduce;
 hero.style.setProperty("--dur",DUR+"ms");
 function load(n){var img=$("img",slides[n]);if(img&&img.dataset.srcset){img.srcset=img.dataset.srcset;img.removeAttribute("data-srcset");img.src=img.dataset.src;img.removeAttribute("data-src")}}
 function pad(n){return (n<10?"0":"")+n}
 function label(){
  cnt.textContent=pad(i+1)+" / "+pad(slides.length);
  bars.forEach(function(b,k){b.setAttribute("aria-label",(lang==="en"?"Photo ":"Foto ")+(k+1));b.classList.toggle("on",k===i);b.setAttribute("aria-current",k===i?"true":"false")});
  if(pb)pb.setAttribute("aria-label",playing?(lang==="en"?"Pause slideshow":"Peata slaidiesitus"):(lang==="en"?"Play slideshow":"Käivita slaidiesitus"));
 }
 function show(n){
  i=(n+slides.length)%slides.length;load(i);load((i+1)%slides.length);
  slides.forEach(function(s,k){s.classList.toggle("on",k===i);s.setAttribute("aria-hidden",k===i?"false":"true");$$("a",s).forEach(function(a){a.tabIndex=k===i?0:-1})});
  bars.forEach(function(b){var s=b.querySelector("span");if(s){s.style.animation="none";void s.offsetWidth;s.style.animation=""}});
  label();restart();
 }
 function restart(){clearTimeout(timer);if(playing&&!hover)timer=setTimeout(function(){show(i+1)},DUR)}
 function setPlay(p){playing=p;hero.classList.toggle("play",p&&!hover);label();restart()}
 bars.forEach(function(b,k){b.addEventListener("click",function(){show(k)})});
 var pv=$(".ctrl-btn.prev",hero),nx=$(".ctrl-btn.next",hero);
 if(pv)pv.addEventListener("click",function(){show(i-1)});
 if(nx)nx.addEventListener("click",function(){show(i+1)});
 if(pb)pb.addEventListener("click",function(){setPlay(!playing)});
 hero.addEventListener("mouseenter",function(){hover=true;hero.classList.remove("play");clearTimeout(timer)});
 hero.addEventListener("mouseleave",function(){hover=false;hero.classList.toggle("play",playing);show(i)});
 document.addEventListener("visibilitychange",function(){if(document.hidden)clearTimeout(timer);else restart()});
 slider={label:label};
 hero.classList.toggle("play",playing);
 show(0);
})();

/* ---------- permit picker (ehitusseadustik lisa 1 ja lisa 2, redaktsioon 17.06.2026) ---------- */
var BUILD={
 elamu:{s1:{uus:"ei",kuni33:"ei",yle33:"ei",tehno:"ei",lammut:"ei"},
        s2:{uus:"TP",kuni33:"T",yle33:"TP",tehno:"T",lammut:"TP"},
        s3:{uus:"L",kuni33:"TP",yle33:"L",tehno:"TP",lammut:"TP"},
        s4:{uus:"L",kuni33:"TP",yle33:"L",tehno:"TP",lammut:"TP"}},
 muu:  {s1:{uus:"ei",kuni33:"ei",yle33:"ei",tehno:"ei",lammut:"ei"},
        s2:{uus:"TP",kuni33:"TP",yle33:"TP",tehno:"TP",lammut:"TP"},
        s3:{uus:"L",kuni33:"TP",yle33:"L",tehno:"TP",lammut:"L"},
        s4:{uus:"L",kuni33:"L",yle33:"L",tehno:"TP",lammut:"L"}}};
var USE={
 elamu:{s1:{uus:"ei",kuni33:"ei",yle33:"ei",tehno:"ei"},s2:{uus:"KT",kuni33:"KT",yle33:"KT",tehno:"KT"},s3:{uus:"KT",kuni33:"KT",yle33:"KT",tehno:"KT"},s4:{uus:"KT",kuni33:"KT",yle33:"KT",tehno:"KT"}},
 muu:  {s1:{uus:"ei",kuni33:"ei",yle33:"ei",tehno:"ei"},s2:{uus:"KT",kuni33:"KT",yle33:"KT",tehno:"KT"},s3:{uus:"KL",kuni33:"KTP",yle33:"KL",tehno:"KTP"},s4:{uus:"KL",kuni33:"KL",yle33:"KL",tehno:"KTP"}}};
var WORD={
 et:{ei:"Ei ole vaja",T:"Ehitusteatis",TP:"Ehitusteatis ja ehitusprojekt",L:"Ehitusluba",KT:"Kasutusteatis",KTP:"Kasutusteatis ja ehitusprojekt",KL:"Kasutusluba",
     line:function(a,b,c,d,e){return "Hoone: "+a+"\nPlaan: "+b+"\nSuurus: "+c+"\nTööriista vastus: "+d+"; pärast tööd: "+e+"\n\nMinu küsimus: "}},
 en:{ei:"Not required",T:"Building notice",TP:"Building notice and building design",L:"Building permit",KT:"Notice of use",KTP:"Notice of use and building design",KL:"Permit of use",
     line:function(a,b,c,d,e){return "Building: "+a+"\nPlan: "+b+"\nSize: "+c+"\nTool's answer: "+d+"; after the work: "+e+"\n\nMy question: "}}};
var pick=null;
(function(){
 var f=$("#picker");if(!f)return;
 var val=function(n){return $("input[name="+n+"]:checked",f).value};
 var lbl=function(n){return $("input[name="+n+"]:checked",f).nextElementSibling.textContent.trim()};
 pick=function(){
  var t=val("tyyp")==="muu"?"muu":"elamu",w=val("too"),s=val("suurus"),W=WORD[lang];
  var b=BUILD[t][s][w],u=w==="lammut"?"ei":USE[t][s][w];
  var rb=$("#r-build"),ru=$("#r-use");
  rb.textContent=W[b];ru.textContent=W[u];
  rb.classList.toggle("none",b==="ei");ru.classList.toggle("none",u==="ei");
  return {b:W[b],u:W[u]};
 };
 $$("input",f).forEach(function(i){i.addEventListener("change",pick)});
 var ask=$("#ask");
 if(ask)ask.addEventListener("click",function(){
  var r=pick(),W=WORD[lang];
  var info=W.line(lbl("tyyp"),lbl("too"),lbl("suurus"),r.b,r.u);
  ask.href=ask.getAttribute("href").split("?")[0].split("#")[0]+"?teema=luba&info="+encodeURIComponent(info)+(lang==="en"?"&lang=en":"")+"#vorm";
 });
 pick();
})();

/* ---------- contact form (opens the visitor's email app) ---------- */
(function(){
 var form=$("#vorm");if(!form)return;
 var T={
  et:{err:"Palun täitke nimi, kontakt ja sõnum.",subj:"Päring",lName:"Nimi",lCon:"Kontakt",lAdr:"Hoone aadress",lNeed:"Vajan",lType:"Hoone",lProj:"Ehitusprojekt olemas",lMsg:"Sõnum",
      sent:"Teie e-posti programm peaks nüüd avanema. Kiri läheb teele alles siis, kui vajutate seal „Saada“. Kui midagi ei avanenud, kopeerige tekst ja saatke see aadressile "+EMAIL+".",copy:"Kopeeri tekst",copied:"Kopeeritud"},
  en:{err:"Please fill in your name, contact details and message.",subj:"Enquiry",lName:"Name",lCon:"Contact",lAdr:"Address of the building",lNeed:"I need",lType:"Building",lProj:"Building design exists",lMsg:"Message",
      sent:"Your email app should open now. The email is only sent when you press Send there. If nothing opened, copy the text and send it to "+EMAIL+".",copy:"Copy text",copied:"Copied"}};
 var q=new URLSearchParams(location.search);
 var teema=q.get("teema"),info=q.get("info");
 if(teema){var r=$("input[name=vajadus][value="+teema+"]",form);if(r)r.checked=true}
 if(info){var ta=form.elements.sonum;if(ta&&!ta.value)ta.value=info}
 function checked(n){var c=$("input[name="+n+"]:checked",form);return c?c.nextElementSibling.textContent.trim():""}
 form.addEventListener("submit",function(e){
  e.preventDefault();
  var W=T[lang],v=function(n){return (form.elements[n].value||"").trim()},err=$("#f-err");
  if(!v("nimi")||!v("kontakt")||!v("sonum")){err.hidden=false;err.textContent=W.err;(!v("nimi")?form.elements.nimi:!v("kontakt")?form.elements.kontakt:form.elements.sonum).focus();return}
  err.hidden=true;
  var need=checked("vajadus"),sel=form.elements.hoone,type=sel.value?sel.options[sel.selectedIndex].text:"",proj=checked("projekt");
  var lines=[W.lName+": "+v("nimi"),W.lCon+": "+v("kontakt")];
  if(v("aadress"))lines.push(W.lAdr+": "+v("aadress"));
  if(need)lines.push(W.lNeed+": "+need);
  if(type)lines.push(W.lType+": "+type);
  if(proj)lines.push(W.lProj+": "+proj);
  lines.push("",W.lMsg+":",v("sonum"));
  var subj=W.subj+(need?": "+need:""),body=lines.join("\n");
  var m=$("#msg");m.hidden=false;m.innerHTML="";
  var p=document.createElement("p");p.textContent=W.sent;
  var t=document.createElement("textarea");t.readOnly=true;t.value=subj+"\n\n"+body;t.setAttribute("aria-label",W.lMsg);
  var cb=document.createElement("button");cb.type="button";cb.className="btn line sm";cb.textContent=W.copy;
  cb.addEventListener("click",function(){try{navigator.clipboard.writeText(t.value).then(function(){cb.textContent=W.copied},function(){t.select()})}catch(_){t.select()}});
  m.appendChild(p);m.appendChild(t);m.appendChild(cb);
  location.href="mailto:"+EMAIL+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
 });
})();

setLang(stored||"et",false);
})();
