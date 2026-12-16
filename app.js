const $=id=>document.getElementById(id);
const eur=n=>n.toLocaleString("it-IT",{style:"currency",currency:"EUR"});
const num=(n,d=2)=>n.toLocaleString("it-IT",{maximumFractionDigits:d});
/* quantità con il punto delle migliaia (5.000) */
const qn=n=>Math.round(+n||0).toLocaleString("it-IT",{useGrouping:"always"});
const DEF={mats:[
{n:"Vinile adesivo wrap",t:"p",w:137,l:50,p:180},{n:"Vinile monomerico",t:"p",w:137,l:50,p:90},
{n:"Laminato lucido",t:"l",w:137,l:50,p:110},{n:"Laminato opaco",t:"l",w:137,l:50,p:115}],
s:{inkCost:0.14,inkM2:12,whCost:0.14,whM2:20,whSlow:2,whSet:10,colP:0,colW:152,edge:1,head:10,pPrice:22000,pYears:5,pHours:1200,pSpeed:12,pRun:0.5,cPrice:4500,cYears:5,cHours:1200,cMin:3,cMinFull:6,cutPcs:4,ocCost:0.14,ocM2:10,leadBase:1,workH:6,lamWait:0,extHandle:1,kPrice:3500,kYears:5,kHours:1200,kSpeed:20,labor:20,setup:15,setupX:5,finish:5,pres:25,over:0,margin:30,minimum:0,bollo:2,appRate:35,hBase:0.5,cx2:1.7,cx3:2.6,washBase:0.15,washMin:0.5,strip:0.4,finishH:0.1,consum:1.5,kmCost:0.5,dis1:2,dis2:5,appMargin:0,kwhPrice:0.3,pKw:1.5,cKw:0.1,kKw:0.5,heatKw:2,maxW:160,maxLen:25,gfxRate:30,rng:15,comm:1500,cciaa:53,assic:500,tel:400,soft:600,mkt:600,util:600,afft:0,form:300,altroF:300,bHours:1000,rev:35000,taxOn:1,coeff:67,impos:5,inpsPct:24,inpsFloor:18808,inpsRid:35,signMount:12,signCut:5,signH:0.4,signAcc:4}};
const GROUPS=[
["Inchiostro e rotolo",[["inkCost","Costo inchiostro (€/ml · 0,14 = cartuccia da 1 litro a 140 €)"],["inkM2","Consumo (ml/m²)"],["ocCost","Overcoat: costo (€/ml · 0,14 = 1 litro a 140 €)"],["ocM2","Overcoat: consumo (ml/m²)"],["edge","Margine laterale (cm per lato)"],["head","Sfrido testa+coda (cm)"],["maxW","Larghezza massima stampa (cm)"],["maxLen","Lunghezza massima per stampa (m)"]]],
["Inchiostro bianco (trasparenti e colorati)",[["whCost","Costo inchiostro bianco (€/ml · 0,14 = 1 litro a 140 €)"],["whM2","Consumo di bianco (ml/m²)"],["whSlow","Stampa più lenta (quante volte)"],["whSet","Preparazione e pulizia del bianco (min)"]]],
["Wrap in tinta unita",[["colP","Pellicola colorata: prezzo (€ al metro, 0 = come la pellicola wrap)"],["colW","Pellicola colorata: larghezza rotolo (cm)"]]],
["Stampante",[["pPrice","Prezzo (€)"],["pYears","Anni ammortamento"],["pHours","Ore lavoro/anno"],["pSpeed","Velocità reale (m²/h)"],["pRun","Manutenzione e usura (€/h)"],["pKw","Potenza in stampa (kW)"]]],
["Plotter da taglio",[["cPrice","Prezzo (€)"],["cYears","Anni ammortamento"],["cHours","Ore lavoro/anno"],["cMin","Mezzotaglio: tempo (min/m²)"],["cMinFull","Taglio passante: tempo (min/m²)"],["cutPcs","Taglio passante: separazione pezzi (secondi/pezzo)"],["cKw","Potenza plotter (kW)"]]],
["Calandra",[["kPrice","Prezzo (€)"],["kYears","Anni ammortamento"],["kHours","Ore lavoro/anno"],["kSpeed","Velocità (m²/h)"],["kKw","Potenza calandra (kW)"]]],
["Manodopera e ricavo",[["labor","Costo orario (€/h)"],["setup","Preparazione (min)"],["setupX","Ogni stampa o rotolo in più, nei lavori lunghi (min)"],["finish","Rifinitura (min/m²)"],["pres","Presenza operatore (%)"],["over","Costi fissi per lavoro (€)"],["margin","Ricarico stampa (%)"],["minimum","Importo minimo (€)"],["bollo","Marca da bollo addebitata (€)"]]],
["Applicazione (posa)",[["appRate","Tariffa oraria posa (€/h)"],["hBase","Posa base (h/m²)"],["cx2","Fattore complessità media"],["cx3","Fattore complessità alta"],["washBase","Lavaggio e preparazione (h/m²)"],["washMin","Lavaggio minimo (h)"],["strip","Rimozione vecchia pellicola (h/m²)"],["finishH","Rifiniture e post-riscaldamento (h/m²)"],["dis1","Smontaggio parziale (h)"],["dis2","Smontaggio completo (h)"],["consum","Consumabili posa (€/m²)"],["kmCost","Costo trasferta (€/km)"],["appMargin","Ricarico sulla posa (%)"]]],
["Energia e riscaldamento",[["kwhPrice","Costo corrente (€/kWh)"],["heatKw","Riscaldamento durante la posa (kWh per ora)"]]],
["Grafica e stime",[["gfxRate","Tariffa grafica (€/h)"],["rng","Variazione stima senza file (± %)"]]],
["Costi annui dell’attività (€/anno)",[["comm","Commercialista"],["cciaa","Diritto camerale"],["assic","Assicurazioni (RC, attrezzature)"],["tel","Telefono e internet"],["soft","Software e licenze"],["mkt","Sito, pubblicità e social"],["util","Utenze fisse del locale"],["afft","Affitto del locale"],["form","Formazione e aggiornamento"],["altroF","Altro e imprevisti"],["bHours","Ore fatturabili all’anno"]]],
["Tasse e contributi (forfettario)",[["rev","Fatturato annuo previsto (€)"],["taxOn","Includi le tasse nel prezzo (1 sì, 0 no)"],["coeff","Coefficiente di redditività (%)"],["impos","Imposta sostitutiva (%)"],["inpsPct","Aliquota INPS (%)"],["inpsFloor","Reddito minimale INPS (€)"],["inpsRid","Riduzione INPS forfettari (%)"]]],
["Tempi di lavorazione e consegna",[["leadBase","Giorni prima di iniziare (coda lavori)"],["workH","Ore di laboratorio al giorno"],["lamWait","Attesa prima della laminazione (giorni)"],["extHandle","Biglietti: giorni per ricevere e rispedire"]]],
["Cartellonistica",[["signMount","Accoppiatura su pannello (min/m²)"],["signCut","Taglio pannello (min/pezzo)"],["signH","Installazione (h/pezzo)"],["signAcc","Accessori e fissaggi (€/pezzo)"]]]];
let D;try{D=JSON.parse(localStorage.getItem("prev_v1"))}catch(e){D=null}
if(!D||!D.mats||!D.s)D=JSON.parse(JSON.stringify(DEF));
/* stesso codice per il programma per PC e per il sito (link): IS_PC = dentro WRAPPO installato */
const IS_PC=location.port==="47823"||!!window.pywebview;
const PFDEF={intest:"",piva:"",banca:"",iban:"",note:"",url:"http://127.0.0.1:47824/ricevi"};
D.s=Object.assign({},DEF.s,D.s);shipInit(D);lstInit(D);D.pf=Object.assign({},PFDEF,D.pf);
if(!D.mats.some(m=>m.t==="r"))D.mats.push({n:"Forex 3 mm (lastra)",t:"r",w:153,l:3.05,p:48},{n:"Dibond 3 mm (lastra)",t:"r",w:150,l:3.05,p:90},{n:"Forex 5 mm (lastra)",t:"r",w:153,l:3.05,p:70});
const save=()=>{try{localStorage.setItem("prev_v1",JSON.stringify(D))}catch(e){}};
/* prezzo vero delle cartucce (l'utente, 2026-12-16: 140 € al litro): corregge una volta sola i valori di partenza, non quelli cambiati a mano */
if(!D.ink140){if(D.s.inkCost===0.16)D.s.inkCost=0.14;if(D.s.whCost===0.25)D.s.whCost=0.14;D.ink140=1;save()}if(!D.oc140){if(D.s.ocCost===0.2)D.s.ocCost=0.14;D.oc140=1;save()}
let img=null,aspect=null,hasFile=false;

function tab(n){[1,2,3,4,5,6,7].forEach(i=>{$("p"+i).classList.toggle("hide",i!==n);$("t"+i).classList.toggle("on",i===n)});document.body.classList.toggle("pf",n===6);if(n===1)calc();if(n===3)buildSettings();if(n===4)renderArchive();if(n===5)shipCalc();if(n===7&&window.lstShow)lstShow()}
[1,2,3,4,5,6,7].forEach(i=>$("t"+i).onclick=()=>tab(i));

function buildSettings(){const g=$("set");g.innerHTML="";
GROUPS.forEach(gr=>{const c=document.createElement("div");c.className="card";c.innerHTML="<h2>"+gr[0]+"</h2>";
const w=document.createElement("div");w.className="grid";w.style.gridTemplateColumns="1fr 1fr";
gr[1].forEach(f=>{const l=document.createElement("label");l.textContent=f[1];const i=document.createElement("input");i.type="number";i.step="any";i.value=D.s[f[0]];i.oninput=()=>{D.s[f[0]]=parseFloat(i.value)||0;save();renderAnn()};l.appendChild(i);w.appendChild(l)});
c.appendChild(w);g.appendChild(c)});if(window.buildShipSettings)buildShipSettings();if(window.buildPacklinkSettings)buildPacklinkSettings();if(window.buildCompSettings)buildCompSettings();if(window.buildLinkSettings)buildLinkSettings();if(window.buildSyncSettings)buildSyncSettings()}

function buildMats(){const t=$("mt");
t.innerHTML="<tr><th>Nome</th><th>Tipo</th><th>Largh. (cm)</th><th>Lungh. (m)</th><th>Prezzo (€)</th><th class='r'>€/m</th><th class='r'>€/m²</th><th></th></tr>";
D.mats.forEach((m,i)=>{const r=document.createElement("tr");
const inp=(k,ty,w)=>{const c=document.createElement("td");const x=document.createElement("input");x.type=ty;if(ty==="number")x.step="any";x.value=m[k];x.style.minWidth=w;x.oninput=()=>{m[k]=ty==="number"?(parseFloat(x.value)||0):x.value;save();upd()};c.appendChild(x);return c};
r.appendChild(inp("n","text","150px"));
const c=document.createElement("td");const s=document.createElement("select");s.innerHTML="<option value='p'>Stampa</option><option value='l'>Laminato</option><option value='r'>Pannello rigido</option>";s.value=m.t;s.onchange=()=>{m.t=s.value;save();fillSel()};c.appendChild(s);r.appendChild(c);
r.appendChild(inp("w","number","80px"));r.appendChild(inp("l","number","80px"));r.appendChild(inp("p","number","90px"));
const a=document.createElement("td"),b=document.createElement("td");a.className=b.className="r";r.appendChild(a);r.appendChild(b);
const d=document.createElement("td");const x=document.createElement("button");x.className="btn";x.textContent="✕";x.onclick=()=>{D.mats.splice(i,1);save();buildMats()};d.appendChild(x);r.appendChild(d);
function upd(){const lm=m.l?m.p/m.l:0;a.textContent=eur(lm);b.textContent=m.w?eur(lm/(m.w/100)):"–"}
upd();t.appendChild(r)});fillSel()}
$("addm").onclick=()=>{D.mats.push({n:"Nuovo materiale",t:"p",w:137,l:50,p:100});save();buildMats()};
function fillSel(){const a=$("mat"),b=$("lam"),c=$("sup"),pa=a.value,pb=b.value,pc=c.value;a.innerHTML="";c.innerHTML="";b.innerHTML="<option value=''>Nessuno</option>";
D.mats.forEach((m,i)=>{const o=document.createElement("option");o.value=i;o.textContent=m.n;(m.t==="p"?a:m.t==="l"?b:c).appendChild(o)});
if(pa)a.value=pa;if(pb)b.value=pb;if(pc)c.value=pc;if(!a.value&&a.options.length)a.selectedIndex=0;if(!c.value&&c.options.length)c.selectedIndex=0}

/* lettura automatica misure dal file */
const toCm=v=>{if(!v||/%/.test(v))return null;const m=v.match(/([\d.]+)\s*([a-z]*)/i);if(!m)return null;const k={mm:.1,cm:1,in:2.54,pt:2.54/72,pc:2.54/6,px:2.54/96,"":2.54/96}[m[2].toLowerCase()];return k?+m[1]*k:null};
/* Legge un PDF: {w,h} in cm della prima pagina, numero pagine, anteprima PNG (dataURL). */
async function readPdf(buf){
  const L=window.pdfjsLib;
  /* riserva: vecchio metodo testuale, se PDF.js non è disponibile o il file è danneggiato */
  const legacy=()=>{const t=new TextDecoder("latin1").decode(buf),re=/\/(TrimBox|CropBox|MediaBox)\s*\[\s*(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s*\]/g,fd={};let mm;
    while((mm=re.exec(t)))if(!fd[mm[1]])fd[mm[1]]=mm;const b=fd.TrimBox||fd.CropBox||fd.MediaBox;
    return b?{w:Math.abs(b[4]-b[2])*2.54/72,h:Math.abs(b[5]-b[3])*2.54/72,pages:1,url:null}:null};
  if(!L)return legacy();
  try{
    L.GlobalWorkerOptions.workerSrc="lib/pdf.worker.min.js";
    const doc=await L.getDocument({data:new Uint8Array(buf.slice(0)),isEvalSupported:false}).promise;
    const page=await doc.getPage(1),uu=page.userUnit||1,vp=page.getViewport({scale:1});
    let w=vp.width*uu*2.54/72,h=vp.height*uu*2.54/72,trim=false;
    /* TrimBox (formato finito senza abbondanza), se dichiarato e coerente con la pagina */
    try{const t=new TextDecoder("latin1").decode(buf),m=/\/TrimBox\s*\[\s*(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s*\]/.exec(t);
      if(m&&doc.numPages===1){let tw=Math.abs(m[3]-m[1])*uu*2.54/72,th=Math.abs(m[4]-m[2])*uu*2.54/72;if(vp.rotation%180)[tw,th]=[th,tw];
        if(tw<=w+0.01&&th<=h+0.01&&tw>w*0.8&&th>h*0.8&&(tw<w-0.01||th<h-0.01)){w=tw;h=th;trim=true}}}catch(e){}
    let url=null;
    try{const sc=Math.min(4,1400/Math.max(vp.width,vp.height)),v2=page.getViewport({scale:sc}),c=document.createElement("canvas");
      c.width=Math.max(1,Math.round(v2.width));c.height=Math.max(1,Math.round(v2.height));const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);
      await page.render({canvasContext:x,viewport:v2}).promise;url=c.toDataURL("image/png")}catch(e){}
    const pages=doc.numPages;try{doc.destroy()}catch(e){}
    return {w,h,pages,url,trim};
  }catch(e){return legacy()}
}
window.readPdf=readPdf;
/* miniatura JPEG piccola della grafica (per i riquadri del preventivo e il PDF): {url,w,h,b64} */
function makeThumb(im){try{const M=160,s=Math.min(1,M/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.max(1,Math.round(im.naturalWidth*s)),h=Math.max(1,Math.round(im.naturalHeight*s));
  const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);
  const url=c.toDataURL("image/jpeg",0.78);return {url,w,h,b64:url.split(",")[1]}}catch(e){return null}}

async function loadFile(f){
if(!f)return;
const buf=await f.arrayBuffer(),dv=new DataView(buf),nm=f.name.toLowerCase();
const pdf=nm.endsWith(".pdf")||f.type==="application/pdf",svg=nm.endsWith(".svg")||f.type==="image/svg+xml";
let cm=null,how="",warn=false,url=null;img=null;
if(pdf){
/* PDF.js (web/lib): misura vera della prima pagina (anche PDF compressi, ruotati, UserUnit) e anteprima della grafica */
const r=await readPdf(buf);
if(r){cm={w:r.w,h:r.h};how="Misura letta dal PDF"+(r.trim?" (al vivo, senza abbondanza)":"")+(r.pages>1?" · "+r.pages+" pagine, uso la prima":"");warn=r.pages>1;
  if(r.url){url=r.url;img=await new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=r.url})}}
}else{
url=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(f)});
const im=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=url});
if(im)img=im;
if(svg){const d=new DOMParser().parseFromString(new TextDecoder().decode(buf),"image/svg+xml").documentElement;
let w=toCm(d.getAttribute("width")),h=toCm(d.getAttribute("height"));
if(!(w&&h)){const vb=(d.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number);if(vb.length===4&&vb[2]&&vb[3]){w=vb[2]*2.54/96;h=vb[3]*2.54/96}}
if(w&&h){cm={w,h};how="Misura letta dall’SVG"}
}else if(im){
const pw=im.naturalWidth,ph=im.naturalHeight;let dpi=null;
if(dv.getUint32(0)===0x89504E47){let p=8;while(p<buf.byteLength-12){const len=dv.getUint32(p),ty=String.fromCharCode(dv.getUint8(p+4),dv.getUint8(p+5),dv.getUint8(p+6),dv.getUint8(p+7));
if(ty==="pHYs"){if(dv.getUint8(p+16)===1)dpi=dv.getUint32(p+8)*0.0254;break}if(ty==="IDAT")break;p+=12+len}}
else if(dv.getUint16(0)===0xFFD8&&dv.getUint16(2)===0xFFE0&&dv.getUint32(6)===0x4A464946){const u=dv.getUint8(13),x=dv.getUint16(14);if(u===1)dpi=x;else if(u===2)dpi=x*2.54}
if(dpi&&dpi>1){cm={w:pw/dpi*2.54,h:ph/dpi*2.54};how="Misura letta dal file ("+num(dpi,0)+" dpi)"}
else{const d=+$("dpi").value||72;cm={w:pw/d*2.54,h:ph/d*2.54};how="Il file non contiene i dpi: misura calcolata a "+d+" dpi, controllala";warn=true}}}
hasFile=true;$("fname").textContent=f.name;$("fileX").classList.remove("hide");
const th=$("thumb");th.textContent=img?"":(pdf?"PDF":"?");th.style.backgroundImage=img?"url("+url+")":"none";
window.FILETHUMB=img?makeThumb(img):null;
if(cm){const w=Math.round(cm.w*10)/10,h=Math.round(cm.h*10)/10;$("W").value=w;$("H").value=h;aspect=cm.w/cm.h;
$("detect").innerHTML="<span class='chip "+(warn?"warn":"ok")+"'>"+how+": "+num(w,1)+" × "+num(h,1)+" cm</span>"}
else{aspect=img?img.naturalWidth/img.naturalHeight:null;$("detect").innerHTML="<span class='chip warn'>Misura non rilevata dal file: inseriscila a mano</span>"}
calc()}
$("file").onchange=e=>loadFile(e.target.files[0]);
/* X: toglie il file (grafica, miniatura, proporzioni bloccate); misure e copie restano. Svuotare #file permette di ricaricare lo stesso file */
$("fileX").onclick=e=>{e.preventDefault();e.stopPropagation();img=null;aspect=null;hasFile=false;window.FILETHUMB=null;$("file").value="";$("fname").textContent="Carica o trascina il file";
const t=$("thumb");t.textContent="⬆";t.style.backgroundImage="none";$("detect").innerHTML="";$("fileX").classList.add("hide");calc()};
const dz=$("drop");
["dragenter","dragover"].forEach(v=>dz.addEventListener(v,e=>{e.preventDefault();dz.classList.add("ov")}));
["dragleave","drop"].forEach(v=>dz.addEventListener(v,e=>{e.preventDefault();dz.classList.remove("ov")}));
dz.addEventListener("drop",e=>loadFile(e.dataTransfer.files[0]));
$("W").addEventListener("input",()=>{if(aspect&&$("lock").checked)$("H").value=(+$("W").value/aspect).toFixed(1)});
$("H").addEventListener("input",()=>{if(aspect&&$("lock").checked)$("W").value=(+$("H").value*aspect).toFixed(1)});
$("cutType").addEventListener("change",calc);
/* ===== Scelta ecologica in carta: su un vinile propone di passare a un materiale di carta ===== */
const isPaper=m=>/carta|paper/i.test(m&&m.n||"");
/* lavoro di wrap (pellicola wrap o veicolo completo): niente carta e niente quantità consigliate, perché più ne fai più costa */
window.isWrapJob=function(){const m=D.mats[$("mat").value];return $("vFull").checked||/wrap/i.test(m&&m.n||"")};

/* ===== Wrap in tinta unita (colore della mazzetta): pellicola già colorata, quindi niente stampa, inchiostro, laminato e taglio ===== */
const SWATCH=[["Nero","#131416"],["Antracite","#3d4247"],["Grigio","#8b9094"],["Argento","#c9cdd0"],["Bianco","#ffffff"],["Beige","#cdbb98"],["Rosso","#c3202b"],["Bordeaux","#5e1521"],["Arancione","#ef6a1a"],["Giallo","#f2c21b"],["Verde","#1f7a46"],["Azzurro","#3fa0d8"],["Blu","#1c3f94"],["Viola","#5b2a86"],["Rosa","#e2719f"],["Marrone","#5a3a26"]];
window.isSolid=()=>$("vFull").checked&&$("vKind").value==="solid"&&!$("ext").checked;
const solidOf=s=>{const n=String(s.cName||"").trim(),c=String(s.cCode||"").trim();return n||c?[n,n?String(s.cFin||"").toLowerCase():"",c?"· "+c:""].filter(Boolean).join(" ").replace(/^· /,""):"colore da scegliere dalla mazzetta"};
const solidName=()=>solidOf({cName:$("cName").value,cFin:$("cFin").value,cCode:$("cCode").value});
/* prezzo al metro: scritto nel preventivo, oppure da Impostazioni, oppure come la pellicola wrap da stampa */
const colDef=()=>{if(+D.s.colP>0)return +D.s.colP;const w=D.mats.find(m=>m.t==="p"&&/wrap/i.test(m.n)&&m.l>0);return w?Math.round(w.p/w.l*100)/100:0};
const curMat=()=>{if(!isSolid())return D.mats[$("mat").value];const p=+$("cPrice").value||colDef();return {n:"Pellicola colorata "+solidName(),t:"p",w:+D.s.colW||152,l:25,p:p*25,solid:true}};
/* ===== Inchiostro bianco: su materiale trasparente o colorato i colori hanno bisogno del bianco sotto ===== */
const needsWhite=m=>{const n=String(m&&m.n||"");return /traspar|transpar|clear|colorat|fluo|\bner[oa]\b|\boro\b|argent|metal|crom|specchi|riflett|rifrang/i.test(n)&&!isPaper(m)};
function jobSync(){
  const full=$("vFull").checked,sol=isSolid(),m=D.mats[$("mat").value];
  document.body.classList.toggle("fullmode",full&&!$("ext").checked);document.body.classList.toggle("solidmode",sol);
  [["vBox","vFull"],["sgBox","sg"],["gfxBox","gfx"],["appBox","app"],["extBox","ext"]].forEach(([b,c])=>$(b).classList.toggle("hide",!$(c).checked));
  document.querySelectorAll(".vk button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===$("vKind").value));
  $("vSolid").classList.toggle("hide",!sol);$("cPrice").placeholder=colDef().toLocaleString("it-IT",{minimumFractionDigits:2,maximumFractionDigits:2});
  const cn=$("cName").value.trim().toLowerCase();document.querySelectorAll("#vSw button").forEach(b=>b.setAttribute("aria-pressed",b.title.toLowerCase()===cn));
  if($("whiteM").value!=="1")$("white").checked=needsWhite(m)}
function whiteHint(wx){const m=D.mats[$("mat").value],on=$("white").checked;
  $("whiteHint").textContent=on?(wx>0?(needsWhite(m)?"Sovrapprezzo + "+eur(wx):"+ "+eur(wx)+" · su "+(m?m.n:"questo materiale")+" di solito non serve"):"Su questo materiale non serve"):needsWhite(m)?"⚠ Su questo materiale serve":"Su trasparente o colorato"}
$("vSw").innerHTML=SWATCH.map(([n,c])=>"<button type='button' title='"+n+"' aria-label='"+n+"' aria-pressed='false' style='background:"+c+"'></button>").join("");
$("vSw").querySelectorAll("button").forEach(b=>b.onclick=()=>{$("cName").value=b.title;calc()});
document.querySelectorAll(".vk button").forEach(b=>b.onclick=()=>{$("vKind").value=b.dataset.k;calc()});
["cName","cFin","cCode","cPrice"].forEach(i=>$(i).addEventListener("input",()=>calc()));
$("white").addEventListener("change",()=>{$("whiteM").value="1";calc()});
$("mat").addEventListener("input",()=>{$("whiteM").value=""},true);

/* ===== Scelte a riquadri: ogni .picks[data-for] comanda la tendina nascosta con quell'id ===== */
const svgI=p=>"<svg viewBox='0 0 24 24' width='24' height='24' fill='none' stroke='currentColor' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'>"+p+"</svg>";
const PICKT={cutType:{mezzo:["Mezzotaglio","Restano sul foglio","<rect x='3' y='4' width='18' height='16' rx='2'/><circle cx='9' cy='12' r='3' stroke-dasharray='2.2 1.6'/><circle cx='16' cy='12' r='3' stroke-dasharray='2.2 1.6'/>"],full:["Taglio passante","Pezzi singoli già sagomati","<circle cx='7' cy='8' r='3.4'/><circle cx='17' cy='8' r='3.4'/><circle cx='12' cy='16.5' r='3.4'/>"]},
 appCx:{0:["Piana","Vetrine, pannelli","<path d='M3 17h18M5 13h14'/>"],1:["Media","Fiancate, grafiche","<path d='M3 16c5-6 13-6 18 0M5 11c4-3.5 10-3.5 14 0'/>"],2:["Alta","Wrap completo, curve","<path d='M3 15c2.5-8 5 3 8-3s5 5 10-3'/><path d='M4 20c3-4 6 1 9-2s5 0 7-2'/>"]},
 appDis:{0:["Niente","Resta tutto montato","<path d='M5 12.5l4.5 4.5L19 7.5'/>"],1:["Qualcosa","Maniglie, loghi, fari","<rect x='3' y='9' width='18' height='6' rx='3'/><path d='M7 12h4'/>"],2:["Tutto","Paraurti, specchietti","<path d='M14 6.5a4 4 0 0 0 5 5L11 19.5a2.5 2.5 0 0 1-3.5-3.5z'/><path d='M14 6.5L16.5 4M19 11.5L21 9'/>"]},
 extFmt:{"8.5x5.5":["8,5 × 5,5 cm"],"9x5":["9 × 5 cm"],"8.5x5.4":["8,5 × 5,4 cm"],"5.5x5.5":["5,5 × 5,5 cm"]}};
const matArt=m=>{const n=m.n;return m.t==="l"?(/opac|matt|satin/i.test(n)?"matte":"gloss"):m.t==="r"?(/dibond|allum|metal/i.test(n)?"metal":"foam"):/parati/i.test(n)?"wall":isPaper(m)?"paper":/traspar|transpar|clear/i.test(n)?"clear":needsWhite(m)?"dark":/wrap/i.test(n)?"wrap":"white"};
function picksSync(){document.querySelectorAll(".picks[data-for]").forEach(el=>{const id=el.dataset.for,s=$(id),T=PICKT[id],chips=el.classList.contains("chips");
  const items=[...s.options].map(o=>{const m=(id==="mat"||id==="lam"||id==="sup")&&o.value!==""?D.mats[o.value]:null;
    if(m)return [o.value,m.n,m.t==="r"?eur(m.p)+" a lastra":m.l&&m.w?eur(m.p/m.l/(m.w/100))+" al m²":"","<i class='"+matArt(m)+"'></i>"];
    if(id==="lam")return ["","Senza protezione","Solo la stampa","<i class='none'></i>"];
    const t=T&&T[o.value];return t?[o.value,t[0],t[1]||"",t[2]?"<i class='ico'>"+svgI(t[2])+"</i>":""]:[o.value,o.textContent,"",""]});
  const sig=JSON.stringify(items);
  if(el.dataset.sig!==sig){el.dataset.sig=sig;el.innerHTML=items.map(x=>"<button type='button' class='pick' data-v='"+esc(x[0])+"'>"+(chips?"":x[3])+"<b>"+esc(x[1])+"</b>"+(x[2]&&!chips?"<small>"+esc(x[2])+"</small>":"")+"</button>").join("");
    el.querySelectorAll(".pick").forEach(b=>b.onclick=()=>{if(id==="lam")$("oc").checked=false;s.disabled=false;s.value=b.dataset.v;s.dispatchEvent(new Event("input",{bubbles:true}));s.dispatchEvent(new Event("change",{bubbles:true}))})}
  const none=id==="lam"&&$("oc").checked;el.querySelectorAll(".pick").forEach(b=>b.setAttribute("aria-pressed",!none&&b.dataset.v===s.value))});
  const n=Math.floor(+$("N").value)||0;$("nChips").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.n===n))}
