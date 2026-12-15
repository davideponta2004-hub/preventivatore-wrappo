/* Generatore PDF minimale (nessuna libreria): testo Helvetica, linee, rettangoli e un'immagine JPEG */
const PDFW=(function(){
const HW=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
function wch(c,b){const k=c.charCodeAt(0);let w=(k>=32&&k<=126)?HW[k-32]:556;if(b&&!(k>=48&&k<=57)&&k!==32)w*=1.06;return w}
function tw(s,size,b){let t=0;for(const c of s)t+=wch(c,b);return t*size/1000}
const MAP={"€":"\x80","–":"\x96","—":"\x97","’":"\x92","‘":"\x91","“":"\x93","”":"\x94","•":"\x95","≈":"~","→":"->","−":"-","★":"*","📍":"","🚚":""," ":" "};
function enc(s){let o="";for(const ch of String(s)){if(MAP[ch]!==undefined)o+=MAP[ch];else{const k=ch.charCodeAt(0);o+=(k<256)?ch:"?"}}return o}
function esc(s){return s.replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")}
function wrap(s,size,b,maxW){const words=enc(s).split(/\s+/),lines=[];let cur="";for(const w of words){const t=cur?cur+" "+w:w;if(tw(t,size,b)<=maxW||!cur)cur=t;else{lines.push(cur);cur=w}}if(cur)lines.push(cur);return lines.length?lines:[""]}
function hex(h){if(/^#[0-9a-f]{3}$/i.test(h))h="#"+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];return [1,3,5].map(i=>(parseInt(h.substr(i,2),16)/255).toFixed(3)).join(" ")}
function create(){
const PW=595.28,PH=841.89,pages=[],extra=[];let ops=null;
function np(){ops=[];pages.push(ops)}
np();
const api={PW,PH,
newPage:np,
text(x,y,s,o){o=o||{};const size=o.size||11,b=!!o.bold;s=enc(s);const w=tw(s,size,b);let xx=x;if(o.align==="right")xx=x-w;else if(o.align==="center")xx=x-w/2;
ops.push((o.color?hex(o.color)+" rg\n":"0 0 0 rg\n")+"BT /"+(b?"F2":"F1")+" "+size+" Tf "+xx.toFixed(2)+" "+(PH-y).toFixed(2)+" Td ("+esc(s)+") Tj ET")},
width(s,size,b){return tw(enc(s),size,b)},
wrap(s,size,b,maxW){return wrap(s,size,b,maxW)},
rect(x,y,w,h,color){ops.push(hex(color)+" rg "+x.toFixed(2)+" "+(PH-y-h).toFixed(2)+" "+w.toFixed(2)+" "+h.toFixed(2)+" re f")},
line(x1,y1,x2,y2,color,wd){ops.push(hex(color||"#dddddd")+" RG "+(wd||0.5)+" w "+x1.toFixed(2)+" "+(PH-y1).toFixed(2)+" m "+x2.toFixed(2)+" "+(PH-y2).toFixed(2)+" l S")},
image(x,y,w,h,name){ops.push("q "+w.toFixed(2)+" 0 0 "+h.toFixed(2)+" "+x.toFixed(2)+" "+(PH-y-h).toFixed(2)+" cm /"+(name||"Im1")+" Do Q")},
/* fogliolina stilizzata (scelta ecologica): due curve di Bézier riempite + nervatura */
leaf(x,y,s){const X=v=>(x+v*s).toFixed(2),Y=v=>(PH-(y+v*s)).toFixed(2);
  ops.push(hex("#4caf50")+" rg "+X(.19)+" "+Y(.81)+" m "+X(.19)+" "+Y(.44)+" "+X(.44)+" "+Y(.19)+" "+X(.83)+" "+Y(.19)+" c "+X(.83)+" "+Y(.58)+" "+X(.58)+" "+Y(.83)+" "+X(.19)+" "+Y(.81)+" c f");
  ops.push(hex("#e8f5e9")+" RG 0.9 w "+X(.19)+" "+Y(.81)+" m "+X(.64)+" "+Y(.36)+" l S")},
/* goccia (Overcoat): punta in alto, fondo tondo */
drop(x,y,s,color){const X=v=>(x+v*s).toFixed(2),Y=v=>(PH-(y+v*s)).toFixed(2);
  ops.push(hex(color||"#42a5f5")+" rg "+X(.5)+" "+Y(.06)+" m "+X(.34)+" "+Y(.28)+" "+X(.2)+" "+Y(.45)+" "+X(.2)+" "+Y(.62)+" c "+X(.2)+" "+Y(.8)+" "+X(.34)+" "+Y(.94)+" "+X(.5)+" "+Y(.94)+" c "+X(.66)+" "+Y(.94)+" "+X(.8)+" "+Y(.8)+" "+X(.8)+" "+Y(.62)+" c "+X(.8)+" "+Y(.45)+" "+X(.66)+" "+Y(.28)+" "+X(.5)+" "+Y(.06)+" c f");
  ops.push(hex("#e3f2fd")+" RG 0.9 w "+X(.33)+" "+Y(.64)+" m "+X(.33)+" "+Y(.75)+" "+X(.4)+" "+Y(.82)+" "+X(.5)+" "+Y(.82)+" c S")},
/* immagini JPEG aggiuntive (miniature): restituisce il nome da passare a image() */
addImage(j){extra.push(j);return "Im"+(extra.length+1)},
strokeRect(x,y,w,h,color,wd){ops.push(hex(color||"#dddddd")+" RG "+(wd||0.6)+" w "+x.toFixed(2)+" "+(PH-y-h).toFixed(2)+" "+w.toFixed(2)+" "+h.toFixed(2)+" re S")},
build(jpg){
const parts=[],offs=[];let len=0;
const push=u=>{parts.push(u);len+=u.length};
const str=s=>{const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i)&255;return u};
const obj=(n,body)=>{offs[n]=len;push(str(n+" 0 obj\n"));if(typeof body==="string")push(str(body));else body.forEach(x=>push(typeof x==="string"?str(x):x));push(str("\nendobj\n"))};
push(str("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n"));
const np_=pages.length,first=6+extra.length;
obj(1,"<< /Type /Catalog /Pages 2 0 R >>");
obj(2,"<< /Type /Pages /Kids ["+pages.map((_,i)=>(first+i*2)+" 0 R").join(" ")+"] /Count "+np_+" >>");
obj(3,"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
obj(4,"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
const img=(n,j)=>obj(n,["<< /Type /XObject /Subtype /Image /Width "+j.w+" /Height "+j.h+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+j.bytes.length+" >>\nstream\n",j.bytes,"\nendstream"]);
if(jpg)img(5,jpg);else obj(5,"<< >>");
extra.forEach((j,i)=>img(6+i,j));
const xo="/Im1 5 0 R"+extra.map((_,i)=>" /Im"+(i+2)+" "+(6+i)+" 0 R").join("");
pages.forEach((p,i)=>{const pn=first+i*2,cn=pn+1;
obj(pn,"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+PW+" "+PH+"] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << "+xo+" >> >> /Contents "+cn+" 0 R >>");
const c=p.join("\n");obj(cn,"<< /Length "+c.length+" >>\nstream\n"+c+"\nendstream")});
const total=first+np_*2,xr=len;
let x="xref\n0 "+total+"\n0000000000 65535 f \n";
for(let i=1;i<total;i++)x+=String(offs[i]).padStart(10,"0")+" 00000 n \n";
x+="trailer\n<< /Size "+total+" /Root 1 0 R >>\nstartxref\n"+xr+"\n%%EOF";
push(str(x));
const out=new Uint8Array(len);let o=0;parts.forEach(u=>{out.set(u,o);o+=u.length});return out}
};
return api}
function b64bytes(b64){const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u}
/* d: {num,date,client,model,lines:[[titolo,dettaglio]],price,perCopy,bollo,total,internal:[{sec|name,sub,amt,bold}]} */
function makeQuotePdf(d){
const p=create(),M=40,R=p.PW-M,GREEN="#9dff00",GREY="#666666",INK="#111111";
let y=M;
const logoW=170,logoH=logoW*LOGOJPG.h/LOGOJPG.w;
p.image(M,y,logoW,logoH);
p.text(R,y+14,(d.title||"Preventivo")+(d.num?" n. "+d.num:""),{size:18,bold:true,align:"right",color:INK});
p.text(R,y+30,d.date,{size:10,align:"right",color:GREY});
p.text(R,y+43,(d.sub||"Valido 30 giorni"),{size:10,align:"right",color:GREY});
y+=58;p.rect(M,y,R-M,3,GREEN);y+=26;
const half=(R-M)/2;
p.text(M,y,"CLIENTE",{size:8,bold:true,color:GREY});p.text(M+half,y,"VEICOLO / OGGETTO",{size:8,bold:true,color:GREY});y+=14;
const cl=p.wrap(d.client||"-",11,false,half-12),md=p.wrap(d.model||"-",11,false,half-12),nL=Math.max(cl.length,md.length);
for(let i=0;i<nL;i++){if(cl[i]!==undefined)p.text(M,y+i*14,cl[i],{size:11,color:INK});if(md[i]!==undefined)p.text(M+half,y+i*14,md[i],{size:11,color:INK})}
y+=nL*14+16;
const qn=n=>Math.round(+n||0).toLocaleString("it-IT",{useGrouping:"always"});
const eu=v=>v.toLocaleString("it-IT",{minimumFractionDigits:2,maximumFractionDigits:v<1?3:2})+" €";
/* riquadro: icona/miniatura a sinistra, testi al centro, prezzo a destra */
/* riquadro prodotto (stile scelto dall'utente): icona/miniatura a sinistra, testi al centro, prezzo a destra */
const SOFTG="#2e7d32";
const tile=(o)=>{const IW=52,pad=10,tx=M+pad+IW+12,priceW=128,tw=R-pad-priceW-tx;
  const tl=p.wrap(o.title||"",11.5,true,tw),sl=(o.subs||[]).reduce((a,s)=>a.concat(p.wrap(s,9,false,tw)),[]),fl=(o.feats||[]).reduce((a,s)=>a.concat(p.wrap("• "+s,8.5,false,tw)),[]);
  const ph=pad*2+(o.list?18:0)+22+(o.notes||[]).length*11+2;
  const h=Math.max(IW+2*pad,ph,pad*2+tl.length*14+(o.eco?14:0)+(o.oc?14+o.ocx.length*10.5:0)+sl.length*11.5+fl.length*11+(fl.length?4:0));
  if(y+h>p.PH-90){p.newPage();y=M+10}
  p.rect(M,y,R-M,h,o.bg||"#ffffff");p.strokeRect(M,y,R-M,h,"#dfe3d6",0.8);
  const iy=y+(h-IW)/2;
  if(o.img){const r=Math.min(IW/o.img.w,IW/o.img.h),iw=o.img.w*r,ih=o.img.h*r;p.rect(M+pad,iy,IW,IW,"#ffffff");p.image(M+pad+(IW-iw)/2,iy+(IW-ih)/2,iw,ih,o.img.name)}
  else{p.rect(M+pad,iy,IW,IW,o.ibg||"#f1f5e6");p.text(M+pad+IW/2,iy+IW/2+5,o.it||"",{size:o.it&&o.it.length>3?11:14,bold:true,align:"center",color:o.ifg||INK})}
  let yy=y+pad+11;tl.forEach(t=>{p.text(tx,yy,t,{size:11.5,bold:true,color:INK});yy+=14});
  if(o.eco){p.leaf(tx-1,yy-10,13);p.text(tx+14,yy,"Scelta ecologica in carta",{size:9,bold:true,color:"#1b5e20"});yy+=14}
  if(o.oc){p.leaf(tx-1,yy-10,13);p.text(tx+14,yy,"Scelta ecologica · Protezione Overcoat",{size:9,bold:true,color:"#1b5e20"});yy+=12;o.ocx.forEach(t=>{p.text(tx,yy,t,{size:8.5,color:"#2e5d32"});yy+=10.5});yy+=2}
  sl.forEach(t=>{p.text(tx,yy,t,{size:9,color:GREY});yy+=11.5});if(fl.length)yy+=4;fl.forEach(t=>{p.text(tx,yy,t,{size:8.5,color:"#444444"});yy+=11});
  let py=y+pad+12;
  if(o.list){const ls=eu(o.list),lw=p.width(ls,9.5,false),bs="-"+o.pct+"%",bw=p.width(bs,9,true)+10;
    p.rect(R-pad-bw,py-9,bw,13,GREEN);p.text(R-pad-bw/2,py+1,bs,{size:9,bold:true,align:"center",color:INK});
    const lx=R-pad-bw-6;p.text(lx,py,ls,{size:9.5,align:"right",color:"#999999"});p.line(lx-lw,py-3,lx,py-3,"#999999",0.8);py+=18}
  p.text(R-pad,py+4,eu(o.price),{size:16,bold:true,align:"right",color:INK});py+=18;
  (o.notes||[]).forEach(n=>{p.text(R-pad,py,n.t,{size:8.5,bold:!!n.b,align:"right",color:n.c||GREY});py+=11});
  y+=h+8};
if(d.products&&d.products.length){
  p.text(M,y,d.products.length>1?"I TUOI LAVORI":"IL TUO PRODOTTO",{size:8,bold:true,color:GREY});y+=12;
  d.products.forEach(pr=>{let im=null;if(pr.thumb&&pr.thumb.b64){try{im={w:pr.thumb.w,h:pr.thumb.h,name:p.addImage({w:pr.thumb.w,h:pr.thumb.h,bytes:b64bytes(pr.thumb.b64)})}}catch(e){im=null}}
    tile({title:pr.title,eco:!!pr.eco,oc:!!pr.oc,ocx:pr.oc?p.wrap("Vernice trasparente stampata sopra la grafica: protegge da graffi, umidità e sole senza pellicola di plastica.",8.5,false,R-M-10-52-12-128-10):[],subs:pr.sub?[pr.sub]:[],feats:pr.feats,img:im,it:(pr.title||"W").trim().split(/\s+/).map(w=>w[0]||"").join("").slice(0,2).toUpperCase(),price:pr.price,list:pr.pct?pr.list:null,pct:pr.pct,
      notes:[pr.per?{t:eu(pr.per)+" a copia"}:null,pr.pct?{t:"Risparmi "+eu(pr.list-pr.price),b:true,c:SOFTG}:null].filter(Boolean)});
    /* unioni: quantità consigliate del singolo prodotto, in una riga sotto il riquadro */
    if(d.products.length>1&&pr.tiers&&pr.tiers.length>1){const b0=pr.tiers[0].per;
      const s="Quantità consigliate: "+pr.tiers.slice(1).map(t=>(t.rec?"* ":"")+qn(t.q)+" copie "+eu(t.price)+(t.per<=b0*0.99?" (-"+Math.round((1-t.per/b0)*100)+"%)":"")).join("   ");
      y-=3;p.wrap(s,8.5,false,R-M-12).forEach(t=>{p.text(M+6,y+2,t,{size:8.5,color:GREY});y+=11});y+=6}});
  (Array.isArray(d.ship)?d.ship:(d.ship?[d.ship]:[])).forEach(s=>{const info=window.shipInfoText?shipInfoText(s):(s.eta?"Consegna prevista: "+new Date(s.eta).toLocaleDateString("it-IT",{weekday:"long",day:"numeric",month:"long"}):"");
    tile({title:"Spedizione · "+s.c,subs:(info?[info]:[]).concat(s.forNum?["per il preventivo n. "+s.forNum]:[]),it:s.icon.t,ibg:s.icon.bg,ifg:s.icon.fg,price:s.price,bg:"#fafbf7",notes:[{t:"al costo reale"}]})});
  /* proposta ecologica: stesso lavoro in carta */
  {const alts=d.products.filter(q=>q.ecoAlt&&!q.eco);if(alts.length){
    const msg="Preferisci meno plastica? "+(alts.length===1?"Lo stesso lavoro":"Gli stessi lavori")+" su carta adesiva al posto del vinile: "+
      (alts.length===1?eu(alts[0].ecoAlt.price)+(alts[0].ecoAlt.per?" ("+eu(alts[0].ecoAlt.per)+" a copia)":""):alts.map(q=>q.title+": "+eu(q.ecoAlt.price)).join(" · "))+"."+
      (alts.some(q=>q.ecoAlt.oc)?" Vuoi anche proteggerli? Con l'Overcoat, una vernice trasparente stampata al posto della pellicola di plastica: "+(alts.length===1?eu(alts[0].ecoAlt.oc.price):alts.filter(q=>q.ecoAlt.oc).map(q=>q.title+": "+eu(q.ecoAlt.oc.price)).join(" · "))+".":"")+
      " Chiedicelo e aggiorniamo il preventivo.";
    const ls=p.wrap(msg,9,false,R-M-60),bh=Math.max(40,22+ls.length*11.5);if(y+bh>p.PH-90){p.newPage();y=M+10}
    p.rect(M,y,R-M,bh,"#f1f8f1");p.strokeRect(M,y,R-M,bh,"#cfe8d1",0.8);
    p.leaf(M+12,y+(bh-24)/2,24);
    p.text(M+46,y+15,"Scelta ecologica in carta",{size:10.5,bold:true,color:"#1b5e20"});
    ls.forEach((t,i)=>p.text(M+46,y+28+i*11.5,t,{size:9,color:"#444444"}));y+=bh+8}}
  /* proposta Overcoat per i prodotti laminati */
  {const oca=d.products.filter(q=>q.ocAlt);if(oca.length){
    const msg="Una vernice trasparente stampata direttamente dalla stampante sopra la grafica: protegge da graffi, umidità e sole senza aggiungere pellicola di plastica. "+
      (oca.length===1?"Lo stesso lavoro con l'Overcoat invece della laminazione: "+eu(oca[0].ocAlt.price)+(oca[0].ocAlt.per?" ("+eu(oca[0].ocAlt.per)+" a copia)":""):"Gli stessi lavori con l'Overcoat invece della laminazione: "+oca.map(q=>q.title+": "+eu(q.ocAlt.price)).join(" · "))+". Chiedicelo e aggiorniamo il preventivo.";
    const ls=p.wrap(msg,9,false,R-M-60),bh=Math.max(40,22+ls.length*11.5);if(y+bh>p.PH-90){p.newPage();y=M+10}
    /* stesso verde della scelta ecologica: fogliolina + gocciolina */
    p.rect(M,y,R-M,bh,"#f1f8f1");p.strokeRect(M,y,R-M,bh,"#cfe8d1",0.8);
    const iy=y+(bh-24)/2;p.leaf(M+10,iy,24);p.drop(M+24,iy+11,12,"#2e7d32");
    const tt="Scelta ecologica · Protezione Overcoat",tw2=p.width(tt,10.5,true);
    p.text(M+46,y+15,tt,{size:10.5,bold:true,color:"#1b5e20"});
    const tg="senza pellicola di plastica",tgw=p.width(tg,8,true)+10;p.rect(M+46+tw2+6,y+6,tgw,12,"#dcefdc");p.text(M+46+tw2+6+tgw/2,y+15,tg,{size:8,bold:true,align:"center",color:"#2e7d32"});
    ls.forEach((t,i)=>p.text(M+46,y+28+i*11.5,t,{size:9,color:"#444444"}));y+=bh+8}}
  y+=6}
else{
p.text(M,y,"DESCRIZIONE DEL LAVORO",{size:8,bold:true,color:GREY});y+=10;p.line(M,y,R,y,"#dddddd");y+=18;
for(const l of d.lines){if(l[2]==="h"){if(y>p.PH-150){p.newPage();y=M+10}y+=4;p.rect(M,y-12,R-M,20,"#f1f5e6");p.text(M+6,y+2,l[0],{size:10.5,bold:true,color:INK});if(l[3])p.text(R-6,y+2,l[3],{size:10.5,bold:true,align:"right",color:INK});y+=26;continue}const t=p.wrap(l[0],11,true,R-M),s=l[1]?p.wrap(l[1],9.5,false,R-M):[];
const h=t.length*14+s.length*12+10;if(y+h>p.PH-120){p.newPage();y=M+10}
t.forEach((x,i)=>p.text(M,y+i*14,x,{size:11,bold:true,color:INK}));let yy=y+t.length*14;
s.forEach((x,i)=>p.text(M,yy+i*12-1,x,{size:9.5,color:GREY}));y+=h;p.line(M,y-4,R,y-4,"#eeeeee");y+=8}}
y+=6;if(y>p.PH-170){p.newPage();y=M+10}
const row=(a,b,o)=>{o=o||{};p.text(M,y,a,{size:o.size||11,bold:!!o.bold,color:o.color||INK});p.text(R,y,b,{size:o.size||11,bold:!!o.bold,align:"right",color:o.color||INK});y+=o.gap||20};
{const shs=Array.isArray(d.ship)?d.ship:(d.ship?[d.ship]:[]);if(shs.length&&d.products&&d.products.length){
  row(d.products.length>1?"Prodotti":"Prodotto",eu(d.products.reduce((a,p)=>a+(+p.price||0),0)),{size:10.5,gap:16});
  row(shs.length>1?"Spedizioni":"Spedizione",eu(shs.reduce((a,s)=>a+(+s.price||0),0)),{size:10.5,gap:18})}}
row("Prezzo",d.price,{size:13,bold:true});
if(d.perCopy&&!(d.products&&d.products.length))row("Prezzo per copia",d.perCopy,{size:9.5,color:GREY,gap:18});
if(d.bollo){row("Marca da bollo",d.bollo);p.line(M,y-12,R,y-12,"#dddddd");row("Totale",d.total,{size:14,bold:true,gap:24})}
if(d.tiers&&d.tiers.length>1){const TH=74;if(y+30+TH>p.PH-80){p.newPage();y=M+10}
  y+=8;p.text(M,y,"QUANTITÀ CONSIGLIATE · PIÙ COPIE, PREZZO A COPIA PIÙ BASSO",{size:8,bold:true,color:GREY});y+=10;
  const n=d.tiers.length,gap=6,tw=(R-M-gap*(n-1))/n,b0=d.tiers[0].per;
  d.tiers.forEach((t,i)=>{const x=M+i*(tw+gap),cx=x+tw/2;
    p.rect(x,y,tw,TH,t.rec?"#f6fbe9":"#ffffff");p.strokeRect(x,y,tw,TH,t.rec?GREEN:"#dfe3d6",t.rec?1.6:0.8);
    if(t.rec)p.text(cx,y+11,"* CONSIGLIATO",{size:7,bold:true,align:"center",color:INK});
    p.text(cx,y+25,qn(t.q)+" copie",{size:9.5,bold:true,align:"center",color:INK});
    p.text(cx,y+42,eu(t.price),{size:12.5,bold:true,align:"center",color:INK});
    p.text(cx,y+54,eu(t.per)+" a copia",{size:7.5,align:"center",color:GREY});
    if(i&&b0&&t.per<=b0*0.99){const bs="-"+Math.round((1-t.per/b0)*100)+"%",bw=p.width(bs,8,true)+10;p.rect(cx-bw/2,y+58,bw,12,GREEN);p.text(cx,y+67,bs,{size:8,bold:true,align:"center",color:INK})}
    else p.text(cx,y+67,"la tua scelta",{size:7,align:"center",color:"#999999"})});
  y+=TH+14}
const note=d.note||"Importi senza IVA (regime forfettario). Il preventivo è indicativo e può variare in base al file definitivo e alle condizioni del supporto.";
y+=6;p.wrap(note,8.5,false,R-M).forEach((x,i)=>p.text(M,y+i*11,x,{size:8.5,color:GREY}));y+=34;
if(d.pay&&d.pay.length){p.text(M,y,"Dati per il pagamento",{size:10,bold:true,color:INK});y+=15;d.pay.forEach(x=>{p.wrap(x,10,false,R-M).forEach(t=>{p.text(M,y,t,{size:10,color:INK});y+=13})});y+=8}
if(d.internal&&d.internal.length){p.newPage();y=M+6;p.text(M,y,"Dettaglio costi interno (non per il cliente)",{size:12,bold:true,color:INK});y+=22;
for(const r of d.internal){if(y>p.PH-60){p.newPage();y=M+6}
if(r.sec){y+=6;p.text(M,y,r.sec.toUpperCase(),{size:8,bold:true,color:GREY});y+=14}
else{const n=p.wrap(r.name,10,!!r.bold,R-M-110);n.forEach((x,i)=>p.text(M,y+i*12,x,{size:10,bold:!!r.bold,color:INK}));p.text(R,y,r.amt,{size:10,bold:!!r.bold,align:"right",color:INK});y+=n.length*12;
if(r.sub){p.wrap(r.sub,8.5,false,R-M-110).forEach(x=>{p.text(M,y,x,{size:8.5,color:GREY});y+=10.5})}y+=5}}}
return p.build({w:LOGOJPG.w,h:LOGOJPG.h,bytes:b64bytes(LOGOJPG.b64)})}
return {makeQuotePdf,create,b64bytes,logo:()=>({w:LOGOJPG.w,h:LOGOJPG.h,bytes:b64bytes(LOGOJPG.b64)})}})();
function downloadBytes(bytes,name,type){
if(window.pywebview&&window.pywebview.api){let s="";const u8=bytes instanceof Uint8Array?bytes:new Uint8Array(bytes);for(let i=0;i<u8.length;i+=32768)s+=String.fromCharCode.apply(null,u8.subarray(i,i+32768));window.pywebview.api.save_binary(btoa(s),name);return}
const a=document.createElement("a"),u=URL.createObjectURL(new Blob([bytes],{type:type||"application/octet-stream"}));a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove()},1500)}
