const APP_VERSION="4.1.0";
/* Calcolatore spedizioni WRAPPO - tariffe INDICATIVE e modificabili in Impostazioni */
const SHIP_ORIGIN={addr:"Via Levada 60/B",cap:"33079",city:"Sesto al Reghena",prov:"PN"};
const PROV="AG:Agrigento,AL:Alessandria,AN:Ancona,AO:Aosta,AR:Arezzo,AP:Ascoli Piceno,AT:Asti,AV:Avellino,BA:Bari,BT:Barletta-Andria-Trani,BL:Belluno,BN:Benevento,BG:Bergamo,BI:Biella,BO:Bologna,BZ:Bolzano,BS:Brescia,BR:Brindisi,CA:Cagliari,CL:Caltanissetta,CB:Campobasso,CE:Caserta,CT:Catania,CZ:Catanzaro,CH:Chieti,CO:Como,CS:Cosenza,CR:Cremona,KR:Crotone,CN:Cuneo,EN:Enna,FM:Fermo,FE:Ferrara,FI:Firenze,FG:Foggia,FC:Forlì-Cesena,FR:Frosinone,GE:Genova,GO:Gorizia,GR:Grosseto,IM:Imperia,IS:Isernia,SP:La Spezia,AQ:L'Aquila,LT:Latina,LE:Lecce,LC:Lecco,LI:Livorno,LO:Lodi,LU:Lucca,MC:Macerata,MN:Mantova,MS:Massa-Carrara,MT:Matera,ME:Messina,MI:Milano,MO:Modena,MB:Monza e Brianza,NA:Napoli,NO:Novara,NU:Nuoro,OR:Oristano,PD:Padova,PA:Palermo,PR:Parma,PV:Pavia,PG:Perugia,PU:Pesaro e Urbino,PE:Pescara,PC:Piacenza,PI:Pisa,PT:Pistoia,PN:Pordenone,PZ:Potenza,PO:Prato,RG:Ragusa,RA:Ravenna,RC:Reggio Calabria,RE:Reggio Emilia,RI:Rieti,RN:Rimini,RM:Roma,RO:Rovigo,SA:Salerno,SS:Sassari,SV:Savona,SI:Siena,SR:Siracusa,SO:Sondrio,SU:Sud Sardegna,TA:Taranto,TE:Teramo,TR:Terni,TO:Torino,TP:Trapani,TN:Trento,TV:Treviso,TS:Trieste,UD:Udine,VA:Varese,VE:Venezia,VB:Verbano-Cusio-Ossola,VC:Vercelli,VR:Verona,VV:Vibo Valentia,VI:Vicenza,VT:Viterbo".split(",").map(x=>{const a=x.split(":");return{c:a[0],n:a[1]}});
const ZL="PN UD GO TS TV VE BL".split(" "),ZC="FI AR GR LI LU MS PI PT PO SI PG TR AN AP FM MC PU RM FR LT RI VT".split(" "),ZS="AQ CH PE TE CB IS CE BN AV NA SA BA BT BR FG LE TA PZ MT CZ CS KR RC VV".split(" "),ZI="SS NU CA OR SU AG CL CT EN ME PA RG SR TP".split(" ");
const ZNAME={L:"Locale (Friuli e Veneto vicino)",N:"Nord Italia",C:"Centro Italia",S:"Sud Italia",I:"Isole"};
function shipZone(p){return ZL.includes(p)?"L":ZC.includes(p)?"C":ZS.includes(p)?"S":ZI.includes(p)?"I":"N"}
const ZKM={L:60,N:250,C:520,S:900,I:0};
const SHIPDEF={rev:1,fuel:0,dayValue:4,insPct:1,insFree:100,kmCost:0.7,divisor:5000,
carriers:[
{n:"BRT",t:"p",base:6.5,perKg:0.9,zm:{L:1,N:1.15,C:1.35,S:1.6,I:2.4},days:{L:1,N:1,C:2,S:2,I:3},expMult:1.7,expLabel:"Priority (entro le 10:30)",fuel:8,maxLong:200,maxKg:100,longAt:120,longFee:12},
{n:"GLS",t:"p",base:6.2,perKg:0.85,zm:{L:1,N:1.12,C:1.3,S:1.55,I:2.3},days:{L:1,N:1,C:2,S:2,I:3},expMult:1.6,expLabel:"Express (entro le 12:00)",fuel:7,maxLong:200,maxKg:100,longAt:120,longFee:10},
{n:"SDA / Poste Delivery",t:"p",base:5.9,perKg:0.8,zm:{L:1,N:1.1,C:1.25,S:1.5,I:2.2},days:{L:2,N:2,C:2,S:3,I:4},expMult:1.8,expLabel:"Express",fuel:6,maxLong:180,maxKg:70,longAt:100,longFee:10},
{n:"UPS",t:"p",base:8.5,perKg:1.1,zm:{L:1,N:1.15,C:1.35,S:1.6,I:2.5},days:{L:1,N:1,C:2,S:2,I:3},expMult:1.9,expLabel:"Express Saver (entro fine giornata)",fuel:12,maxLong:274,maxKg:70,longAt:122,longFee:18},
{n:"DHL Express",t:"p",base:10.5,perKg:1.3,zm:{L:1,N:1.1,C:1.2,S:1.35,I:1.9},days:{L:1,N:1,C:1,S:1,I:2},expMult:1.3,expLabel:"Express 12:00",fuel:14,maxLong:300,maxKg:70,longAt:120,longFee:20,alwaysExpress:true},
{n:"FedEx",t:"p",base:9.8,perKg:1.25,zm:{L:1,N:1.1,C:1.2,S:1.35,I:1.9},days:{L:1,N:1,C:1,S:1,I:2},expMult:1.3,expLabel:"Priority",fuel:14,maxLong:274,maxKg:68,longAt:120,longFee:20,alwaysExpress:true},
{n:"Corriere pallet (groupage)",t:"b",base:38,perKg:0.18,zm:{L:1,N:1.3,C:1.7,S:2.2,I:3.2},days:{L:2,N:2,C:3,S:4,I:6},expMult:1.5,expLabel:"Pallet prioritario",fuel:10,maxLong:240,maxKg:800,longAt:240,longFee:0,palletFree:100}
]};
function shipInit(D){const sd=JSON.parse(JSON.stringify(SHIPDEF));if(!D.ship||!Array.isArray(D.ship.carriers)){D.ship=sd;return}
const o=D.ship;Object.keys(sd).forEach(k=>{if(k!=="carriers"&&o[k]===undefined)o[k]=sd[k]});
sd.carriers.forEach(c=>{if(!o.carriers.some(x=>x.n===c.n))o.carriers.push(c)});o.rev=sd.rev}
function addBizDays(d,n){const r=new Date(d);let k=0;while(k<n){r.setDate(r.getDate()+1);const w=r.getDay();if(w!==0&&w!==6)k++}return r}
function shipQuote(S,inp){/* inp:{prov,type,n,L,W,H,kg,value,date} */
const z=shipZone(inp.prov),out=[],isPal=inp.type==="pallet",long=Math.max(inp.L,inp.W,inp.H);
const vol=inp.L*inp.W*inp.H/(S.divisor||5000),ins=Math.max(0,(inp.value-S.insFree)*S.insPct/100);
S.carriers.forEach(c=>{if((c.t==="b")!==isPal)return;
if(long>c.maxLong){out.push({c:c.n,bad:"Lato lungo "+long+" cm oltre il massimo ("+c.maxLong+" cm)"});return}
if(inp.kg>c.maxKg){out.push({c:c.n,bad:"Peso per collo oltre il massimo ("+c.maxKg+" kg)"});return}
const bw=isPal?inp.kg:Math.max(inp.kg,vol),bwr=Math.ceil(bw);
let one=isPal?c.base+c.perKg*Math.max(0,bwr-(c.palletFree||100)):c.base+c.perKg*Math.max(0,bwr-3);
one*=c.zm[z];if(long>c.longAt)one+=c.longFee;
const fuel=1+((c.fuel||0)+(S.fuel||0))/100;
const mk=(label,mult,days,exp)=>{const p=(one*mult*fuel)*inp.n+ins;const d=new Date(inp.date);const eta=addBizDays(d,days);out.push({c:c.n,label,price:p,days,eta,exp,bw:bwr,detail:"peso tassabile "+bwr+" kg"+(bwr>inp.kg?" (volumetrico)":"")+" × "+inp.n+" coll"+(inp.n===1?"o":"i")+(long>c.longAt?" · supplemento fuori misura":"")+(ins>0?" · assicurazione "+ins.toFixed(2)+" €":"")})};
const sd=c.days[z];
if(c.alwaysExpress){mk("Standard express",1,sd,true);mk(c.expLabel,c.expMult,Math.max(1,sd-(z==="I"?0:0)),true)}
else{mk("Standard",1,sd,false);if(c.expMult>1)mk(c.expLabel,c.expMult,Math.max(1,sd-1),true)}});
const ok=out.filter(x=>!x.bad);if(ok.length){const cheap=Math.min(...ok.map(x=>x.price)),fast=Math.min(...ok.map(x=>x.days));
const sc=x=>x.price+S.dayValue*x.days;const best=Math.min(...ok.map(sc));const expo=ok.filter(x=>x.exp);const cheapExp=expo.length?Math.min(...expo.map(x=>x.price)):null;
ok.forEach(x=>{x.tags=[];if(x.price===cheap)x.tags.push("Più economico");if(x.days===fast&&x.price===Math.min(...ok.filter(y=>y.days===fast).map(y=>y.price)))x.tags.push("Più veloce");if(sc(x)===best)x.tags.push("Consigliato");if(x.exp&&x.price===cheapExp)x.tags.push("Express più conveniente")})}
ok.sort((a,b)=>a.price-b.price);return {zone:z,ok,bad:out.filter(x=>x.bad)}}
function shipDirect(S,inp,labor){const km=inp.km;if(!(km>0))return null;const h=km*2/65;return {km,cost:km*2*S.kmCost+h*labor,h}}