$("nChips").innerHTML=[50,100,250,500,1000,5000].map(n=>"<button type='button' data-n='"+n+"'>"+qn(n)+"</button>").join("");
$("nChips").querySelectorAll("button").forEach(b=>b.onclick=()=>{$("N").value=b.dataset.n;$("N").dispatchEvent(new Event("input",{bubbles:true}))});
/* riquadri aperti solo per l'interfaccia (non fanno parte del preventivo). UI_ALL: tutto aperto, per i test */
const UI={ship:false,gfx:false};
function panelsSync(){
  const all=!!window.UI_ALL,fix=+$("gfxFix").value>0||UI.gfx,ship=+$("shipC").value>0||!!$("shipInfo").value||UI.ship;
  $("gfxRateT").textContent=eur(+D.s.gfxRate||0)+" l'ora";$("gfxMode").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",(b.dataset.g==="f")===fix));
  $("gfxHL").classList.toggle("hide",fix&&!all);$("gfxFixL").classList.toggle("hide",!fix&&!all);
  $("errBox").classList.toggle("hide",!$("err").checked);
  $("shipOn").checked=ship;$("shipBox").classList.toggle("hide",!ship&&!all);$("shipDateL").textContent=ship?"Data di spedizione al cliente":"Pronto per il cliente il";
  $("appSync").classList.toggle("hide",!$("appArea").dataset.m)}
$("gfxMode").querySelectorAll("button").forEach(b=>b.onclick=()=>{UI.gfx=b.dataset.g==="f";if(!UI.gfx)$("gfxFix").value="";calc();$(UI.gfx?"gfxFix":"gfxH").focus()});
$("shipOn").addEventListener("change",()=>{UI.ship=$("shipOn").checked;if(!UI.ship){["shipC","shipL","shipInfo"].forEach(i=>$(i).value="")}calc();if(UI.ship)$("shipC").focus()});
$("shipGo").onclick=()=>tab(5);
const paperIdx=()=>D.mats.findIndex(x=>x.t==="p"&&isPaper(x));
function ecoSync(){const m=D.mats[$("mat").value],on=$("eco").checked,pi=paperIdx();
  /* se con la scelta ecologica accesa si sceglie a mano un vinile, la scelta si spegne */
  if(on&&m&&!isPaper(m)){$("eco").checked=false}
  const eco=$("eco").checked;
  $("ecoBox").classList.toggle("hide",!m||(m.t!=="p")||(isPaper(m)&&!eco)||(!eco&&isWrapJob()));
  $("ecoBox").classList.toggle("on",eco);
  $("ecoAdd").classList.toggle("hide",pi>=0||!$("ecoBox").dataset.tried);
  $("ecoHint").textContent=eco?"Stampa su "+(m?m.n:"carta")+": nel preventivo il cliente vede la fogliolina.":"Stampa su carta adesiva al posto del vinile: meno plastica.";
  /* Overcoat: solo con la scelta ecologica accesa; sostituisce la laminazione */
  /* visibile con la scelta ecologica, o se l'Overcoat è già acceso (es. variante su vinile creata dall'archivio) */
  $("ocBox").classList.toggle("hide",(!m||m.t!=="p")&&!$("oc").checked);
  $("ocBox").classList.toggle("on",$("oc").checked);
  $("lam").disabled=$("oc").checked;if($("oc").checked)$("lam").value=""}
$("oc").addEventListener("change",()=>{if($("oc").checked)$("lam").value="";calc()});
$("eco").addEventListener("change",()=>{const pi=paperIdx();
  if($("eco").checked){if(pi<0){$("eco").checked=false;$("ecoBox").dataset.tried="1";ecoSync();return}
    $("mat").dataset.prev=$("mat").value;$("mat").value=String(pi)}
  else{if($("mat").dataset.prev!==undefined&&D.mats[$("mat").dataset.prev]){$("mat").value=$("mat").dataset.prev}}
  calc()});
/* prezzo dello stesso lavoro in carta (per proporlo al cliente nei documenti): ricalcola con il materiale di carta e ripristina */
let ecoBusy=false;
window.ecoAltPrice=function(){
  if(ecoBusy||$("ext").checked||$("eco").checked||isWrapJob()||!LAST)return null;
  const m=D.mats[$("mat").value],pi=paperIdx();if(!m||m.t!=="p"||isPaper(m)||pi<0)return null;
  ecoBusy=true;const m0=$("mat").value,l0=$("lam").value,ovS=$("priceOv").value,ov=+ovS||0,ship=Math.max(0,+$("shipC").value||0),cur=LAST.price-ship,calc0=window.PXC?PXC.calc:cur;let alt=null,altOc=null;
  try{$("priceOv").value="";$("mat").value=String(pi);window.FORCE_OC=false;calc();if(LAST)alt=LAST.price-ship;
    /* variante con Overcoat al posto della laminazione */
    $("lam").value="";window.FORCE_OC=true;calc();if(LAST)altOc=LAST.price-ship}
  finally{window.FORCE_OC=undefined;$("priceOv").value=ovS;$("mat").value=m0;$("lam").value=l0;calc();ecoBusy=false}
  if(!(alt>0))return null;const k=ov>0&&calc0>0?ov/calc0:1;alt*=k;if(altOc)altOc*=k;
  const N=Math.max(1,Math.floor(+$("N").value)||1);
  return {price:Math.round(alt*100)/100,per:N>1?alt/N:null,mat:D.mats[pi].n,oc:altOc>0?{price:Math.round(altOc*100)/100,per:N>1?altOc/N:null}:null}};
/* prezzo dello stesso lavoro con l'Overcoat al posto della laminazione (prodotti laminati) */
window.ocAltPrice=function(){
  if(ecoBusy||$("ext").checked||$("vFull").checked||!LAST||$("lam").value==="")return null;
  if($("oc").checked)return null;
  ecoBusy=true;const l0=$("lam").value,ovS=$("priceOv").value,ov=+ovS||0,ship=Math.max(0,+$("shipC").value||0),calc0=window.PXC?PXC.calc:LAST.price-ship;let alt=null;
  const lamName=D.mats[l0]?D.mats[l0].n:"laminazione";
  try{$("priceOv").value="";$("lam").value="";window.FORCE_OC=true;calc();if(LAST)alt=LAST.price-ship}
  finally{window.FORCE_OC=undefined;$("priceOv").value=ovS;$("lam").value=l0;calc();ecoBusy=false}
  if(!(alt>0))return null;if(ov>0&&calc0>0)alt=alt*ov/calc0;
  const N=Math.max(1,Math.floor(+$("N").value)||1);
  return {price:Math.round(alt*100)/100,per:N>1?alt/N:null,lam:lamName}};
$("ecoAddBtn").onclick=()=>{D.mats.push({n:"Carta adesiva ecologica",t:"p",w:100,l:50,p:60});save();fillSel();buildMats();
  $("eco").checked=true;$("mat").dataset.prev=$("mat").value;$("mat").value=String(paperIdx());$("ecoAdd").classList.add("hide");calc();
  setHint("Aggiunta «Carta adesiva ecologica» ai materiali: controlla larghezza, lunghezza e prezzo del rotolo in Materiali.")};
["W","H","N","gap","mat","lam","cut","cutType","lock","appCx","appDis","appKm","appStrip","appBad","gfx","gfxH","gfxFix","err","errM","errL","cli","mod","sg","sgMount","sgCut","sgInst","sup"].forEach(i=>$(i).addEventListener("input",calc));
$("gfx").addEventListener("change",()=>$("gfxBox").classList.toggle("hide",!$("gfx").checked));
$("sg").addEventListener("change",()=>$("sgBox").classList.toggle("hide",!$("sg").checked));
$("app").addEventListener("change",()=>{$("appBox").classList.toggle("hide",!$("app").checked);calc()});
$("appArea").addEventListener("input",()=>{$("appArea").dataset.m="1";calc()});
$("appSync").onclick=()=>{$("appArea").dataset.m="";calc()};

let LAY=null,LAST=null,CURQ=null;
function calc(){
jobSync();
{const ex=$("ext").checked;document.body.classList.toggle("extmode",ex);$("extBox").classList.toggle("hide",!ex);if(!ex&&typeof ecoSync==="function")ecoSync();picksSync();panelsSync();if(ex)return calcExt()}
const s=D.s,g=+$("gap").value||0;
const sol=isSolid(),m=curMat(),bad=t=>{$("res").innerHTML="<tr><td>"+t+"</td></tr>";$("price").textContent="–";$("psub").textContent="";$("range").textContent="";$("kpi").innerHTML="";$("lay").textContent="";$("bigInfo").classList.add("hide");LAY=null;LAST=null;window.PROD=null;window.JOB=null;window.PXC=null;whiteHint(0);if(window.pxUpdate)pxUpdate();draw()};
const full=$("vFull").checked;let film=0;window.VFILM=0;window.VSURF=null;
["W","H","N"].forEach(i=>$(i).readOnly=false);
if(!full&&window.VSAVE){$("W").value=VSAVE.W;$("H").value=VSAVE.H;$("N").value=VSAVE.N;window.VSAVE=null;window.VLAST=null}
if(full){if(!window.VSAVE)window.VSAVE={W:$("W").value,H:$("H").value,N:$("N").value};const v=findVeh($("mod").value);film=v?v.m:(+$("vMan").value||0);
if(v&&window.VLAST!==v.n){window.VLAST=v.n;$("appCx").value=v.t==="v"?"1":"2";$("appArea").dataset.m=""}
$("vManL").classList.toggle("hide",!!v);
$("vInfo").classList.toggle("need",!(film>0));$("vInfo").textContent=v?v.n+": circa "+num(v.m,0)+" m\u00b2 di pellicola, tetto e paraurti compresi.":film>0?"Circa "+num(film,0)+" m\u00b2 di pellicola.":"Scrivi qui sopra il modello del veicolo, oppure i metri quadri.";
if(!(film>0))return bad("Veicolo completo: seleziona un modello dall\u2019elenco o inserisci i m\u00b2 di pellicola.");
const m0=m;if(!m0)return bad("Scegli il materiale.");
const u0=sol?m0.w:Math.min(m0.w,s.maxW)-2*s.edge;if(u0<=0)return bad("Larghezza del rotolo non valida.");
$("W").value=u0.toFixed(1);$("H").value=(film*10000/u0).toFixed(1);$("N").value=1;["W","H","N"].forEach(i=>$(i).readOnly=true);
window.VFILM=film;window.VSURF=film/1.2}
const W=+$("W").value,H=+$("H").value,N=Math.max(1,Math.floor(+$("N").value)||1);
if(!m||!W||!H)return bad("Inserisci misure e materiale.");
const uw=sol?m.w:Math.min(m.w,s.maxW)-2*s.edge,head=sol?0:+s.head||0;
const whiteOn=!sol&&$("white").checked&&!isPaper(m);
const opt=(pw,ph,rot)=>{const cols=Math.floor((uw+g)/(pw+g));if(cols<1)return null;const rows=Math.ceil(N/cols);return{cols,rows,pw,ph,rot,len:rows*(ph+g)-g+head}};
const A=opt(W,H,false),B=opt(H,W,true),best=A&&B?(B.len<A.len?B:A):(A||B);
if(!best)return bad("Il file non entra nella larghezza utile del rotolo ("+num(uw)+" cm).");
LAY=Object.assign({N,g,rw:m.w},best);
/* lavori lunghi: oltre la lunghezza massima servono più stampe (ognuna con il suo scarto testa+coda) e, finito il rotolo, un cambio rotolo */
const hdL=head,mxL=sol?0:(+s.maxLen||0)*100,rowsP=mxL>0?Math.floor((mxL-hdL+g)/(best.ph+g)):0,
prints=!(mxL>0)||best.len<=mxL?1:rowsP>0?Math.ceil(best.rows/rowsP):Math.ceil((best.len-hdL)/Math.max(1,mxL-hdL)),
lenM=(best.len+(prints-1)*hdL)/100,rolls=m.l>0?Math.max(1,Math.ceil(lenM/m.l-1e-6)):1,setupMin=(+s.setup||0)+(whiteOn?+s.whSet||0:0)+(Math.max(prints,rolls)-1)*(+s.setupX||0);
const used=lenM*m.w/100,net=W*H*N/10000,scrap=used-net,scrapPct=used?Math.max(0,scrap/used*100):0;
const perM=m.l?m.p/m.l:0,perM2=m.w?perM/(m.w/100):0,matCost=lenM*perM;
const finM=sol?0:+s.finish||0,lm=!sol&&$("lam").value!==""?D.mats[$("lam").value]:null,lamCost=lm?lenM*(lm.l?lm.p/lm.l:0):0;
const ink=sol?0:net*s.inkM2,whMl=whiteOn?net*(+s.whM2||0):0,whInk=whMl*(+s.whCost||0),inkCost=ink*s.inkCost;
/* Overcoat (vernice protettiva stampata, scelta ecologica): costo come l'inchiostro, ml/m² da Impostazioni */
const ocOn=sol?false:window.FORCE_OC!==undefined?!!window.FORCE_OC:$("oc").checked,ocMl=ocOn?net*(s.ocM2||0):0,ocCost=ocMl*(s.ocCost||0);
const am=(p,y,h)=>y&&h?p/y/h:0,ammP=am(s.pPrice,s.pYears,s.pHours),ammC=am(s.cPrice,s.cYears,s.cHours),ammK=am(s.kPrice,s.kYears,s.kHours);
/* taglio: mezzotaglio (solo pellicola) o passante (anche il supporto: più lento + separazione dei pezzi a mano) */
const doCut=!sol&&$("cut").checked,cutFull=doCut&&$("cutType").value==="full",printH0=!sol&&s.pSpeed?net/s.pSpeed:0,printH=printH0*(whiteOn?Math.max(1,+s.whSlow||1):1),cutH=doCut?net*(cutFull?(s.cMinFull||s.cMin*2):s.cMin)/60:0,lamH=lm&&s.kSpeed?net/s.kSpeed:0;
const sepH=cutFull?N*(s.cutPcs||0)/3600:0;
$("cutTypeL").classList.toggle("hide",!doCut);$("cutHint").textContent=!doCut?"":cutFull?"Taglio passante: plotter più lento e "+num(s.cutPcs||0,0)+" s a pezzo per separarli (≈ "+num(sepH*60,0)+" min per "+N+" pezzi).":"Mezzotaglio: gli adesivi restano sul foglio/rotolo e il cliente li stacca.";
const printC=printH*(ammP+s.pRun),cutC=cutH*ammC,lamC=lamH*ammK;
const elec=printH*s.pKw+cutH*s.cKw+lamH*s.kKw,elecC=elec*s.kwhPrice;
const labH=(setupMin+finM*net)/60+(printH+cutH)*s.pres/100+lamH+sepH,labC=labH*s.labor;
const cost=matCost+lamCost+inkCost+whInk+ocCost+printC+cutC+lamC+elecC+labC+s.over;
let appCost=0,appH=0,ap=null;
if($("app").checked){
if(!$("appArea").dataset.m)$("appArea").value=Math.round((window.VSURF||net)*10)/10;
const A=+$("appArea").value||0,R=s.appRate,cx=[1,s.cx2,s.cx3][+$("appCx").value]||1,bd=$("appBad").checked?1.2:1;
ap={A,R,wash:Math.max(s.washMin,A*s.washBase),dis:[0,s.dis1,s.dis2][+$("appDis").value]||0,strip:$("appStrip").checked?A*s.strip:0,lay:A*s.hBase*cx*bd,fin:A*s.finishH,cons:A*s.consum,extra:0,trip:(+$("appKm").value||0)*2*s.kmCost};
appH=ap.wash+ap.dis+ap.strip+ap.lay+ap.fin;
ap.heat=appH*s.heatKw*s.kwhPrice;appCost=appH*R+ap.cons+ap.extra+ap.trip+ap.heat}
const eM=$("err").checked?(+$("errM").value||0):0,eL=$("err").checked?(+$("errL").value||0):0;
$("errHint").textContent=net>15?"Lavoro grande: valuta una percentuale più alta (8–10%).":"Sui lavori grandi è normale dover rifare qualche pezzo.";
const rsvM=(matCost+lamCost+inkCost+whInk+ocCost+printC+cutC+lamC+elecC)*eM/100,rsvL=ap?((ap.lay+ap.fin)*(ap.R+s.heatKw*s.kwhPrice)+ap.cons)*eL/100:0;
const gfxFix=+$("gfxFix").value||0,gfxC=$("gfx").checked?(gfxFix>0?gfxFix:(+$("gfxH").value||0)*s.gfxRate):0;
let sg={c:0,h:0,parts:[]};const sgInfo=$("sgInfo");sgInfo.textContent="";window.SGPER=null;
if($("sg").checked){const p=D.mats[$("sup").value];
if(p){const pcs=(a,b)=>Math.floor((p.w+g)/(a+g))*Math.floor((p.l*100+g)/(b+g)),per=Math.max(pcs(W,H),pcs(H,W));
if(per<1)sgInfo.textContent="⚠ Il pezzo non entra nella lastra ("+num(p.w,0)+" × "+num(p.l*100,0)+" cm): servono più pezzi assemblati.";
else{window.SGPER=per;const sh=Math.ceil(N/per),sArea=sh*p.w/100*p.l;sg.sheets=sh;sg.per=per;sg.sup=p.n;sg.parts.push(["Supporto: "+p.n,sh+" lastre ("+per+" pezzi per lastra) × "+eur(p.p)+" · sfrido "+num((1-net/sArea)*100,0)+"%",sh*p.p]);sg.c+=sh*p.p;sgInfo.textContent=sh+" lastre intere per "+N+" pezzi ("+per+" per lastra)."}}
const lab=(l,hh)=>{sg.h+=hh;sg.parts.push([l,num(hh,1)+" h × "+eur(s.labor)+"/h",hh*s.labor]);sg.c+=hh*s.labor};
if($("sgMount").checked)lab("Accoppiatura stampa su pannello",net*s.signMount/60);
if($("sgCut").checked)lab("Taglio e sagomatura pannelli",N*s.signCut/60);
if($("sgInst").checked){const hh=N*s.signH,acc=N*s.signAcc;sg.h+=hh;sg.parts.push(["Installazione in loco",N+" pezzi × "+num(s.signH,1)+" h × "+eur(s.appRate)+"/h",hh*s.appRate]);sg.parts.push(["Accessori e fissaggi",N+" pezzi × "+eur(s.signAcc),acc]);sg.c+=hh*s.appRate+acc}}
const an=annual(),hrsJob=labH+appH+sg.h+($("gfx").checked?(+$("gfxH").value||0):0)+(printH+cutH)*(1-s.pres/100),fixC=hrsJob*an.fixH;
/* tempo di lavorazione in laboratorio → giorni lavorativi prima di poter spedire */
{const instH=$("sg").checked&&$("sgInst").checked?N*(s.signH||0):0,shopH=printH+cutH+lamH+sepH+(setupMin+finM*net)/60+Math.max(0,sg.h-instH)+($("gfx").checked?(+$("gfxH").value||0):0);
 window.PROD={days:(+s.leadBase||0)+Math.max(1,Math.ceil(shopH/(+s.workH||6)))+(lm?(+s.lamWait||0):0),h:shopH,ext:false}}
window.JOB={ext:false,N,W,H,full,film:window.VFILM||0,mat:m.n,matW:m.w,paper:isPaper(m),lenM,prints,rolls,rollL:m.l||0,used,net,cols:best.cols,rows:best.rows,rot:best.rot,pw:best.pw,ph:best.ph,gap:g,edge:sol?0:s.edge,head,uw,solid:sol?solidName():"",white:whiteOn,whMl,
  lam:lm?lm.n:"",oc:ocOn,ocMl,ink,cut:doCut,cutFull,printH,cutH,lamH,sepH,labH,app:ap?{A:ap.A,h:appH,cx:$("appCx").value,km:+$("appKm").value||0,strip:$("appStrip").checked,dis:+$("appDis").value||0}:null,
  sg:$("sg").checked?{sup:sg.sup||"",sheets:sg.sheets||0,per:sg.per||0,mount:$("sgMount").checked,cutp:$("sgCut").checked,inst:$("sgInst").checked}:null,gfx:$("gfx").checked?(+$("gfxH").value||0):0,gfxFix:$("gfx").checked&&(+$("gfxFix").value||0)>0,maxLen:s.maxLen};
const totCost=cost+appCost+rsvM+rsvL+gfxC+fixC+sg.c;
const taxR=s.taxOn?an.rate:0,base=(cost+rsvM+fixC+sg.c)*(1+s.margin/100)+(appCost+rsvL)*(1+s.appMargin/100)+gfxC;
let price=base/(1-taxR);const minA=price<s.minimum;if(minA)price=s.minimum;
/* prezzo finale scelto (riquadro «Prezzo consigliato»): sostituisce il calcolato, spedizione esclusa */
const calcPrice=price;/* quanto pesa il bianco sul prezzo: si aggiunge anche ai prezzi consigliati, perché l'online è per vinile bianco */
let wx=0;if(whiteOn&&!minA){const dP=printH-printH0,dS=(+s.whSet||0)/60;wx=((whInk+dP*(ammP+s.pRun+s.pKw*s.kwhPrice))*(1+eM/100)+(dS+dP*s.pres/100)*s.labor+(dS+dP)*an.fixH)*(1+s.margin/100)/(1-taxR)}
whiteHint(wx);window.WHITEX=wx;
window.PXC={calc:calcPrice,wx,ov:0,cost:totCost,taxR,N,W,H,film:window.VFILM||0,sg:$("sg").checked};
const ov=window.pxOv?pxOv(window.PXC):+$("priceOv").value||0;window.PXC.ov=ov;if(ov>0)price=ov;
const shipC=Math.max(0,+$("shipC").value||0);price+=shipC;const bollo=price>77.47?s.bollo:0,taxAmt=price*taxR;LAST={price,bollo};
const row=(a,b,c)=>"<tr><td>"+a+(b?"<span class='mu'>"+b+"</span>":"")+"</td><td class='r'>"+c+"</td></tr>",sec=a=>"<tr class='sec'><td colspan='2'>"+a+"</td></tr>";
let h=sec("Materiali")+row(m.n,num(lenM)+" m × "+eur(perM)+"/m ("+eur(perM2)+"/m²)",eur(matCost));
if(lm)h+=row(lm.n,num(lenM)+" m lineari",eur(lamCost));
if(!sol)h+=sec("Consumabili")+row("Inchiostro","≈ "+num(ink,0)+" ml su "+num(net)+" m² stampati",eur(inkCost))+(whiteOn?row("Inchiostro bianco","≈ "+num(whMl,0)+" ml · la stampa è più lenta",eur(whInk)):"")+(ocOn?row("Overcoat (vernice protettiva stampata)","≈ "+num(ocMl,0)+" ml × "+eur(s.ocCost||0)+"/ml",eur(ocCost)):"");
if(!sol)h+=sec("Macchinari")+row("Stampante HP Latex",num(printH*60,0)+" min × "+eur(ammP+s.pRun)+"/h (ammortamento + usura)",eur(printC));
if(doCut)h+=row("Plotter da taglio · "+(cutFull?"taglio passante":"mezzotaglio"),num(cutH*60,0)+" min × "+eur(ammC)+"/h",eur(cutC));
if(lm)h+=row("Calandra",num(lamH*60,0)+" min × "+eur(ammK)+"/h",eur(lamC));
if(!sol)h+=row("Energia elettrica macchinari",num(elec,1)+" kWh × "+eur(s.kwhPrice)+"/kWh",eur(elecC));
h+=sec("Manodopera")+row("Personale",num(labH)+" h × "+eur(s.labor)+"/h"+(sepH?" · di cui "+num(sepH*60,0)+" min per separare i pezzi":""),eur(labC));
if(s.over)h+=row("Costi fissi per lavoro","",eur(s.over));
if(ap){const hr=(l,x)=>x>0?row(l,num(x)+" h × "+eur(ap.R)+"/h",eur(x*ap.R)):"";
h+=sec("Applicazione")+hr("Lavaggio e preparazione superficie",ap.wash)+hr("Smontaggio e rimontaggio componenti",ap.dis)+hr("Rimozione vecchia pellicola",ap.strip)+hr("Posa della pellicola su "+num(ap.A)+" m²",ap.lay)+hr("Rifiniture e post-riscaldamento",ap.fin)+row("Materiali di consumo posa",num(ap.A)+" m² × "+eur(s.consum),eur(ap.cons))+(ap.trip?row("Trasferta",num(+$("appKm").value)+" km andata e ritorno",eur(ap.trip)):"")+row("Riscaldamento del locale",num(appH*s.heatKw,1)+" kWh × "+eur(s.kwhPrice)+"/kWh",eur(ap.heat))+row("Ore totali di posa","circa "+num(Math.ceil(appH/8*2)/2,1)+" giorni da 8 h",num(appH,1)+" h")}
if(sg.parts.length)h+=sec("Cartellonistica")+sg.parts.map(x=>row(x[0],x[1],eur(x[2]))).join("");
if(shipC>0)h+=sec("Spedizione")+row("Spedizione a carico del cliente",($("shipL").value||"corriere")+" · senza ricarico",eur(shipC));
if(gfxC)h+=sec("Grafica")+row("Realizzazione grafica",gfxFix>0?"Prezzo fisso":num(+$("gfxH").value||0,1)+" h × "+eur(s.gfxRate)+"/h",eur(gfxC));
if(rsvM+rsvL>0)h+=sec("Accantonamento per rifacimenti")+(rsvM?row("Materiale da ristampare","≈ "+num(eM,1)+"% di materiali, inchiostro e macchinari",eur(rsvM)):"")+(rsvL?row("Posa da rifare","≈ "+num(eL,1)+"% di ore di posa e consumabili",eur(rsvL)):"");
if(fixC>0)h+=sec("Costi fissi dell’attività")+row("Quota costi annui (commercialista, assicurazioni, locale…)",num(hrsJob,1)+" h × "+eur(an.fixH)+"/h",eur(fixC));
h+=sec("Riepilogo")+row("Costo totale","",eur(totCost))+row("Ricarico (utile)",minA?"Applicato importo minimo":"",eur(price-shipC-totCost-taxAmt))+(taxAmt?row("Accantonamento tasse e contributi","≈ "+num(taxR*100,1)+"% del prezzo (imposta sostitutiva + INPS)",eur(taxAmt)):"");
h+="<tr class='tot'><td>Prezzo (senza IVA, regime forfettario)</td><td class='r'>"+eur(price)+"</td></tr>"+(bollo?row("Marca da bollo","Fattura sopra 77,47 €",eur(bollo))+"<tr class='tot'><td>Totale da pagare</td><td class='r'>"+eur(price+bollo)+"</td></tr>":"");
$("res").innerHTML=h;$("jobHead").textContent=[$("mod").value&&"Preventivo per: "+$("mod").value,$("cli").value&&"Cliente: "+$("cli").value,new Date().toLocaleDateString("it-IT")].filter(Boolean).join(" · ");
$("price").textContent=eur(price);$("psub").textContent=(ov>0?($("pxLvl").value?"Prezzo "+({lo:"basso",md:"medio",hi:"alto"})[$("pxLvl").value]+" scelto da te":"Prezzo scritto a mano")+" (calcolato: "+eur(calcPrice+shipC)+") · ":"")+(bollo?"+ marca da bollo "+eur(bollo)+" · totale "+eur(price+bollo):"Senza IVA · regime forfettario");
if(window.pxUpdate)pxUpdate();if(window.tiersSchedule)tiersSchedule();
$("range").textContent=hasFile||sol?"":"Stima senza file: indicativamente tra "+eur(price*(1-s.rng/100))+" e "+eur(price*(1+s.rng/100));
const k=(a,b)=>"<div><small>"+a+"</small><b>"+b+"</b></div>";
$("kpi").innerHTML=k("Per copia",price/N<1?(price/N).toLocaleString("it-IT",{minimumFractionDigits:3,maximumFractionDigits:3})+" €":eur(price/N))+k("Rotolo",num(lenM)+" m")+k("Sfrido",num(scrapPct,1)+"%")+k("Utile netto",eur(price-totCost-taxAmt))+k("Pronto in",PROD.days+" gg lavorativi")+(window.shipDateSync&&shipDateSync(),"")+(appH?k("Ore di posa",num(appH,1)+" h"):"");
$("lay").textContent=best.cols+(best.cols===1?" copia":" copie")+" per riga × "+qn(best.rows)+(best.rows===1?" riga":" righe")+(best.rot?" · file ruotato di 90°":"")+" · "+num(net)+" m² stampati su "+num(used)+" m² di materiale"+(lenM>s.maxLen?" · ⚠ Supera il limite di "+num(s.maxLen,0)+" m: servono "+prints+" stampe separate":"")+(drawLen(best)<best.len?" · il disegno mostra solo i primi "+num(drawLen(best)/100,0)+" m":"");
/* riepilogo per le grandi quantità */
{const big=!full&&(N>=1000||prints>1||rolls>1),hm=h=>h<1?num(h*60,0)+" min":num(h,1)+" h",el=$("bigInfo");el.classList.toggle("hide",!big);
 if(big)el.innerHTML="<b>Grande quantità · "+qn(N)+(N===1?" pezzo":" pezzi")+"</b><br>Materiale: "+num(lenM,1)+" m lineari"+(m.l?" = "+rolls+(rolls===1?" rotolo":" rotoli")+" da "+num(m.l,0)+" m":"")+" · "+prints+(prints===1?" stampa":" stampe")+
   "<br>Macchine: stampa "+hm(printH)+(lm?", laminazione "+hm(lamH):"")+(doCut?", taglio "+hm(cutH):"")+" · lavoro tuo: circa "+hm(labH)+" · pronto in "+PROD.days+" giorni lavorativi"+
   (sepH>=1?"<br>⚠ Separare i pezzi a mano: "+hm(sepH)+", cioè "+eur(sepH*s.labor)+" di manodopera già nel prezzo. Con il mezzotaglio non serve.":"")}
draw()}

