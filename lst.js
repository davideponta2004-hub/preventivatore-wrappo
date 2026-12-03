/* Listino online WRAPPO: prezzi €/m² dai costi veri + fascia di mercato. Fasce = riferimenti trovati online (IVA esclusa), da verificare. */
const LSTDEF={rev:1,minMk:20,tgtMk:null,area:2,items:[
{n:"Vinile wrap cast stampato e laminato",k:["wrap","cast"],wl:1,cut:0,mn:25,mx:90,src:"Cast stampato 19-29 €/m² (wielkareklama.eu); pezzo 70x100 cm laminato 81-90 €/m² (sprint24.com, IVA esclusa)"},
{n:"Vinile cast stampato (senza laminato)",k:["cast"],wl:0,cut:0,mn:19,mx:29,src:"wielkareklama.eu: cast stampato 19-29 €/m²"},
{n:"Vinile monomerico stampato",k:["monomeric"],wl:0,cut:0,mn:6,mx:20,src:"wielkareklama.eu 6-12 €/m²; universitalia.it 20 €/m²; laboprint.eu 4,40 €/m² (grandi volumi)"},
{n:"Vinile monomerico stampato e laminato",k:["monomeric"],wl:1,cut:0,mn:null,mx:null,src:"Nessun dato trovato"},
{n:"Vinile monomerico stampato, laminato e sagomato",k:["monomeric"],wl:1,cut:1,mn:null,mx:40,src:"Etichette sagomate 40 €/m² (universitalia.it)"},
{n:"Trasparente monomerico stampato",k:["traspar"],wl:0,cut:0,mn:null,mx:null,src:"Nessun dato trovato"},
{n:"Carta adesiva stampata",k:["carta ades"],wl:0,cut:0,mn:null,mx:null,src:"Nessun dato trovato"},
{n:"Vinile polimerico stampato",k:["polimeric"],wl:0,cut:0,mn:9,mx:16,src:"wielkareklama.eu 9-16 €/m²; laboprint.eu 9,13 €/m² (grandi volumi)"},
{n:"Vinile polimerico stampato e laminato",k:["polimeric"],wl:1,cut:0,mn:null,mx:null,src:"Nessun dato trovato"},
{n:"Carta da parati personalizzata",k:["parati"],wl:0,cut:0,mn:39,mx:85,src:"photowall.com da 39 €/m²; parati stampati a inchiostro da 80-85 €/m² (cosedicasa.com)"},
{n:"Foglio magnetico stampato",k:["magnet"],wl:0,cut:0,mn:16,mx:null,src:"laboprint.eu 16,05 €/m² (grandi volumi)"},
{n:"One-way vision stampato",k:["one way","oneway","owv","one-way"],wl:0,cut:0,mn:8.8,mx:30,src:"laboprint.eu 8,76 €/m²; uksignshop.co.uk circa 30 €/m²"},
{n:"Vinile riposizionabile",k:["riposiz","removib"],wl:0,cut:0,mn:11,mx:19,src:"wielkareklama.eu: air-release riposizionabile 11-19 €/m²"},
{n:"Vinile alta adesività",k:["alta ades"],wl:0,cut:0,mn:null,mx:null,src:"Nessun dato trovato"},
{n:"Adesivi catarifrangenti",k:["catarifr","reflect"],wl:0,cut:0,mn:null,mx:null,src:"Nessun dato trovato"},
{n:"Adesivo ultra distruttibile",k:["distrutt"],wl:0,cut:0,mn:null,mx:null,src:"Nessun dato trovato"},
{n:"Vinile oro / specchiato",k:["specchi","oro","cromat"],wl:0,cut:0,mn:null,mx:null,src:"Nessun dato trovato"},
{n:"Adesivo da pavimento antiscivolo",k:["pavimento","calpest"],wl:0,cut:0,mn:null,mx:null,src:"Nessun dato trovato"},
{n:"Pellicola per mobili stampata",k:["mobili","arredo"],wl:0,cut:0,mn:null,mx:null,src:"Nessun dato trovato"},
{n:"Adesivi resistenti ai carburanti",k:["carburant"],wl:0,cut:0,mn:null,mx:null,src:"Nessun dato trovato"},
{n:"Scritte prespaziate monocolore",k:["prespaz","lettering"],wl:0,cut:1,mn:null,mx:null,src:"Nessun dato trovato"},
{n:"Vetrofania effetto sabbiato",k:["sabbiat"],wl:0,cut:0,mn:null,mx:null,src:"Film 3M Fasara 35 €/m² (solo materiale, cosedicasa.com)"}
]};
function lstInit(D){const d=JSON.parse(JSON.stringify(LSTDEF));if(!D.lst||!Array.isArray(D.lst.items)){d.tgtMk=D.s&&D.s.margin!=null?D.s.margin:30;D.lst=d;return}
const o=D.lst;["minMk","area"].forEach(k=>{if(o[k]==null)o[k]=d[k]});if(o.tgtMk==null)o.tgtMk=D.s&&D.s.margin!=null?D.s.margin:30;
d.items.forEach(x=>{if(!o.items.some(y=>y.n===x.n))o.items.push(x)})}
function lstGuess(D,it){const nm=s=>String(s).toLowerCase();const p=D.mats.filter(m=>m.t==="p");
const mat=p.find(m=>it.k.some(k=>nm(m.n).includes(k)));const l=D.mats.filter(m=>m.t==="l");
return {mat:mat?mat.n:"",lam:it.wl&&l.length?l[0].n:""}}
