const $=id=>document.getElementById(id);
const eur=n=>n.toLocaleString("it-IT",{style:"currency",currency:"EUR"});
const num=(n,d=2)=>n.toLocaleString("it-IT",{maximumFractionDigits:d});
const DEF={mats:[
{n:"Vinile adesivo wrap",t:"p",w:137,l:50,p:180},{n:"Vinile monomerico",t:"p",w:137,l:50,p:90},
{n:"Laminato lucido",t:"l",w:137,l:50,p:110},{n:"Laminato opaco",t:"l",w:137,l:50,p:115}],
s:{inkCost:0.16,inkM2:12,edge:1,head:10,pPrice:22000,pYears:5,pHours:1200,pSpeed:12,pRun:0.5,cPrice:4500,cYears:5,cHours:1200,cMin:3,kPrice:3500,kYears:5,kHours:1200,kSpeed:20,labor:20,setup:15,finish:5,pres:25,over:0,margin:30,minimum:0,bollo:2,appRate:35,hBase:0.5,cx2:1.7,cx3:2.6,washBase:0.15,washMin:0.5,strip:0.4,finishH:0.1,consum:1.5,kmCost:0.5,dis1:2,dis2:5,appMargin:0,kwhPrice:0.3,pKw:1.5,cKw:0.1,kKw:0.5,heatKw:2,maxW:160,maxLen:25,gfxRate:30,rng:15,comm:1500,cciaa:53,assic:500,tel:400,soft:600,mkt:600,util:600,afft:0,form:300,altroF:300,bHours:1000,rev:35000,taxOn:1,coeff:67,impos:5,inpsPct:24,inpsFloor:18808,inpsRid:35,signMount:12,signCut:5,signH:0.4,signAcc:4}};
const GROUPS=[
["Inchiostro e rotolo",[["inkCost","Costo inchiostro (€/ml)"],["inkM2","Consumo (ml/m²)"],["edge","Margine laterale (cm per lato)"],["head","Sfrido testa+coda (cm)"],["maxW","Larghezza massima stampa (cm)"],["maxLen","Lunghezza massima per stampa (m)"]]],
["Stampante",[["pPrice","Prezzo (€)"],["pYears","Anni ammortamento"],["pHours","Ore lavoro/anno"],["pSpeed","Velocità reale (m²/h)"],["pRun","Manutenzione e usura (€/h)"],["pKw","Potenza in stampa (kW)"]]],
["Plotter da taglio",[["cPrice","Prezzo (€)"],["cYears","Anni ammortamento"],["cHours","Ore lavoro/anno"],["cMin","Tempo taglio (min/m²)"],["cKw","Potenza plotter (kW)"]]],
["Calandra",[["kPrice","Prezzo (€)"],["kYears","Anni ammortamento"],["kHours","Ore lavoro/anno"],["kSpeed","Velocità (m²/h)"],["kKw","Potenza calandra (kW)"]]],
["Manodopera e ricavo",[["labor","Costo orario (€/h)"],["setup","Preparazione (min)"],["finish","Rifinitura (min/m²)"],["pres","Presenza operatore (%)"],["over","Costi fissi per lavoro (€)"],["margin","Ricarico stampa (%)"],["minimum","Importo minimo (€)"],["bollo","Marca da bollo addebitata (€)"]]],
["Applicazione (posa)",[["appRate","Tariffa oraria posa (€/h)"],["hBase","Posa base (h/m²)"],["cx2","Fattore complessità media"],["cx3","Fattore complessità alta"],["washBase","Lavaggio e preparazione (h/m²)"],["washMin","Lavaggio minimo (h)"],["strip","Rimozione vecchia pellicola (h/m²)"],["finishH","Rifiniture e post-riscaldamento (h/m²)"],["dis1","Smontaggio parziale (h)"],["dis2","Smontaggio completo (h)"],["consum","Consumabili posa (€/m²)"],["kmCost","Costo trasferta (€/km)"],["appMargin","Ricarico sulla posa (%)"]]],
["Energia e riscaldamento",[["kwhPrice","Costo corrente (€/kWh)"],["heatKw","Riscaldamento durante la posa (kWh per ora)"]]],
["Grafica e stime",[["gfxRate","Tariffa grafica (€/h)"],["rng","Variazione stima senza file (± %)"]]],
["Costi annui dell’attività (€/anno)",[["comm","Commercialista"],["cciaa","Diritto camerale"],["assic","Assicurazioni (RC, attrezzature)"],["tel","Telefono e internet"],["soft","Software e licenze"],["mkt","Sito, pubblicità e social"],["util","Utenze fisse del locale"],["afft","Affitto del locale"],["form","Formazione e aggiornamento"],["altroF","Altro e imprevisti"],["bHours","Ore fatturabili all’anno"]]],
["Tasse e contributi (forfettario)",[["rev","Fatturato annuo previsto (€)"],["taxOn","Includi le tasse nel prezzo (1 sì, 0 no)"],["coeff","Coefficiente di redditività (%)"],["impos","Imposta sostitutiva (%)"],["inpsPct","Aliquota INPS (%)"],["inpsFloor","Reddito minimale INPS (€)"],["inpsRid","Riduzione INPS forfettari (%)"]]],
["Cartellonistica",[["signMount","Accoppiatura su pannello (min/m²)"],["signCut","Taglio pannello (min/pezzo)"],["signH","Installazione (h/pezzo)"],["signAcc","Accessori e fissaggi (€/pezzo)"]]]];
let D;try{D=JSON.parse(localStorage.getItem("prev_v1"))}catch(e){D=null}
if(!D||!D.mats||!D.s)D=JSON.parse(JSON.stringify(DEF));
/* dati proforma: i vecchi campi servono solo per le vecchie PF; url = indirizzo dell'app proforma (WRAPPO per PC) */
const PFDEF={intest:"",piva:"",banca:"",iban:"",note:"",url:"http://127.0.0.1:47824/ricevi"};
D.s=Object.assign({},DEF.s,D.s);shipInit(D);lstInit(D);D.pf=Object.assign({},PFDEF,D.pf);
if(!D.mats.some(m=>m.t==="r"))D.mats.push({n:"Forex 3 mm (lastra)",t:"r",w:153,l:3.05,p:48},{n:"Dibond 3 mm (lastra)",t:"r",w:150,l:3.05,p:90},{n:"Forex 5 mm (lastra)",t:"r",w:153,l:3.05,p:70});
const save=()=>{try{localStorage.setItem("prev_v1",JSON.stringify(D))}catch(e){}};
let img=null,aspect=null,hasFile=false;

function tab(n){[1,2,3,4,5,6,7].forEach(i=>{$("p"+i).classList.toggle("hide",i!==n);$("t"+i).classList.toggle("on",i===n)});if(n===1)calc();if(n===4)renderArchive();if(n===5)shipCalc();if(n===6&&window.lstShow)lstShow()}
[1,2,3,4,5,6,7].forEach(i=>$("t"+i).onclick=()=>tab(i));