/* ===== Biglietti da visita da fornitore esterno: costo fornitore (IVA inclusa: in forfettario non si recupera) + spedizione fornitore + ricarico % ===== */
function extListGross(W,H,N){const cat=(D.comp&&D.comp.cats||[]).find(c=>c.id==="biglietti");if(!cat||!window.compFit)return null;
  const f=compFit(cat.pts),pr=f?compPredict(f,W*H/1e4,N,cat.pts):null;return pr?{gross:pr.net*1.22,q:pr.quality,n:cat.pts.length}:null}
window.extQuantities=N=>{const cat=(D.comp&&D.comp.cats||[]).find(c=>c.id==="biglietti");
  const qs=[...new Set((cat?cat.pts.map(p=>p.q):[]).concat([100,250,500,1000,2500,5000,10000,25000,50000,100000]))].filter(q=>q>N).sort((a,b)=>a-b);return [N].concat(qs.slice(0,4))};
function calcExt(){
  const s=D.s,W=+$("W").value,H=+$("H").value,N=Math.max(1,Math.floor(+$("N").value)||1);
  const fail=t=>{$("res").innerHTML="<tr><td>"+t+"</td></tr>";$("price").textContent="–";$("psub").textContent="";$("range").textContent="";$("kpi").innerHTML="";$("lay").textContent="";LAY=null;LAST=null;window.PXC=null;window.PROD=null;window.JOB=null;$("extInfo").textContent=t};
  if(!(W>0&&H>0))return fail("Scegli il formato del biglietto.");
  const L=extListGross(W,H,N),manual=+$("extCost").value||0;let cost=null,how="";
  if(manual>0){
    /* prezzo scritto a mano vale per le copie attuali; per le altre quantità (tabella) segue la proporzione del listino */
    const n0=window.TIERN0;
    if(n0&&n0!==N&&L){const L0=extListGross(W,H,n0);cost=L0?L.gross*manual/L0.gross:manual}else cost=manual;how="prezzo scritto a mano"}
  else if(L){cost=L.gross;how="dal listino «Biglietti da visita» ("+L.n+" prezzi, stima "+L.q+")"}
  if(!(cost>0))return fail("Nessun prezzo del fornitore: scrivilo nel campo «Prezzo del fornitore» oppure aggiungi prezzi al listino Biglietti da visita (Impostazioni).");
  const supShip=Math.max(0,+$("extShip").value||0),mk=+$("extMk").value||0;
  const gfxFix=+$("gfxFix").value||0,gfxC=$("gfx").checked?(gfxFix>0?gfxFix:(+$("gfxH").value||0)*s.gfxRate):0;
  const an=annual(),taxR=s.taxOn?an.rate:0,buy=cost+supShip,markup=buy*mk/100;
  let price=buy+markup+gfxC;const calcPrice=price,ov=+$("priceOv").value||0;if(ov>0)price=ov;
  window.PXC={calc:calcPrice,ov,cost:buy,taxR,N,W,H,film:0,sg:false};
  const shipC=Math.max(0,+$("shipC").value||0);price+=shipC;const bollo=price>77.47?s.bollo:0,taxAmt=(price-shipC)*taxR;LAST={price,bollo};
  /* biglietti: il fornitore li consegna a te, poi li rispedisci al cliente */
  {const sd=Math.max(0,Math.round(+$("extDays").value||0));window.PROD={days:(+s.leadBase||0)+sd+(+s.extHandle||0),h:0,ext:true,sup:sd}}
  window.JOB={ext:true,N,W,H,sup:$("extSup").value||"fornitore",cost,supShip,paper:$("extPaper").value||"",supDays:Math.max(0,Math.round(+$("extDays").value||0)),gfx:$("gfx").checked?(+$("gfxH").value||0):0,gfxFix:$("gfx").checked&&(+$("gfxFix").value||0)>0};
  const profit=price-shipC-buy-taxAmt;
  const row=(a,b,c)=>"<tr><td>"+a+(b?"<span class='mu'>"+b+"</span>":"")+"</td><td class='r'>"+c+"</td></tr>",sec=a=>"<tr class='sec'><td colspan='2'>"+a+"</td></tr>";
  let h=sec("Fornitore esterno")+row(($("extSup").value||"Fornitore")+": "+N+" biglietti "+num(W,1)+" × "+num(H,1)+" cm",how+" · IVA inclusa (in forfettario non si recupera)",eur(cost));
  if(supShip)h+=row("Spedizione dal fornitore","",eur(supShip));
  h+=sec("Il tuo ricarico")+row("Ricarico "+num(mk,0)+"%","sul costo del fornitore",eur(markup));
  if(gfxC)h+=sec("Grafica")+row("Realizzazione grafica",gfxFix>0?"Prezzo fisso":num(+$("gfxH").value||0,1)+" h × "+eur(s.gfxRate)+"/h",eur(gfxC));
  if(shipC>0)h+=sec("Spedizione")+row("Spedizione a carico del cliente",($("shipL").value||"corriere")+" · senza ricarico",eur(shipC));
  h+=sec("Riepilogo")+row("Costo (fornitore + spedizione)","",eur(buy))+(taxAmt?row("Accantonamento tasse e contributi","≈ "+num(taxR*100,1)+"% del prezzo (imposta sostitutiva + INPS)",eur(taxAmt)):"")+row("Utile netto",ov>0?"con prezzo a mano":"",eur(profit));
  h+="<tr class='tot'><td>Prezzo (senza IVA, regime forfettario)</td><td class='r'>"+eur(price)+"</td></tr>"+(bollo?row("Marca da bollo","Fattura sopra 77,47 €",eur(bollo))+"<tr class='tot'><td>Totale da pagare</td><td class='r'>"+eur(price+bollo)+"</td></tr>":"");
  $("res").innerHTML=h;$("jobHead").textContent=[$("mod").value&&"Preventivo per: "+$("mod").value,$("cli").value&&"Cliente: "+$("cli").value,new Date().toLocaleDateString("it-IT")].filter(Boolean).join(" · ");
  $("price").textContent=eur(price);$("psub").textContent=(ov>0?"Prezzo impostato a mano (calcolato: "+eur(calcPrice+shipC)+") · ":"")+(bollo?"+ marca da bollo "+eur(bollo)+" · totale "+eur(price+bollo):"Senza IVA · regime forfettario");
  $("range").textContent="";
  const k=(a,b)=>"<div><small>"+a+"</small><b>"+b+"</b></div>";
  $("kpi").innerHTML=k("Per copia",eurC((price-shipC)/N))+k("Costo fornitore",eur(buy))+k("Ricarico",num(mk,0)+"%")+k("Utile netto",eur(profit))+k("Pronto in",PROD.days+" gg lavorativi");if(window.shipDateSync)shipDateSync();
  $("lay").textContent="Lavorazione esterna: nessun rotolo.";LAY=null;draw();
  $("extInfo").innerHTML="Costo del fornitore "+esc(how)+": <b>"+eur(cost)+"</b> IVA inclusa"+(supShip?" + spedizione "+eur(supShip):"")+" → con il "+num(mk,0)+"% di ricarico: <b>"+eur(buy+markup)+"</b>."+(()=>{const cat=(D.comp&&D.comp.cats||[]).find(c=>c.id==="biglietti"),mx=cat&&cat.pts.length?Math.max(...cat.pts.map(p=>+p.q||0)):0;return !manual&&mx&&N>mx?" ⚠ Il listino arriva a "+qn(mx)+" copie: oltre è una stima, controlla il prezzo sul sito e scrivilo qui sopra.":""})();
  if(window.pxUpdate)pxUpdate();if(window.tiersSchedule)tiersSchedule()}
/* formato biglietto → misure */
function extFmtApply(){const v=($("extFmt").value||"8.5x5.5").split("x").map(Number);$("lock").checked=false;$("W").value=v[0];$("H").value=v[1]}
$("ext").addEventListener("change",()=>{if($("ext").checked){if($("pxLvl").value){$("pxLvl").value="";$("priceOv").value=""}extFmtApply();if(!$("mod").value)$("mod").value="Biglietti da visita";if((+$("N").value||0)<50)$("N").value=500}else if($("mod").value==="Biglietti da visita")$("mod").value="";calc()});
$("extFmt").addEventListener("change",()=>{extFmtApply();calc()});
["extSup","extCost","extShip","extMk","extPaper","extDays"].forEach(i=>$(i).addEventListener("input",calc));

/* ===== Giorni lavorativi: esclusi sabato, domenica e festività nazionali italiane (con Pasquetta) ===== */
function easterDate(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return new Date(y,mo-1,da)}
window.isWorkDay=d=>{const w=d.getDay();if(w===0||w===6)return false;const md=(d.getMonth()+1)+"-"+d.getDate();
  if(["1-1","1-6","4-25","5-1","6-2","8-15","11-1","12-8","12-25","12-26"].includes(md))return false;
  const e=easterDate(d.getFullYear());e.setDate(e.getDate()+1);return !(e.getMonth()===d.getMonth()&&e.getDate()===d.getDate())};
