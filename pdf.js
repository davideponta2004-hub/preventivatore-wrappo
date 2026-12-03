/* Generatore PDF minimale (nessuna libreria): testo Helvetica, linee, rettangoli e un'immagine JPEG */
const PDFW=(function(){
const HW=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
function wch(c,b){const k=c.charCodeAt(0);let w=(k>=32&&k<=126)?HW[k-32]:556;if(b&&!(k>=48&&k<=57)&&k!==32)w*=1.06;return w}
function tw(s,size,b){let t=0;for(const c of s)t+=wch(c,b);return t*size/1000}
const MAP={"€":"\x80","–":"\x96","—":"\x97","’":"\x92","‘":"\x91","“":"\x93","”":"\x94","•":"\x95","≈":"~","→":"->"};
function enc(s){let o="";for(const ch of String(s)){if(MAP[ch]!==undefined)o+=MAP[ch];else{const k=ch.charCodeAt(0);o+=(k<256)?ch:"?"}}return o}
function esc(s){return s.replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")}
function wrap(s,size,b,maxW){const words=enc(s).split(/\s+/),lines=[];let cur="";for(const w of words){const t=cur?cur+" "+w:w;if(tw(t,size,b)<=maxW||!cur)cur=t;else{lines.push(cur);cur=w}}if(cur)lines.push(cur);return lines.length?lines:[""]}
function hex(h){return [1,3,5].map(i=>(parseInt(h.substr(i,2),16)/255).toFixed(3)).join(" ")}
function create(){
const PW=595.28,PH=841.89,pages=[];let ops=null;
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
image(x,y,w,h){ops.push("q "+w.toFixed(2)+" 0 0 "+h.toFixed(2)+" "+x.toFixed(2)+" "+(PH-y-h).toFixed(2)+" cm /Im1 Do Q")},
build(jpg){
const parts=[],offs=[];let len=0;
const push=u=>{parts.push(u);len+=u.length};
const str=s=>{const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i)&255;return u};
const obj=(n,body)=>{offs[n]=len;push(str(n+" 0 obj\n"));if(typeof body==="string")push(str(body));else body.forEach(x=>push(typeof x==="string"?str(x):x));push(str("\nendobj\n"))};
push(str("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n"));
const np_=pages.length,first=6;
obj(1,"<< /Type /Catalog /Pages 2 0 R >>");
obj(2,"<< /Type /Pages /Kids ["+pages.map((_,i)=>(first+i*2)+" 0 R").join(" ")+"] /Count "+np_+" >>");
obj(3,"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
obj(4,"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
if(jpg)obj(5,["<< /Type /XObject /Subtype /Image /Width "+jpg.w+" /Height "+jpg.h+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+jpg.bytes.length+" >>\nstream\n",jpg.bytes,"\nendstream"]);
else obj(5,"<< >>");
pages.forEach((p,i)=>{const pn=first+i*2,cn=pn+1;
obj(pn,"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+PW+" "+PH+"] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Im1 5 0 R >> >> /Contents "+cn+" 0 R >>");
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
p.text(M,y,"DESCRIZIONE DEL LAVORO",{size:8,bold:true,color:GREY});y+=10;p.line(M,y,R,y,"#dddddd");y+=18;
for(const l of d.lines){if(l[2]==="h"){if(y>p.PH-150){p.newPage();y=M+10}y+=4;p.rect(M,y-12,R-M,20,"#f1f5e6");p.text(M+6,y+2,l[0],{size:10.5,bold:true,color:INK});if(l[3])p.text(R-6,y+2,l[3],{size:10.5,bold:true,align:"right",color:INK});y+=26;continue}const t=p.wrap(l[0],11,true,R-M),s=l[1]?p.wrap(l[1],9.5,false,R-M):[];
const h=t.length*14+s.length*12+10;if(y+h>p.PH-120){p.newPage();y=M+10}
t.forEach((x,i)=>p.text(M,y+i*14,x,{size:11,bold:true,color:INK}));let yy=y+t.length*14;
s.forEach((x,i)=>p.text(M,yy+i*12-1,x,{size:9.5,color:GREY}));y+=h;p.line(M,y-4,R,y-4,"#eeeeee");y+=8}
y+=6;if(y>p.PH-170){p.newPage();y=M+10}
const row=(a,b,o)=>{o=o||{};p.text(M,y,a,{size:o.size||11,bold:!!o.bold,color:o.color||INK});p.text(R,y,b,{size:o.size||11,bold:!!o.bold,align:"right",color:o.color||INK});y+=o.gap||20};
row("Prezzo",d.price,{size:13,bold:true});
if(d.perCopy)row("Prezzo per copia",d.perCopy,{size:9.5,color:GREY,gap:18});
if(d.bollo){row("Marca da bollo",d.bollo);p.line(M,y-12,R,y-12,"#dddddd");row("Totale",d.total,{size:14,bold:true,gap:24})}
const note=d.note||"Importi senza IVA (regime forfettario). Il preventivo è indicativo e può variare in base al file definitivo e alle condizioni del supporto.";
y+=6;p.wrap(note,8.5,false,R-M).forEach((x,i)=>p.text(M,y+i*11,x,{size:8.5,color:GREY}));y+=34;
if(d.pay&&d.pay.length){p.text(M,y,"Dati per il pagamento",{size:10,bold:true,color:INK});y+=15;d.pay.forEach(x=>{p.wrap(x,10,false,R-M).forEach(t=>{p.text(M,y,t,{size:10,color:INK});y+=13})});y+=8}
if(d.internal&&d.internal.length){p.newPage();y=M+6;p.text(M,y,"Dettaglio costi interno (non per il cliente)",{size:12,bold:true,color:INK});y+=22;
for(const r of d.internal){if(y>p.PH-60){p.newPage();y=M+6}
if(r.sec){y+=6;p.text(M,y,r.sec.toUpperCase(),{size:8,bold:true,color:GREY});y+=14}
else{const n=p.wrap(r.name,10,!!r.bold,R-M-110);n.forEach((x,i)=>p.text(M,y+i*12,x,{size:10,bold:!!r.bold,color:INK}));p.text(R,y,r.amt,{size:10,bold:!!r.bold,align:"right",color:INK});y+=n.length*12;
if(r.sub){p.wrap(r.sub,8.5,false,R-M-110).forEach(x=>{p.text(M,y,x,{size:8.5,color:GREY});y+=10.5})}y+=5}}}
return p.build({w:LOGOJPG.w,h:LOGOJPG.h,bytes:b64bytes(LOGOJPG.b64)})}
return {makeQuotePdf}})();
function downloadBytes(bytes,name,type){const a=document.createElement("a"),u=URL.createObjectURL(new Blob([bytes],{type:type||"application/octet-stream"}));a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove()},1500)}
