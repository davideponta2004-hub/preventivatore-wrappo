/* ===== Ordine di lavoro: PDF per l'utente (NON per il cliente), creato quando un preventivo passa ad "Accettato".
   Per ogni lavoro: cosa ordinare, come stampare (Overcoat sì/no), finitura, posa, consigli; poi spedizione da pagare,
   istruzioni di consegna e incasso. I dati vengono ricalcolati dallo stato salvato del preventivo (window.JOB / PROD). */
(function(){
const dl=d=>d?new Date(d).toLocaleDateString("it-IT",{weekday:"long",day:"numeric",month:"long"}):"";
const up5=v=>Math.ceil(v*2)/2,mins=h=>Math.max(1,Math.ceil(h*60));
const CX=["piana","media","alta"],DIS=["","smontaggio parziale (maniglie, loghi, fari)","smontaggio completo (paraurti, specchietti)"];

/* ricalcola un preventivo (non unione) con il suo stato salvato e ne legge i dettagli */
function partInfo(it){
  return withEditor(()=>{restore(it.state);
    const J=window.JOB?JSON.parse(JSON.stringify(window.JOB)):null,P=window.PROD?Object.assign({},window.PROD):null;
    let si=null;try{si=JSON.parse(it.state.shipInfo||"null")}catch(e){}
    const shipC=Math.max(0,+it.state.shipC||0),ready=window.shipReady?shipReady():null;
    const ship=shipC>0?{c:si?si.c:"",s:si?si.s:"",days:si?si.days:null,drop:si?si.drop:null,to:si?si.to:"",price:shipC,label:it.state.shipL||"",
      on:ready,eta:ready&&si&&si.days!=null?addWorkDays(ready,si.days):null,num:it.num}:null;
    return {it,J,P,ready,ship}})}

/* righe dell'ordine per un lavoro: blocchi con caselle da spuntare + consigli */
function jobBlocks(pi){const {it,J}=pi,b=[],tips=[];
  const p0=it.products&&it.products[0];
  const title=(it.model||(p0&&p0.title)||"Lavoro")+" · preventivo n. "+it.num;
  if(!J)return {title,sub:"",thumb:null,blocks:[{h:"Attenzione",items:[{t:"Non riesco a ricalcolare questo preventivo: aprilo dall'Archivio e controllalo a mano.",warn:true}]}],tips};
  const sub=J.ext?qn(J.N)+" biglietti da visita "+num(J.W,1)+" × "+num(J.H,1)+" cm":J.full?"Wrap integrale"+(J.solid?" in tinta unita":"")+(it.model?" "+it.model:"")+" · circa "+num(J.film,0)+" m² di pellicola":qn(J.N)+" "+(J.N===1?"copia":"copie")+" da "+num(J.W,1)+" × "+num(J.H,1)+" cm";
  if(J.ext){
    const arr=addWorkDays(new Date(),J.supDays);
    b.push({h:"Da ordinare",items:[
      {t:"Ordina su "+J.sup+": "+J.N+" biglietti da visita "+num(J.W,1)+" × "+num(J.H,1)+" cm"+(J.paper?" · "+J.paper:"")+".",bold:true},
      {t:"Costo previsto del fornitore: circa "+eur(J.cost)+" IVA inclusa"+(J.supShip?" + spedizione "+eur(J.supShip):"")+"."},
      {t:"Indirizzo di consegna: il TUO (poi li rispedisci tu al cliente). Arrivo previsto: "+dl(arr)+" ("+J.supDays+" giorni lavorativi)."}]});
    b.push({h:"Quando arrivano",items:[{t:"Controlla quantità, colori, taglio e carta prima di rispedirli."},{t:"Riconfezionali nel pacco per il cliente (vedi Spedizione e consegna)."}]});
    tips.push("Prima di ordinare controlla il PDF: 2 mm di abbondanza per lato e testi ad almeno 3 mm dal bordo.","Colori aziendali del cliente: chiedi i codici e usa il profilo colore richiesto dal fornitore.");
  }else{
    const spare=up5(J.lenM*1.1),ord=[];
    ord.push({t:J.mat+": servono "+num(J.lenM,1)+" m lineari (rotolo da "+num(J.matW,0)+" cm"+(J.rolls>1?", "+J.rolls+" rotoli da "+num(J.rollL,0)+" m":"")+"). Con il 10% di scorta per prove e ristampe: "+num(spare,1)+" m. Se in magazzino non bastano, ordinali.",bold:true});
    if(J.lam)ord.push({t:J.lam+": "+num(J.lenM,1)+" m lineari (con scorta "+num(spare,1)+" m).",bold:true});
    if(J.oc)ord.push({t:"Overcoat: circa "+num(J.ocMl,0)+" ml: controlla il livello prima di stampare."});
    if(!J.solid)ord.push({t:"Inchiostro: circa "+num(J.ink,0)+" ml"+(J.white?" + BIANCO circa "+num(J.whMl,0)+" ml: controlla il livello prima di stampare":"")+"."});
    if(J.sg&&J.sg.sheets)ord.push({t:(J.sg.sup||"Pannelli")+": "+J.sg.sheets+" lastre ("+J.sg.per+" pezzi per lastra).",bold:true});
    if(J.app)ord.push({t:"Per la posa ("+num(J.app.A,1)+" m²): racla con feltro, cutter, nastro da taglio, sgrassatore, alcol isopropilico, termosoffiatore."});
    b.push({h:"Materiale da ordinare / preparare",items:ord});
    const pr=[];
    if(J.solid)b.push({h:"Pellicola colorata",items:[{t:"NIENTE STAMPA: il colore è quello della pellicola ("+J.solid+"). Fai confermare al cliente il colore sulla mazzetta prima di ordinare.",warn:true},{t:"Ordina tutta la pellicola dello stesso lotto, così il colore è uguale su tutti i pannelli."},{t:"Taglia i teli a misura del veicolo, sempre nello stesso verso."}]});
    if(J.white)pr.push({t:"INCHIOSTRO BIANCO ATTIVO: il bianco va sotto la grafica (materiale trasparente o colorato). Controlla il livello nel file di stampa.",warn:true});
    pr.push(J.oc?{t:"OVERCOAT ATTIVO: attiva l'Overcoat nelle impostazioni di stampa (al posto della lamina).",warn:true}
      :J.lam?{t:"TOGLI L'OVERCOAT dalle impostazioni di stampa: il lavoro va laminato con "+J.lam+".",warn:true}
      :{t:"TOGLI L'OVERCOAT e non laminare: il cliente ha scelto il lavoro senza protezione.",warn:true});
    pr.push({t:J.full?"Stampa i pannelli del veicolo: "+num(J.lenM,1)+" m di "+J.mat+", circa "+mins(J.printH)+" min.":
      "Disponi "+qn(J.N)+" "+(J.N===1?"copia":"copie")+": "+J.cols+" per fila × "+J.rows+(J.rows===1?" fila":" file")+(J.rot?" (file ruotato di 90°)":"")+". Lunghezza di stampa "+num(J.lenM,2)+" m, circa "+mins(J.printH)+" min."});
    if(J.lenM>J.maxLen)pr.push({t:"Supera "+num(J.maxLen,0)+" m: dividi in "+(J.prints||Math.ceil(J.lenM/J.maxLen))+" stampe.",warn:true});
    if(J.paper)pr.push({t:"Materiale in carta: usa il profilo di stampa per carta adesiva."});
    if(!J.solid)b.push({h:"Stampa",items:pr});
    const fin=[];
    if(J.lam)fin.push({t:"Lamina con "+J.lam+": "+num(J.lenM,1)+" m, circa "+mins(J.lamH)+" min alla calandra."});
    if(J.cut&&!J.full)fin.push(J.cutFull?{t:"Taglio passante con il plotter (circa "+mins(J.cutH)+" min) e separazione dei "+J.N+" pezzi (circa "+mins(J.sepH)+" min)."}:{t:"Mezzotaglio con il plotter (circa "+mins(J.cutH)+" min): gli adesivi restano sul foglio."});
    if(J.sg){if(J.sg.mount)fin.push({t:"Accoppia la stampa sui pannelli."});if(J.sg.cutp)fin.push({t:"Taglia e sagoma i pannelli."})}
    if(fin.length)b.push({h:"Finitura",items:fin});
    if(J.app||(J.sg&&J.sg.inst)){const ap=[];
      if(J.app)ap.push({t:"Posa dal cliente: "+num(J.app.A,1)+" m², complessità "+(CX[+J.app.cx]||"media")+", circa "+num(J.app.h,1)+" h ("+num(Math.ceil(J.app.h/8*2)/2,1)+" giorni da 8 h)."+(J.app.strip?" Prima rimuovi la vecchia pellicola.":"")+(DIS[J.app.dis]?" Con "+DIS[J.app.dis]+".":""),bold:true});
      if(J.app&&J.app.km)ap.push({t:"Trasferta: "+num(J.app.km,0)+" km (andata)."});
      if(J.sg&&J.sg.inst)ap.push({t:"Installazione dei pannelli dal cliente: "+J.N+" pezzi, porta viti e fissaggi."});
      ap.push({t:"Fissa l'appuntamento con il cliente e chiedi di trovare la superficie pulita e asciutta."});
      b.push({h:"Posa / installazione",items:ap})}
    if(!J.solid)tips.push("Prima di stampare controlla il file: risoluzione, abbondanze (2-3 mm) e colori.");
    if(J.cut&&!J.full)tips.push("Aggiungi i crocini di registro, lascia almeno 3 mm tra un adesivo e l'altro e prova la pressione della lama su un pezzo.");
    if(J.lam)tips.push("Lascia asciugare e raffreddare bene la stampa prima di laminare, per evitare bolle e aloni.");
    if(J.paper&&!J.oc&&!J.lam)tips.push("La carta teme acqua e sole: se l'adesivo va all'esterno ricordalo al cliente.");
    if(J.full||J.app)tips.push("Prima della posa sgrassa con alcol isopropilico, lavora sopra i 15 °C e fai il post-riscaldamento di bordi e zone in rilievo.");
  }
  if(J.gfx||J.gfxFix)b.push({h:"Grafica",items:[{t:(J.gfx?"Grafica: circa "+num(J.gfx,1)+" h. ":"Grafica a prezzo fisso. ")+"Fai approvare la bozza al cliente per iscritto prima di stampare.",bold:true}]});
  return {title,sub,thumb:p0&&p0.thumb&&p0.thumb.b64?p0.thumb:null,blocks:b,tips}}

/* spedizione da pagare e istruzioni di consegna */
function shipItems(s,ps){const items=[],big=ps.some(pi=>pi.J&&!pi.J.ext&&(pi.J.full||Math.max(pi.J.W,pi.J.H)>40)),ext=ps.some(pi=>pi.J&&pi.J.ext),prints=ps.some(pi=>pi.J&&!pi.J.ext);
  items.push({t:"Prepara il pacco entro "+dl(s.on)+".",bold:true});
  if(ps.length>1)items.push({t:"Un solo pacco per tutti i "+ps.length+" lavori: controlla che ci siano tutti prima di chiuderlo.",bold:true});
  items.push({t:(s.c?"Paga la spedizione su Packlink PRO: "+s.c+(s.s?" "+s.s:""):"Paga la spedizione: "+(s.label||"corriere"))+" · "+eur(+s.price)+" (addebitata al cliente al costo).",bold:true});
  if(s.drop!=null)items.push({t:s.drop?"Porta il pacco al punto "+(s.c||"del corriere")+" il "+dl(s.on)+".":"Prenota il ritiro a domicilio per il "+dl(s.on)+"."});
  if(s.eta)items.push({t:"Consegna prevista al cliente: "+dl(s.eta)+(s.to?" · destinazione "+s.to:"")+"."});
  else if(s.to)items.push({t:"Destinazione: "+s.to+"."});
  if(prints)items.push({t:big?"Imballo: arrotola le stampe attorno a un tubo di cartone con la grafica verso l'esterno, mai piegate; chiudi in un tubo o in una scatola lunga.":
    "Imballo: stampe in piano tra due cartoni rigidi, in una busta di plastica contro l'umidità; separa i fogli con carta."});
  if(ext)items.push({t:"Biglietti: lasciali nelle loro scatole"+(prints?" e mettili nello stesso pacco, bloccati perché non si muovano.":" e mettili in una busta imbottita o in una scatola piccola, senza spazi vuoti.")});
  items.push({t:"Attacca l'etichetta del corriere ben visibile e togli le vecchie etichette dalla scatola."});
  items.push({t:"Il giorno della spedizione manda al cliente il numero di tracking e la data di consegna prevista."});
  return items}
const noShip=(h,ps)=>{const rd=ps.reduce((a,pi)=>pi.ready&&(!a||pi.ready>a)?pi.ready:a,null);
  return {h,items:ps.some(pi=>pi.J&&pi.J.app)?[{t:"Consegna con posa dal cliente: porta tutto il materiale preparato (vedi Posa)."}]:
    [{t:"Nessuna spedizione: avvisa il cliente quando è pronto ("+dl(rd)+") per il ritiro o la consegna a mano.",bold:true},{t:"Imballa comunque il lavoro (busta o scatola) e allega il biglietto da visita."}]}};
/* spedizioni: per un'unione UNA sola spedizione per tutto l'ordine (combo), altrimenti quella del preventivo */
function shipBlocks(parts,combo){
  if(combo){const s=combo.s;return [s?{h:"Spedizione di tutto l'ordine",ship:s,items:shipItems(s,parts)}:noShip("Consegna dell'ordine",parts)]}
  return parts.map(pi=>pi.ship?{h:"Spedizione · preventivo n. "+pi.ship.num,ship:pi.ship,items:shipItems(pi.ship,[pi])}:noShip("Consegna · preventivo n. "+pi.it.num,[pi]))}

/* ---------- pagina A4 nello stile della proforma (stampa con il dialogo di Windows → stampante o "Salva come PDF") ---------- */
const H=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LEAFI='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4.5 19.5C4.5 10.5 10.5 4.5 20 4.5c0 9.5-6 15.5-15.5 15z" fill="#4caf50"/><path d="M4.5 19.5C8 15 11 12 15.5 8.5" stroke="#e8f5e9" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
const ORDER_CSS=`
*{box-sizing:border-box}body{margin:0;font-family:"Segoe UI",Roboto,Arial,sans-serif;color:#111;background:#e9eaed}
.page{width:210mm;min-height:297mm;margin:0 auto;background:#fff;font-size:11.5px;line-height:1.5}
.content{padding:14mm 16mm 10mm}
.top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10mm}
.logo img{height:26px;width:auto;display:block;margin-top:8px}
.title{font-size:26px;font-weight:900;white-space:nowrap;text-align:right}.tsub{text-align:right;font-size:10.5px;color:#777}
.hrow{display:grid;grid-template-columns:repeat(3,1fr);margin-top:-4mm;border-top:1.5px solid #111;border-bottom:1px solid #d9d9d9}
.hbox{padding:6px 0 6px 12px;display:flex;flex-direction:column;gap:1px;border-left:1px solid #e6e6e6}.hbox:first-child{padding-left:0;border-left:0}
.hbox small,.hparty small{font-size:8.5px;letter-spacing:.09em;text-transform:uppercase;color:#777;font-weight:600}.hbox b{font-size:13px}
.hparties{display:grid;grid-template-columns:1fr 1fr;gap:10mm;margin-top:6mm}
.ptitle{font-weight:700;font-size:13px;line-height:1.25}.psub{font-size:11px;color:#555;line-height:1.5}
.kv{display:grid;grid-template-columns:auto 1fr;gap:0 10px;font-size:11px}.kv span{color:#666}.kv b.warn{color:#c62828}
.psec{margin:6mm 0 3px;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#666}
.otile{border:1px solid #dfe3d6;border-radius:12px;padding:8px 12px 10px;margin-bottom:8px;break-inside:avoid-page}
.ohead{display:grid;grid-template-columns:52px 1fr auto;gap:12px;align-items:center;padding-bottom:6px;border-bottom:1px dashed #dfe3d6}
.pimg{width:52px;height:52px;border-radius:10px;background:#f1f5e6;display:grid;place-items:center;overflow:hidden;font-weight:900;font-style:italic;font-size:15px}
.pimg img{width:100%;height:100%;object-fit:contain;background:#fff}
.num{width:26px;height:26px;border-radius:50%;background:#9dff00;display:grid;place-items:center;font-weight:800;font-size:12px}
.chips{display:flex;flex-wrap:wrap;gap:4px;margin-top:3px}.chip{border:1px solid #dfe3d6;border-radius:999px;padding:0 7px;font-size:10px;white-space:nowrap}
.chip.g{background:#e8f5e9;border-color:#cfe8d1;color:#1b5e20;font-weight:700;display:inline-flex;align-items:center;gap:3px}.chip.r{background:#fdecea;border-color:#f5c6c2;color:#c62828;font-weight:700}
.ocols{display:grid;grid-template-columns:1fr 1fr;gap:4px 14px}
.blk h4{margin:7px 0 2px;font-size:9.5px;letter-spacing:.06em;text-transform:uppercase;color:#666}
.ck{display:grid;grid-template-columns:13px 1fr;gap:6px;align-items:start;font-size:11px;line-height:1.4;margin:2px 0}
.ck i{width:11px;height:11px;border:1.3px solid #888;border-radius:3px;margin-top:2px}
.ck.b{font-weight:700}.ck.w{color:#c62828;font-weight:700}.ck.w i{border-color:#c62828}
.roll{margin-top:8px;border:1px solid #e6e9df;border-radius:10px;padding:6px 8px;background:#fafbf7}
.roll svg{display:block;max-width:100%;max-height:62mm;width:auto;height:auto;margin:0 auto}.rcap{font-size:10px;color:#555;margin-top:3px}
.tips{display:flex;gap:8px;align-items:flex-start;margin-top:8px;padding:5px 10px;border:1px solid #cfe8d1;background:#f1f8f1;border-radius:10px;font-size:10.5px;color:#2e4d2f}
.tips ul{margin:0;padding-left:14px}.tips b{color:#1b5e20}
.shead{display:flex;gap:10px;align-items:center;margin:4px 0 6px}.sico{width:40px;height:40px;border-radius:9px;display:grid;place-items:center;font-weight:900;font-style:italic;font-size:12px;flex:none}
.notes div{border-bottom:1px solid #ccc;height:20px}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact}
@page{size:A4;margin:10mm 0}@page :first{margin:0 0 10mm 0}
@media print{body{background:#fff}.page{min-height:0}}`;

/* disegno della disposizione sul rotolo. Rotolo corto: larghezza in orizzontale e lunghezza in verticale (come nell'app);
   rotolo lungo: lunghezza in orizzontale, disegnati al massimo i primi 5 × larghezza. Altezza massima fissata dal CSS. */
function rollSvg(J,thumbUrl){
  if(!J||J.ext||!(J.lenM>0))return "";
  const RW=J.matW,LEN=J.lenM*100,vert=LEN<=RW*1.5,maxShow=vert?LEN:RW*5,cut=LEN>maxShow,showL=Math.min(LEN,maxShow),pad=2;
  const XY=(u,v)=>vert?[pad+v,pad+u]:[pad+u,pad+v],WH=(du,dv)=>vert?[dv,du]:[du,dv];
  const rect=(u,v,du,dv,a)=>{const [x,y]=XY(u,v),[w,h]=WH(du,dv);return `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" ${a}/>`};
  const [VW,VH]=vert?[RW+pad*2,showL+pad*2]:[showL+pad*2,RW+pad*2];
  let s=`<svg viewBox="0 0 ${VW.toFixed(1)} ${VH.toFixed(1)}" xmlns="http://www.w3.org/2000/svg">`;
  s+=rect(0,0,showL,RW,'fill="#ffffff" stroke="#9aa192" stroke-width="0.5"');
  const v0=(RW-J.uw)/2;
  s+=rect(0,v0,showL,J.uw,'fill="none" stroke="#c9cfbf" stroke-width="0.35" stroke-dasharray="2 1.5"');
  if(J.full){s+=rect(J.head/2,v0,Math.max(0,showL-J.head),J.uw,'fill="#dff5b8" stroke="#6a8f1f" stroke-width="0.5"');
    s+=`<text x="${VW/2}" y="${VH/2}" font-size="${Math.max(4,Math.min(VW,VH)/9)}" text-anchor="middle" dominant-baseline="middle" fill="#2f4a0c" font-family="Segoe UI,Arial">pannelli del veicolo · ${num(J.film,0)} m²</text>`}
  else{let n=0;const needRot=vert?J.rot:!J.rot;
    for(let r=0;r<J.rows;r++){const u=J.head/2+r*(J.ph+J.gap);if(u+J.ph>showL)break;
      for(let c=0;c<J.cols&&n<J.N;c++,n++){const v=v0+c*(J.pw+J.gap),[x,y]=XY(u,v),[w,h]=WH(J.ph,J.pw),cx=x+w/2,cy=y+h/2;
        if(thumbUrl&&J.N<=600)s+=needRot?`<image href="${thumbUrl}" x="${(cx-h/2).toFixed(2)}" y="${(cy-w/2).toFixed(2)}" width="${h.toFixed(2)}" height="${w.toFixed(2)}" preserveAspectRatio="xMidYMid meet" transform="rotate(90 ${cx.toFixed(2)} ${cy.toFixed(2)})"/>`
          :`<image href="${thumbUrl}" x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" preserveAspectRatio="xMidYMid meet"/>`;
        s+=rect(u,v,J.ph,J.pw,`fill="${thumbUrl&&J.N<=600?"none":"#dff5b8"}" stroke="#6a8f1f" stroke-width="0.3"`)}}}
  if(cut)s+=`<defs><linearGradient id="fade"><stop offset="0" stop-color="#fafbf7" stop-opacity="0"/><stop offset="1" stop-color="#fafbf7"/></linearGradient></defs><rect x="${(pad+showL-RW*0.4).toFixed(1)}" y="0" width="${(RW*0.4+pad).toFixed(1)}" height="${VH}" fill="url(#fade)"/>`;
  s+="</svg>";
  const cap=J.full?`Wrap: ${num(J.lenM,1)} m di ${H(J.mat)} (rotolo da ${num(RW,0)} cm, larghezza utile ${num(J.uw,0)} cm).`
    :`Rotolo ${H(J.mat)} da ${num(RW,0)} cm (utile ${num(J.uw,0)} cm) · ${J.cols} per fila × ${J.rows} file${J.rot?" · file ruotato di 90°":""} · lunghezza ${num(J.lenM,2)} m${cut?" · disegnati i primi "+num(showL/100,1)+" m":""}.`;
  return `<div class="roll"><div class="blk"><h4 style="margin-top:0">Disposizione sul rotolo</h4></div>${s}<div class="rcap">${cap}</div></div>`}

function orderHtml(x){
  const parts=(x.kind==="combo"?(x.parts||[]).map(pt=>Q.items.find(q=>q.id===pt.id)).filter(Boolean):[x]).map(partInfo);
  const combo=x.kind==="combo"?{s:window.comboShip?comboShip(x):null}:null;
  const jobs=parts.map(jobBlocks),ships=shipBlocks(parts,combo);
  const readyMax=parts.reduce((a,pi)=>pi.ready&&(!a||pi.ready>a)?pi.ready:a,null);
  const shipOn=combo?(combo.s?[new Date(combo.s.on)]:[]):parts.map(pi=>pi.ship&&pi.ship.on).filter(Boolean),etas=combo?(combo.s&&combo.s.eta?[new Date(combo.s.eta)]:[]):parts.map(pi=>pi.ship&&pi.ship.eta).filter(Boolean);
  const maxD=a=>a.reduce((p,c)=>c>p?c:p);
  const dW=d=>d?(isWorkDay(new Date(d))?"":" ⚠ festivo"):"";
  const sOn=shipOn.length?maxD(shipOn):null,eta=etas.length?maxD(etas):null;
  const ck=it=>`<div class="ck${it.warn?" w":it.bold?" b":""}"><i></i><span>${H(it.t)}</span></div>`;
  /* icona del corriere come nella proforma (monogramma nei colori del marchio) */
  const shead=s=>{const b=s.icon||(window.carrierBrand?carrierBrand(s.c):{bg:"#0f120d",fg:"#b4ff2e",t:"SP"});
    return `<div class="shead"><span class="sico" style="background:${b.bg};color:${b.fg}">${H(b.t)}</span><div><div class="ptitle">Spedizione · ${H(s.c||"corriere")}</div><div class="psub">${H(s.s||"")}${s.s?" · ":""}<b>${eur(+s.price)}</b></div></div></div>`};
  const blk=bl=>`<div class="blk"><h4>${H(bl.h)}</h4>${bl.ship?shead(bl.ship):""}${bl.items.map(ck).join("")}</div>`;
  const logo=typeof LOGOJPG!=="undefined"?`<img src="data:image/jpeg;base64,${LOGOJPG.b64}" alt="">`:"<b>WRAPPO</b>";
  let h=`<div class="page"><div class="content"><div class="top"><div class="logo">${logo}</div><div><div class="title">Ordine di lavoro</div><div class="tsub">Solo per uso interno · creato il ${new Date().toLocaleDateString("it-IT")}</div></div></div>`;
  h+=`<div class="hrow"><div class="hbox"><small>Preventivo</small><b>n. ${H(x.num)}</b></div><div class="hbox"><small>Accettato il</small><b>${new Date(x.acceptedAt||Date.now()).toLocaleDateString("it-IT")}</b></div><div class="hbox"><small>Consegna al cliente</small><b>${eta?H(dl(eta)):"–"}</b></div></div>`;
  h+=`<div class="hparties"><div class="hparty"><small>Cliente</small><div class="ptitle">${H(x.client||"–")}</div><div class="psub">${H(x.model||"")}</div></div>`+
     `<div class="hparty"><small>Tempi e incasso</small><div class="kv"><span>Pronto entro</span><b>${readyMax?H(dl(readyMax)):"–"}</b><span>Spedizione</span><b class="${dW(sOn)?"warn":""}">${sOn?H(dl(sOn))+dW(sOn):"nessuna"}</b>`+
     `<span>Da incassare</span><b>${eur(x.total)}${x.bollo?" (bollo compreso)":""}</b>${x.pf?`<span>Proforma</span><b>${H(x.pf.num)}</b>`:""}</div></div></div>`;
  h+=`<div class="psec">${jobs.length>1?"Lavori da eseguire":"Lavoro da eseguire"}</div>`;
  jobs.forEach((j,ji)=>{const J=parts[ji].J,tu=j.thumb&&j.thumb.url?j.thumb.url:"";
    const chips=[];if(J&&!J.ext){chips.push(`<span class="chip">${H(J.mat)}</span>`);
      if(J.oc)chips.push(`<span class="chip g">${LEAFI}Overcoat</span>`);else if(J.lam)chips.push(`<span class="chip">${H(J.lam)}</span>`);else if(!J.solid)chips.push(`<span class="chip">senza protezione</span>`);if(J.white)chips.push(`<span class="chip r">inchiostro bianco</span>`);
      if(J.paper)chips.push(`<span class="chip g">${LEAFI}carta</span>`);if(J.cut&&!J.full)chips.push(`<span class="chip">${J.cutFull?"taglio passante":"mezzotaglio"}</span>`)}
    else if(J&&J.ext)chips.push(`<span class="chip">fornitore: ${H(J.sup)}</span>`);
    h+=`<div class="otile"><div class="ohead"><div class="pimg">${tu?`<img src="${tu}" alt="">`:H((j.title||"W").slice(0,2).toUpperCase())}</div><div><div class="ptitle">${H(j.title)}</div><div class="psub">${H(j.sub)}</div><div class="chips">${chips.join("")}</div></div>${jobs.length>1?`<div class="num">${ji+1}</div>`:""}</div>`;
    const bl=j.blocks,half=Math.ceil(bl.length/2);
    h+=`<div class="ocols"><div>${bl.slice(0,half).map(blk).join("")}</div><div>${bl.slice(half).map(blk).join("")}</div></div>`;
    h+=rollSvg(J,tu);
    if(j.tips.length)h+=`<div class="tips">${LEAFI}<div><b>Consigli</b><ul>${j.tips.map(t=>`<li>${H(t)}</li>`).join("")}</ul></div></div>`;
    h+=`</div>`});
  h+=`<div class="psec">Spedizione e consegna</div><div class="otile">${ships.length===1?blk(ships[0]):`<div class="ocols">${ships.map(blk).join("")}</div>`}</div>`;
  h+=`<div class="psec">Incasso</div><div class="otile">${ck({t:"Totale da incassare: "+eur(x.total)+(x.bollo?" (compresa marca da bollo "+eur(x.bollo)+")":"")+(x.pf?" · proforma "+x.pf.num:" · prepara la proforma dall'Archivio")+".",bold:true})}${ck({t:"Controlla che il bonifico sia arrivato prima di spedire o consegnare."})}</div>`;
  h+=`<div class="psec">Note</div><div class="notes"><div></div><div></div><div></div></div></div></div>`;
  return `<!doctype html><html lang="it"><head><meta charset="utf-8"><title>Ordine ${H(x.num)}</title><style>${ORDER_CSS}</style></head><body>${h}</body></html>`}

window.orderHtml=orderHtml;
/* stampa: iframe nascosto + dialogo di stampa di Windows (come la proforma) */
window.printOrder=function(x,noPrint){try{const html=orderHtml(x);let f=$("ordFrame");
  if(!f){f=document.createElement("iframe");f.id="ordFrame";f.style.cssText="position:fixed;width:210mm;height:297mm;left:-10000px;top:0;border:0";f.setAttribute("aria-hidden","true");document.body.appendChild(f)}
  f.onload=()=>{if(noPrint||window.ORDER_NOPRINT)return;setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){console.error(e)}},150)};
  f.srcdoc=html;x.orderAt=new Date().toISOString();saveQ();
  const hh=$("qMergeHint");if(hh)hh.textContent="Ordine di lavoro n. "+x.num+": scegli la stampante o «Salva come PDF»."}catch(e){const hh=$("qMergeHint");if(hh)hh.textContent="Impossibile creare l'ordine di lavoro: "+e.message;console.error(e)}};
})();