window.addWorkDays=(d,n)=>{const x=new Date(d);x.setHours(12,0,0,0);let k=Math.max(0,Math.round(+n||0));while(k>0){x.setDate(x.getDate()+1);if(isWorkDay(x))k--}return x};
const dShort=x=>new Date(x).toLocaleDateString("it-IT",{weekday:"short",day:"numeric",month:"short"});
/* data di spedizione al cliente: calcolata dai giorni di lavorazione oppure scritta a mano (#shipDateM="1") */
const isoDay=d=>{const x=new Date(d);return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")};
window.shipManual=()=>$("shipDateM").value==="1"&&!!$("shipDate").value;
window.shipReady=()=>shipManual()?new Date($("shipDate").value+"T12:00:00"):(window.PROD?addWorkDays(new Date(),PROD.days):null);
/* giorno di spedizione non adatto: festivo, sabato, domenica o già passato */
const HOLI={"1-1":"Capodanno","1-6":"Epifania","4-25":"Festa della Liberazione","5-1":"Festa del Lavoro","6-2":"Festa della Repubblica","8-15":"Ferragosto","11-1":"Ognissanti","12-8":"Immacolata Concezione","12-25":"Natale","12-26":"Santo Stefano"};
window.shipDayIssue=function(d){if(!d)return "";const x=new Date(d),w=x.getDay(),md=(x.getMonth()+1)+"-"+x.getDate(),t=new Date();t.setHours(0,0,0,0);
  if(x<t)return "La data di spedizione è già passata.";
  if(HOLI[md])return HOLI[md]+": è festivo, i corrieri non ritirano e i punti di ritiro sono chiusi.";
  const e=easterDate(x.getFullYear());e.setDate(e.getDate()+1);if(e.getMonth()===x.getMonth()&&e.getDate()===x.getDate())return "Lunedì dell'Angelo (Pasquetta): è festivo, i corrieri non ritirano e i punti di ritiro sono chiusi.";
  if(w===0)return "È domenica: i corrieri non ritirano e i punti di ritiro sono chiusi.";
  if(w===6)return "È sabato: i corrieri di solito non ritirano a domicilio e molti punti di ritiro sono chiusi o aperti solo la mattina, quindi il pacco partirebbe lunedì.";
  return ""};
window.nextWorkDay=function(d){const x=new Date(d),t=new Date();x.setHours(12,0,0,0);t.setHours(12,0,0,0);if(x<t)x.setTime(t.getTime());while(!isWorkDay(x))x.setDate(x.getDate()+1);return x};
const dLong=d=>new Date(d).toLocaleDateString("it-IT",{weekday:"long",day:"numeric",month:"long"});
window.shipDateSync=function(){const P=window.PROD,auto=P?addWorkDays(new Date(),P.days):null;
  if(!shipManual()){$("shipDate").value=auto?isoDay(auto):"";$("shipDateM").value=""}
  $("shipDate").classList.toggle("autod",!shipManual());$("shipDateAuto").classList.toggle("hide",!shipManual());
  $("shipDateHint").textContent=!P?"":shipManual()?"Scelta da te"+(auto?" · calcolata sarebbe "+dShort(auto)+" ("+P.days+" gg lavorativi"+(P.ext?", fornitore "+P.sup:"")+")":""):"Calcolata: "+P.days+" giorni lavorativi"+(P.ext?" ("+P.sup+" del fornitore fino a te)":" di lavorazione")+". Puoi cambiarla.";
  /* avviso: con la spedizione e una data scelta a mano che cade in un giorno senza ritiri */
  const iss=shipManual()&&(+$("shipC").value||0)>0?shipDayIssue($("shipDate").value+"T12:00:00"):"";
  $("shipDateWarn").classList.toggle("hide",!iss);
  if(iss){const nd=nextWorkDay($("shipDate").value+"T12:00:00");$("shipDateWarnT").textContent="⚠ "+iss+" Cambia la data prima di fare la proforma.";$("shipDateFix").textContent="Sposta a "+dLong(nd);$("shipDateFix").dataset.d=isoDay(nd)}};
$("shipDateFix").onclick=()=>{const d=$("shipDateFix").dataset.d;if(!d)return;$("shipDate").value=d;$("shipDateM").value="1";calc();if(window.renderPacklink&&window.PLHAS&&PLHAS())renderPacklink()};
shipDateSync();
$("shipDate").addEventListener("change",()=>{$("shipDateM").value=$("shipDate").value?"1":"";calc();if(window.renderPacklink&&window.PLHAS&&PLHAS())renderPacklink()});
$("shipDateAuto").onclick=()=>{$("shipDateM").value="";calc();if(window.renderPacklink&&window.PLHAS&&PLHAS())renderPacklink()};
/* testo dei tempi per il riquadro spedizione (anteprima, PDF, proforma) */
/* testo per il CLIENTE nel riquadro spedizione: solo la data di consegna (richiesta dell'utente: niente giorni di lavorazione, corriere, servizio o punto di ritiro) */
window.shipInfoText=function(s){return s.eta?"Consegna prevista: "+new Date(s.eta).toLocaleDateString("it-IT",{weekday:"long",day:"numeric",month:"long"}):""};
function annual(){const s=D.s,fix=["comm","cciaa","assic","tel","soft","mkt","util","afft","form","altroF"].reduce((a,k)=>a+(+s[k]||0),0),
inc=s.rev*s.coeff/100,inps=s.inpsPct/100*Math.max(inc,s.inpsFloor)*(1-s.inpsRid/100),imp=Math.max(0,inc-inps)*s.impos/100,
amm=(s.pYears?s.pPrice/s.pYears:0)+(s.cYears?s.cPrice/s.cYears:0)+(s.kYears?s.kPrice/s.kYears:0);
return{fix,inc,inps,imp,amm,rate:s.rev>0?Math.min(0.6,(inps+imp)/s.rev):0,fixH:s.bHours?fix/s.bHours:0}}
function renderAnn(){const el=$("annSum");if(!el)return;const a=annual(),s=D.s;
const r=[["Fatturato annuo previsto",eur(s.rev)],["Costi fissi annui (commercialista, assicurazioni, locale…)",eur(a.fix)],["Quota costi fissi per ora di lavoro ("+num(s.bHours,0)+" h/anno)",eur(a.fixH)+"/h"],["Ammortamento annuo macchinari (già nei costi di ogni lavoro)",eur(a.amm)],["Reddito forfettario ("+num(s.coeff,0)+"% del fatturato)",eur(a.inc)],["Contributi INPS stimati",eur(a.inps)],["Imposta sostitutiva ("+num(s.impos,0)+"%)",eur(a.imp)],["Tasse e contributi in % del fatturato",num(a.rate*100,1)+"%"]];
el.innerHTML="<table>"+r.map(x=>"<tr><td>"+x[0]+"</td><td class='r'>"+x[1]+"</td></tr>").join("")+"</table>"}
/* lavori molto lunghi: nel disegno solo i primi 10 m, altrimenti i pezzi non si vedono */
function drawLen(L){return L.len>1500&&L.rows>3?Math.min(L.len,1000):L.len}
function draw(){
const cv=$("cv"),c=cv.getContext("2d"),css=getComputedStyle(document.documentElement);
const bd=css.getPropertyValue("--bd").trim()||"#ccc",mu=css.getPropertyValue("--mu").trim()||"#888",tx=css.getPropertyValue("--tx").trim()||"#000";
if(!LAY){c.clearRect(0,0,cv.width,cv.height);return}
const L=LAY,vis=drawLen(L),sc=Math.min(884/vis,270/L.rw),pad=8,nDraw=vis<L.len?Math.min(L.N,L.cols*Math.ceil(vis/(L.ph+L.g))):L.N;
cv.width=900;cv.height=Math.max(80,Math.ceil(L.rw*sc)+2*pad);
c.fillStyle="rgba(128,128,128,.12)";c.fillRect(pad,pad,vis*sc,L.rw*sc);
c.strokeStyle=mu;c.setLineDash([5,4]);c.strokeRect(pad,pad,vis*sc,L.rw*sc);c.setLineDash([]);
const x0=pad+D.s.head/2*sc,y0=pad+D.s.edge*sc;
for(let i=0;i<nDraw;i++){const col=i%L.cols,row=Math.floor(i/L.cols);
const x=x0+row*(L.ph+L.g)*sc,y=y0+col*(L.pw+L.g)*sc,w=L.ph*sc,h=L.pw*sc;
if(img){c.save();if(L.rot){c.translate(x,y+h);c.rotate(-Math.PI/2);c.drawImage(img,0,0,h,w)}else c.drawImage(img,x,y,w,h);c.restore()}
else{c.fillStyle="#b4ff2e";c.globalAlpha=.55;c.fillRect(x,y,w,h);c.globalAlpha=1}
c.strokeStyle="#5a8a00";c.lineWidth=1;c.strokeRect(x,y,w,h)}}
window.addEventListener("resize",draw);
const mq=window.matchMedia("(prefers-color-scheme: dark)");if(mq.addEventListener)mq.addEventListener("change",draw);

function esc(t){return String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
/* Documenti per il cliente: in un lavoro finito non servono i dettagli di produzione (richiesta utente 2026-12-15).
   Wrap: via copie, misure dei teli, prezzo a copia e tipo di taglio. Applicato da noi o pezzo singolo: via il tipo di taglio.
   st = stato del preventivo (vFull, matN, app, N, ext); modifica lines e prod; si può ripetere senza effetti. */
function tidyClient(st,lines,prod){
  if(!st||st.ext)return false;
  const before=JSON.stringify([lines,prod]),full=!!st.vFull,wrap=full||/wrap/i.test(st.matN||""),one=(Math.floor(+st.N)||1)===1,noCut=wrap||!!st.app||one;
  const isCut=t=>/^(Mezzotaglio|Taglio passante)/.test(t),isApp=t=>/^Applicazione del materiale/.test(t),isFull=t=>/^Wrap integrale: /.test(t);
  const strip=t=>/rimozione della vecchia pellicola/.test(t)?"con rimozione della vecchia pellicola":"",mat=st.solid?"Pellicola colorata: "+st.solid:"Stampa digitale su "+(st.matN||"pellicola");
  if(lines){const o=lines.filter(l=>l[2]==="h"||!(noCut&&isCut(l[0]))).map(l=>isApp(l[0])?["Applicazione inclusa",strip(l[1]||"")]:isFull(l[0])?[l[0],mat]:
      /^Stampa digitale su /.test(l[0])?[l[0],wrap?"":one?String(l[1]||"").replace(/^1 copia da /,""):l[1]]:l);
    lines.splice(0,lines.length,...o)}
  if(prod){prod.feats=(prod.feats||[]).filter(f=>!(noCut&&isCut(f))).map(f=>isApp(f)?["Applicazione inclusa",strip(f)].filter(Boolean).join(", "):isFull(f)?mat:f);
    if(wrap){prod.one=true;prod.per=null;prod.sub=full?"Wrap integrale"+(st.solid?" · tinta unita":""):"";[prod.ocAlt,prod.ecoAlt].forEach(a=>{if(a)a.per=null})}
    else if(one)prod.sub=String(prod.sub||"").replace(/^1 copia · /,"")}
  return JSON.stringify([lines,prod])!==before}
function buildDoc(){
const el=$("dSheet");
if(!LAST){el.innerHTML="<p>Completa misure e materiale per generare il preventivo.</p>";return}
const W=+$("W").value,H=+$("H").value,N=Math.max(1,Math.floor(+$("N").value)||1);
const sol=isSolid(),m=curMat(),lm=!sol&&$("lam").value!==""?D.mats[$("lam").value]:null,sp=$("sg").checked?D.mats[$("sup").value]:null;
const L=[["Stampa digitale su "+(m?m.n:""),qn(N)+" "+(N===1?"copia":"copie")+" da "+num(W,1)+" × "+num(H,1)+" cm"]];
if(lm)L.push(["Laminazione",lm.n]);
if(!sol&&$("oc").checked)L.push(["Protezione Overcoat","vernice trasparente al posto della pellicola: senza plastica"]);
if($("vFull").checked&&window.VFILM)L[0]=["Wrap integrale: "+($("mod").value||"veicolo"),"circa "+num(window.VFILM,0)+" m\u00b2 di "+(m?m.n:"pellicola")];
if(!sol&&$("white").checked&&!isPaper(m))L.push(["Inchiostro bianco","colori pieni anche su materiale trasparente o colorato"]);
if(!sol&&$("cut").checked)L.push($("cutType").value==="full"?["Taglio passante","adesivi singoli già sagomati"]:["Mezzotaglio","adesivi da staccare dal foglio"]);
if($("sg").checked){const o=[];if($("sgMount").checked)o.push("accoppiatura");if($("sgCut").checked)o.push("taglio e sagomatura");if($("sgInst").checked)o.push("installazione in loco");L.push(["Cartellonistica"+(sp?": "+sp.n:""),o.join(", ")])}
if($("gfx").checked)L.push(["Realizzazione grafica",""]);
if((+$("shipC").value||0)>0)L.push(["Spedizione",eur(+$("shipC").value)]);
if($("app").checked){const cx=$("appCx");L.push(["Applicazione del materiale",num(+$("appArea").value||0,1)+" m², complessità: "+cx.options[cx.selectedIndex].text.split(" (")[0].toLowerCase()+($("appStrip").checked?", con rimozione della vecchia pellicola":"")])}
/* biglietti da visita (fornitore esterno): solo le voci che servono */
if($("ext").checked){const pa=($("extPaper").value||"").trim();L.length=0;L.push(["Biglietti da visita"+(pa?" · "+pa:""),qn(N)+" "+(N===1?"copia":"copie")+" da "+num(W,1)+" × "+num(H,1)+" cm"]);
  if($("gfx").checked)L.push(["Realizzazione grafica",""]);
  if((+$("shipC").value||0)>0)L.push(["Spedizione",eur(+$("shipC").value)])}
const today=new Date().toLocaleDateString("it-IT");
let internal=null;
if($("dInt").checked){internal=[];$("res").querySelectorAll("tr").forEach(tr=>{const td=tr.querySelectorAll("td");if(tr.classList.contains("sec")&&td.length===1){internal.push({sec:td[0].textContent})}else if(td.length>=2){const mu=td[0].querySelector(".mu");internal.push({name:td[0].childNodes[0]?td[0].childNodes[0].textContent:"",sub:mu?mu.textContent:"",amt:td[1].textContent,bold:tr.classList.contains("tot")||tr.classList.contains("sec")})}})}
const dd={num:CURQ?CURQ.num:"",date:today,client:$("cli").value,model:$("mod").value,lines:L,price:eur(LAST.price),perCopy:N>1?eurC(LAST.price/N):"",bollo:LAST.bollo?eur(LAST.bollo):"",total:LAST.bollo?eur(LAST.price+LAST.bollo):"",internal,tiers:window.tiersForClient?tiersForClient():null};
/* riquadri per il cliente: prodotto (con sconto sull'online) e spedizione scelta */
{const ship=Math.max(0,+$("shipC").value||0),pp=LAST.price-ship,full=$("vFull").checked;
 const feats=L.slice(1).filter(x=>!/^Spedizione/.test(x[0])&&!/^Protezione Overcoat/.test(x[0])).map(x=>x[0]+(x[1]?": "+x[1]:""));
 const ex=$("ext").checked;
 const pr={title:$("mod").value||(ex?"Biglietti da visita":full?"Wrap completo":$("sg").checked?"Pannelli personalizzati":"Adesivi personalizzati"),sub:full?"Wrap integrale · circa "+num(window.VFILM||0,0)+" m² di pellicola":qn(N)+" "+(N===1?"copia":"copie")+" · "+num(W,1)+" × "+num(H,1)+" cm",
   feats:[L[0][0]].concat(feats),qty:N,price:pp,per:N>1?pp/N:null,thumb:!sol&&hasFile&&window.FILETHUMB?FILETHUMB:null};
 if(!ex&&!sol&&$("oc").checked)pr.oc=true;
 if(!ex&&!sol&&$("eco").checked&&isPaper(m))pr.eco=true;
 else if(!ex&&!full){const ea=ecoAltPrice();if(ea)pr.ecoAlt=ea}
 if(!ex&&!full&&lm){const oa=ocAltPrice();if(oa)pr.ocAlt=oa}
 if(!full&&!ex&&$("pxShow").checked&&window.compResult){const r=compResult();/* solo con stima affidabile (almeno "discreta") */if(r&&r.pr&&!r.pr.bad&&!r.pr.out&&r.pr.quality!=="grezza"&&r.online>pp){const pct=Math.floor((r.online-pp)/r.online*100);if(pct>=1){pr.list=r.online;pr.pct=pct}}}
 dd.products=[pr];
 if(ship>0){let i=null;try{i=JSON.parse($("shipInfo").value||"null")}catch(e){}
   const c=i?i.c:"Spedizione",b=window.carrierBrand?carrierBrand(c):{bg:"#0f120d",fg:"#b4ff2e",t:"🚚",n:c};
   dd.ship={c:i?b.n:"Spedizione",s:i?i.s:($("shipL").value||"Corriere"),days:i?i.days:null,eta:i?i.eta:"",drop:i?i.drop:null,to:i?i.to:"",price:ship,icon:i?{bg:b.bg,fg:b.fg,t:b.t}:{bg:"#0f120d",fg:"#b4ff2e",t:"SP"}};
   /* tempi: lavorazione (o consegna del fornitore per i biglietti) + giorni del corriere */
   if(window.PROD&&!full){const P=window.PROD;dd.ship.prod=P.days;dd.ship.ext=!!P.ext;
     if(shipManual()){const r=shipReady();dd.ship.shipOn=r.toISOString();const eta=dd.ship.days!=null?addWorkDays(r,dd.ship.days):null;dd.ship.eta=eta?eta.toISOString():""}
     else{const eta=dd.ship.days!=null?addWorkDays(new Date(),P.days+dd.ship.days):(dd.ship.eta?addWorkDays(dd.ship.eta,P.days):null);dd.ship.eta=eta?eta.toISOString():""}}}
 else if(window.PROD&&!full&&!$("app").checked){pr.feats.push("Pronto il "+shipReady().toLocaleDateString("it-IT",{weekday:"long",day:"numeric",month:"long"}))}}
{const st={vFull:$("vFull").checked,matN:m?m.n:"",solid:sol?solidName():"",app:$("app").checked,N,ext:$("ext").checked};tidyClient(st,L,dd.products[0]);if(dd.products[0].one)dd.perCopy=""}
DOCMODE=null;window.DOCDATA=dd;renderDocHtml(dd)}
let DOCMODE=null,DOCPF=false;
function docText(d){return ["PREVENTIVO WRAPPO · "+d.date+(d.num?" · n. "+d.num:""),"Cliente: "+(d.client||"-"),"Veicolo/oggetto: "+(d.model||"-"),""].concat(d.lines.map(x=>x[2]==="h"?"\n"+x[0]+(x[3]?" — "+x[3]:""):"- "+x[0]+(x[1]?" ("+x[1]+")":""))).concat(["","Prezzo: "+d.price+(d.bollo?" + marca da bollo "+d.bollo+" = totale "+d.total:""),"Importi senza IVA (regime forfettario). Valido 30 giorni."]).concat(d.tiers&&d.tiers.length>1?["","Quantità consigliate:"].concat(d.tiers.map(t=>"- "+qn(t.q)+" copie: "+eur(t.price)+" ("+eurC(t.per)+" a copia)"+(t.rec?" ★ consigliato":""))):[]).join("\n")}
/* tabella quantità per il cliente (HTML) */
const eurC=v=>v<1?v.toLocaleString("it-IT",{minimumFractionDigits:3,maximumFractionDigits:3})+" €":eur(v);
/* quantità consigliate a riquadri (come la tabella dei siti online) */
function tiersHtml(t){if(!t||t.length<2)return "";const b0=t[0].per;
  return "<div class='dsec'>Quantità consigliate · più copie, prezzo a copia più basso</div><div class='dqty'>"+
    t.map((x,i)=>"<div class='dq"+(x.rec?" rec":"")+"'>"+(x.rec?"<div class='dqrec'>★ consigliato</div>":"")+"<div class='dqn'>"+qn(x.q)+" copie</div><div class='dqp'>"+eur(x.price)+"</div><div class='dqc'>"+eurC(x.per)+" a copia</div>"+
      (i&&b0?(x.per<=b0*0.99?"<span class='dbadge'>−"+num((1-x.per/b0)*100,0)+"%</span>":""):"<span class='dqcur'>la tua scelta</span>")+"</div>").join("")+"</div>"}
/* riquadri prodotto e spedizione */
function docTiles(d){let ecoAfter="",h="<div class='dsec'>"+(d.products.length>1?"I tuoi lavori":"Il tuo prodotto")+"</div><div class='dgrid'>";
  d.products.forEach(p=>{
    const img=p.thumb&&p.thumb.url?"<img src='"+p.thumb.url+"' alt=''>":"<span>"+esc((p.title||"W").trim().split(/\s+/).map(w=>w[0]||"").join("").slice(0,2).toUpperCase())+"</span>";
    h+="<div class='dtile'><div class='dimg'>"+img+"</div><div class='dbody'><div class='dtitle'>"+esc(p.title)+"</div>"+(p.eco?"<div class='deco'>"+LEAF_SVG+"Scelta ecologica in carta</div>":"")+(p.oc?"<div class='deco'>"+leafSvg(13)+"Scelta ecologica · Protezione Overcoat</div><div class='docx'>Vernice trasparente stampata sopra la grafica: protegge da graffi, umidità e sole senza pellicola di plastica.</div>":"")+(p.sub?"<div class='dsub'>"+esc(p.sub)+"</div>":"")+
      (p.feats&&p.feats.length?"<ul class='dfeat'>"+p.feats.map(f=>"<li>"+esc(f)+"</li>").join("")+"</ul>":"")+"</div>"+
      "<div class='dprice'>"+(p.pct?"<div><s>"+eur(p.list)+"</s> <span class='dbadge'>−"+p.pct+"%</span></div>":"")+"<b>"+eur(p.price)+"</b>"+(p.per?"<small>"+eurC(p.per)+" a copia</small>":"")+(p.pct?"<small class='dsave'>Risparmi "+eur(p.list-p.price)+" rispetto al prezzo online</small>":"")+"</div>"+
      (d.products.length>1&&p.tiers&&p.tiers.length>1?"<div class='dmini'>"+miniTiers(p.tiers)+"</div>":"")+"</div>"});
  /* proposta ecologica: stesso lavoro in carta */
  const alts=d.products.filter(p=>p.ecoAlt&&!p.eco);
  if(alts.length)ecoAfter="<div class='decobox'><span class='dleaf'>"+leafSvg(22)+"</span><div><div class='decot'>Scelta ecologica in carta</div><div class='decos'>Preferisci meno plastica? "+(alts.length===1?"Lo stesso lavoro":"Gli stessi lavori")+" su carta adesiva al posto del vinile: "+
    (alts.length===1?"<b>"+eur(alts[0].ecoAlt.price)+"</b>"+(alts[0].ecoAlt.per?" ("+eurC(alts[0].ecoAlt.per)+" a copia)":""):alts.map(p=>esc(p.title)+": <b>"+eur(p.ecoAlt.price)+"</b>").join(" · "))+"."+
    (alts.some(p=>p.ecoAlt.oc)?" Vuoi anche proteggerli? Con l'<b>Overcoat</b>, una vernice trasparente stampata al posto della pellicola di plastica: "+(alts.length===1?"<b>"+eur(alts[0].ecoAlt.oc.price)+"</b>":alts.filter(p=>p.ecoAlt.oc).map(p=>esc(p.title)+": <b>"+eur(p.ecoAlt.oc.price)+"</b>").join(" · "))+".":"")+
    " Chiedicelo e aggiorniamo il preventivo.</div></div></div>";
  /* proposta Overcoat per i prodotti laminati */
  const oca=d.products.filter(p=>p.ocAlt);
  if(oca.length)ecoAfter+="<div class='decobox docbox'><span class='dleaf'>"+DROP_SVG+"</span><div><div class='decot'>Scelta ecologica · Protezione Overcoat <span class='doctag'>senza pellicola di plastica</span></div><div class='decos'>Una vernice trasparente stampata direttamente dalla stampante sopra la grafica: protegge da graffi, umidità e sole senza aggiungere pellicola di plastica. "+
    (oca.length===1?"Lo stesso lavoro con l'Overcoat invece della laminazione: <b>"+eur(oca[0].ocAlt.price)+"</b>"+(oca[0].ocAlt.per?" ("+eurC(oca[0].ocAlt.per)+" a copia)":""):"Gli stessi lavori con l'Overcoat invece della laminazione: "+oca.map(p=>esc(p.title)+": <b>"+eur(p.ocAlt.price)+"</b>").join(" · "))+". Chiedicelo e aggiorniamo il preventivo.</div></div></div>";
  shipList(d).forEach(s=>{const info=shipInfoText(s),ref=s.whole?"per tutto l'ordine":s.forNum?"per il preventivo n. "+s.forNum:"";
    h+="<div class='dtile ship'><div class='dimg' style='background:"+s.icon.bg+";color:"+s.icon.fg+"'><span>"+esc(s.icon.t)+"</span></div><div class='dbody'><div class='dtitle'>Spedizione · "+esc(s.c)+"</div>"+(info?"<div class='dsub dwhen'>"+esc(info)+"</div>":"")+(ref?"<div class='dsub'>"+esc(ref)+"</div>":"")+"</div><div class='dprice'><b>"+eur(s.price)+"</b><small>al costo reale</small></div></div>"});
  return h+"</div>"+ecoAfter}
/* fogliolina della scelta ecologica (anche nella proforma) */
const leafSvg=s=>"<svg viewBox='0 0 24 24' width='"+s+"' height='"+s+"' aria-hidden='true'><path d='M4.5 19.5C4.5 10.5 10.5 4.5 20 4.5c0 9.5-6 15.5-15.5 15z' fill='#4caf50'/><path d='M4.5 19.5C8 15 11 12 15.5 8.5' stroke='#e8f5e9' stroke-width='1.6' fill='none' stroke-linecap='round'/></svg>";
const LEAF_SVG=leafSvg(15);
/* icona Overcoat ecologico: fogliolina + gocciolina verde */
const DROP_SVG="<svg viewBox='0 0 24 24' width='26' height='26' aria-hidden='true'><path d='M3.5 18.5C3.5 10.5 9 4.5 17.5 4.5c0 8.5-5.5 14-14 14z' fill='#4caf50'/><path d='M3.5 18.5C6.7 14.4 9.4 11.6 13.5 8.5' stroke='#e8f5e9' stroke-width='1.5' fill='none' stroke-linecap='round'/><path d='M19 12.2c-1.7 2.2-2.8 3.7-2.8 5a2.8 2.8 0 0 0 5.6 0c0-1.3-1.1-2.8-2.8-5z' fill='#2e7d32' stroke='#fff' stroke-width='1.2'/></svg>";
/* titolo per il cliente: i preventivi vecchi avevano "Stampa su <materiale>" */
function prodTitle(t){return /^Stampa su /.test(t||"")?"Adesivi personalizzati":(t||"Adesivi personalizzati")}
const fixProds=ps=>ps?ps.map(p=>Object.assign({},p,{title:prodTitle(p.title)})):ps;
/* spedizioni del documento (una o più, nelle unioni) */
function shipList(d){return Array.isArray(d.ship)?d.ship:(d.ship?[d.ship]:[])}
/* quantità consigliate compatte dentro il riquadro del prodotto (unioni) */
function miniTiers(t){const b0=t[0].per;return "<span class='mu'>Quantità consigliate:</span> "+t.slice(1).map(x=>"<span class='dchip"+(x.rec?" rec":"")+"'>"+(x.rec?"★ ":"")+qn(x.q)+" copie · "+eur(x.price)+(x.per<=b0*0.99?" <b>−"+num((1-x.per/b0)*100,0)+"%</b>":"")+"</span>").join(" ")}
function renderDocHtml(d){const el=$("dSheet");window.DOCTXT=docText(d);
const rows=d.lines.map(x=>x[2]==="h"?"<tr class='sec grp'><td>"+esc(x[0])+"</td><td class='r'>"+esc(x[3]||"")+"</td></tr>":"<tr><td>"+esc(x[0])+(x[1]?"<span class='mu'>"+esc(x[1])+"</span>":"")+"</td><td></td></tr>").join("");
let h="<div class='dh'><img src='"+LOGO+"' alt='WRAPPO'><div class='t'><b>"+esc(d.title||"Preventivo")+(d.num?" n. "+esc(d.num):"")+"</b>"+esc(d.date)+"<br>"+esc(d.sub||"Valido 30 giorni")+"</div></div>";
h+="<div class='meta'><div><small>Cliente</small>"+(esc(d.client)||"–")+"</div><div><small>Veicolo / oggetto</small>"+(esc(d.model)||"–")+"</div></div>";
h+=d.products&&d.products.length?docTiles(d):"<table><tr class='sec'><td colspan='2'>Descrizione del lavoro</td></tr>"+rows+"</table>";
const shs=shipList(d),sumP=(d.products||[]).reduce((a,p)=>a+(+p.price||0),0),sumS=shs.reduce((a,s)=>a+(+s.price||0),0);
h+="<table>"+(shs.length&&d.products&&d.products.length?"<tr><td>"+(d.products.length>1?"Prodotti":"Prodotto")+"</td><td class='r'>"+eur(sumP)+"</td></tr><tr><td>"+(shs.length>1?"Spedizioni":"Spedizione")+"</td><td class='r'>"+eur(sumS)+"</td></tr>":"")+"<tr class='tot'><td>"+(d.title?"Importo":DOCMODE?"Totale lavori":"Prezzo")+"</td><td class='r'>"+esc(d.price)+"</td></tr>";
if(d.perCopy&&!(d.products&&d.products.length))h+="<tr><td><span class='mu'>Prezzo per copia</span></td><td class='r'>"+esc(d.perCopy)+"</td></tr>";
if(d.bollo)h+="<tr><td>Marca da bollo</td><td class='r'>"+esc(d.bollo)+"</td></tr><tr class='tot'><td>Totale</td><td class='r'>"+esc(d.total)+"</td></tr>";
h+="</table>"+tiersHtml(d.tiers)+"<div class='note'>"+esc(d.note||"Importi senza IVA (regime forfettario). Il preventivo \u00e8 indicativo e pu\u00f2 variare in base al file definitivo e alle condizioni del supporto.")+"</div>";
if(d.pay&&d.pay.length)h+="<div class='note' style='margin-top:10px'><b>Dati per il pagamento</b><br>"+d.pay.map(esc).join("<br>")+"</div>";
if(d.internal&&$("dInt").checked)h+="<h3>Dettaglio costi interno (non per il cliente)</h3><table>"+$("res").innerHTML+"</table>";
el.innerHTML=h}
function singleData(it){return {num:it.num,date:new Date(it.created).toLocaleDateString("it-IT"),client:it.client,model:it.model,lines:it.lines&&it.lines.length?it.lines:[[it.model||"Lavoro",""]],price:eur(it.price),perCopy:"",bollo:it.bollo?eur(it.bollo):"",total:it.bollo?eur(it.total):"",internal:null,tiers:it.tiers||null,products:fixProds(it.products||null),ship:it.ship||null}}
function pfData(it,d){const f=D.pf||{},pay=[];if(f.intest)pay.push("Intestatario: "+f.intest);if(f.piva)pay.push("P.IVA: "+f.piva);if(f.banca)pay.push("Banca: "+f.banca);if(f.iban)pay.push("IBAN: "+f.iban);pay.push("Causale: proforma n. "+it.pf.num+(d.client?" - "+d.client:""));
return Object.assign({},d,{num:it.pf.num,date:new Date(it.pf.date).toLocaleDateString("it-IT"),title:"Fattura proforma",sub:"Rif. preventivo n. "+it.num,bollo:"",total:"",perCopy:"",pay,
note:"Documento non fiscale, valido come richiesta di pagamento. Importi senza IVA (regime forfettario)."+(it.bollo?" La fattura definitiva, emessa al pagamento, sar\u00e0 soggetta a marca da bollo da "+eur(it.bollo)+".":"")+(f.note?" "+f.note:"")})}
/* Proforma: apre la scheda Proforma (proforma.html) compilata con i dati del preventivo */
/* sposta la data di spedizione di un preventivo in archivio e lo risalva (stessa miniatura) */
function fixShipDate(q,iso){const th=(q.products||[]).map(p=>p.thumb||null);
  withEditor(()=>{hasFile=false;restore(Object.assign({},q.state,{shipDate:iso,shipDateM:"1"}));CURQ=q;saveQuote()});
  (q.products||[]).forEach((p,i)=>{if(!p.thumb&&th[i])p.thumb=th[i]});saveQ();
  if(CURQ&&CURQ.id===q.id){$("shipDate").value=iso;$("shipDateM").value="1";calc()}}
window.shipDateCheck=function(it){
  if(it.kind==="combo"){const s=comboShip(it);if(!s||!s.manualDate)return true;const iss=shipDayIssue(s.on);if(!iss)return true;const nd=nextWorkDay(s.on);
    if(!confirm("Unione n. "+it.num+": spedizione "+dLong(s.on)+".\n"+iss+"\n\nPrima di fare la proforma sposto la spedizione a "+dLong(nd)+"?\n(OK = sposta · Annulla = la cambio io)")){const h=$("qMergeHint");if(h)h.textContent="Proforma non creata: cambia la data di spedizione dell'unione n. "+it.num+" (pulsante Spedizione).";return false}
    it.oship=Object.assign(pickShip(s),{date:isoDay(nd)});saveQ();return true}
  const parts=it.kind==="combo"?(it.parts||[]).map(pt=>Q.items.find(q=>q.id===pt.id)).filter(Boolean):[it];
  for(const q of parts){const s=q.state||{};if(!((+s.shipC||0)>0)||s.shipDateM!=="1"||!s.shipDate)continue;
    const iss=shipDayIssue(s.shipDate+"T12:00:00");if(!iss)continue;const nd=nextWorkDay(s.shipDate+"T12:00:00");
    if(!confirm("Preventivo n. "+q.num+": spedizione "+dLong(s.shipDate+"T12:00:00")+".\n"+iss+"\n\nPrima di fare la proforma sposto la spedizione a "+dLong(nd)+"?\n(OK = sposta · Annulla = la cambio io)")){setHint("Proforma non creata: cambia la data di spedizione del preventivo n. "+q.num+" (sezione 8).");const h=$("qMergeHint");if(h)h.textContent="Proforma non creata: cambia la data di spedizione del preventivo n. "+q.num+".";return false}
    fixShipDate(q,isoDay(nd))}
  return true};
function makeProforma(it){if(window.shipDateCheck&&!shipDateCheck(it))return;
const ref=n=>n?" (rif. preventivo n. "+n+")":"";
/* voci con i dettagli per i riquadri della proforma (meta): prodotto e spedizione separati */
const pm=p=>({kind:"prod",eco:!!p.eco,oc:!!p.oc,ecoAlt:p.ecoAlt||null,ocAlt:p.ocAlt||null,title:p.title,sub:p.sub||"",feats:(p.feats||[]).slice(0,3),thumb:p.thumb&&p.thumb.url?p.thumb.url:"",per:p.one?null:p.per||null,qty:p.one?null:p.qty||null,one:!!p.one,list:p.list||null,pct:p.pct||null});
let items;
const shipItem=s=>({d:"Spedizione "+s.c+(s.s?" "+s.s:"")+(s.to?" → "+s.to:"")+(s.whole?" (tutto l'ordine)":s.forNum?" (preventivo n. "+s.forNum+")":""),p:+s.price,q:1,
    meta:{kind:"ship",title:"Spedizione · "+s.c,sub:s.whole?"per tutto l'ordine":s.forNum?"per il preventivo n. "+s.forNum:"",info:shipInfoText(s),icon:s.icon}});
if(it.kind==="combo"){const cp=comboParts(it);
  items=cp.products.map((p,i)=>({d:p.title+(p.qty>1?" – "+qn(p.qty)+" copie":"")+ref(p.num),p:+p.price||0,q:1,meta:Object.assign(pm(p),{tiers:p.tiers||null})}));
  (cp.ship||[]).forEach(s=>items.push(shipItem(s)))}
else if(it.products&&it.products[0]){const p0=fixProds(it.products)[0];
  items=[{d:(it.model||p0.title)+(it.n>1&&!p0.one?" – "+qn(it.n)+" copie":"")+ref(it.num),p:+p0.price||0,q:1,meta:pm(p0)}];
  if(it.ship&&it.ship.price>0)items.push(shipItem(it.ship))}
else items=[{d:(it.model||"Lavoro")+(it.n>1?" – "+qn(it.n)+" copie":"")+ref(it.num),p:+it.price||0,q:1}];
const reuse=it.pf&&it.pf.num&&!/^PF-/.test(it.pf.num)?it.pf.num:null;
closeDoc();tab(6);
const f=$("pfFrame");
const q={num:reuse,client:it.client||"",items,bollo:!!it.bollo,tiers:it.kind==="combo"?null:(it.tiers||null)};
/* aperto da file:// la proforma è "un altro sito" per il browser: si passa con postMessage (risposta in wrappo-pf-qdone) */
let direct=null;try{direct=f.contentWindow&&f.contentWindow.importQuote?true:false}catch(e){direct=null}
if(direct===null){const m={type:"wrappo-pf-q",id:it.id,q};if(window.PFREADY)f.contentWindow.postMessage(m,"*");else (window.PFWAIT=window.PFWAIT||[]).push(m);return}
const go=()=>{const num=f.contentWindow.importQuote(q);
  it.pf={num,date:new Date().toISOString()};saveQ();renderArchive()};
if(direct)go();else f.addEventListener("load",go,{once:true})}
window.addEventListener("message",e=>{const f=$("pfFrame");if(!f||e.source!==f.contentWindow||!e.data||e.data.type!=="wrappo-pf-qdone"||!e.data.num)return;
  const it=Q.items.find(x=>x.id===e.data.id);if(it){it.pf={num:e.data.num,date:new Date().toISOString()};saveQ();renderArchive()}});
/* preventivo arrivato dal preventivatore online tramite la pagina «ricevi» (main.py, porta 47824): chiede conferma e crea la proforma */
window.wrappoWebPf=function(d){const f=$("pfFrame");
  setTimeout(()=>{const run=()=>{const w=f.contentWindow.webQuoteCheck(d);if(!w)return;
      if(!confirm("Dal preventivatore online è arrivato il preventivo n. "+(w.num||"?")+" · "+(w.client||"senza cliente")+" · "+eur(w.total)+".\n\nCreo la fattura proforma?"))return;
      closeDoc();tab(6);f.contentWindow.importWebQuote(d)};
    if(f.contentWindow&&f.contentWindow.webQuoteCheck)run();else f.addEventListener("load",run,{once:true})},0);
  return true};
function comboData(it){const lines=[];it.parts.forEach((pt,i)=>{lines.push([(pt.model||"Lavoro "+(i+1))+(pt.num?" · n. "+pt.num:""),"","h",eur(pt.price)]);(pt.lines&&pt.lines.length?pt.lines:[["Lavoro",""]]).forEach(l=>lines.push([l[0],l[1]||""]))});
return {num:it.num,date:new Date(it.created).toLocaleDateString("it-IT"),client:it.client,model:it.parts.length+" lavori",lines,price:eur(it.price),perCopy:"",bollo:it.bollo?eur(it.bollo):"",total:it.bollo?eur(it.total):"",internal:null,
  ...comboParts(it)}}
/* unione: per ogni lavoro prende i dati aggiornati dal preventivo originale in archivio (prodotto, spedizione, quantità) */
function comboParts(it){const products=[],ship=[];
  it.parts.forEach((pt,i)=>{const src=Q.items.find(x=>x.id===pt.id)||pt,p0=src.products&&src.products[0]||null,sh=src.ship||null;
    const shipP=sh?+sh.price||0:(+pt.shipPrice||0),price=p0?+p0.price:(+pt.price-shipP);
    products.push({title:pt.model||src.model||prodTitle(p0&&p0.title),
      sub:[p0?p0.sub:pt.sub,pt.num?"preventivo n. "+pt.num:""].filter(Boolean).join(" · "),one:!!(p0&&p0.one),
      feats:p0?p0.feats||[]:(pt.lines||[]).filter(l=>l[2]!=="h"&&!/^Spedizione/.test(l[0])).map(l=>l[0]+(l[1]?": "+l[1]:"")),
      qty:p0&&p0.one?null:pt.n||src.n||null,price,per:!(p0&&p0.one)&&(pt.n||src.n)>1?price/(pt.n||src.n):null,thumb:(p0&&p0.thumb)||pt.thumb||null,
      list:p0&&p0.list||null,pct:p0&&p0.pct||null,tiers:src.tiers||null,num:pt.num,eco:!!(p0&&p0.eco),oc:!!(p0&&p0.oc),ecoAlt:p0&&p0.ecoAlt||null,ocAlt:p0&&p0.ocAlt||null});
  });
  const cs=comboShip(it);return {products,ship:cs?[cs]:null}}
/* ===== Unioni: UNA spedizione per tutto l'ordine (richiesta utente) =====
   it.oship: scelta a mano {c,s,days,drop,to,price,icon,date?} oppure {none:true}; se manca, in automatico la più cara tra i lavori */
function comboPartItems(it){return (it.parts||[]).map(pt=>Q.items.find(x=>x.id===pt.id)).filter(Boolean)}
const SHIPKEYS=["c","s","days","drop","to","price","icon","date"];
const pickShip=s=>{const o={};SHIPKEYS.forEach(k=>{if(s&&s[k]!==undefined)o[k]=s[k]});return o};
window.comboShip=function(it){if(it.oship&&it.oship.none)return null;
  let s=it.oship&&+it.oship.price>0?pickShip(it.oship):null,auto=false;
  if(!s){const all=comboPartItems(it).map(q=>q.ship&&+q.ship.price>0?q.ship:null).filter(Boolean);if(!all.length)return null;s=pickShip(all.reduce((a,b)=>+b.price>+a.price?b:a));delete s.date;auto=true}
  if(!s.icon&&window.carrierBrand){const b=carrierBrand(s.c);s.icon={bg:b.bg,fg:b.fg,t:b.t}}
  const rd=comboPartItems(it).map(q=>q.state&&q.state.shipDate?new Date(q.state.shipDate+"T12:00:00"):null).filter(Boolean);
  const on=s.date?new Date(s.date+"T12:00:00"):nextWorkDay(rd.length?rd.reduce((a,b)=>b>a?b:a):new Date());
  return Object.assign(s,{whole:true,auto,manualDate:!!s.date,on:on.toISOString(),eta:s.days!=null?addWorkDays(on,s.days).toISOString():""})};
/* prezzo dell'unione = prodotti + una sola spedizione */
window.comboRefresh=function(it){const cp=comboParts(it),tot=cp.products.reduce((a,p)=>a+(+p.price||0),0)+(cp.ship?cp.ship.reduce((a,s)=>a+(+s.price||0),0):0);
  const price=Math.round(tot*100)/100,bollo=price>77.47?D.s.bollo:0;
  if(price!==it.price||bollo!==it.bollo||Math.round((price+bollo)*100)/100!==it.total){it.price=price;it.bollo=bollo;it.total=Math.round((price+bollo)*100)/100;return true}return false};
function openCombo(it,pf){DOCMODE=it;DOCPF=!!pf;let d=it.kind==="combo"?comboData(it):singleData(it);if(pf)d=pfData(it,d);window.DOCDATA=d;renderDocHtml(d);$("doc").classList.add("on");document.body.classList.add("pdoc");$("doc").scrollTop=0}
function openDoc(){DOCMODE=null;DOCPF=false;buildDoc();$("doc").classList.add("on");document.body.classList.add("pdoc");$("doc").scrollTop=0}
function closeDoc(){$("doc").classList.remove("on");document.body.classList.remove("pdoc")}
$("openDoc").onclick=openDoc;$("dClose").onclick=closeDoc;$("dInt").onchange=()=>{if(DOCMODE)openCombo(DOCMODE,DOCPF);else buildDoc()};
$("dCopy").onclick=()=>{const t=window.DOCTXT||"";const ok=()=>{$("dHint").textContent="Testo copiato: incollalo in email o WhatsApp."};const fb=()=>{const a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(e){$("dHint").textContent="Copia non riuscita."}a.remove()};try{navigator.clipboard.writeText(t).then(ok,fb)}catch(e){fb()}};
$("dPrint").onclick=()=>{try{window.print()}catch(e){}$("dHint").textContent="Se la stampa non parte, premi Ctrl+P (Cmd+P su Mac) e scegli \"Salva come PDF\"."};
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDoc()});