function buildSettings(){const g=$("set");g.innerHTML="";
GROUPS.forEach(gr=>{const c=document.createElement("div");c.className="card";c.innerHTML="<h2>"+gr[0]+"</h2>";
const w=document.createElement("div");w.className="grid";w.style.gridTemplateColumns="1fr 1fr";
gr[1].forEach(f=>{const l=document.createElement("label");l.textContent=f[1];const i=document.createElement("input");i.type="number";i.step="any";i.value=D.s[f[0]];i.oninput=()=>{D.s[f[0]]=parseFloat(i.value)||0;save();renderAnn()};l.appendChild(i);w.appendChild(l)});
c.appendChild(w);g.appendChild(c)});if(window.buildShipSettings)buildShipSettings();buildPfSettings()}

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
async function loadFile(f){
if(!f)return;
const buf=await f.arrayBuffer(),dv=new DataView(buf),nm=f.name.toLowerCase();
const pdf=nm.endsWith(".pdf")||f.type==="application/pdf",svg=nm.endsWith(".svg")||f.type==="image/svg+xml";
let cm=null,how="",warn=false,url=null;img=null;
if(pdf){
const t=new TextDecoder("latin1").decode(buf),re=/\/(TrimBox|CropBox|MediaBox)\s*\[\s*(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s*\]/g,fd={};let mm;
while((mm=re.exec(t)))if(!fd[mm[1]])fd[mm[1]]=mm;
const b=fd.TrimBox||fd.CropBox||fd.MediaBox;
if(b){cm={w:Math.abs(b[4]-b[2])*2.54/72,h:Math.abs(b[5]-b[3])*2.54/72};how="Misura letta dal PDF"}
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
hasFile=true;$("fname").textContent=f.name;
const th=$("thumb");th.textContent=img?"":(pdf?"PDF":"?");th.style.backgroundImage=img?"url("+url+")":"none";
if(cm){const w=Math.round(cm.w*10)/10,h=Math.round(cm.h*10)/10;$("W").value=w;$("H").value=h;aspect=cm.w/cm.h;
$("detect").innerHTML="<span class='chip "+(warn?"warn":"ok")+"'>"+how+": "+num(w,1)+" × "+num(h,1)+" cm</span>"}
else{aspect=img?img.naturalWidth/img.naturalHeight:null;$("detect").innerHTML="<span class='chip warn'>Misura non rilevata dal file: inseriscila a mano</span>"}
calc()}
$("file").onchange=e=>loadFile(e.target.files[0]);
const dz=$("drop");
["dragenter","dragover"].forEach(v=>dz.addEventListener(v,e=>{e.preventDefault();dz.classList.add("ov")}));
["dragleave","drop"].forEach(v=>dz.addEventListener(v,e=>{e.preventDefault();dz.classList.remove("ov")}));
dz.addEventListener("drop",e=>loadFile(e.dataTransfer.files[0]));
$("W").addEventListener("input",()=>{if(aspect&&$("lock").checked)$("H").value=(+$("W").value/aspect).toFixed(1)});
$("H").addEventListener("input",()=>{if(aspect&&$("lock").checked)$("W").value=(+$("H").value*aspect).toFixed(1)});
["W","H","N","gap","mat","lam","cut","lock","appCx","appDis","appKm","appStrip","appBad","gfx","gfxH","gfxFix","err","errM","errL","cli","mod","sg","sgMount","sgCut","sgInst","sup"].forEach(i=>$(i).addEventListener("input",calc));
$("gfx").addEventListener("change",()=>$("gfxBox").classList.toggle("hide",!$("gfx").checked));
$("sg").addEventListener("change",()=>$("sgBox").classList.toggle("hide",!$("sg").checked));
$("app").addEventListener("change",()=>{$("appBox").classList.toggle("hide",!$("app").checked);calc()});
$("appArea").addEventListener("input",()=>{$("appArea").dataset.m="1";calc()});
$("appSync").onclick=()=>{$("appArea").dataset.m="";calc()};

let LAY=null,LAST=null,CURQ=null;
function calc(){
const s=D.s,g=+$("gap").value||0;
const m=D.mats[$("mat").value],bad=t=>{$("res").innerHTML="<tr><td>"+t+"</td></tr>";$("price").textContent="–";$("psub").textContent="";$("range").textContent="";$("kpi").innerHTML="";$("lay").textContent="";LAY=null;LAST=null;draw()};
const full=$("vFull").checked;let film=0;window.VFILM=0;window.VSURF=null;
["W","H","N"].forEach(i=>$(i).readOnly=false);
if(!full&&window.VSAVE){$("W").value=VSAVE.W;$("H").value=VSAVE.H;$("N").value=VSAVE.N;window.VSAVE=null;window.VLAST=null}
if(full){if(!window.VSAVE)window.VSAVE={W:$("W").value,H:$("H").value,N:$("N").value};const v=findVeh($("mod").value);film=v?v.m:(+$("vMan").value||0);
if(v&&window.VLAST!==v.n){window.VLAST=v.n;$("appCx").value=v.t==="v"?"1":"2";$("appArea").dataset.m=""}
$("vManL").classList.toggle("hide",!!v);
$("vInfo").textContent=v?v.n+": circa "+num(v.m,0)+" m\u00b2 di pellicola (stima abbondante, include tetto e paraurti), superficie da applicare \u2248 "+num(v.m/1.2,0)+" m\u00b2.":"Modello non in elenco: scegline uno dal menu a tendina oppure inserisci i m\u00b2 a mano.";
if(!(film>0))return bad("Veicolo completo: seleziona un modello dall\u2019elenco o inserisci i m\u00b2 di pellicola.");
const m0=D.mats[$("mat").value];if(!m0)return bad("Scegli il materiale.");
const u0=Math.min(m0.w,s.maxW)-2*s.edge;if(u0<=0)return bad("Larghezza del rotolo non valida.");
$("W").value=u0.toFixed(1);$("H").value=(film*10000/u0).toFixed(1);$("N").value=1;["W","H","N"].forEach(i=>$(i).readOnly=true);
window.VFILM=film;window.VSURF=film/1.2}
const W=+$("W").value,H=+$("H").value,N=Math.max(1,Math.floor(+$("N").value)||1);
if(!m||!W||!H)return bad("Inserisci misure e materiale.");
const uw=Math.min(m.w,s.maxW)-2*s.edge;
const opt=(pw,ph,rot)=>{const cols=Math.floor((uw+g)/(pw+g));if(cols<1)return null;const rows=Math.ceil(N/cols);return{cols,rows,pw,ph,rot,len:rows*(ph+g)-g+s.head}};
const A=opt(W,H,false),B=opt(H,W,true),best=A&&B?(B.len<A.len?B:A):(A||B);
if(!best)return bad("Il file non entra nella larghezza utile del rotolo ("+num(uw)+" cm).");
LAY=Object.assign({N,g,rw:m.w},best);
const lenM=best.len/100,used=lenM*m.w/100,net=W*H*N/10000,scrap=used-net,scrapPct=used?scrap/used*100:0;
const perM=m.l?m.p/m.l:0,perM2=m.w?perM/(m.w/100):0,matCost=lenM*perM;
const lm=$("lam").value!==""?D.mats[$("lam").value]:null,lamCost=lm?lenM*(lm.l?lm.p/lm.l:0):0;
const ink=net*s.inkM2,inkCost=ink*s.inkCost;
const am=(p,y,h)=>y&&h?p/y/h:0,ammP=am(s.pPrice,s.pYears,s.pHours),ammC=am(s.cPrice,s.cYears,s.cHours),ammK=am(s.kPrice,s.kYears,s.kHours);
const doCut=$("cut").checked,printH=s.pSpeed?net/s.pSpeed:0,cutH=doCut?net*s.cMin/60:0,lamH=lm&&s.kSpeed?net/s.kSpeed:0;
const printC=printH*(ammP+s.pRun),cutC=cutH*ammC,lamC=lamH*ammK;
const elec=printH*s.pKw+cutH*s.cKw+lamH*s.kKw,elecC=elec*s.kwhPrice;
const labH=(s.setup+s.finish*net)/60+(printH+cutH)*s.pres/100+lamH,labC=labH*s.labor;
const cost=matCost+lamCost+inkCost+printC+cutC+lamC+elecC+labC+s.over;
let appCost=0,appH=0,ap=null;
if($("app").checked){
if(!$("appArea").dataset.m)$("appArea").value=Math.round((window.VSURF||net)*10)/10;
const A=+$("appArea").value||0,R=s.appRate,cx=[1,s.cx2,s.cx3][+$("appCx").value]||1,bd=$("appBad").checked?1.2:1;
ap={A,R,wash:Math.max(s.washMin,A*s.washBase),dis:[0,s.dis1,s.dis2][+$("appDis").value]||0,strip:$("appStrip").checked?A*s.strip:0,lay:A*s.hBase*cx*bd,fin:A*s.finishH,cons:A*s.consum,extra:0,trip:(+$("appKm").value||0)*2*s.kmCost};
appH=ap.wash+ap.dis+ap.strip+ap.lay+ap.fin;
ap.heat=appH*s.heatKw*s.kwhPrice;appCost=appH*R+ap.cons+ap.extra+ap.trip+ap.heat}
const eM=$("err").checked?(+$("errM").value||0):0,eL=$("err").checked?(+$("errL").value||0):0;
$("errHint").textContent=net>15?"Lavoro grande: valuta una percentuale più alta (8–10%).":"Sui lavori grandi è normale dover rifare qualche pezzo.";
const rsvM=(matCost+lamCost+inkCost+printC+cutC+lamC+elecC)*eM/100,rsvL=ap?((ap.lay+ap.fin)*(ap.R+s.heatKw*s.kwhPrice)+ap.cons)*eL/100:0;
const gfxFix=+$("gfxFix").value||0,gfxC=$("gfx").checked?(gfxFix>0?gfxFix:(+$("gfxH").value||0)*s.gfxRate):0;
let sg={c:0,h:0,parts:[]};const sgInfo=$("sgInfo");sgInfo.textContent="";
if($("sg").checked){const p=D.mats[$("sup").value];
if(p){const pcs=(a,b)=>Math.floor((p.w+g)/(a+g))*Math.floor((p.l*100+g)/(b+g)),per=Math.max(pcs(W,H),pcs(H,W));
if(per<1)sgInfo.textContent="⚠ Il pezzo non entra nella lastra ("+num(p.w,0)+" × "+num(p.l*100,0)+" cm): servono più pezzi assemblati.";
else{const sh=Math.ceil(N/per),sArea=sh*p.w/100*p.l;sg.parts.push(["Supporto: "+p.n,sh+" lastre ("+per+" pezzi per lastra) × "+eur(p.p)+" · sfrido "+num((1-net/sArea)*100,0)+"%",sh*p.p]);sg.c+=sh*p.p;sgInfo.textContent=sh+" lastre intere per "+N+" pezzi ("+per+" per lastra)."}}
const lab=(l,hh)=>{sg.h+=hh;sg.parts.push([l,num(hh,1)+" h × "+eur(s.labor)+"/h",hh*s.labor]);sg.c+=hh*s.labor};
if($("sgMount").checked)lab("Accoppiatura stampa su pannello",net*s.signMount/60);
if($("sgCut").checked)lab("Taglio e sagomatura pannelli",N*s.signCut/60);
if($("sgInst").checked){const hh=N*s.signH,acc=N*s.signAcc;sg.h+=hh;sg.parts.push(["Installazione in loco",N+" pezzi × "+num(s.signH,1)+" h × "+eur(s.appRate)+"/h",hh*s.appRate]);sg.parts.push(["Accessori e fissaggi",N+" pezzi × "+eur(s.signAcc),acc]);sg.c+=hh*s.appRate+acc}}
const an=annual(),hrsJob=labH+appH+sg.h+($("gfx").checked?(+$("gfxH").value||0):0)+(printH+cutH)*(1-s.pres/100),fixC=hrsJob*an.fixH;
const totCost=cost+appCost+rsvM+rsvL+gfxC+fixC+sg.c;
const taxR=s.taxOn?an.rate:0,base=(cost+rsvM+fixC+sg.c)*(1+s.margin/100)+(appCost+rsvL)*(1+s.appMargin/100)+gfxC;
let price=base/(1-taxR);const minA=price<s.minimum;if(minA)price=s.minimum;const shipC=Math.max(0,+$("shipC").value||0);price+=shipC;const bollo=price>77.47?s.bollo:0,taxAmt=price*taxR;LAST={price,bollo};
const row=(a,b,c)=>"<tr><td>"+a+(b?"<span class='mu'>"+b+"</span>":"")+"</td><td class='r'>"+c+"</td></tr>",sec=a=>"<tr class='sec'><td colspan='2'>"+a+"</td></tr>";
let h=sec("Materiali")+row(m.n,num(lenM)+" m × "+eur(perM)+"/m ("+eur(perM2)+"/m²)",eur(matCost));
if(lm)h+=row(lm.n,num(lenM)+" m lineari",eur(lamCost));
h+=sec("Consumabili")+row("Inchiostro","≈ "+num(ink,0)+" ml su "+num(net)+" m² stampati",eur(inkCost));
h+=sec("Macchinari")+row("Stampante HP Latex",num(printH*60,0)+" min × "+eur(ammP+s.pRun)+"/h (ammortamento + usura)",eur(printC));
if(doCut)h+=row("Plotter da taglio",num(cutH*60,0)+" min × "+eur(ammC)+"/h",eur(cutC));
if(lm)h+=row("Calandra",num(lamH*60,0)+" min × "+eur(ammK)+"/h",eur(lamC));
h+=row("Energia elettrica macchinari",num(elec,1)+" kWh × "+eur(s.kwhPrice)+"/kWh",eur(elecC))+sec("Manodopera")+row("Personale",num(labH)+" h × "+eur(s.labor)+"/h",eur(labC));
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
$("price").textContent=eur(price);$("psub").textContent=bollo?"+ marca da bollo "+eur(bollo)+" · totale "+eur(price+bollo):"Senza IVA · regime forfettario";
$("range").textContent=hasFile?"":"Stima senza file: indicativamente tra "+eur(price*(1-s.rng/100))+" e "+eur(price*(1+s.rng/100));
const k=(a,b)=>"<div><small>"+a+"</small><b>"+b+"</b></div>";
$("kpi").innerHTML=k("Per copia",eur(price/N))+k("Rotolo",num(lenM)+" m")+k("Sfrido",num(scrapPct,1)+"%")+k("Utile netto",eur(price-totCost-taxAmt))+(appH?k("Ore di posa",num(appH,1)+" h"):"");
$("lay").textContent=best.cols+(best.cols===1?" copia":" copie")+" per riga × "+best.rows+(best.rows===1?" riga":" righe")+(best.rot?" · file ruotato di 90°":"")+" · "+num(net)+" m² stampati su "+num(used)+" m² di materiale"+(lenM>s.maxLen?" · ⚠ Supera il limite di "+num(s.maxLen,0)+" m: servono "+Math.ceil(lenM/s.maxLen)+" stampe separate":"");
draw()}

function annual(){const s=D.s,fix=["comm","cciaa","assic","tel","soft","mkt","util","afft","form","altroF"].reduce((a,k)=>a+(+s[k]||0),0),
inc=s.rev*s.coeff/100,inps=s.inpsPct/100*Math.max(inc,s.inpsFloor)*(1-s.inpsRid/100),imp=Math.max(0,inc-inps)*s.impos/100,
amm=(s.pYears?s.pPrice/s.pYears:0)+(s.cYears?s.cPrice/s.cYears:0)+(s.kYears?s.kPrice/s.kYears:0);
return{fix,inc,inps,imp,amm,rate:s.rev>0?Math.min(0.6,(inps+imp)/s.rev):0,fixH:s.bHours?fix/s.bHours:0}}
function renderAnn(){const el=$("annSum");if(!el)return;const a=annual(),s=D.s;
const r=[["Fatturato annuo previsto",eur(s.rev)],["Costi fissi annui (commercialista, assicurazioni, locale…)",eur(a.fix)],["Quota costi fissi per ora di lavoro ("+num(s.bHours,0)+" h/anno)",eur(a.fixH)+"/h"],["Ammortamento annuo macchinari (già nei costi di ogni lavoro)",eur(a.amm)],["Reddito forfettario ("+num(s.coeff,0)+"% del fatturato)",eur(a.inc)],["Contributi INPS stimati",eur(a.inps)],["Imposta sostitutiva ("+num(s.impos,0)+"%)",eur(a.imp)],["Tasse e contributi in % del fatturato",num(a.rate*100,1)+"%"]];
el.innerHTML="<table>"+r.map(x=>"<tr><td>"+x[0]+"</td><td class='r'>"+x[1]+"</td></tr>").join("")+"</table>"}
function draw(){
const cv=$("cv"),c=cv.getContext("2d"),css=getComputedStyle(document.documentElement);
const bd=css.getPropertyValue("--bd").trim()||"#ccc",mu=css.getPropertyValue("--mu").trim()||"#888",tx=css.getPropertyValue("--tx").trim()||"#000";
if(!LAY){c.clearRect(0,0,cv.width,cv.height);return}
const L=LAY,sc=Math.min(884/L.len,270/L.rw),pad=8;
cv.width=900;cv.height=Math.max(80,Math.ceil(L.rw*sc)+2*pad);
c.fillStyle="rgba(128,128,128,.12)";c.fillRect(pad,pad,L.len*sc,L.rw*sc);
c.strokeStyle=mu;c.setLineDash([5,4]);c.strokeRect(pad,pad,L.len*sc,L.rw*sc);c.setLineDash([]);
const x0=pad+D.s.head/2*sc,y0=pad+D.s.edge*sc;
for(let i=0;i<L.N;i++){const col=i%L.cols,row=Math.floor(i/L.cols);
const x=x0+row*(L.ph+L.g)*sc,y=y0+col*(L.pw+L.g)*sc,w=L.ph*sc,h=L.pw*sc;
if(img){c.save();if(L.rot){c.translate(x,y+h);c.rotate(-Math.PI/2);c.drawImage(img,0,0,h,w)}else c.drawImage(img,x,y,w,h);c.restore()}
else{c.fillStyle="#b4ff2e";c.globalAlpha=.55;c.fillRect(x,y,w,h);c.globalAlpha=1}
c.strokeStyle="#5a8a00";c.lineWidth=1;c.strokeRect(x,y,w,h)}}
window.addEventListener("resize",draw);
const mq=window.matchMedia("(prefers-color-scheme: dark)");if(mq.addEventListener)mq.addEventListener("change",draw);

function esc(t){return String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function buildDoc(){
const el=$("dSheet");
if(!LAST){el.innerHTML="<p>Completa misure e materiale per generare il preventivo.</p>";return}
const W=+$("W").value,H=+$("H").value,N=Math.max(1,Math.floor(+$("N").value)||1);
const m=D.mats[$("mat").value],lm=$("lam").value!==""?D.mats[$("lam").value]:null,sp=$("sg").checked?D.mats[$("sup").value]:null;
const L=[["Stampa digitale su "+(m?m.n:""),N+" "+(N===1?"copia":"copie")+" da "+num(W,1)+" × "+num(H,1)+" cm"]];
if(lm)L.push(["Laminazione",lm.n]);
if($("vFull").checked&&window.VFILM)L[0]=["Wrap integrale: "+($("mod").value||"veicolo"),"circa "+num(window.VFILM,0)+" m\u00b2 di "+(m?m.n:"pellicola")];
if($("cut").checked)L.push(["Taglio sagomato","Con plotter da taglio"]);
if($("sg").checked){const o=[];if($("sgMount").checked)o.push("accoppiatura");if($("sgCut").checked)o.push("taglio e sagomatura");if($("sgInst").checked)o.push("installazione in loco");L.push(["Cartellonistica"+(sp?": "+sp.n:""),o.join(", ")])}
if($("gfx").checked)L.push(["Realizzazione grafica",""]);
if((+$("shipC").value||0)>0)L.push(["Spedizione",($("shipL").value||"")+" \u00b7 "+eur(+$("shipC").value)]);
if($("app").checked){const cx=$("appCx");L.push(["Applicazione del materiale",num(+$("appArea").value||0,1)+" m², complessità: "+cx.options[cx.selectedIndex].text.split(" (")[0].toLowerCase()+($("appStrip").checked?", con rimozione della vecchia pellicola":"")])}
const today=new Date().toLocaleDateString("it-IT");
let internal=null;
if($("dInt").checked){internal=[];$("res").querySelectorAll("tr").forEach(tr=>{const td=tr.querySelectorAll("td");if(tr.classList.contains("sec")&&td.length===1){internal.push({sec:td[0].textContent})}else if(td.length>=2){const mu=td[0].querySelector(".mu");internal.push({name:td[0].childNodes[0]?td[0].childNodes[0].textContent:"",sub:mu?mu.textContent:"",amt:td[1].textContent,bold:tr.classList.contains("tot")||tr.classList.contains("sec")})}})}
const dd={num:CURQ?CURQ.num:"",date:today,client:$("cli").value,model:$("mod").value,lines:L,price:eur(LAST.price),perCopy:N>1?eur(LAST.price/N):"",bollo:LAST.bollo?eur(LAST.bollo):"",total:LAST.bollo?eur(LAST.price+LAST.bollo):"",internal};
DOCMODE=null;window.DOCDATA=dd;renderDocHtml(dd)}
let DOCMODE=null,DOCPF=false;
function docText(d){return ["PREVENTIVO WRAPPO · "+d.date+(d.num?" · n. "+d.num:""),"Cliente: "+(d.client||"-"),"Veicolo/oggetto: "+(d.model||"-"),""].concat(d.lines.map(x=>x[2]==="h"?"\n"+x[0]+(x[3]?" — "+x[3]:""):"- "+x[0]+(x[1]?" ("+x[1]+")":""))).concat(["","Prezzo: "+d.price+(d.bollo?" + marca da bollo "+d.bollo+" = totale "+d.total:""),"Importi senza IVA (regime forfettario). Valido 30 giorni."]).join("\n")}
function renderDocHtml(d){const el=$("dSheet");window.DOCTXT=docText(d);
const rows=d.lines.map(x=>x[2]==="h"?"<tr class='sec grp'><td>"+esc(x[0])+"</td><td class='r'>"+esc(x[3]||"")+"</td></tr>":"<tr><td>"+esc(x[0])+(x[1]?"<span class='mu'>"+esc(x[1])+"</span>":"")+"</td><td></td></tr>").join("");
let h="<div class='dh'><img src='"+LOGO+"' alt='WRAPPO'><div class='t'><b>"+esc(d.title||"Preventivo")+(d.num?" n. "+esc(d.num):"")+"</b>"+esc(d.date)+"<br>"+esc(d.sub||"Valido 30 giorni")+"</div></div>";
h+="<div class='meta'><div><small>Cliente</small>"+(esc(d.client)||"–")+"</div><div><small>Veicolo / oggetto</small>"+(esc(d.model)||"–")+"</div></div>";
h+="<table><tr class='sec'><td colspan='2'>Descrizione del lavoro</td></tr>"+rows+"</table>";
h+="<table><tr class='tot'><td>"+(d.title?"Importo":DOCMODE?"Totale lavori":"Prezzo")+"</td><td class='r'>"+esc(d.price)+"</td></tr>";
if(d.perCopy)h+="<tr><td><span class='mu'>Prezzo per copia</span></td><td class='r'>"+esc(d.perCopy)+"</td></tr>";
if(d.bollo)h+="<tr><td>Marca da bollo</td><td class='r'>"+esc(d.bollo)+"</td></tr><tr class='tot'><td>Totale</td><td class='r'>"+esc(d.total)+"</td></tr>";
h+="</table><div class='note'>"+esc(d.note||"Importi senza IVA (regime forfettario). Il preventivo \u00e8 indicativo e pu\u00f2 variare in base al file definitivo e alle condizioni del supporto.")+"</div>";
if(d.pay&&d.pay.length)h+="<div class='note' style='margin-top:10px'><b>Dati per il pagamento</b><br>"+d.pay.map(esc).join("<br>")+"</div>";
if(d.internal&&$("dInt").checked)h+="<h3>Dettaglio costi interno (non per il cliente)</h3><table>"+$("res").innerHTML+"</table>";
el.innerHTML=h}
function singleData(it){return {num:it.num,date:new Date(it.created).toLocaleDateString("it-IT"),client:it.client,model:it.model,lines:it.lines&&it.lines.length?it.lines:[[it.model||"Lavoro",""]],price:eur(it.price),perCopy:"",bollo:it.bollo?eur(it.bollo):"",total:it.bollo?eur(it.total):"",internal:null}}
function pfData(it,d){const f=D.pf||{},pay=[];if(f.intest)pay.push("Intestatario: "+f.intest);if(f.piva)pay.push("P.IVA: "+f.piva);if(f.banca)pay.push("Banca: "+f.banca);if(f.iban)pay.push("IBAN: "+f.iban);pay.push("Causale: proforma n. "+it.pf.num+(d.client?" - "+d.client:""));
return Object.assign({},d,{num:it.pf.num,date:new Date(it.pf.date).toLocaleDateString("it-IT"),title:"Fattura proforma",sub:"Rif. preventivo n. "+it.num,bollo:"",total:"",perCopy:"",pay,
note:"Documento non fiscale, valido come richiesta di pagamento. Importi senza IVA (regime forfettario)."+(it.bollo?" La fattura definitiva, emessa al pagamento, sar\u00e0 soggetta a marca da bollo da "+eur(it.bollo)+".":"")+(f.note?" "+f.note:"")})}
/* ===== Collegamento con l'app proforma (WRAPPO per PC) =====
   «Crea proforma» apre l'app proforma con i dati nell'indirizzo (dopo #: non vengono mandati a nessun server);
   «Scarica per proforma» scarica gli stessi dati in un file da importare nell'app proforma. Le vecchie PF restano consultabili. */
const lineTxt=ls=>(ls||[]).filter(l=>l&&l[2]!=="h").map(l=>l[0]+(l[1]?" ("+l[1]+")":"")).join(" · ");
function pfPayload(it){const items=[];
  if(it.kind==="combo")(it.parts||[]).forEach((pt,i)=>items.push({d:(pt.model||"Lavoro "+(i+1))+(pt.num?" (prev. n. "+pt.num+")":"")+": "+lineTxt(pt.lines&&pt.lines.length?pt.lines:[["Lavoro",""]]),p:Math.round(pt.price*100)/100,q:1}));
  else{const ship=Math.max(0,+(it.state&&it.state.shipC)||0),ls=(it.lines&&it.lines.length?it.lines:[[it.model||"Lavoro",""]]).filter(l=>!(ship>0&&l[0]==="Spedizione"));
    items.push({d:(it.model?it.model+": ":"")+lineTxt(ls),p:Math.round((it.price-ship)*100)/100,q:1});
    if(ship>0)items.push({d:"Spedizione"+(it.state.shipL?": "+it.state.shipL:""),p:Math.round(ship*100)/100,q:1})}
  return {kind:"wrappo-proforma",version:1,date:new Date().toISOString(),from:"preventivatore "+APP_VERSION,quote:{num:it.num,client:it.client||"",model:it.model||"",bollo:!!it.bollo,items}}}
const b64url=t=>btoa(unescape(encodeURIComponent(t))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
function pfLink(it){const u=((D.pf&&D.pf.url)||"").trim();return u?u.split("#")[0]+"#p="+b64url(JSON.stringify(pfPayload(it))):""}
/* «Crea proforma»: scheda Proforma di questo sito (stessa proforma del PC, numeri PROW-AA-N, dati in questo browser) */
let PFREADY=false;const PFWAIT=[];
window.addEventListener("message",e=>{const f=$("pfFrame");if(!f||e.source!==f.contentWindow||!e.data)return;
  if(e.data.type==="wrappo-pf-ready"){PFREADY=true;PFWAIT.splice(0).forEach(m=>f.contentWindow.postMessage(m,"*"))}
  if(e.data.type==="wrappo-pf-done"&&e.data.num){const it=Q.items.find(x=>x.id===e.data.id);if(it){it.pfOn={num:e.data.num,date:new Date().toISOString()};saveQ();renderArchive()}setHint("Proforma "+e.data.num+" creata dal preventivo.")}});
function makeProforma(it){closeDoc();tab(7);const m={type:"wrappo-pf",id:it.id,payload:pfPayload(it)},f=$("pfFrame");
  if(PFREADY&&f.contentWindow)f.contentWindow.postMessage(m,"*");else PFWAIT.push(m)}
/* «Invia al PC»: apre WRAPPO per PC (pagina «ricevi») con i dati nell'indirizzo dopo # */
function sendToPc(it){const u=pfLink(it);
  if(!u){setHint("Imposta l'indirizzo di WRAPPO per PC in Impostazioni, oppure usa «Scarica per proforma».");return}
  it.pfSent=new Date().toISOString();saveQ();renderArchive();
  window.open(u,"_blank","noopener");
  setHint("Preventivo n. "+it.num+" inviato a WRAPPO per PC: conferma lì. Se non si apre (WRAPPO chiuso o sei sul telefono), usa «Scarica per proforma».")}
function downloadPf(it){const nm=("per-proforma-"+it.num+(it.client?"-"+it.client:"")).replace(/[^\wÀ-ſ-]+/g,"_")+".json";
  downloadBytes(new TextEncoder().encode(JSON.stringify(pfPayload(it),null,1)),nm,"application/json");
  it.pfSent=new Date().toISOString();saveQ();renderArchive();setHint("File "+nm+" scaricato: in WRAPPO apri Proforma → «Importa preventivo (file)».")}
function oldPf(it){openCombo(it,true)}
function comboData(it){const lines=[];it.parts.forEach((pt,i)=>{lines.push([(pt.model||"Lavoro "+(i+1))+(pt.num?" · n. "+pt.num:""),"","h",eur(pt.price)]);(pt.lines&&pt.lines.length?pt.lines:[["Lavoro",""]]).forEach(l=>lines.push([l[0],l[1]||""]))});
return {num:it.num,date:new Date(it.created).toLocaleDateString("it-IT"),client:it.client,model:it.parts.length+" lavori",lines,price:eur(it.price),perCopy:"",bollo:it.bollo?eur(it.bollo):"",total:it.bollo?eur(it.total):"",internal:null}}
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
$("vFull").addEventListener("change",()=>{$("vBox").classList.toggle("hide",!$("vFull").checked);if($("vFull").checked){const v=findVeh($("mod").value);if(v)$("appCx").value=v.t==="v"?"1":"2";$("appArea").dataset.m=""}calc()});
$("vMan").addEventListener("input",calc);

/* ===== Archivio preventivi ===== */
const SNAP=["cli","mod","W","H","N","gap","dpi","cut","lock","sg","sgMount","sgCut","sgInst","gfx","gfxH","gfxFix","app","appArea","appCx","appDis","appKm","appStrip","appBad","err","errM","errL","vFull","vMan","shipC","shipL"];
let Q;try{Q=JSON.parse(localStorage.getItem("prev_q1"))}catch(e){Q=null}
if(!Q||!Array.isArray(Q.items))Q={counter:{},items:[]};
const saveQ=()=>{try{localStorage.setItem("prev_q1",JSON.stringify(Q))}catch(e){}};
const mName=id=>{const m=D.mats[$(id).value];return m?m.n:""};
function snapshot(){const s={};SNAP.forEach(i=>{const e=$(i);s[i]=e.type==="checkbox"?e.checked:e.value});
s.matN=mName("mat");s.lamN=$("lam").value!==""?mName("lam"):"";s.supN=$("sup").value!==""?mName("sup"):"";s.areaManual=$("appArea").dataset.m||"";return s}
function restore(s){window.VSAVE=null;window.VLAST=null;
const byName=(id,n)=>{const i=D.mats.findIndex(m=>m.n===n);$(id).value=i>=0?String(i):(id==="lam"?"":$(id).value)};
SNAP.forEach(i=>{const e=$(i);if(s[i]===undefined)return;if(e.type==="checkbox")e.checked=!!s[i];else e.value=s[i]});
byName("mat",s.matN);byName("lam",s.lamN);if(s.supN)byName("sup",s.supN);
$("appArea").dataset.m=s.areaManual||"";
["gfx","sg","app","vFull"].forEach(i=>$(i).dispatchEvent(new Event("change")));
$("appBox").classList.toggle("hide",!$("app").checked);calc()}
function saveQuote(){if(!LAST){setHint("Completa il preventivo prima di salvarlo.");return false}
const now=new Date(),y=now.getFullYear();let it=CURQ?Q.items.find(x=>x.id===CURQ.id):null;
if(!it){const n=(Q.counter[y]||0)+1;Q.counter[y]=n;it={id:"q"+Date.now(),num:y+"-"+String(n).padStart(3,"0"),created:now.toISOString(),status:"Bozza"};Q.items.unshift(it)}
Object.assign(it,{updated:now.toISOString(),client:$("cli").value.trim(),model:$("mod").value.trim(),price:LAST.price,bollo:LAST.bollo,total:LAST.price+LAST.bollo,state:snapshot(),lines:(buildDoc(),window.DOCDATA?window.DOCDATA.lines:[]),n:Math.max(1,Math.floor(+$("N").value)||1)});
CURQ=it;saveQ();renderArchive();setHint("Salvato come n. "+it.num);return true}
function setHint(t){["saveHint","dHint"].forEach(i=>{if($(i))$(i).textContent=t})}
$("saveQ").onclick=saveQuote;
$("newQ").onclick=()=>{CURQ=null;$("cli").value="";$("mod").value="";window.VSAVE=null;window.VLAST=null;$("vFull").checked=false;$("vBox").classList.add("hide");calc();setHint("Nuovo preventivo: i dati cliente sono stati svuotati.")};
$("dSave").onclick=()=>{if(DOCMODE){setHint("Questo documento \u00e8 gi\u00e0 in archivio.");return}if(saveQuote())buildDoc()};
const SELQ=new Set();
function renderArchive(){const t=$("qTab"),q=nrm($("qSearch").value),f=$("qFilter").value;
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
const n=td(x.num);if(x.kind==="combo"){const b=document.createElement("span");b.className="chip ok";b.style.marginLeft="6px";b.textContent="Unione";n.appendChild(b)}if(x.pf){const b=document.createElement("small");b.className="mu";b.style.display="block";b.textContent="Vecchia proforma "+x.pf.num;n.appendChild(b)}if(x.pfOn){const b=document.createElement("small");b.className="mu";b.style.display="block";b.textContent="Proforma "+x.pfOn.num;n.appendChild(b)}if(x.pfSent){const b=document.createElement("small");b.className="mu";b.style.display="block";b.textContent="Inviato al PC il "+new Date(x.pfSent).toLocaleDateString("it-IT");n.appendChild(b)}if(x.kind!=="combo"&&x.merged){const b=document.createElement("small");b.className="mu";b.style.display="block";b.textContent="unito in "+x.merged;n.appendChild(b)}
td(new Date(x.created).toLocaleDateString("it-IT"));td(x.client||"–");td(x.model||"–");td(eur(x.total),"r");
const sc=document.createElement("td"),sel=document.createElement("select");["Bozza","Inviato","Accettato","Rifiutato"].forEach(s=>{const o=document.createElement("option");o.textContent=s;sel.appendChild(o)});sel.value=x.status;sel.onchange=()=>{x.status=sel.value;saveQ();renderArchive()};sc.appendChild(sel);r.appendChild(sc);
const ac=document.createElement("td");
const b1=document.createElement("button");b1.className="btn";b1.textContent="Apri";b1.onclick=()=>{if(x.kind==="combo"){openCombo(x,false)}else{CURQ=x;restore(x.state);tab(1);setHint("Aperto n. "+x.num)}};
const b2=document.createElement("button");b2.className="btn";b2.textContent="Elimina";b2.style.marginLeft="6px";let armed=false;
b2.onclick=()=>{if(!armed){armed=true;b2.textContent="Sicuro?";setTimeout(()=>{armed=false;b2.textContent="Elimina"},3000)}else{if(x.kind==="combo")Q.items.forEach(y=>{if(y.merged===x.num)delete y.merged});Q.items=Q.items.filter(y=>y.id!==x.id);SELQ.delete(x.id);if(CURQ&&CURQ.id===x.id)CURQ=null;saveQ();renderArchive()}};
const b3=document.createElement("button");b3.className="btn";b3.textContent="Crea proforma";b3.title="Crea la fattura proforma nella scheda Proforma";b3.onclick=()=>makeProforma(x);
const b6=document.createElement("button");b6.className="btn";b6.textContent="Invia al PC";b6.title="Apre WRAPPO per PC con i dati di questo preventivo (WRAPPO deve essere aperto)";b6.onclick=()=>sendToPc(x);
const b4=document.createElement("button");b4.className="btn";b4.textContent="Scarica per proforma";b4.title="File da importare nell'app proforma (anche da telefono o con WRAPPO chiuso)";b4.onclick=()=>downloadPf(x);
ac.className="qact";ac.appendChild(b1);ac.appendChild(b3);ac.appendChild(b6);ac.appendChild(b4);
if(x.pf){const b5=document.createElement("button");b5.className="btn";b5.textContent="Vecchia proforma";b5.title="Proforma "+x.pf.num+" creata con la versione precedente";b5.onclick=()=>oldPf(x);ac.appendChild(b5)}
ac.appendChild(b2);r.appendChild(ac);t.appendChild(r)})}
function combineSel(){const parts=Q.items.filter(x=>SELQ.has(x.id)&&x.kind!=="combo");
if(parts.length<2){$("qMergeHint").textContent="Seleziona almeno due lavori.";return}
const price=parts.reduce((a,x)=>a+x.price,0),bollo=price>77.47?D.s.bollo:0,cl=[...new Set(parts.map(x=>x.client).filter(Boolean))];
const now=new Date(),y=now.getFullYear(),n=(Q.counter[y]||0)+1;Q.counter[y]=n;
const it={id:"q"+Date.now(),num:y+"-"+String(n).padStart(3,"0"),created:now.toISOString(),updated:now.toISOString(),kind:"combo",status:"Bozza",client:cl[0]||"",model:parts.length+" lavori: "+parts.map(p=>p.model||p.num).join(", "),price,bollo,total:price+bollo,
parts:parts.map(p=>({id:p.id,num:p.num,model:p.model,lines:p.lines&&p.lines.length?p.lines:[[p.model||"Lavoro",""]],price:p.price}))};
parts.forEach(p=>{p.merged=it.num});Q.items.unshift(it);SELQ.clear();saveQ();renderArchive();
$("qMergeHint").textContent="Creato n. "+it.num+(cl.length>1?" — attenzione: i lavori hanno clienti diversi ("+cl.join(", ")+")":"");openCombo(it,false)}
$("qMerge").onclick=combineSel;
$("qSearch").addEventListener("input",renderArchive);$("qFilter").addEventListener("change",renderArchive);

/* ===== PDF diretto ===== */
$("dPf").onclick=()=>{if(DOCMODE&&DOCMODE.id){makeProforma(DOCMODE);return}if(!saveQuote())return;makeProforma(CURQ)};
$("dPfJ").onclick=()=>{if(DOCMODE&&DOCMODE.id){downloadPf(DOCMODE);return}if(!saveQuote())return;downloadPf(CURQ)};
$("dPdf").onclick=()=>{try{if(!DOCMODE)buildDoc();const d=window.DOCDATA;if(!d||!LAST){setHint("Completa il preventivo.");return}
const bytes=PDFW.makeQuotePdf(d),nm=((d.title?"Proforma-":"Preventivo-")+(d.num||new Date().toISOString().slice(0,10))+(d.client?"-"+d.client:"")).replace(/[^\w\u00c0-\u017f-]+/g,"_")+".pdf";
downloadBytes(bytes,nm,"application/pdf");setHint("PDF creato: "+nm)}catch(e){setHint("Impossibile creare il PDF: "+e.message)}};

/* ===== Backup ===== */
$("bkExp").onclick=()=>{try{const data={kind:"wrappo-backup",version:1,date:new Date().toISOString(),D,Q};downloadBytes(new TextEncoder().encode(JSON.stringify(data,null,1)),"backup-wrappo-"+new Date().toISOString().slice(0,10)+".json","application/json");$("bkHint").textContent="Backup creato."}catch(e){$("bkHint").textContent="Backup non riuscito: "+e.message}};
$("bkImp").onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{const d=JSON.parse(rd.result);if(d.kind!=="wrappo-backup"||!d.D||!Array.isArray(d.D.mats)||!d.D.s)throw new Error("file non valido");
D=d.D;D.s=Object.assign({},DEF.s,D.s);shipInit(D);lstInit(D);D.pf=Object.assign({},PFDEF,D.pf);save();Q=(d.Q&&Array.isArray(d.Q.items))?d.Q:{counter:{},items:[]};saveQ();CURQ=null;buildSettings();buildMats();renderAnn();renderArchive();calc();$("bkHint").textContent="Backup importato: "+D.mats.length+" materiali, "+Q.items.length+" preventivi."}catch(err){$("bkHint").textContent="Importazione non riuscita: "+err.message}};rd.readAsText(f);e.target.value=""};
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
let h="";
const add=(name,price,sub,tags,desc)=>{h+="<div class='card sopt'><div class='sh'><div><b>"+esc(name)+"</b><div class='mu'>"+esc(sub)+"</div>"+(desc?"<div class='mu'>"+esc(desc)+"</div>":"")+"</div><div class='sp'>"+eur(price)+"</div></div><div>"+tags.map(t=>"<span class='chip"+(t==="Consigliato"?" ok":"")+"' style='margin:6px 6px 0 0'>"+esc(t)+"</span>").join("")+"</div><button class='btn' style='margin-top:10px' data-p='"+price.toFixed(2)+"' data-l='"+esc(name+(sub?" ("+sub+")":"")+" → "+($("sCity").value||pv.value))+"'>Aggiungi al preventivo</button></div>"};
r.ok.forEach(x=>add(x.c+" · "+x.label,x.price,"consegna in "+x.days+(x.days===1?" giorno lavorativo":" giorni lavorativi")+" · stimata "+x.eta.toLocaleDateString("it-IT",{weekday:"short",day:"numeric",month:"short"}),x.tags||[],x.detail));
if(dir)add("Consegna diretta con il mio mezzo",dir.cost,"circa "+num(dir.km,0)+" km andata e ritorno ×2 · "+num(dir.h,1)+" h di guida",[],"Include carburante/usura ("+eur(S().kmCost)+"/km) e il tuo tempo ("+eur(D.s.labor)+"/h). Correggi i km se serve.");
if(!r.ok.length&&!dir)h+="<div class='card mu'>Nessun corriere accetta questo collo: controlla misure e peso.</div>";
if(r.bad.length)h+="<div class='card mu'><b>Non disponibili</b><br>"+r.bad.map(x=>esc(x.c)+": "+esc(x.bad)).join("<br>")+"</div>";
h+="<div class='mu' style='margin:6px 2px 18px'>Prezzi indicativi senza IVA, calcolati sulle tariffe in Impostazioni. Per un prezzo certo chiedi il preventivo al corriere o usa il tuo aggregatore.</div>";
o.innerHTML=h;o.querySelectorAll("button[data-p]").forEach(b=>b.onclick=()=>{$("shipC").value=b.dataset.p;$("shipL").value=b.dataset.l;calc();tab(1);setHint("Spedizione aggiunta al preventivo.")})};
["sAddr","sCap","sCity","sProv","sN","sL","sW","sH","sKg","sVal","sDate","sKm"].forEach(i=>$(i).addEventListener("input",()=>{if(!$("p5").classList.contains("hide"))shipCalc()}));
$("sProv").addEventListener("change",()=>{$("sKm").value="";shipCalc()});
$("shipC").addEventListener("input",calc);$("shipL").addEventListener("input",calc);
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
const http=location.protocol.startsWith("http");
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