const nrm=t=>String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
function findVeh(t){const q=nrm(t);if(!q)return null;const ex=VEH.find(v=>nrm(v.n)===q);if(ex)return ex;const tk=q.split(" "),r=VEH.filter(v=>{const n=nrm(v.n);return tk.every(x=>n.includes(x))});return r.length===1?r[0]:null}
let vSel=-1;
function vMatches(){const q=nrm($("mod").value);if(!q)return [];const tk=q.split(" ");
return VEH.filter(v=>{const n=nrm(v.n);return tk.every(x=>n.includes(x))}).sort((a,b)=>(nrm(b.n).startsWith(q)-nrm(a.n).startsWith(q))||a.n.localeCompare(b.n)).slice(0,8)}
function vShow(){const l=$("vList"),r=vMatches();vSel=-1;
if(!r.length||(r.length===1&&nrm(r[0].n)===nrm($("mod").value))){l.style.display="none";return}
l.innerHTML="";r.forEach((v,i)=>{const d=document.createElement("div");d.className="vi";d.dataset.i=i;
const a=document.createElement("span");a.textContent=v.n;const b=document.createElement("small");b.textContent="\u2248 "+v.m+" m\u00b2";d.appendChild(a);d.appendChild(b);
d.onmousedown=e=>{e.preventDefault();vPick(v)};l.appendChild(d)});l.style.display="block"}
function vPick(v){$("mod").value=v.n;$("vList").style.display="none";if($("vFull").checked||true){$("appCx").value=v.t==="v"?"1":"2";$("appArea").dataset.m=""}calc()}
$("mod").addEventListener("input",vShow);$("mod").addEventListener("focus",vShow);
$("mod").addEventListener("blur",()=>setTimeout(()=>{$("vList").style.display="none"},120));
$("mod").addEventListener("keydown",e=>{const l=$("vList"),it=[...l.children];if(l.style.display!=="block"||!it.length)return;
if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();vSel=(vSel+(e.key==="ArrowDown"?1:-1)+it.length)%it.length;it.forEach((x,i)=>x.classList.toggle("on",i===vSel))}
else if(e.key==="Enter"&&vSel>=0){e.preventDefault();vPick(vMatches()[vSel])}else if(e.key==="Escape"){l.style.display="none"}});
$("vFull").addEventListener("change",()=>{
/* sul wrap completo il plotter non serve: si spegne da solo e torna com'era se spegni il wrap */
if(!window.PXHOLD){if($("vFull").checked){$("sg").checked=false;$("cut").dataset.prev=$("cut").checked?"1":"0";$("cut").checked=false}else if($("cut").dataset.prev){$("cut").checked=$("cut").dataset.prev==="1";$("cut").dataset.prev=""}}
/* acceso a mano: passa alla pellicola wrap, se c'è (un preventivo riaperto tiene il suo materiale) */
if($("vFull").checked&&!window.PXHOLD&&!/wrap/i.test(mName("mat"))){const i=D.mats.findIndex(m=>m.t==="p"&&/wrap/i.test(m.n));if(i>=0){$("mat").value=String(i);$("whiteM").value="";$("eco").checked=false}}
if($("vFull").checked){const v=findVeh($("mod").value);if(v)$("appCx").value=v.t==="v"?"1":"2";$("appArea").dataset.m=""}calc()});
$("vMan").addEventListener("input",calc);

/* ===== Archivio preventivi ===== */
const SNAP=["cli","mod","W","H","N","gap","dpi","cut","lock","sg","sgMount","sgCut","sgInst","gfx","gfxH","gfxFix","app","appArea","appCx","appDis","appKm","appStrip","appBad","err","errM","errL","vFull","vMan","shipC","shipL","compCat","pxCli","pxDisc","priceOv","pxLvl","tierShow","tierQ","pxShow","shipInfo","ext","extFmt","extSup","extCost","extShip","extMk","extPaper","extDays","shipDate","shipDateM","cutType","eco","oc","vKind","cName","cFin","cCode","cPrice","white","whiteM"];
/* whiteM "1" = scelto a mano: i preventivi salvati prima del bianco restano senza bianco, al loro prezzo */
const PXDEF={vKind:"print",cName:"",cFin:"Lucido",cCode:"",cPrice:"",white:false,whiteM:"1",cutType:"mezzo",eco:false,oc:false,compCat:"",pxCli:"p",pxDisc:"10",priceOv:"",pxLvl:"",pxShow:true,tierShow:true,tierQ:"",shipInfo:"",ext:false,extFmt:"8.5x5.5",extSup:"Pixartprinting",extCost:"",extShip:"0",extMk:"30",extPaper:"",extDays:"2",shipDate:"",shipDateM:""};
let Q;try{Q=JSON.parse(localStorage.getItem("prev_q1"))}catch(e){Q=null}
if(!Q||!Array.isArray(Q.items))Q={counter:{},items:[]};
/* sito 3.4: la proforma online era in it.pfOn → ora come nel PC in it.pf (così «Proforma» riusa lo stesso numero) */
Q.items.forEach(x=>{if(x.pfOn&&(!x.pf||/^PF-/.test(x.pf.num||""))){if(x.pf)x.pfOld=x.pf;x.pf=x.pfOn;delete x.pfOn}});
const saveQ=()=>{try{localStorage.setItem("prev_q1",JSON.stringify(Q))}catch(e){}};
const mName=id=>{const m=D.mats[$(id).value];return m?m.n:""};
function snapshot(){const s={};SNAP.forEach(i=>{const e=$(i);s[i]=e.type==="checkbox"?e.checked:e.value});
s.matN=mName("mat");s.lamN=$("lam").value!==""?mName("lam"):"";s.supN=$("sup").value!==""?mName("sup"):"";s.areaManual=$("appArea").dataset.m||"";return s}
function restore(s){window.VSAVE=null;window.VLAST=null;window.PXHOLD=true;
const byName=(id,n)=>{const i=D.mats.findIndex(m=>m.n===n);$(id).value=i>=0?String(i):(id==="lam"?"":$(id).value)};
SNAP.forEach(i=>{const e=$(i);if(s[i]===undefined){if(i in PXDEF){if(e.type==="checkbox")e.checked=!!PXDEF[i];else e.value=PXDEF[i]}return}if(e.type==="checkbox")e.checked=!!s[i];else e.value=s[i]});
byName("mat",s.matN);byName("lam",s.lamN);if(s.supN)byName("sup",s.supN);
$("appArea").dataset.m=s.areaManual||"";
["gfx","sg","app","vFull"].forEach(i=>$(i).dispatchEvent(new Event("change")));
/* un preventivo riaperto tiene il suo prezzo: il livello scelto si ricalcola solo se poi cambi qualcosa */
$("appBox").classList.toggle("hide",!$("app").checked);window.PXHOLD=false;window.PXREF=null;UI.ship=UI.gfx=false;$("cut").dataset.prev="";calc()}
function saveQuote(){if(!LAST){setHint("Completa il preventivo prima di salvarlo.");return false}
const now=new Date(),y=now.getFullYear();let it=CURQ?Q.items.find(x=>x.id===CURQ.id):null;
if(!it){const n=(Q.counter[y]||0)+1;Q.counter[y]=n;it={id:"q"+Date.now()+Math.random().toString(36).slice(2,6),num:y+"-"+String(n).padStart(3,"0"),created:now.toISOString(),status:"Bozza"};Q.items.unshift(it)}
Object.assign(it,{updated:now.toISOString(),client:$("cli").value.trim(),model:$("mod").value.trim(),price:LAST.price,bollo:LAST.bollo,total:LAST.price+LAST.bollo,state:snapshot(),lines:(buildDoc(),window.DOCDATA?window.DOCDATA.lines:[]),tiers:window.DOCDATA?window.DOCDATA.tiers||null:null,products:window.DOCDATA?window.DOCDATA.products||null:null,ship:window.DOCDATA?window.DOCDATA.ship||null:null,n:Math.max(1,Math.floor(+$("N").value)||1)});
CURQ=it;saveQ();renderArchive();setHint("Salvato come n. "+it.num);return true}
function setHint(t){["saveHint","dHint"].forEach(i=>{if($(i))$(i).textContent=t})}
$("saveQ").onclick=saveQuote;
$("newQ").onclick=()=>{CURQ=null;$("cli").value="";$("mod").value="";$("shipC").value="";$("shipL").value="";Object.keys(PXDEF).filter(k=>k!=="cutType"&&k!=="eco"&&k!=="oc").forEach(k=>{const e=$(k);if(e.type==="checkbox")e.checked=!!PXDEF[k];else e.value=PXDEF[k]});$("whiteM").value="";UI.ship=UI.gfx=false;if($("cut").dataset.prev){$("cut").checked=$("cut").dataset.prev==="1"}window.VSAVE=null;window.VLAST=null;["vFull","sg","gfx","app"].forEach(i=>$(i).checked=false);calc();setHint("Nuovo preventivo: i dati cliente sono stati svuotati.")};
$("dSave").onclick=()=>{if(DOCMODE){setHint("Questo documento \u00e8 gi\u00e0 in archivio.");return}if(saveQuote())buildDoc()};
const SELQ=new Set();
let SHIPOPEN=null;
function renderComboShip(x,el){const s=comboShip(x),opts=comboPartItems(x).filter(q=>q.ship&&+q.ship.price>0),n=(x.parts||[]).length;
  const ico=i=>i?`<span class="cico" style="background:${i.bg};color:${i.fg}">${esc(i.t)}</span>`:"";
  let h=`<div class="qvar"><div class="qvh"><b>Spedizione unica · unione n. ${esc(x.num)}</b><span class="mu">Un solo pacco per i ${n} lavori: il cliente paga una sola spedizione e il totale dell'unione si aggiorna da solo.</span></div>`;
  h+=s?`<div class="cship">${ico(s.icon)}<div><b>Spedizione · ${esc(s.c)}</b>${s.s?" "+esc(s.s):""} · <b>${eur(+s.price)}</b><div class="mu">Spedizione ${dLong(s.on)}${s.eta?" · consegna prevista "+dLong(s.eta):""}${s.to?" · "+esc(s.to):""}${s.auto?" · scelta in automatico (la più cara dei lavori): confermala o cambiala":""}</div></div></div>`
     :`<div class="cship"><div><b>Nessuna spedizione</b><div class="mu">Ritiro o consegna a mano.</div></div></div>`;
  h+=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">`+opts.map((q,i)=>`<button type="button" class="btn" data-use="${i}">Usa ${esc(q.ship.c)}${q.ship.s?" "+esc(q.ship.s):""} · ${eur(+q.ship.price)} <span class="mu">(dal n. ${esc(q.num)})</span></button>`).join("")+
     `<button type="button" class="btn p" data-a="pl">Scegli il corriere in Spedizioni</button><button type="button" class="btn" data-a="none">Nessuna spedizione</button></div>`;
  h+=`<div class="grid" style="grid-template-columns:1.4fr 1fr auto;gap:8px;margin-top:10px;align-items:end"><label>Corriere e servizio (a mano)<input type="text" data-f="c" placeholder="es. BRT Standard"></label><label>Prezzo (€)<input type="number" step="0.01" min="0" data-f="p"></label><button type="button" class="btn" data-a="man">Salva a mano</button></div>`;
  if(s){const iss=s.manualDate?shipDayIssue(s.on):"";
    h+=`<div class="grid" style="grid-template-columns:1fr auto;gap:8px;margin-top:10px;align-items:end"><label>Data di spedizione dell'ordine<input type="date" data-f="d" value="${isoDay(s.on)}"></label>${s.manualDate?`<button type="button" class="btn" data-a="auto">Calcola in automatico</button>`:"<span class='mu'>calcolata: quando è pronto l'ultimo lavoro</span>"}</div>`+
      (iss?`<div class="sdwarn">⚠ ${esc(iss)} <button type="button" class="btn" data-a="fix">Sposta a ${dLong(nextWorkDay(s.on))}</button></div>`:"")}
  h+=`<div style="margin-top:10px"><button type="button" class="btn" data-a="close">Chiudi</button></div></div>`;
  el.innerHTML=h;
  const done=()=>{comboRefresh(x);saveQ();renderArchive()},keepDate=()=>x.oship&&x.oship.date?{date:x.oship.date}:{};
  el.querySelectorAll("[data-use]").forEach(b=>b.onclick=()=>{const k=keepDate();x.oship=pickShip(opts[+b.dataset.use].ship);delete x.oship.date;Object.assign(x.oship,k);done()});
  el.querySelector("[data-a=none]").onclick=()=>{x.oship={none:true};done()};
  el.querySelector("[data-a=close]").onclick=()=>{SHIPOPEN=null;renderArchive()};
  el.querySelector("[data-a=pl]").onclick=()=>{window.SHIPFOR=x.id;$("shipForT").textContent="Spedizione unica per l'unione n. "+x.num+" ("+n+" lavori, "+(x.client||"cliente")+"): inserisci CAP, misure e peso del pacco unico, poi premi «Aggiungi al preventivo» sul corriere scelto.";$("shipForBar").classList.remove("hide");tab(5)};
  el.querySelector("[data-a=man]").onclick=()=>{const c=el.querySelector("[data-f=c]").value.trim(),p=+el.querySelector("[data-f=p]").value||0;if(!c||!(p>0)){el.querySelector("[data-f=c]").focus();return}
    const b=carrierBrand(c);x.oship=Object.assign({c:b.n===c||!b.n?c:b.n,s:b.n&&b.n!==c?c.replace(new RegExp(b.n,"i"),"").trim():"",days:null,drop:null,to:"",price:Math.round(p*100)/100,icon:{bg:b.bg,fg:b.fg,t:b.t}},keepDate());done()};
  const di=el.querySelector("[data-f=d]");if(di)di.onchange=()=>{if(!di.value)return;x.oship=Object.assign(pickShip(s),{date:di.value});done()};
  const au=el.querySelector("[data-a=auto]");if(au)au.onclick=()=>{x.oship=pickShip(s);delete x.oship.date;done()};
  const fx=el.querySelector("[data-a=fix]");if(fx)fx.onclick=()=>{x.oship=Object.assign(pickShip(s),{date:isoDay(nextWorkDay(s.on))});done()}}
$("shipForX").onclick=()=>{window.SHIPFOR=null;$("shipForBar").classList.add("hide")};
function renderArchive(){{let ch=false;Q.items.forEach(x=>{if(x.kind==="combo"&&comboRefresh(x))ch=true});if(ch)saveQ()}
const t=$("qTab"),q=nrm($("qSearch").value),f=$("qFilter").value;
const items=Q.items.filter(x=>(!f||x.status===f)&&(!q||nrm([x.num,x.client,x.model].join(" ")).includes(q)));
const tot=items.filter(x=>!x.merged).reduce((a,x)=>a+x.total,0);
$("qSum").textContent=items.length+(items.length===1?" preventivo":" preventivi")+" · totale "+eur(tot)+(Q.items.length!==items.length?" (su "+Q.items.length+" in archivio)":"")+(items.some(x=>x.merged)?" · i lavori già uniti non sono contati due volte":"");
[...SELQ].forEach(id=>{if(!Q.items.some(x=>x.id===id&&x.kind!=="combo"))SELQ.delete(id)});
$("qMerge").disabled=SELQ.size<2;$("qMerge").textContent="Unisci selezionati"+(SELQ.size?" ("+SELQ.size+")":"");
t.innerHTML="<tr><th></th><th>N.</th><th>Data</th><th>Cliente</th><th>Veicolo / oggetto</th><th class='r'>Totale</th><th>Stato</th><th></th></tr>";
if(!items.length){const r=document.createElement("tr"),c=document.createElement("td");c.colSpan=8;c.className="mu";c.textContent=Q.items.length?"Nessun preventivo trovato.":"Nessun preventivo salvato: usa “Salva nell’archivio” dal preventivo.";r.appendChild(c);t.appendChild(r);return}
items.forEach(x=>{const r=document.createElement("tr");
const td=(txt,cls)=>{const c=document.createElement("td");c.textContent=txt;if(cls)c.className=cls;r.appendChild(c);return c};
const ck=document.createElement("td");if(x.kind!=="combo"){const cb=document.createElement("input");cb.type="checkbox";cb.checked=SELQ.has(x.id);cb.style.width="auto";cb.setAttribute("aria-label","Seleziona "+x.num);cb.onchange=()=>{if(cb.checked)SELQ.add(x.id);else SELQ.delete(x.id);renderArchive()};ck.appendChild(cb)}r.appendChild(ck);
const n=td(x.num);if(x.kind==="combo"){const b=document.createElement("span");b.className="chip ok";b.style.marginLeft="6px";b.textContent="Unione";n.appendChild(b)}if(x.pf){const b=document.createElement("small");b.className="mu";b.style.display="block";b.textContent="Proforma "+x.pf.num;n.appendChild(b)}if(x.pfSent){const b=document.createElement("small");b.className="mu";b.style.display="block";b.textContent="Inviato al PC il "+new Date(x.pfSent).toLocaleDateString("it-IT");n.appendChild(b)}if(x.kind!=="combo"&&x.merged){const b=document.createElement("small");b.className="mu";b.style.display="block";b.textContent="unito in "+x.merged;n.appendChild(b)}if(x.kind!=="combo"&&x.state){const b=document.createElement("small");b.className="mu";b.style.display="block";b.textContent=(x.varOf?"variante di "+x.varOf+" · ":"")+varLabel(x.state);n.appendChild(b)}
td(new Date(x.created).toLocaleDateString("it-IT"));td(x.client||"–");td(x.model||"–");td(eur(x.total),"r");
const sc=document.createElement("td"),sel=document.createElement("select");["Bozza","Inviato","Accettato","Rifiutato"].forEach(s=>{const o=document.createElement("option");o.textContent=s;sel.appendChild(o)});sel.value=x.status;sel.style.minWidth="118px";sel.style.width="118px";sel.onchange=()=>{const was=x.status;x.status=sel.value;if(x.status==="Accettato"&&was!=="Accettato"){x.acceptedAt=new Date().toISOString();saveQ();renderArchive();printOrder(x)}else{saveQ();renderArchive()}};sc.appendChild(sel);r.appendChild(sc);
const ac=document.createElement("td");ac.className="qact";
const b1=document.createElement("button");b1.className="btn";b1.textContent="Apri";b1.onclick=()=>{if(x.kind==="combo"){openCombo(x,false)}else{CURQ=x;restore(x.state);tab(1);setHint("Aperto n. "+x.num)}};
const b2=document.createElement("button");b2.className="btn";b2.textContent="Elimina";b2.style.marginLeft="6px";let armed=false;
b2.onclick=()=>{if(!armed){armed=true;b2.textContent="Sicuro?";setTimeout(()=>{armed=false;b2.textContent="Elimina"},3000)}else{if(x.kind==="combo")Q.items.forEach(y=>{if(y.merged===x.num)delete y.merged});Q.items=Q.items.filter(y=>y.id!==x.id);SELQ.delete(x.id);if(CURQ&&CURQ.id===x.id)CURQ=null;saveQ();renderArchive()}};
const b3=document.createElement("button");b3.className="btn";b3.textContent=x.pf?"Proforma":"Crea proforma";b3.style.marginLeft="6px";b3.onclick=()=>makeProforma(x);ac.appendChild(b1);if(!IS_PC){[["Invia al PC","Apre WRAPPO per PC con i dati di questo preventivo (WRAPPO deve essere aperto)",()=>sendToPc(x)],["Scarica per proforma","File da importare in WRAPPO per PC (Proforma → «Importa preventivo (file)»)",()=>downloadPf(x)]].forEach(z=>{const b=document.createElement("button");b.className="btn";b.textContent=z[0];b.title=z[1];b.style.marginLeft="6px";b.onclick=z[2];ac.appendChild(b)})}
if(x.kind!=="combo"&&x.state&&!x.state.ext&&!(x.state.vFull&&x.state.vKind==="solid")){const b4=document.createElement("button");b4.className="btn"+(VAROPEN===x.id?" p":"");b4.textContent="Materiale e protezione";b4.style.marginLeft="6px";b4.title="Cambia materiale e laminazione / Overcoat senza rifare il preventivo";b4.onclick=()=>toggleVariants(x);ac.appendChild(b4)}
if(x.kind==="combo"){const b6=document.createElement("button");b6.className="btn"+(SHIPOPEN===x.id?" p":"");b6.textContent="Spedizione";b6.style.marginLeft="6px";b6.title="Una sola spedizione per tutto l'ordine";b6.onclick=()=>{SHIPOPEN=SHIPOPEN===x.id?null:x.id;VAROPEN=null;renderArchive()};ac.appendChild(b6)}
if(x.status==="Accettato"){const b5=document.createElement("button");b5.className="btn p";b5.textContent="Ordine di lavoro";b5.style.marginLeft="6px";b5.title="PDF per te: materiale da ordinare, lavorazioni, spedizione e consegna";b5.onclick=()=>printOrder(x);ac.appendChild(b5)}
ac.appendChild(b3);ac.appendChild(b2);r.appendChild(ac);t.appendChild(r);
if(SHIPOPEN===x.id&&x.kind==="combo"){const vr=document.createElement("tr"),vc=document.createElement("td");vc.colSpan=8;vc.className="qvarcell";vr.appendChild(vc);t.appendChild(vr);renderComboShip(x,vc)}
if(VAROPEN===x.id){const vr=document.createElement("tr"),vc=document.createElement("td");vc.colSpan=8;vc.className="qvarcell";vr.appendChild(vc);t.appendChild(vr);renderVariants(x,vc)}})}
/* ===== Archivio: stesso lavoro con altro materiale e altra protezione (laminazione / Overcoat / nessuna) ===== */
let VAROPEN=null,VARGRID=null;const VARSEL=new Set();
function varLabel(s){return s.vFull&&s.vKind==="solid"?"Tinta unita · "+solidOf(s):(s.matN||"materiale ?")+" · "+(s.oc?"Overcoat":s.lamN?s.lamN:"senza protezione")}
function varProts(){return [{k:"",n:"Senza protezione"}].concat(D.mats.filter(m=>m.t==="l").map(m=>({k:"l:"+m.n,n:m.n}))).concat([{k:"oc",n:"Overcoat (senza pellicola)"}])}
const protOf=s=>s.oc?"oc":(s.lamN&&D.mats.some(m=>m.t==="l"&&m.n===s.lamN)?"l:"+s.lamN:"");
function varState(s,matN,prot){const v=JSON.parse(JSON.stringify(s));if(matN!==s.matN)v.whiteM="";v.matN=matN;v.eco=isPaper({n:matN});v.oc=prot==="oc";v.lamN=prot.indexOf("l:")===0?prot.slice(2):"";return v}
/* esegue fn con il preventivo aperto messo da parte e poi lo rimette com'era */
function withEditor(fn){const keep=snapshot(),cq=CURQ,th=window.FILETHUMB,hf=hasFile;try{return fn()}finally{CURQ=cq;window.FILETHUMB=th;hasFile=hf;restore(keep)}}
/* prezzo (spedizione compresa) di una variante; con prezzo a mano segue la stessa proporzione */
function varPrice(s,v,base){const ov=+s.priceOv||0,ship=Math.max(0,+s.shipC||0);restore(Object.assign({},v,{priceOv:""}));if(!LAST)return null;let p=LAST.price,o="";
  if(ov>0&&base>ship){o=Math.round(ov*(p-ship)/(base-ship)*100)/100;p=o+ship}return {price:p,ov:o}}
function computeVarGrid(x){const s=x.state,mats=D.mats.filter(m=>m.t==="p"),pr=varProts();
  return withEditor(()=>{let base=0;if(+s.priceOv>0){restore(Object.assign({},s,{priceOv:""}));base=LAST?LAST.price:0}
    return {mats:mats.map(m=>m.n),prots:pr,cells:mats.map(m=>pr.map(p=>varPrice(s,varState(s,m.n,p.k),base)))}})}
function toggleVariants(x){VARSEL.clear();if(VAROPEN===x.id){VAROPEN=null;VARGRID=null}else{VAROPEN=x.id;VARGRID=computeVarGrid(x)}renderArchive()}
function renderVariants(x,el){const g=VARGRID;if(!g){el.textContent="";return}
  const cur=x.state.matN+"|"+protOf(x.state);
  let h="<div class='qvar'><div class='qvh'><b>Materiale e protezione · n. "+x.num+(x.model?" · "+x.model.replace(/</g,"&lt;"):"")+"</b><span class='mu'> Prezzi del preventivo con ogni materiale e protezione (spedizione compresa"+(+x.state.priceOv>0?"; prezzo a mano: stessa proporzione":"")+"). Clicca uno o più prezzi, poi salva.</span></div>";
  h+="<div class='vscroll'><table class='vgrid'><tr><th>Materiale</th>"+g.prots.map(p=>"<th class='r'>"+p.n.replace(/</g,"&lt;")+"</th>").join("")+"</tr>";
  g.mats.forEach((m,i)=>{h+="<tr><td>"+m.replace(/</g,"&lt;")+(isPaper({n:m})?" <span class='vleaf'>carta</span>":"")+"</td>";
    g.prots.forEach((p,j)=>{const c=g.cells[i][j],k=i+":"+j,isCur=cur===m+"|"+p.k;
      h+="<td class='r'>"+(c?"<button type='button' class='vcell"+(isCur?" cur":"")+(VARSEL.has(k)?" sel":"")+"' data-k='"+k+"'"+(isCur?" title='combinazione attuale'":"")+">"+eur(c.price)+(isCur?"<small>attuale</small>":"")+"</button>":"–")+"</td>"});h+="</tr>"});
  h+="</table></div><div style='display:flex;margin-top:10px;gap:8px;flex-wrap:wrap'><button type='button' class='btn p' data-a='new'"+(VARSEL.size?"":" disabled")+">Salva come nuov"+(VARSEL.size>1?"i preventivi ("+VARSEL.size+")":"o preventivo")+"</button>"+
    "<button type='button' class='btn' data-a='apply'"+(VARSEL.size===1?"":" disabled")+">Applica a questo preventivo</button><button type='button' class='btn' data-a='close'>Chiudi</button></div><div class='mu' id='varHint' style='margin-top:6px'></div></div>";
  el.innerHTML=h;
  el.querySelectorAll(".vcell").forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(VARSEL.has(k))VARSEL.delete(k);else VARSEL.add(k);renderArchive()});
  el.querySelector("[data-a=close]").onclick=()=>toggleVariants(x);
  el.querySelector("[data-a=new]").onclick=()=>saveVariants(x,false);
  el.querySelector("[data-a=apply]").onclick=()=>saveVariants(x,true)}
function saveVariants(x,apply){const g=VARGRID;if(!g||!VARSEL.size)return;const keys=[...VARSEL],made=[],thumb=x.products&&x.products[0]?x.products[0].thumb||null:null;let base=0;
  withEditor(()=>{hasFile=false;/* l'immagine del file aperto ora non c'entra: uso la miniatura del preventivo d'origine */
    if(+x.state.priceOv>0){restore(Object.assign({},x.state,{priceOv:""}));base=LAST?LAST.price:0}
    keys.forEach(k=>{const [i,j]=k.split(":").map(Number),v=varState(x.state,g.mats[i],g.prots[j].k),c=varPrice(x.state,v,base);if(!c)return;
      restore(Object.assign(v,{priceOv:c.ov===""?"":String(c.ov)}));CURQ=apply?x:null;if(!saveQuote())return;const it=CURQ;
      if(!apply)it.varOf=x.num;if(thumb&&it.products)it.products.forEach(p=>{if(!p.thumb)p.thumb=thumb});made.push(it.num+" ("+varLabel(it.state)+")")})});
  saveQ();VARSEL.clear();VARGRID=VAROPEN?computeVarGrid(Q.items.find(y=>y.id===VAROPEN)||x):null;renderArchive();
  const h=$("varHint");if(h)h.textContent=made.length?(apply?"Aggiornato: ":"Creati: ")+made.join(", ")+(apply&&x.pf?" · la proforma "+x.pf.num+" va riaperta per aggiornarla":""):"Nessuna variante salvata."}
/* correzione una tantum (2026-12-02): le proposte carta/Overcoat dei preventivi con prezzo a mano erano calcolate male
   (partivano dal prezzo a mano invece che dal calcolo). Le ricalcolo e segno i prodotti con l'Overcoat. */
setTimeout(()=>{if(D.fixAlt1||!Q.items.length)return;let n=0;
  try{withEditor(()=>{Q.items.forEach(x=>{const p0=x.kind!=="combo"&&x.state&&!x.state.ext&&x.products&&x.products[0];if(!p0)return;
    let ch=false;if(x.state.oc&&!p0.oc){p0.oc=true;ch=true}
    if(+x.state.priceOv>0&&(p0.ecoAlt||p0.ocAlt)){restore(x.state);if(p0.ecoAlt)p0.ecoAlt=ecoAltPrice()||null;if(p0.ocAlt)p0.ocAlt=ocAltPrice()||null;ch=true}
    if(ch)n++})})}catch(e){console.warn("correzione proposte",e);return}
  D.fixAlt1=true;save();if(n){saveQ();renderArchive()}},1500);
/* una tantum: i preventivi di wrap salvati prima non propongono più carta né quantità consigliate */
setTimeout(()=>{if(D.fixWrap1)return;let n=0;
  Q.items.forEach(x=>{const st=x.state||{};if(x.kind==="combo"||!(st.vFull||/wrap/i.test(st.matN||"")))return;
    let ch=false;if(x.tiers){x.tiers=null;ch=true}(x.products||[]).forEach(p=>{if(p.ecoAlt){delete p.ecoAlt;ch=true}});if(ch)n++});
  D.fixWrap1=true;save();if(n){saveQ();renderArchive()}},1700);
/* una tantum: toglie dai preventivi già salvati i dettagli di produzione che al cliente non servono */
setTimeout(()=>{if(D.fixClient1)return;let n=0;
  Q.items.forEach(x=>{if(x.kind!=="combo"&&x.state&&tidyClient(x.state,x.lines||null,x.products&&x.products[0]||null))n++});
  Q.items.forEach(x=>{if(x.kind==="combo")(x.parts||[]).forEach(pt=>{const s=Q.items.find(y=>y.id===pt.id);if(s&&s.lines&&s.lines.length)pt.lines=s.lines})});
  D.fixClient1=true;save();if(n){saveQ();renderArchive()}},1800);
/* correzione una tantum (richiesta utente 2026-12-03): 2026-046 aveva il prezzo a mano preso da una stima online sbagliata (454,31 €) → torna al prezzo calcolato */
setTimeout(()=>{if(D.fix046)return;const q=Q.items.find(x=>x.num==="2026-046"&&x.state&&x.state.priceOv==="454.31");
  if(q){const th=(q.products||[]).map(p=>p.thumb||null);
    try{withEditor(()=>{hasFile=false;restore(Object.assign({},q.state,{priceOv:""}));CURQ=q;saveQuote()})}catch(e){console.warn("correzione 2026-046",e);return}
    (q.products||[]).forEach((p,i)=>{if(!p.thumb&&th[i])p.thumb=th[i]});saveQ();renderArchive()}
  D.fix046=true;save()},2000);
function combineSel(){const parts=Q.items.filter(x=>SELQ.has(x.id)&&x.kind!=="combo");
if(parts.length<2){$("qMergeHint").textContent="Seleziona almeno due lavori.";return}
const price=parts.reduce((a,x)=>a+x.price,0),bollo=price>77.47?D.s.bollo:0,cl=[...new Set(parts.map(x=>x.client).filter(Boolean))];
const now=new Date(),y=now.getFullYear(),n=(Q.counter[y]||0)+1;Q.counter[y]=n;
const it={id:"q"+Date.now(),num:y+"-"+String(n).padStart(3,"0"),created:now.toISOString(),updated:now.toISOString(),kind:"combo",status:"Bozza",client:cl[0]||"",model:parts.length+" lavori: "+parts.map(p=>p.model||p.num).join(", "),price,bollo,total:price+bollo,
parts:parts.map(p=>({id:p.id,num:p.num,model:p.model,lines:p.lines&&p.lines.length?p.lines:[[p.model||"Lavoro",""]],price:p.price,n:p.n||null,
  thumb:p.products&&p.products[0]&&p.products[0].thumb||null,sub:p.products&&p.products[0]?p.products[0].sub:"",
  shipPrice:p.ship?p.ship.price:0}))};
parts.forEach(p=>{p.merged=it.num});Q.items.unshift(it);comboRefresh(it);SELQ.clear();saveQ();renderArchive();
$("qMergeHint").textContent="Creato n. "+it.num+(cl.length>1?" — attenzione: i lavori hanno clienti diversi ("+cl.join(", ")+")":"");openCombo(it,false)}
$("qMerge").onclick=combineSel;
$("qSearch").addEventListener("input",renderArchive);$("qFilter").addEventListener("change",renderArchive);

/* ===== PDF diretto ===== */
$("dPf").onclick=()=>{if(DOCMODE){makeProforma(DOCMODE);return}if(!saveQuote())return;makeProforma(CURQ)};
$("dPdf").onclick=()=>{try{if(!DOCMODE)buildDoc();const d=window.DOCDATA;if(!d||!LAST){setHint("Completa il preventivo.");return}
const bytes=PDFW.makeQuotePdf(d),nm=((d.title?"Proforma-":"Preventivo-")+(d.num||new Date().toISOString().slice(0,10))+(d.client||d.model?"-"+(d.client||d.model):"")).replace(/[^\w\u00c0-\u017f-]+/g,"_")+".pdf";
downloadBytes(bytes,nm,"application/pdf");setHint("PDF creato: "+nm)}catch(e){setHint("Impossibile creare il PDF: "+e.message)}};

/* ===== Backup ===== */
/* ===== Backup: un unico file con preventivatore + proforma ===== */
const PFKEYS=["preset","counter","clients","current"];
function lsGet(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
window.backupData=function(){const pf={};PFKEYS.forEach(k=>{const v=lsGet(k);if(v!==null)pf[k]=v});return {kind:"wrappo-backup",version:2,date:new Date().toISOString(),D,Q,proforma:pf}};
$("bkExp").onclick=()=>{try{downloadBytes(new TextEncoder().encode(JSON.stringify(backupData(),null,1)),"backup-wrappo-"+new Date().toISOString().slice(0,10)+".json","application/json");$("bkHint").textContent="Backup creato."}catch(e){$("bkHint").textContent="Backup non riuscito: "+e.message}};
/* UNIONE (predefinita): aggiunge ciò che manca, non cancella nulla, tiene le impostazioni attuali */
window.mergeBackup=function(d){const r={q:0,ren:0,m:0,p:0,cl:0};
  const items=(d.Q&&Array.isArray(d.Q.items))?d.Q.items:[];
  const ids=new Set(Q.items.map(x=>x.id)),nums=new Set(Q.items.map(x=>x.num));
  const bump=y=>{Q.counter[y]=(Q.counter[y]||0)+1;return y+"-"+String(Q.counter[y]).padStart(3,"0")};
  /* contatore: mai più basso dei numeri presenti */
  items.concat(Q.items).forEach(x=>{const m=/^(\d{4})-(\d+)$/.exec(x.num||"");if(m)Q.counter[m[1]]=Math.max(Q.counter[m[1]]||0,+m[2])});
  items.slice().reverse().forEach(x=>{if(ids.has(x.id))return;const it=JSON.parse(JSON.stringify(x));
    if(nums.has(it.num)){const y=(/^(\d{4})/.exec(it.num)||[,String(new Date().getFullYear())])[1];it.note=(it.note?it.note+" · ":"")+"dal backup, era n. "+it.num;it.num=bump(y);r.ren++}
    Q.items.unshift(it);ids.add(it.id);nums.add(it.num);r.q++});
  Q.items.sort((a,b)=>(b.created||"").localeCompare(a.created||""));
  const names=new Set(D.mats.map(m=>m.n));((d.D&&d.D.mats)||[]).forEach(m=>{if(m&&m.n&&!names.has(m.n)){D.mats.push(JSON.parse(JSON.stringify(m)));names.add(m.n);r.m++}});
  const bc=d.D&&d.D.comp&&d.D.comp.cats;if(bc&&D.comp&&D.comp.cats)bc.forEach(c=>{let t=D.comp.cats.find(x=>x.id===c.id);if(!t){D.comp.cats.push(JSON.parse(JSON.stringify(c)));r.p+=(c.pts||[]).length;return}
    (c.pts||[]).forEach(pt=>{if(!t.pts.some(q=>q.w===pt.w&&q.h===pt.h&&q.q===pt.q&&Math.abs(q.net-pt.net)<0.01)){t.pts.push(pt);r.p++}})});
  const pf=d.proforma||{};
  if(Array.isArray(pf.clients)){const cur=lsGet("clients")||[];pf.clients.forEach(c=>{if(c&&c.cName&&!cur.some(x=>x.cName===c.cName)){cur.push(c);r.cl++}});lsSet("clients",cur)}
  if(typeof pf.counter==="number")lsSet("counter",Math.max(pf.counter,lsGet("counter")||0));
  if(pf.preset){const cur=lsGet("preset")||{};Object.keys(pf.preset).forEach(k=>{if((cur[k]===undefined||cur[k]==="")&&pf.preset[k]!=="")cur[k]=pf.preset[k]});lsSet("preset",cur)}
  save();saveQ();return r};
/* SOSTITUZIONE completa: solo su richiesta esplicita */
window.replaceBackup=function(d){D=d.D;D.s=Object.assign({},DEF.s,D.s);shipInit(D);lstInit(D);D.pf=Object.assign({},PFDEF,D.pf);save();Q=(d.Q&&Array.isArray(d.Q.items))?d.Q:{counter:{},items:[]};saveQ();
  const pf=d.proforma||{};PFKEYS.forEach(k=>{if(pf[k]!==undefined)lsSet(k,pf[k])})};
/* backup automatici (solo nel programma desktop): all'avvio, ogni 30 minuti e prima di importare/sostituire */
window.autoBackup=function(tag){const api=window.pywebview&&window.pywebview.api&&window.pywebview.api.auto_backup?window.pywebview.api:null;
  if(!api){$("abInfo").textContent="disponibili nel programma WRAPPO installato.";return Promise.resolve(null)}
  return api.auto_backup(JSON.stringify(backupData()),tag||"").then(r=>{if(r)$("abInfo").textContent="ultimo: "+r.time+" · in Documenti\\WRAPPO backup (un file al giorno, tiene gli ultimi 60)";return r}).catch(()=>null)};
$("abNow").onclick=()=>autoBackup("manuale").then(r=>{if(r)$("bkHint").textContent="Backup salvato: "+r.path});
$("abOpen").onclick=()=>{const a=window.pywebview&&window.pywebview.api;if(a&&a.open_backup_dir)a.open_backup_dir()};
(function(){let tries=0;const start=()=>{if(window.pywebview&&window.pywebview.api&&window.pywebview.api.auto_backup){autoBackup();setInterval(()=>autoBackup(),30*60*1000)}
  else if(++tries<20)setTimeout(start,1000);else autoBackup()};setTimeout(start,4000)})();
function readBackupFile(f,cb){const rd=new FileReader();rd.onload=()=>{try{const d=JSON.parse(rd.result);if(d.kind!=="wrappo-backup"||!d.D||!Array.isArray(d.D.mats)||!d.D.s)throw new Error("file non valido");cb(d)}catch(err){$("bkHint").textContent="Importazione non riuscita: "+err.message}};rd.readAsText(f)}
function afterImport(){CURQ=null;buildSettings();buildMats();renderAnn();renderArchive();calc();const fr=$("pfFrame");try{fr&&fr.contentWindow&&fr.contentWindow.location.reload()}catch(e){}}
$("bkImp").onchange=e=>{const f=e.target.files[0];if(!f)return;
  readBackupFile(f,d=>{if(window.autoBackup)autoBackup("prima-importazione");const r=mergeBackup(d);afterImport();
    $("bkHint").textContent="Backup unito: "+r.q+" preventivi aggiunti"+(r.ren?" ("+r.ren+" rinumerati perché il numero era già usato)":"")+", "+r.m+" materiali, "+r.p+" prezzi online, "+r.cl+" clienti. Niente è stato cancellato."});e.target.value=""};
$("bkRep").onchange=e=>{const f=e.target.files[0];if(!f)return;
  readBackupFile(f,d=>{if(!confirm("Sostituire TUTTI i dati attuali (preventivi, materiali, impostazioni, proforma) con quelli del backup?\n\nPrima viene salvata una copia automatica dei dati attuali."))return;
    if(window.autoBackup)autoBackup("prima-sostituzione");replaceBackup(d);afterImport();$("bkHint").textContent="Dati sostituiti con il backup ("+Q.items.length+" preventivi). Una copia dei dati precedenti è in Documenti\\WRAPPO backup."});e.target.value=""};
new MutationObserver(()=>{$("pbP").textContent=$("price").textContent}).observe($("price"),{childList:true,characterData:true,subtree:true});
$("pbBtn").onclick=()=>$("openDoc").click();
$("hLogo").src=LOGO;
buildSettings();buildMats();renderAnn();calc();

/* ===== Spedizioni ===== */
(function(){
const S=()=>D.ship,$s=id=>$(id);
const pv=$("sProv");pv.innerHTML=PROV.map(x=>"<option value='"+x.c+"'>"+x.n+" ("+x.c+")</option>").join("");pv.value="MI";
const dt=new Date();dt.setDate(dt.getDate()+1);while(dt.getDay()===0||dt.getDay()===6)dt.setDate(dt.getDate()+1);$("sDate").value=dt.toISOString().slice(0,10);
const PRE={box:[60,40,30,5],tube:[160,15,15,5],pallet:[120,80,100,150]};
$("sType").onchange=()=>{const a=PRE[$("sType").value];["sL","sW","sH","sKg"].forEach((id,i)=>$(id).value=a[i]);shipCalc()};
window.shipCalc=function(){
const o=$("sOut");const inp={prov:pv.value,type:$("sType").value==="pallet"?"pallet":"parcel",n:Math.max(1,Math.floor(+$("sN").value)||1),L:+$("sL").value||0,W:+$("sW").value||0,H:+$("sH").value||0,kg:+$("sKg").value||0,value:+$("sVal").value||0,date:$("sDate").value||new Date().toISOString().slice(0,10)};
if(!(inp.L>0&&inp.W>0&&inp.H>0&&inp.kg>0)){o.innerHTML="<div class='card mu'>Inserisci misure e peso del collo.</div>";return}
const r=shipQuote(S(),inp);$("sZone").innerHTML="Zona tariffaria: <b>"+ZNAME[r.zone]+"</b> · destinazione "+(($("sCity").value||"").trim()?esc($("sCity").value)+" ":"")+"("+pv.value+")";
const km=+$("sKm").value||ZKM[r.zone],dir=r.zone==="I"?null:shipDirect(S(),{km},D.s.labor);
/* stime a riquadri, come i prezzi reali Packlink */
let h="<div class='card'><h2>Stime indicative</h2><div class='mu'>Prezzi indicativi senza IVA, calcolati sulle tariffe in Impostazioni. Per i prezzi veri premi <b>«Prezzi reali Packlink»</b> (con la chiave inserita si caricano da soli).</div></div><div class='plgrid'>",tiles=0;
const add=(carrier,svc,price,lines,tags,ic)=>{tiles++;const b=window.carrierBrand?carrierBrand(carrier):{bg:"#5b6157",fg:"#fff",t:"?",n:carrier};const best=tags.includes("Consigliato");
h+="<div class='pltile sopt"+(best?" best":"")+"'><div class='plhead'><div class='pllogo' style='background:"+(ic?ic.bg:b.bg)+";color:"+(ic?ic.fg:b.fg)+"'>"+esc(ic?ic.t:b.t)+"</div><div><div class='plname'>"+esc(ic?carrier:b.n)+"</div><div class='plsvc'>"+esc(svc)+"</div></div></div>"+
"<div class='plprice'>"+eur(price)+"</div><div class='plinfo'>"+lines.filter(Boolean).map(esc).join("<br>")+"</div>"+
"<div class='pltags'>"+tags.map(t=>"<span class='chip"+(t==="Consigliato"?" ok":"")+"'>"+esc(t)+"</span>").join("")+"</div>"+
"<button class='btn"+(best?" p":"")+"' data-p='"+price.toFixed(2)+"' data-l='"+esc(carrier+(svc?" "+svc:"")+" → "+($("sCity").value||pv.value))+"'>Aggiungi al preventivo</button></div>"};
r.ok.forEach(x=>add(x.c,x.label,x.price,["Consegna in "+x.days+(x.days===1?" giorno lavorativo":" giorni lavorativi"),"stimata "+x.eta.toLocaleDateString("it-IT",{weekday:"short",day:"numeric",month:"short"}),x.detail],x.tags||[]));
if(dir)add("Consegna diretta","con il mio mezzo",dir.cost,["circa "+num(dir.km,0)+" km andata e ritorno ×2","circa "+num(dir.h,1)+" h di guida","carburante/usura "+eur(S().kmCost)+"/km + il tuo tempo "+eur(D.s.labor)+"/h"],[],{bg:"#0f120d",fg:"#b4ff2e",t:"🚐"});
h+="</div>";
if(!tiles)h+="<div class='card mu'>Nessun corriere accetta questo collo: controlla misure e peso.</div>";
if(r.bad.length)h+="<div class='card mu'><b>Non disponibili</b><br>"+r.bad.map(x=>esc(x.c)+": "+esc(x.bad)).join("<br>")+"</div>";
o.innerHTML=h;o.querySelectorAll("button[data-p]").forEach(b=>b.onclick=()=>{$("shipC").value=b.dataset.p;$("shipL").value=b.dataset.l;calc();tab(1);setHint("Spedizione aggiunta al preventivo.")})};
["sAddr","sCap","sCity","sProv","sN","sL","sW","sH","sKg","sVal","sDate","sKm"].forEach(i=>$(i).addEventListener("input",()=>{if(!$("p5").classList.contains("hide"))shipCalc()}));
$("sProv").addEventListener("change",()=>{$("sKm").value="";shipCalc()});
$("shipC").addEventListener("input",calc);$("shipL").addEventListener("input",calc);
/* spedizione scritta a mano: non è più quella del riquadro Packlink */
["shipC","shipL"].forEach(i=>$(i).addEventListener("input",()=>{$("shipInfo").value=""}));
/* impostazioni tariffe */
window.buildShipSettings=function(){const g=$("set");const c=document.createElement("div");c.className="card";c.style.gridColumn="1/-1";
let h="<h2>Tariffe spedizioni (indicative, da aggiornare)</h2><div class='mu' style='margin-bottom:10px'>Prezzo base = collo fino a 3 kg in zona locale (pallet: fino a 100 kg). Moltiplicatori e giorni per zona: L locale, N nord, C centro, S sud, I isole.</div>";
h+="<div class='grid' style='grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-bottom:12px'>";
[["fuel","Supplemento carburante extra (%)"],["dayValue","Valore di 1 giorno risparmiato (€)"],["insPct","Assicurazione (% oltre franchigia)"],["insFree","Franchigia assicurazione (€)"],["kmCost","Costo consegna diretta (€/km)"],["divisor","Divisore peso volumetrico"]].forEach(f=>{h+="<label>"+f[1]+"<input type='number' step='any' data-g='"+f[0]+"' value='"+S()[f[0]]+"'></label>"});
h+="</div><div class='sc'><table id='shT'><tr><th>Corriere</th><th>Base €</th><th>€/kg extra</th><th>Express ×</th><th>Carb. %</th><th>Lato max cm</th><th>Peso max kg</th><th>Fuori misura da cm</th><th>Suppl. €</th><th>Mult. zone L/N/C/S/I</th><th>Giorni L/N/C/S/I</th></tr>";
S().carriers.forEach((k,i)=>{const nf=(f,w)=>"<td><input type='number' step='any' style='width:"+(w||70)+"px' data-c='"+i+"' data-f='"+f+"' value='"+k[f]+"'></td>";
const zf=(o,w)=>"<td style='white-space:nowrap'>"+["L","N","C","S","I"].map(z=>"<input type='number' step='any' style='width:46px' data-c='"+i+"' data-o='"+o+"' data-z='"+z+"' value='"+k[o][z]+"'>").join(" ")+"</td>";
h+="<tr><td><b>"+esc(k.n)+"</b><div class='mu'>"+(k.t==="b"?"pallet":"pacchi")+"</div></td>"+nf("base")+nf("perKg")+nf("expMult")+nf("fuel")+nf("maxLong")+nf("maxKg")+nf("longAt")+nf("longFee")+zf("zm")+zf("days")+"</tr>"});
h+="</table></div><div style='margin-top:12px'><button class='btn' id='shReset'>Ripristina tariffe iniziali</button> <span class='mu' id='shHint'></span></div>";
c.innerHTML=h;g.appendChild(c);
c.querySelectorAll("input[data-g]").forEach(i=>i.oninput=()=>{S()[i.dataset.g]=parseFloat(i.value)||0;save()});
c.querySelectorAll("input[data-f]").forEach(i=>i.oninput=()=>{S().carriers[+i.dataset.c][i.dataset.f]=parseFloat(i.value)||0;save()});
c.querySelectorAll("input[data-o]").forEach(i=>i.oninput=()=>{S().carriers[+i.dataset.c][i.dataset.o][i.dataset.z]=parseFloat(i.value)||0;save()});
$("shReset").onclick=()=>{D.ship=JSON.parse(JSON.stringify(SHIPDEF));save();buildSettings();$("shHint")&&0}}})();

buildSettings();
/* ===== Versione e aggiornamenti ===== */
(function(){
$("verTxt").textContent="Versione "+APP_VERSION+" · i tuoi dati (materiali, impostazioni, archivio) restano salvati quando aggiorni l’app.";
const bar=$("updBar");
function showBar(t){$("updTxt").textContent=t;bar.classList.remove("hide")}
$("updBtn").onclick=()=>{try{caches.keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))).finally(()=>location.reload())}catch(e){location.reload()}};
const http=location.protocol.startsWith("http")&&location.port!=="47823";
if(http&&"serviceWorker" in navigator){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had)showBar("Aggiornamento installato. Ricarica per usare la nuova versione.")});
navigator.serviceWorker.ready.then(r=>{try{r.update()}catch(e){}})}
$("verBtn").onclick=async()=>{const hint=$("verHint");
if(!http){hint.textContent="Versione per PC: per aggiornare sostituisci i file nella cartella con quelli nuovi (i dati restano). Dopo l’aggiornamento controlla qui il numero di versione.";return}
hint.textContent="Controllo…";
try{const t=await (await fetch("sw.js?"+Date.now(),{cache:"no-store"})).text();const m=t.match(/APP_VERSION\s*=\s*"([^"]+)"/);const nv=m?m[1]:null;
if(nv&&nv!==APP_VERSION){hint.textContent="Disponibile la versione "+nv+".";showBar("Nuova versione "+nv+" disponibile.");try{const r=await navigator.serviceWorker.getRegistration();if(r)await r.update()}catch(e){}}
else{hint.textContent="Sei aggiornato (versione "+APP_VERSION+").";try{const r=await navigator.serviceWorker.getRegistration();if(r)r.update()}catch(e){}}}
catch(e){hint.textContent="Impossibile controllare ora (sei offline?)."}};
})();

/* ===== Prezzo concorrenza online (ibrido): modello automatico che impara dai prezzi visti online =====
   Ogni listino (D.comp.cats) ha punti {w,h,q,net,src,d}: misure copia (cm), copie, prezzo senza IVA.
   Modello: prezzo = e^c · area^a · copie^b, stimato con minimi quadrati sui logaritmi e "tirato" verso
   valori tipici (a0,b0) quando i punti sono pochi. */