function buildPfSettings(){const g=$("set"),c=document.createElement("div");c.className="card";
c.innerHTML="<h2>Fatture proforma</h2><div class='mu' style='margin-bottom:10px'>«Crea proforma» la crea nella scheda <b>Proforma</b> di questo sito (i tuoi dati, IBAN e logo si impostano lì, in «Preset»; numeri PROW-AA-N). «Invia al PC» la manda a WRAPPO per PC (numeri PRO-AA-N), «Scarica per proforma» crea un file da importare lì (Proforma → «Importa preventivo (file)»). I dati di pagamento qui sotto servono solo per rivedere le vecchie proforma PF.</div>";
const w=document.createElement("div");w.className="grid";w.style.gridTemplateColumns="1fr";
[["url","Indirizzo di WRAPPO per PC (per «Invia al PC»: http://127.0.0.1:47824/ricevi)"],["intest","Intestatario"],["piva","Partita IVA"],["banca","Banca"],["iban","IBAN"],["note","Nota aggiuntiva (facoltativa)"]].forEach(f=>{const l=document.createElement("label");l.textContent=f[1];const i=document.createElement("input");i.type="text";i.value=D.pf[f[0]]||"";i.oninput=()=>{D.pf[f[0]]=i.value;save()};l.appendChild(i);w.appendChild(l)});
c.appendChild(w);g.appendChild(c)}
buildSettings();

/* ===== Listino online ===== */
(function(){
const L=()=>D.lst,P=()=>D.mats.map((m,i)=>({m,i})).filter(x=>x.m.t==="p"),LM=()=>D.mats.map((m,i)=>({m,i})).filter(x=>x.m.t==="l");
const rm=it=>{const g=lstGuess(D,it);return {mat:it.mat!==undefined?it.mat:g.mat,lam:it.lam!==undefined?it.lam:g.lam}};
function runRef(it,mk,area,keep){/* prezzo €/m² con ricarico mk su area; restituisce null se non calcolabile */
const r=rm(it),mi=D.mats.findIndex(m=>m.n===r.mat&&m.t==="p");if(mi<0)return null;
const li=r.lam?D.mats.findIndex(m=>m.n===r.lam&&m.t==="l"):-1;
const sm=D.s.margin,smin=D.s.minimum;let out=null;
try{D.s.margin=mk;D.s.minimum=0;window.VSAVE=null;window.VLAST=null;
["gfx","sg","app","vFull"].forEach(i=>{$(i).checked=false});$("cut").checked=!!it.cut;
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