(function(){
const IVA=0.22,PRIOR={a:0.75,b:0.55},LAMBDA=0.4;
const COMPDEF={cats:[
  {id:"adesivi",n:"Adesivi ed etichette",pts:[{w:4,h:4,q:200,net:+(117.02/1.22).toFixed(2),src:"Pixartprinting, IVA inclusa 117,02 €, consegna più lenta (dallo screenshot)",d:"2026-12-01"}]},
  {id:"wrap",n:"Wrap e pellicole veicoli",pts:[]},
  {id:"pannelli",n:"Pannelli e insegne",pts:[]}]};
/* listini aggiunti dopo: vengono inseriti una sola volta anche nei dati già salvati (se l'utente li elimina non tornano) */
const BV=(q,p)=>({w:8.5,h:5.5,q,net:+(p/1.22).toFixed(2),src:"Pixartprinting, IVA inclusa "+p.toLocaleString("it-IT",{minimumFractionDigits:2})+" €, consegna più lenta (11/12)",d:"2026-12-01"});
const COMPSEED=[{id:"biglietti",n:"Biglietti da visita",pts:[BV(100,23.27),BV(250,24.02),BV(500,25.27),BV(1000,27.74),BV(2500,35.21),BV(5000,47.93),BV(7500,68.69)]}];
/* prezzi letti sui siti il 15/12/2026 (vinile bianco, senza laminazione): aggiunti una sola volta al listino «adesivi».
   v = Vistaprint (IVA inclusa, già ritagliati), s = StampaeStampe (senza IVA, mezzotaglio): [quantità, prezzo] */
const ADES15=[
  {w:10,h:10,v:[[10,14.75],[20,20.93],[50,39.47],[100,63.95],[250,122.99],[500,172.19],[1000,275.51],[3000,728.29],[5000,1082.63],[20000,4313.27]],s:[[50,54.9],[100,59.33],[250,72.61],[500,94.76]]},
  {w:5,h:5,v:[[10,8.27],[20,11.99],[50,23.15],[100,35.99],[250,69.47],[500,97.19],[1000,155.51],[3000,410.92],[5000,610.79],[20000,2332.07]],s:[[100,52.68],[250,56],[500,61.54]]},
  {w:4,h:4,v:[[50,13.83],[100,21.99],[200,35.59],[500,59.27],[1000,95.03],[3000,251.09],[5000,373.19],[20000,1424.31]],s:[[200,53.3]]},
  {w:10,h:5,v:[[50,29.15],[100,50.39],[250,96.83],[500,135.71],[1000,217.07],[3000,573.88]],s:[[250,61.54]]}];
const ades15=()=>ADES15.flatMap(a=>{const P=(q,net,src)=>({w:a.w,h:a.h,q,net:+net.toFixed(2),src,d:"2026-12-15"}),e=n=>n.toLocaleString("it-IT",{minimumFractionDigits:2});
  return a.v.map(([q,p])=>P(q,p/1.22,"Vistaprint, IVA inclusa "+e(p)+" €, spedizione esclusa")).concat(a.s.map(([q,p])=>P(q,p,"StampaeStampe, IVA esclusa, in promozione, spedizione esclusa")))});
function comp(){let ch=false;
  if(!D.comp||!Array.isArray(D.comp.cats)){D.comp=JSON.parse(JSON.stringify(COMPDEF));ch=true}
  D.comp.seeded=D.comp.seeded||[];
  COMPSEED.forEach(s=>{if(!D.comp.seeded.includes(s.id)){if(!D.comp.cats.some(c=>c.id===s.id))D.comp.cats.push(JSON.parse(JSON.stringify(s)));D.comp.seeded.push(s.id);ch=true}});
  if(!D.comp.seeded.includes("adesivi-2026-12-15")){const c=D.comp.cats.find(x=>x.id==="adesivi");if(c)c.pts=(c.pts||[]).concat(ades15());D.comp.seeded.push("adesivi-2026-12-15");ch=true}
  if(ch)save();return D.comp}

/* --- matematica pura (testata) --- */
/* stessa misura e stessa quantità su più siti: conta il più basso */
const lowest=pts=>{const m=new Map();(pts||[]).forEach(p=>{if(!(p.w>0&&p.h>0&&p.q>0&&p.net>0))return;const k=Math.min(p.w,p.h)+"x"+Math.max(p.w,p.h)+"x"+p.q,o=m.get(k);if(!o||p.net<o.net)m.set(k,p)});return [...m.values()]};
window.compFit=function(pts,prior){prior=prior||PRIOR;
  const P=lowest(pts);if(!P.length)return null;
  let S=[[0,0,0],[0,0,0],[0,0,0]],T=[0,0,0];
  P.forEach(p=>{const x=[1,Math.log(p.w*p.h/1e4),Math.log(p.q)],y=Math.log(p.net);for(let i=0;i<3;i++){T[i]+=x[i]*y;for(let j=0;j<3;j++)S[i][j]+=x[i]*x[j]}});
  S[1][1]+=LAMBDA;S[2][2]+=LAMBDA;T[1]+=LAMBDA*prior.a;T[2]+=LAMBDA*prior.b;
  const det=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
  const D0=det(S);if(Math.abs(D0)<1e-12)return null;
  const col=k=>S.map((r,i)=>r.map((v,j)=>j===k?T[i]:v));
  let c=det(col(0))/D0,a=det(col(1))/D0,b=det(col(2))/D0;
  const cl=(v,lo,hi)=>Math.min(hi,Math.max(lo,v)),a2=cl(a,0.2,1.3),b2=cl(b,0.05,1.1);
  if(a2!==a||b2!==b){/* ricalcolo c con esponenti limitati */c=P.reduce((s,p)=>s+Math.log(p.net)-a2*Math.log(p.w*p.h/1e4)-b2*Math.log(p.q),0)/P.length}
  const ar=P.map(p=>p.w*p.h/1e4),qr=P.map(p=>p.q);
  return {c,a:a2,b:b2,n:P.length,aMin:Math.min(...ar),aMax:Math.max(...ar),qMin:Math.min(...qr),qMax:Math.max(...qr)}};
window.compPredict=function(f,area,q,pts){if(!f||!(area>0)||!(q>0))return null;
  /* 1) prezzi della stessa misura (±15% di area): interpolazione log-log tra le quantità vicine */
  const same=lowest(pts).filter(p=>Math.abs(Math.log(p.w*p.h/1e4/area))<0.15)
    .map(p=>({q:p.q,net:p.net*Math.pow(area/(p.w*p.h/1e4),f.a)})).sort((x,y)=>x.q-y.q);
  const uq=[...new Set(same.map(p=>p.q))];
  if(uq.length>=2){const L=uq.map(qq=>{const g=same.filter(p=>p.q===qq);return {lq:Math.log(qq),ln:Math.log(g.reduce((s,p)=>s+p.net,0)/g.length)}});
    const lq=Math.log(q);let i=L.findIndex(p=>p.lq>=lq);if(i===-1)i=L.length-1;else if(i===0)i=1;
    const a=L[i-1],b=L[i];let s=(b.ln-a.ln)/(b.lq-a.lq);if(lq<L[0].lq||lq>L[L.length-1].lq)s=Math.min(1.1,Math.max(0.05,s));
    const net=Math.exp(a.ln+s*(lq-a.lq)),out=q<Math.exp(L[0].lq)/3||q>Math.exp(L[L.length-1].lq)*3;
    return {net,out,quality:uq.length>=3?"buona":"discreta",n:f.n,interp:true}}
  /* 2) altrimenti curva generale */
  const net=Math.exp(f.c+f.a*Math.log(area)+f.b*Math.log(q));
  const aOut=area<f.aMin/3||area>f.aMax*3,qOut=q<f.qMin/3||q>f.qMax*3,out=aOut||qOut;
  const quality=f.n<3?"grezza":f.n<6?"discreta":"buona";
  /* misura troppo lontana dai prezzi salvati (o copie lontane con pochi prezzi): stima NON affidabile, niente suggerimenti */
  const bad=aOut||(qOut&&f.n<3);
  return {net,out,quality,n:f.n,bad}};

/* --- dati del preventivo corrente --- */
/* biglietti da visita: formato 8,5×5,5 / 9×5 / 8,5×5,4 cm (anche ruotato) */
const isCard=(w,h)=>{const a=Math.max(w,h),b=Math.min(w,h);return a>=8.4&&a<=9.1&&b>=4.9&&b<=5.6};
function autoCat(c){return c.film>0?"wrap":c.sg?"pannelli":isCard(c.W,c.H)&&comp().cats.some(x=>x.id==="biglietti")?"biglietti":"adesivi"}
function curCat(){const v=$("compCat").value,cs=comp().cats,c=window.PXC;const id=v||(c?autoCat(c):"adesivi");return cs.find(x=>x.id===id)||cs[0]}
function job(){const c=window.PXC;if(!c||!LAST)return null;
  return c.film>0?{area:c.film,q:1,w:Math.sqrt(c.film)*100,h:Math.sqrt(c.film)*100,c}:{area:c.W*c.H/1e4,q:c.N,w:c.W,h:c.H,c}}
function fillCats(){const s=$("compCat"),v=s.value,c=window.PXC,cs=comp().cats,a=c?cs.find(x=>x.id===autoCat(c)):null;
  s.innerHTML="<option value=''>"+(a?esc(a.n)+" (scelto in automatico)":"Automatico")+"</option>"+cs.map(x=>"<option value='"+esc(x.id)+"'>"+esc(x.n)+(x.pts.length?"":" · nessun prezzo salvato")+"</option>").join("");
  s.value=[...s.options].some(o=>o.value===v)?v:""}

window.compResult=()=>compResultFor();
function compResultFor(){const j=job();if(!j)return null;const cat=curCat(),f=compFit(cat.pts),pr=compPredict(f,j.area,j.q,cat.pts);
  if(!pr)return {cat,j,pr:null};
  /* il cliente compra online pagando l'IVA: confronto sempre con il prezzo online IVA inclusa (forfettario) */
  const client="p",disc=10,online=pr.net*(1+IVA);
  const mine=j.c.ov>0?j.c.ov:j.c.calc,sugg=Math.max(0,online*(1-disc/100)),profit=p=>p-j.c.cost-p*j.c.taxR;
  return {cat,j,pr,client,disc,online,mine,sugg,diff:(mine-online)/online*100,suggProfit:profit(sugg),under:sugg<j.c.cost}};

/* riga sotto l'interruttore "Mostra al cliente…": cosa vedrà davvero il cliente e perché */
window.pxShowStatus=function(){const h=$("pxShowHint");if(!h)return;const r=compResult();
  if(!$("pxShow").checked){h.innerHTML="Spento: nel preventivo e nella proforma lo sconto non compare.";return}
  if(!r||!r.pr){h.innerHTML="⚠ Ora il cliente <b>non vede</b> lo sconto: per questo prodotto non hai prezzi online salvati.";return}
  if(r.pr.bad){h.innerHTML="⚠ Ora il cliente <b>non vede</b> lo sconto: per questa misura non ci sono prezzi online abbastanza vicini. Aggiungine uno con «＋ Aggiungi un prezzo visto online».";return}
  if(r.pr.out){h.innerHTML="⚠ Ora il cliente <b>non vede</b> lo sconto: questa quantità (o misura) è troppo lontana dai prezzi online salvati. Aggiungine uno con «＋ Aggiungi un prezzo visto online».";return}
  if(r.pr.quality==="grezza"){h.innerHTML="⚠ Ora il cliente <b>non vede</b> lo sconto: la stima online è ancora grezza ("+r.pr.n+(r.pr.n===1?" prezzo":" prezzi")+" salvati, ne servono almeno 3). Aggiungili qui sotto con «＋ Aggiungi un prezzo visto online».";return}
  const pp=r.j.c.ov>0?r.j.c.ov:r.j.c.calc;
  if(!(r.online>pp)){h.innerHTML="⚠ Ora il cliente <b>non vede</b> lo sconto: il tuo prezzo non è più basso dell'online.";return}
  h.innerHTML="✓ Il cliente vede: <s>"+eur(r.online)+"</s> <b>−"+Math.floor((r.online-pp)/r.online*100)+"%</b> nel preventivo e nella proforma."};
$("pxShow").addEventListener("change",()=>pxShowStatus());
/* ===== Prezzo consigliato a semaforo: basso (rosso), medio (giallo), alto (verde) =====
   Con un prezzo online affidabile: basso = calcolato dai costi, medio = 10% sotto l'online, alto = 15% SOPRA l'online.
   Senza online (o se l'online è già più basso): attorno al calcolato, mai sotto i costi né sotto l'importo minimo. L'alto è sempre sopra l'online. */
window.pxLevels=function(c){if(!c||!(c.calc>0))return null;
  const o=window.PXC;window.PXC=c;let r=null;try{r=compResultFor(c)}finally{window.PXC=o}
  const on=r&&r.pr&&!r.pr.bad&&!r.pr.out?r.online:null,top=on?on*(1-r.disc/100):0,r2=x=>Math.round(x*100)/100;let L;
  if(top>c.calc*1.05)L=[c.calc,top+(c.wx||0),on*1.15+(c.wx||0)];
  else{const floor=Math.max(c.cost/(1-c.taxR),+D.s.minimum||0,c.calc*.9);L=floor>c.calc*.97?[c.calc,c.calc*1.1,c.calc*1.2]:[floor,c.calc,c.calc*1.15];if(on)L[2]=Math.max(L[2],on*1.15)}
  return {online:on,n:on?r.pr.n:0,lo:r2(L[0]),md:r2(L[1]),hi:r2(L[2])}};
/* prezzo scelto: se hai premuto un colore e poi cambi misure, copie o materiale, il prezzo segue il colore */
window.pxOv=function(c){const ov=+$("priceOv").value||0,l=$("pxLvl").value;if(!(ov>0)||!l||window.PXHOLD)return ov;
  if(window.PXREF==null){window.PXREF=c.calc;return ov}
  if(Math.abs(window.PXREF-c.calc)<.005)return ov;
  const L=pxLevels(c);if(!L)return ov;window.PXREF=c.calc;$("priceOv").value=L[l].toFixed(2);return L[l]};
function pxPick(l){const L=pxLevels(window.PXC);if(!L)return;const same=Math.abs(L[l]-window.PXC.calc)<.011;
  $("pxLvl").value=same?"":l;$("priceOv").value=same?"":L[l].toFixed(2);window.PXREF=window.PXC.calc;calc();
  const b=$("pxOut").querySelector("[data-l="+l+"]");if(b)b.focus()}
window.pxUpdate=function(){
  fillCats();
  const out=$("pxOut"),j=job(),c=window.PXC,L=c?pxLevels(c):null;
  if(j&&!$("pxAddBox").open){$("caW").value=Math.round(j.w*10)/10;$("caH").value=Math.round(j.h*10)/10;$("caQ").value=j.q}
  if(!L){out.innerHTML="<div class='mu'>Completa il preventivo per vedere i tre prezzi.</div>";pxShowStatus();return}
  const now=c.ov>0?c.ov:c.calc,keys=["lo","md","hi"];let act=keys.find(k=>Math.abs(L[k]-now)<.011);
  const vs=p=>{if(!L.online)return"";const d=(p-L.online)/L.online*100;return Math.abs(d)<1?"come l'online":num(Math.abs(d),0)+"% "+(d<0?"sotto":"sopra")+" l'online"};
  out.innerHTML="<div class='sem'>"+keys.map((k,i)=>"<button type='button' class='"+k+(act===k?" on":"")+"' data-l='"+k+"' aria-pressed='"+(act===k)+"'><small>"+["Basso","Medio","Alto"][i]+(act===k?"<i>✓<em> in uso</em></i>":"")+"</small><b>"+eur(L[k])+"</b><span>Guadagni "+eur(L[k]-c.cost-L[k]*c.taxR)+"</span>"+(L.online?"<span>"+vs(L[k])+"</span>":"")+"</button>").join("")+"</div>"+
    (act?"":"<div class='pxline'><span>Ora usi un prezzo diverso: <b>"+eur(now)+"</b></span><button class='btn' id='pxReset' type='button'>Torna ai consigliati</button></div>")+
    "<div class='pxline mu'>"+(L.online?"Online il cliente pagherebbe "+(L.n<3?"circa ":"")+eur(L.online)+(c.wx>0?" su vinile bianco, senza inchiostro bianco. Il sovrapprezzo è già nei tre prezzi.":""):"Nessun prezzo online per questo lavoro: i tre prezzi partono dai tuoi costi.")+"</div>";
  out.querySelectorAll("button[data-l]").forEach(b=>b.onclick=()=>pxPick(b.dataset.l));
  if($("pxReset"))$("pxReset").onclick=()=>{$("pxLvl").value="";$("priceOv").value="";calc()};
  pxShowStatus();
};

/* --- aggiungi un prezzo visto online --- */
$("caSave").onclick=()=>{const w=+$("caW").value,h=+$("caH").value,q=Math.floor(+$("caQ").value),p=+$("caP").value,hint=$("caHint");
  if(!(w>0&&h>0&&q>0&&p>0)){hint.textContent="Compila misure, copie e prezzo.";return}
  const cat=curCat(),net=$("caVat").value==="1"?p/(1+IVA):p;
  cat.pts.push({w,h,q,net:+net.toFixed(2),src:($("caNote").value||"").trim()+($("caVat").value==="1"?" (IVA incl. "+eur(p)+")":""),d:new Date().toISOString().slice(0,10)});save();
  $("caP").value="";$("caNote").value="";hint.textContent="Salvato in «"+cat.n+"»: ora il listino ha "+cat.pts.length+" prezzi.";
  pxUpdate();if(window.buildCompSettings&&!$("p3").classList.contains("hide"))buildSettings()};

/* --- gestione listini in Impostazioni --- */
window.buildCompSettings=function(){const c=document.createElement("div");c.className="card";c.style.gridColumn="1/-1";
  let h="<h2>Listino concorrenza online</h2><div class='mu' style='margin-bottom:10px'>Prezzi visti online (senza IVA) da cui l'app impara il prezzo di concorrenza. Più prezzi di misure e copie diverse = stima più precisa. Se due siti hanno la stessa misura e le stesse copie conta il più basso. Si aggiungono dal preventivo: Prezzo consigliato → Altre opzioni.</div>";
  comp().cats.forEach((cat,ci)=>{h+="<h3 style='margin:14px 0 6px'>"+esc(cat.n)+" <span class='mu'>("+cat.pts.length+" prezzi)</span></h3>";
    if(!cat.pts.length)h+="<div class='mu'>Nessun prezzo.</div>";
    else h+="<div class='sc'><table><tr><th>Misure</th><th>Copie</th><th>Prezzo senza IVA</th><th>A copia</th><th>Nota</th><th>Data</th><th></th></tr>"+cat.pts.map((p,pi)=>"<tr><td>"+num(p.w,1)+" × "+num(p.h,1)+" cm</td><td>"+qn(p.q)+"</td><td>"+eur(p.net)+"</td><td>"+eurC(p.net/p.q)+"</td><td class='mu'>"+esc(p.src||"")+"</td><td class='mu'>"+esc(p.d||"")+"</td><td><button class='btn' data-ci='"+ci+"' data-pi='"+pi+"'>Elimina</button></td></tr>").join("")+"</table></div>"});
  h+="<div style='margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end'><label style='flex:1;min-width:200px'>Nuovo listino<input type='text' id='compNew' placeholder='es. Striscioni in PVC'></label><button class='btn' id='compAdd' type='button'>Aggiungi listino</button></div>";
  c.innerHTML=h;$("set").appendChild(c);
  c.querySelectorAll("button[data-pi]").forEach(b=>b.onclick=()=>{comp().cats[+b.dataset.ci].pts.splice(+b.dataset.pi,1);save();buildSettings();pxUpdate()});
  $("compAdd").onclick=()=>{const n=($("compNew").value||"").trim();if(!n)return;comp().cats.push({id:"c"+Date.now(),n,pts:[]});save();buildSettings();pxUpdate()}};

$("compCat").addEventListener("change",()=>{window.PXREF=-1;calc()});
$("priceOv").addEventListener("input",()=>{$("pxLvl").value="";calc()});
$("pxOpen").onclick=()=>{const u="https://www.pixartprinting.it/";const a=window.pywebview&&window.pywebview.api&&window.pywebview.api.open_url;if(a)window.pywebview.api.open_url(u);else window.open(u,"_blank","noopener")};
comp();pxUpdate();
/* prezzo online stimato per una misura/quantità qualsiasi (per la tabella quantità) */
window.compOnline=function(area,q){const cat=curCat(),pr=compPredict(compFit(cat.pts),area,q,cat.pts);if(!pr||pr.bad)return null;return pr.net*(1+IVA)};
})();

/* ===== Quantità consigliate: prezzo per più quantità con lo stesso motore di calcolo ===== */
(function(){
const LADDER=[10,25,50,100,250,500,1000,2500,5000,10000,25000,50000,100000,250000,500000,1000000];
/* quantità scelte a mano dall'utente («5.000, 10.000»): massimo 4, solo più alte di quella attuale */
window.tierManual=N=>[...new Set((($("tierQ").value||"").replace(/(\d)\.(?=\d{3}(\D|$))/g,"$1").match(/\d+/g)||[]).map(Number))].filter(q=>q>N&&q<=1e6).sort((a,b)=>a-b).slice(0,4);
let busy=false,timer=null;
window.TIERS=null;
/* quantità proposte: con "unit" (copie per fila del rotolo o pezzi per lastra) sono sempre file/lastre intere:
   prima la fila piena della quantità attuale, poi i gradini classici arrotondati alla fila/lastra intera */
window.tierQuantities=(N,unit)=>{if(!(unit>1))return [N].concat(LADDER.filter(x=>x>N).slice(0,4));
  const up=x=>Math.ceil(x/unit)*unit,out=[];let last=N;const full=up(N);if(full>N&&full-N>=N*0.05){out.push(full);last=full}
  for(const L of LADDER){if(L<=N)continue;const v=up(L);if(v>last){out.push(v);last=v}if(out.length>=4)break}
  return [N].concat(out.slice(0,4))};
/* unità per le quantità: pezzi per lastra (cartellonistica) o copie per fila del rotolo */
window.tierUnit=()=>$("ext")&&$("ext").checked?null:($("sg").checked&&window.SGPER>1?{n:SGPER,kind:"lastra"}:(LAY&&LAY.cols>1?{n:LAY.cols,kind:"fila"}:null));
/* consiglia la quantità con il maggior risparmio a copia (almeno 15%) senza superare +60% sul totale */
window.tierRecommend=function(rows){if(!rows||rows.length<2)return -1;const b=rows[0];let best=-1,bs=0;
  rows.forEach((r,i)=>{if(!i)return;const sav=1-r.per/b.per;if(sav>=0.15&&r.price<=b.price*1.6&&sav>bs){bs=sav;best=i}});return best};
window.computeTiers=function(){
  if(!busy&&isWrapJob()){window.TIERS=null;render();return null}
  if(busy||!LAST)return null;
  busy=true;const N0=$("N").value,ov0=$("priceOv").value,ship=Math.max(0,+$("shipC").value||0),N=Math.max(1,Math.floor(+N0)||1);
  const rows=[];
  try{$("priceOv").value="";window.TIERN0=N;
    const man=tierManual(N),u=man.length?null:tierUnit();window.TIERUNIT=u;
    for(const q of (man.length?[N].concat(man):window.extQuantities&&$("ext")&&$("ext").checked?extQuantities(N):tierQuantities(N,u?u.n:0))){$("N").value=q;calc();if(LAST)rows.push({q,price:LAST.price-ship,lv:+ov0>0&&$("pxLvl").value?pxLevels(window.PXC):null})}
  }finally{window.TIERN0=null;$("N").value=N0;$("priceOv").value=ov0;calc();busy=false}
  if(!rows.length)return null;
  /* prezzo scelto con un colore → stesso colore per ogni quantità; prezzo scritto a mano → stessa proporzione */
  const ov=+ov0||0,lv=$("pxLvl").value;if(ov>0&&rows[0].price>0){const k=ov/rows[0].price;rows.forEach((r,i)=>r.price=i&&lv&&r.lv?r.lv[lv]:r.price*k)}
  const c=window.PXC,area=c?c.W*c.H/1e4:0;
  rows.forEach(r=>{r.per=r.price/r.q;r.sav=rows[0].per?1-r.per/rows[0].per:0;r.online=window.compOnline&&area?compOnline(area,r.q):null});
  const ri=tierRecommend(rows);rows.forEach((r,i)=>r.rec=i===ri);
  window.TIERS=rows;render();return rows};
function render(){const out=$("tierOut"),rows=window.TIERS;
  if(isWrapJob()){out.innerHTML="<div class='mu'>Non disponibile per il wrap: più veicoli o metri fai, più costa (niente sconto sulla quantità).</div>";return}
  if(!rows){out.innerHTML="";return}
  const anyOn=rows.some(r=>r.online);
  let h="<table style='width:100%'><tr><th>Copie</th><th class='r'>Prezzo</th><th class='r'>A copia</th><th class='r'>Risparmio</th>"+(anyOn?"<th class='r'>Online</th>":"")+"<th></th></tr>";
  rows.forEach((r,i)=>{h+="<tr"+(r.rec?" style='background:var(--soft);font-weight:700'":"")+"><td>"+(r.rec?"★ ":"")+qn(r.q)+(i===0?" <span class='mu'>(attuale)</span>":"")+"</td><td class='r'>"+eur(r.price)+"</td><td class='r'>"+eurC(r.per)+"</td><td class='r'>"+(i&&r.sav>=0.01?"−"+num(r.sav*100,0)+"%":i&&r.sav<=-0.01?"+"+num(-r.sav*100,0)+"%":"–")+"</td>"+
    (anyOn?"<td class='r mu'>"+(r.online?eur(r.online):"–")+"</td>":"")+"<td class='r'>"+(i?"<button class='btn' type='button' data-q='"+r.q+"'>Usa</button>":"")+"</td></tr>"});
  h+="</table>";
  const U=window.TIERUNIT;
  if(U)h+="<div class='mu' style='margin-top:8px'>Quantità a "+(U.kind==="lastra"?"<b>lastre intere</b>: "+U.n+" pezzi per lastra":"<b>file intere sul rotolo</b>: "+U.n+" copie per fila")+", così non sprechi materiale.</div>";
  const rec=rows.find(r=>r.rec);
  if(rec)h+="<div class='mu' style='margin-top:8px'>Consigliato: <b>"+qn(rec.q)+" copie</b> a "+eur(rec.price)+" ("+eurC(rec.per)+" a copia, −"+num(rec.sav*100,0)+"%): con "+eur(rec.price-rows[0].price)+" in più il cliente ha "+qn(rec.q-rows[0].q)+" copie in più.</div>";
  out.innerHTML=h;
  out.querySelectorAll("button[data-q]").forEach(b=>b.onclick=()=>{$("N").value=b.dataset.q;$("N").dispatchEvent(new Event("input"));setHint("Quantità impostata a "+qn(b.dataset.q)+" copie.")})}
window.tiersSchedule=function(){if(busy)return;clearTimeout(timer);timer=setTimeout(()=>{computeTiers()},350)};
/* righe pronte per il cliente (preventivo, PDF, proforma) */
window.tiersForClient=function(){if(!$("tierShow").checked||isWrapJob())return null;const rows=computeTiers()||window.TIERS;if(!rows||rows.length<2)return null;
  return rows.map(r=>({q:r.q,price:Math.round(r.price*100)/100,per:Math.round(r.per*1000)/1000,rec:!!r.rec}))};
$("tierQ").addEventListener("input",()=>tiersSchedule());
tiersSchedule();/* tabella pronta già all'avvio */
})();

/* ===== Prezzi reali Packlink PRO (tramite il programma desktop: app/main.py packlink_services) ===== */
(function(){
const KEY="packlink_key";
const getKey=()=>{try{return localStorage.getItem(KEY)||""}catch(e){return ""}};
const setKey=v=>{try{localStorage.setItem(KEY,v.trim())}catch(e){}};
/* nel programma per PC passa da main.py; dal sito (link) chiama Packlink direttamente: risponde anche ai browser (CORS verificato) */
const WEBPL={packlink_services:async(key,q)=>{key=(key||"").trim();if(!key)return {ok:false,error:"Chiave API Packlink mancante (Impostazioni)."};
  const P=[["from[country]",q.country||"IT"],["from[zip]",q.from_zip||""],["to[country]",q.country||"IT"],["to[zip]",q.to_zip||""],["source","PRO"]];
  (q.packages||[]).forEach((p,i)=>P.push(["packages["+i+"][length]",String(Math.ceil(+p.l))],["packages["+i+"][width]",String(Math.ceil(+p.w))],["packages["+i+"][height]",String(Math.ceil(+p.h))],["packages["+i+"][weight]",String(+p.kg)]));
  try{const r=await fetch("https://api.packlink.com/v1/services?"+P.map(x=>encodeURIComponent(x[0])+"="+encodeURIComponent(x[1])).join("&"),{headers:{Authorization:key,Accept:"application/json"}});
    if(!r.ok){const msg={401:"Chiave API non valida o non autorizzata.",403:"Accesso negato: la chiave non ha i permessi per l'API."}[r.status]||"";return {ok:false,error:("Packlink ha risposto "+r.status+". "+msg).trim()}}
    return {ok:true,data:await r.json()}}catch(e){return {ok:false,error:"Impossibile contattare Packlink: "+e.message}}}};
const api=()=>window.pywebview&&window.pywebview.api&&window.pywebview.api.packlink_services?window.pywebview.api:WEBPL;
const n=v=>{const x=parseFloat(v);return isFinite(x)?x:null};

/* trasforma la risposta Packlink in offerte {carrier, name, price, days, eta, dropoff} */
window.packlinkOffers=function(list){
  return (Array.isArray(list)?list:[]).map(s=>{
    const pr=s.price||{},price=n(pr.total_price)??n(s.total_price)??n(pr.base_price)??n(s.base_price);
    const h=n(s.transit_hours),days=h!=null?Math.max(1,Math.ceil(h/24)):null;
    return {carrier:s.carrier_name||"",name:s.name||"",price,days,transit:s.transit_time||"",eta:s.first_estimated_delivery_date||"",dropoff:!!s.dropoff,category:s.category||""};
  }).filter(o=>o.price!=null&&o.price>0).sort((a,b)=>a.price-b.price);
};

/* icone corrieri: monogramma nei colori del marchio (nessuna immagine esterna, funziona offline) */
const BRANDS=[["brt",{bg:"#E2001A",fg:"#fff",t:"BRT",n:"BRT"}],["bartolini",{bg:"#E2001A",fg:"#fff",t:"BRT",n:"BRT"}],["gls",{bg:"#061AB1",fg:"#FFD100",t:"GLS",n:"GLS"}],
["sda",{bg:"#0057A8",fg:"#fff",t:"SDA",n:"SDA"}],["poste",{bg:"#FFD200",fg:"#00338D",t:"PI",n:"Poste Italiane"}],["pallet",{bg:"#4a5a2c",fg:"#fff",t:"PAL",n:"Corriere pallet"}],["ups",{bg:"#351C15",fg:"#FFB500",t:"UPS",n:"UPS"}],
["dhl",{bg:"#FFCC00",fg:"#D40511",t:"DHL",n:"DHL"}],["tnt",{bg:"#FF6600",fg:"#fff",t:"TNT",n:"TNT"}],["fedex",{bg:"#4D148C",fg:"#FF6600",t:"FedEx",n:"FedEx"}],
["inpost",{bg:"#FFCD00",fg:"#1D1D1B",t:"InPost",n:"InPost"}],["dpd",{bg:"#DC0032",fg:"#fff",t:"DPD",n:"DPD"}],["nexive",{bg:"#00A0DF",fg:"#fff",t:"NX",n:"Nexive"}],["chronopost",{bg:"#0A3D91",fg:"#fff",t:"CP",n:"Chronopost"}]];
window.carrierBrand=c=>brand(c);
function brand(c){const k=(c||"").toLowerCase();const b=BRANDS.find(x=>k.includes(x[0]));if(b)return b[1];
  const t=(c||"").split(/\s+/).map(w=>w.replace(/[^A-Za-zÀ-ſ]/g,"")[0]||"").join("").slice(0,3).toUpperCase()||"?";return {bg:"#5b6157",fg:"#fff",t,n:c||"Corriere"}}

let PL={offers:[],dest:"",show:"best",pick:"any",est:"no"};window.PLHAS=()=>PL.offers.length>0;
/* se cambiano CAP, misure o peso i prezzi reali non valgono più */
["sCap","sProv","sType","sN","sL","sW","sH","sKg"].forEach(i=>$(i).addEventListener("input",()=>{if(!PL.offers.length)return;
  PL.offers=[];$("sLive").innerHTML="";$("sOut").classList.remove("hide");$("sLiveHint").textContent="Dati cambiati: premi di nuovo «Prezzi reali Packlink»."}));
/* con la chiave inserita i prezzi reali si caricano da soli quando CAP, misure e peso sono completi */
let autoT=null;
function autoLive(){clearTimeout(autoT);autoT=setTimeout(()=>{
  if($("p5").classList.contains("hide")||!api()||!getKey()||PL.offers.length)return;
  if(!/^\d{5}$/.test(($("sCap").value||"").trim())||$("sType").value==="pallet")return;
  if(!(+$("sL").value>0&&+$("sW").value>0&&+$("sH").value>0&&+$("sKg").value>0))return;
  $("sLiveBtn").click()},900)}
window.packlinkAuto=autoLive;
["sCap","sProv","sType","sN","sL","sW","sH","sKg"].forEach(i=>$(i).addEventListener("input",autoLive));
$("t5").addEventListener("click",autoLive);
window.renderPacklink=function(offers,dest){
  if(offers)PL.offers=offers;if(dest!==undefined)PL.dest=dest;
  const box=$("sLive"),all=PL.offers,P=window.PROD,ready=window.shipReady?shipReady():null;
  if(!all.length){box.innerHTML="<div class='card mu'>Packlink non ha restituito servizi per questa spedizione. Controlla CAP, misure e peso.</div>";return}
  /* badge calcolati su tutte le offerte */
  const dv=(D.ship&&D.ship.dayValue)||4,cheap=all[0],withDays=all.filter(o=>o.days!=null);
  const fast=withDays.length?withDays.reduce((a,b)=>b.days<a.days||(b.days===a.days&&b.price<a.price)?b:a):null;
  const best=withDays.length?withDays.reduce((a,b)=>(b.price+dv*b.days)<(a.price+dv*a.days)?b:a):cheap;
  /* filtri */
  let list=all.filter(o=>PL.pick==="any"||(PL.pick==="home"?!o.dropoff:o.dropoff));
  const nCar=new Set(list.map(o=>brand(o.carrier).n)).size;
  if(PL.show==="best"){const seen=new Set();list=list.filter(o=>{const k=brand(o.carrier).n;if(seen.has(k))return false;seen.add(k);return true})}
  [cheap,fast,best].forEach(x=>{if(x&&!list.includes(x)&&(PL.pick==="any"||(PL.pick==="home"?!x.dropoff:x.dropoff)))list.push(x)});
  list.sort((a,b)=>a.price-b.price);
  const nAll=all.filter(o=>PL.pick==="any"||(PL.pick==="home"?!o.dropoff:o.dropoff)).length;
  const btn=(grp,val,txt)=>"<button type='button' data-g='"+grp+"' data-v='"+val+"' class='"+(PL[grp]===val?"on":"")+"'>"+txt+"</button>";
  let h="<div class='card'><h2>Prezzi reali Packlink PRO</h2><div class='mu'>Prezzi del tuo account Packlink, IVA inclusa: in regime forfettario è il tuo costo reale. Ogni corriere ha più servizi: <b>Home2Home</b> = ritiro a domicilio, <b>Shop2Home / Access Point</b> = porti tu il pacco al punto di ritiro.</div>"+
    (P&&shipManual()?"<div class='plprod'>Data di spedizione scelta da te: <b>"+dShort(ready)+"</b> (la cambi nel Preventivo, riquadro Spedizione). Le date di consegna qui sotto partono da lì.</div>":P?"<div class='plprod'>"+(P.ext?"Biglietti: "+P.sup+" giorni lavorativi dal fornitore a te + "+(P.days-P.sup)+" per prepararli":"Lavorazione del preventivo attuale: <b>"+P.days+" giorni lavorativi</b> (≈ "+num(P.h,1)+" h di laboratorio)")+" → pronto per la spedizione <b>"+dShort(ready)+"</b>. Le date di consegna qui sotto lo tengono già in conto.</div>":"")+
    "<div class='plbar'>"+btn("show","best","Migliore per corriere ("+nCar+")")+btn("show","all","Tutte le offerte ("+nAll+")")+
    "<span style='width:10px'></span>"+btn("pick","any","Ritiro o punto")+btn("pick","home","Ritiro a domicilio")+btn("pick","shop","Porto al punto")+"</div></div>";
  $("sOut").classList.toggle("hide",PL.est!=="yes");
  if(!list.length)h+="<div class='card mu'>Nessuna offerta con questo filtro.</div>";
  h+="<div class='plgrid'>";
  list.forEach((o,oi)=>{
    const b=brand(o.carrier),tags=[];if(o===cheap)tags.push("Più economico");if(o===fast)tags.push("Più veloce");if(o===best)tags.push("Consigliato");
    const days=o.days!=null?"Consegna in "+o.days+(o.days===1?" giorno":" giorni"):(o.transit||"");
    const dlv=ready?(o.days!=null?addWorkDays(ready,o.days):(o.eta?addWorkDays(o.eta,P.days):null)):(o.eta?new Date(o.eta):null);
    const eta=dlv?(ready?"al cliente ":"stimata ")+dShort(dlv):"";
    const label=b.n+(o.name?" "+o.name:"")+" (Packlink) → "+(PL.dest||"");
    h+="<div class='pltile"+(o===best?" best":"")+"'><div class='plhead'><div class='pllogo' style='background:"+b.bg+";color:"+b.fg+"'>"+esc(b.t)+"</div><div><div class='plname'>"+esc(b.n)+"</div><div class='plsvc'>"+esc(o.name)+"</div></div></div>"+
      "<div class='plprice'>"+eur(o.price)+"</div>"+
      "<div class='plinfo'>"+esc(days)+(eta?"<br>"+esc(eta):"")+"<br>"+(o.dropoff?"📍 Porti il pacco al punto":"🚚 Ritiro a domicilio")+"</div>"+
      "<div class='pltags'>"+tags.map(t=>"<span class='chip"+(t==="Consigliato"?" ok":"")+"'>"+esc(t)+"</span>").join("")+"</div>"+
      "<button class='btn"+(o===best?" p":"")+"' data-i='"+oi+"' data-p='"+o.price.toFixed(2)+"' data-l='"+esc(label)+"'>Aggiungi al preventivo</button></div>";
  });
  h+="</div>";
  box.innerHTML=h;
  /* spedizione scelta: salvata per il riquadro nel preventivo del cliente */
  box.querySelectorAll("button[data-i]").forEach(b=>b.addEventListener("click",()=>{const o=list[+b.dataset.i];if(!o||window.SHIPFOR)return;
    setTimeout(()=>{$("shipInfo").value=JSON.stringify({c:brand(o.carrier).n,s:o.name||"",days:o.days,eta:o.eta||"",drop:!!o.dropoff,to:PL.dest||"",p:+o.price.toFixed(2)});calc()},0)}));
  box.querySelectorAll(".plbar button").forEach(b=>b.onclick=()=>{PL[b.dataset.g]=b.dataset.v;renderPacklink()});
  box.querySelectorAll("button[data-p]").forEach(b=>b.onclick=()=>{
    if(window.SHIPFOR){const x=Q.items.find(q=>q.id===window.SHIPFOR),o=list[+b.dataset.i];window.SHIPFOR=null;$("shipForBar").classList.add("hide");if(!x||!o)return;const br=brand(o.carrier);
      x.oship={c:br.n,s:o.name||"",days:o.days,drop:!!o.dropoff,to:PL.dest||"",price:+o.price.toFixed(2),icon:{bg:br.bg,fg:br.fg,t:br.t},...(x.oship&&x.oship.date?{date:x.oship.date}:{})};
      comboRefresh(x);saveQ();SHIPOPEN=x.id;tab(4);renderArchive();return}
    $("shipC").value=b.dataset.p;$("shipL").value=b.dataset.l;calc();tab(1);setHint("Spedizione Packlink aggiunta al preventivo.")});
};

$("sLiveBtn").onclick=async()=>{
  const hint=$("sLiveHint"),box=$("sLive");
  if(!api()){hint.textContent="I prezzi reali funzionano solo nel programma WRAPPO installato sul PC.";return}
  if(!getKey()){hint.textContent="Inserisci prima la chiave API Packlink in Impostazioni → Packlink PRO.";return}
  const cap=($("sCap").value||"").trim();
  if(!/^\d{5}$/.test(cap)){hint.textContent="Inserisci il CAP del cliente (5 cifre).";$("sCap").focus();return}
  if($("sType").value==="pallet"){hint.textContent="Per i pallet Packlink non è collegato: chiedi un preventivo al corriere e inserisci l'importo nel preventivo, riquadro Spedizione.";return}
  const N=Math.max(1,Math.floor(+$("sN").value)||1),p={l:+$("sL").value||0,w:+$("sW").value||0,h:+$("sH").value||0,kg:+$("sKg").value||0};
  if(!(p.l>0&&p.w>0&&p.h>0&&p.kg>0)){hint.textContent="Inserisci misure e peso del collo.";return}
  hint.textContent="Chiedo i prezzi a Packlink…";box.innerHTML="";
  try{
    const r=await api().packlink_services(getKey(),{country:"IT",from_zip:SHIP_ORIGIN.cap,to_zip:cap,packages:Array.from({length:N},()=>p)});
    if(!r||!r.ok){hint.textContent=(r&&r.error)||"Errore sconosciuto.";return}
    const offers=packlinkOffers(r.data);
    renderPacklink(offers,($("sCity").value||cap).trim());
    hint.textContent=offers.length?offers.length+" offerte reali da Packlink.":"";
  }catch(e){hint.textContent="Errore: "+(e&&e.message||e)}
};

window.buildPacklinkSettings=function(){
  const c=document.createElement("div");c.className="card";
  c.innerHTML="<h2>Packlink PRO (prezzi reali spedizioni)</h2><div class='mu' style='margin-bottom:10px'>Incolla la chiave API del tuo account Packlink PRO (Impostazioni → API su Packlink). Resta salvata solo su questo PC e non finisce nei backup.</div>"+
    "<label>Chiave API<input type='password' id='plKey' autocomplete='off' placeholder='incolla qui la chiave'></label>"+
    "<div style='margin-top:10px'><button class='btn' id='plShow' type='button'>Mostra</button> <button class='btn' id='plTest' type='button'>Prova collegamento</button> <span class='mu' id='plHint'></span></div>";
  $("set").appendChild(c);
  const k=$("plKey");k.value=getKey();k.oninput=()=>setKey(k.value);
  $("plShow").onclick=()=>{k.type=k.type==="password"?"text":"password";$("plShow").textContent=k.type==="password"?"Mostra":"Nascondi"};
  $("plTest").onclick=async()=>{const h=$("plHint");
    if(!api()){h.textContent="Funziona solo nel programma WRAPPO installato.";return}
    if(!getKey()){h.textContent="Inserisci la chiave.";return}
    h.textContent="Provo…";
    const r=await api().packlink_services(getKey(),{country:"IT",from_zip:SHIP_ORIGIN.cap,to_zip:"20121",packages:[{l:60,w:40,h:30,kg:5}]});
    h.textContent=r&&r.ok?"Collegamento riuscito: "+packlinkOffers(r.data).length+" servizi (prova Sesto al Reghena → Milano).":((r&&r.error)||"Errore.")};
};
})();

buildSettings();

/* ===== Dal sito: invio a WRAPPO per PC e file «per proforma» ===== */
const lineTxt=ls=>(ls||[]).filter(l=>l&&l[2]!=="h").map(l=>l[0]+(l[1]?" ("+l[1]+")":"")).join(" · ");
function pfPayload(it){const items=[];
  if(it.kind==="combo")(it.parts||[]).forEach((pt,i)=>items.push({d:(pt.model||"Lavoro "+(i+1))+(pt.num?" (prev. n. "+pt.num+")":"")+": "+lineTxt(pt.lines&&pt.lines.length?pt.lines:[["Lavoro",""]]),p:Math.round(pt.price*100)/100,q:1}));
  else{const ship=Math.max(0,+(it.state&&it.state.shipC)||0),ls=(it.lines&&it.lines.length?it.lines:[[it.model||"Lavoro",""]]).filter(l=>!(ship>0&&l[0]==="Spedizione"));
    items.push({d:(it.model?it.model+": ":"")+lineTxt(ls),p:Math.round((it.price-ship)*100)/100,q:1});
    if(ship>0)items.push({d:"Spedizione"+(it.state.shipL?": "+it.state.shipL:""),p:Math.round(ship*100)/100,q:1})}
  return {kind:"wrappo-proforma",version:1,date:new Date().toISOString(),from:"preventivatore "+APP_VERSION,quote:{num:it.num,client:it.client||"",model:it.model||"",bollo:!!it.bollo,items}}}
const b64url=t=>btoa(unescape(encodeURIComponent(t))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
function pfLink(it){const u=((D.pf&&D.pf.url)||"").trim();return u?u.split("#")[0]+"#p="+b64url(JSON.stringify(pfPayload(it))):""}
/* la proforma avvisa quando è pronta: i messaggi in attesa (aperto da file://) partono allora */
window.PFREADY=false;window.PFWAIT=window.PFWAIT||[];
window.addEventListener("message",e=>{const f=$("pfFrame");if(!f||e.source!==f.contentWindow||!e.data)return;
  if(e.data.type==="wrappo-pf-ready"){window.PFREADY=true;window.PFWAIT.splice(0).forEach(m=>f.contentWindow.postMessage(m,"*"))}});
/* «Invia al PC»: apre WRAPPO per PC (pagina «ricevi») con i dati nell'indirizzo dopo # */
function sendToPc(it){const u=pfLink(it);
  if(!u){setHint("Imposta l'indirizzo di WRAPPO per PC in Impostazioni, oppure usa «Scarica per proforma».");return}
  it.pfSent=new Date().toISOString();saveQ();renderArchive();
  window.open(u,"_blank","noopener");
  setHint("Preventivo n. "+it.num+" inviato a WRAPPO per PC: conferma lì. Se non si apre (WRAPPO chiuso o sei sul telefono), usa «Scarica per proforma».")}
function downloadPf(it){const nm=("per-proforma-"+it.num+(it.client?"-"+it.client:"")).replace(/[^\wÀ-ſ-]+/g,"_")+".json";
  downloadBytes(new TextEncoder().encode(JSON.stringify(pfPayload(it),null,1)),nm,"application/json");
  it.pfSent=new Date().toISOString();saveQ();renderArchive();setHint("File "+nm+" scaricato: in WRAPPO apri Proforma → «Importa preventivo (file)».")}

/* Impostazioni (solo sul sito): indirizzo di WRAPPO per PC per «Invia al PC» */
window.buildLinkSettings=function(){if(IS_PC)return;const c=document.createElement("div");c.className="card";
  c.innerHTML="<h2>Collegamento con WRAPPO per PC</h2><div class='mu' style='margin-bottom:10px'>«Invia al PC» (Archivio) apre WRAPPO sul computer con i dati del preventivo; WRAPPO deve essere aperto. Dal telefono usa «Scarica per proforma».</div>";
  const l=document.createElement("label");l.textContent="Indirizzo di WRAPPO per PC (http://127.0.0.1:47824/ricevi)";const i=document.createElement("input");i.type="text";i.id="pfUrl";i.value=D.pf.url||"";i.oninput=()=>{D.pf.url=i.value;save()};l.appendChild(i);c.appendChild(l);$("set").appendChild(c)};

/* ===== Listino online ===== */
(function(){
const L=()=>D.lst,P=()=>D.mats.map((m,i)=>({m,i})).filter(x=>x.m.t==="p"),LM=()=>D.mats.map((m,i)=>({m,i})).filter(x=>x.m.t==="l");
const rm=it=>{const g=lstGuess(D,it);return {mat:it.mat!==undefined?it.mat:g.mat,lam:it.lam!==undefined?it.lam:g.lam}};
function runRef(it,mk,area,keep){/* prezzo €/m² con ricarico mk su area; restituisce null se non calcolabile */
const r=rm(it),mi=D.mats.findIndex(m=>m.n===r.mat&&m.t==="p");if(mi<0)return null;
const li=r.lam?D.mats.findIndex(m=>m.n===r.lam&&m.t==="l"):-1;
const sm=D.s.margin,smin=D.s.minimum;let out=null;
try{D.s.margin=mk;D.s.minimum=0;window.VSAVE=null;window.VLAST=null;
["gfx","sg","app","vFull","ext","eco","oc"].forEach(i=>{if($(i))$(i).checked=false});["priceOv","shipC","shipInfo","whiteM"].forEach(i=>{if($(i))$(i).value=""});$("cut").checked=!!it.cut;
$("mat").value=String(mi);$("lam").value=li>=0?String(li):"";
$("W").value=100;$("H").value=Math.round(area*100);$("N").value=1;calc();
if(LAST&&isFinite(LAST.price))out=LAST.price/area}catch(e){out=null}
finally{D.s.margin=sm;D.s.minimum=smin}
return out}
let cells=[],built=false;
function calcAll(){const l=L(),snap=snapshot(),hasQ=true;let res=[];
try{l.items.forEach(it=>{const be=runRef(it,0,l.area),fl=runRef(it,l.minMk,l.area),tg=runRef(it,l.tgtMk,l.area),sm=runRef(it,l.minMk,0.5);
res.push({be,fl,tg,mo:sm==null?null:sm*0.5})})}finally{restore(snap);calc()}
return res}
function judge(it,r){if(r.fl==null)return {c:"g",t:"Scegli il materiale (o aggiungilo in Materiali)",rec:null};
const mx=it.mx,mn=it.mn;let rec=r.tg;
if(mx!=null){if(r.fl>mx)return {c:"r",t:"Fuori mercato: col ricarico minimo costa "+eur(r.fl-mx)+" più del massimo di mercato",rec:r.fl};
if(r.tg>mx){return {c:"y",t:"Sopra mercato: prezzo limitato al massimo di mercato",rec:Math.max(r.fl,mx)}}}
if(mn!=null&&rec<mn)return {c:"y",t:"Sotto la fascia: potresti chiedere fino a "+eur(mn),rec};
if(mx==null&&mn==null)return {c:"g",t:"Senza dato di mercato: prezzo dal ricarico obiettivo",rec};
return {c:"gr",t:"In linea con il mercato",rec}}
function build(){const t=$("lstT");t.innerHTML="";cells=[];
const hd=document.createElement("tr");["Prodotto","Materiale","Laminato","Taglio","Mercato min €","Mercato max €","Costo pareggio","Prezzo minimo","Prezzo obiettivo","PREZZO ONLINE €/m²","Stato","Minimo ordine"].forEach(x=>{const th=document.createElement("th");th.textContent=x;hd.appendChild(th)});t.appendChild(hd);
L().items.forEach((it,i)=>{const tr=document.createElement("tr"),td=()=>{const c=document.createElement("td");tr.appendChild(c);return c};
const n=td();n.innerHTML="<b>"+esc(it.n)+"</b><div class='mu' style='max-width:260px;white-space:normal'>"+esc(it.src||"")+"</div>";
const r=rm(it),ms=document.createElement("select"),opt=(v,tx)=>{const o=document.createElement("option");o.value=v;o.textContent=tx;return o};
ms.appendChild(opt("","— scegli —"));P().forEach(x=>ms.appendChild(opt(x.m.n,x.m.n)));ms.value=r.mat;ms.onchange=()=>{it.mat=ms.value;save();upd()};td().appendChild(ms);
const ls=document.createElement("select");ls.appendChild(opt("","Nessuno"));LM().forEach(x=>ls.appendChild(opt(x.m.n,x.m.n)));ls.value=r.lam;ls.onchange=()=>{it.lam=ls.value;save();upd()};td().appendChild(ls);
const cc=document.createElement("input");cc.type="checkbox";cc.checked=!!it.cut;cc.style.width="auto";cc.onchange=()=>{it.cut=cc.checked?1:0;save();upd()};td().appendChild(cc);
["mn","mx"].forEach(k=>{const e=document.createElement("input");e.type="number";e.step="any";e.style.width="70px";e.value=it[k]==null?"":it[k];e.oninput=()=>{it[k]=e.value===""?null:parseFloat(e.value);save();upd()};td().appendChild(e)});
const c=[td(),td(),td(),td(),td(),td()];c.forEach(x=>x.style.whiteSpace="nowrap");c[3].style.fontWeight="800";c[3].style.fontSize="15px";c[4].style.whiteSpace="normal";
cells.push(c);t.appendChild(tr)});built=true}
let busy=null;
function upd(){clearTimeout(busy);busy=setTimeout(render,150)}
function render(){const res=calcAll();window.LSTRES=[];
L().items.forEach((it,i)=>{const r=res[i],j=judge(it,r),c=cells[i],f=v=>v==null?"–":eur(v);
c[0].textContent=f(r.be);c[1].textContent=f(r.fl);c[2].textContent=f(r.tg);c[3].textContent=j.rec==null?"–":eur(j.rec);
c[4].innerHTML="<span class='dot "+j.c+"'></span>"+esc(j.t);c[5].textContent=r.mo==null?"–":eur(Math.ceil(r.mo));
window.LSTRES.push({n:it.n,rec:j.rec,mo:r.mo==null?null:Math.ceil(r.mo),st:j.c})});
$("lNote").textContent="Prezzi calcolati su un lavoro di riferimento di "+num(L().area,1)+" m² (stampa, laminazione e taglio dove indicati; senza grafica né posa). “Minimo ordine” = prezzo di un lavoro da 0,5 m² col ricarico minimo: serve a non vendere sotto costo i piccoli ordini."}
window.lstShow=function(){build();
$("lMin").value=L().minMk;$("lTgt").value=L().tgtMk;$("lArea").value=L().area;render()};
[["lMin","minMk"],["lTgt","tgtMk"],["lArea","area"]].forEach(a=>$(a[0]).oninput=()=>{const v=parseFloat($(a[0]).value);if(isFinite(v)&&(a[1]!=="area"||v>=0.5)){L()[a[1]]=v;save();upd()}});
$("lCopy").onclick=()=>{const rows=["Prodotto\t€/m² (senza IVA)\tMinimo ordine €"].concat((window.LSTRES||[]).filter(x=>x.rec!=null).map(x=>x.n+"\t"+x.rec.toFixed(2).replace(".",",")+"\t"+(x.mo==null?"":x.mo))).join("\n");
const ok=()=>{$("lHint").textContent="Tabella copiata."};try{navigator.clipboard.writeText(rows).then(ok,()=>{fb()})}catch(e){fb()}
function fb(){const a=document.createElement("textarea");a.value=rows;document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(e){$("lHint").textContent="Copia non riuscita."}a.remove()}};
$("lReset").onclick=()=>{const keep={minMk:L().minMk,tgtMk:L().tgtMk,area:L().area},old=L().items;D.lst=JSON.parse(JSON.stringify(LSTDEF));Object.assign(D.lst,keep);
D.lst.items.forEach(x=>{const o=old.find(y=>y.n===x.n);if(o){if(o.mat!==undefined)x.mat=o.mat;if(o.lam!==undefined)x.lam=o.lam}});save();built=false;lstShow();$("lHint").textContent="Fasce ripristinate."};
})();
