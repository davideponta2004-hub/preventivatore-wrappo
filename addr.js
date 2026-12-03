/* Indirizzo cliente nella scheda Spedizioni:
   - CAP  -> comune e provincia (elenco COMUNI in comuni.js, offline)
   - Città -> menu con comuni, provincia e CAP
   - Via  -> menu con vie reali (Photon / OpenStreetMap, serve internet) che compila anche CAP, città e provincia */
(function(){
const $a=id=>document.getElementById(id);
const nrmA=s=>(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g," ").trim();
const LIST=typeof COMUNI!=="undefined"?COMUNI.map(r=>({n:r[0],p:r[1],caps:r[2]?r[2].split(" "):[],k:nrmA(r[0])})):[];
const capRange=c=>c.caps.length<=1?(c.caps[0]||""):c.caps[0]+"–"+c.caps[c.caps.length-1];

window.comuniByCap=cap=>LIST.filter(c=>c.caps.includes(cap));
window.comuneByName=(name,prov)=>{const k=nrmA(name);return LIST.find(c=>c.k===k&&(!prov||c.p===prov))||LIST.find(c=>c.k===k)||null};
window.searchComuni=q=>{const k=nrmA(q);if(k.length<2)return [];
  const a=LIST.filter(c=>c.k.startsWith(k)),b=LIST.filter(c=>!c.k.startsWith(k)&&c.k.includes(k));return a.concat(b).slice(0,12)};

/* menu a tendina generico sotto un campo */
function attach(input,source,opt){
  const holder=input.parentElement;holder.style.position="relative";
  const box=document.createElement("div");box.className="acl";holder.appendChild(box);
  let items=[],sel=-1,seq=0;
  const hide=()=>{box.style.display="none";sel=-1};
  const render=list=>{items=list||[];sel=-1;box.innerHTML="";
    if(!items.length){hide();return}
    items.forEach((it,i)=>{const d=document.createElement("div");d.className="vi";
      const a=document.createElement("span");a.textContent=it.label;const s=document.createElement("small");s.textContent=it.sub||"";
      d.appendChild(a);d.appendChild(s);d.onmousedown=e=>{e.preventDefault();hide();it.pick()};box.appendChild(d)});
    box.style.display="block"};
  const run=async()=>{const my=++seq;let r;try{r=await source(input.value)}catch(e){r=[]}if(my===seq&&document.activeElement===input)render(r)};
  let t=null;
  input.addEventListener("input",()=>{clearTimeout(t);t=setTimeout(run,opt&&opt.delay||0)});
  input.addEventListener("focus",()=>{if(opt&&opt.onFocus)run()});
  input.addEventListener("blur",()=>setTimeout(hide,150));
  input.addEventListener("keydown",e=>{const el=[...box.children];if(box.style.display!=="block"||!el.length)return;
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();sel=(sel+(e.key==="ArrowDown"?1:-1)+el.length)%el.length;el.forEach((x,i)=>x.classList.toggle("on",i===sel))}
    else if(e.key==="Enter"&&sel>=0){e.preventDefault();const it=items[sel];hide();it.pick()}
    else if(e.key==="Escape")hide()});
  return {show:run,render,hide};
}
window.acAttach=attach;

/* applica comune/CAP/via ai campi e ricalcola le spedizioni */
function apply(o){
  if(o.addr!==undefined)$a("sAddr").value=o.addr;
  if(o.city!==undefined)$a("sCity").value=o.city;
  if(o.cap!==undefined)$a("sCap").value=o.cap;
  if(o.prov&&[...$a("sProv").options].some(x=>x.value===o.prov)&&$a("sProv").value!==o.prov){$a("sProv").value=o.prov;$a("sProv").dispatchEvent(new Event("change"))}
  $a("sCap").dispatchEvent(new Event("input"));
}
window.addrApply=apply;

function init(){
  if(!$a("sCap")||!$a("sCity")||!$a("sAddr"))return;
  /* CAP */
  const capAc=attach($a("sCap"),q=>{const cap=(q||"").trim();
    if(/^\d{5}$/.test(cap)){const m=comuniByCap(cap);
      if(m.length===1){const c=m[0];if(nrmA($a("sCity").value)!==c.k||$a("sProv").value!==c.p)setTimeout(()=>apply({city:c.n,prov:c.p}),0);return []}
      return m.map(c=>({label:c.n,sub:"("+c.p+") · "+cap,pick:()=>apply({city:c.n,prov:c.p,cap})}))}
    /* CAP incompleto: se la città è nota propone i suoi CAP */
    const c=comuneByName($a("sCity").value,$a("sProv").value);
    if(c&&c.caps.length>1)return c.caps.filter(x=>x.startsWith(cap)).slice(0,40).map(x=>({label:x,sub:c.n+" ("+c.p+")",pick:()=>apply({cap:x})}));
    return []},{onFocus:true});
  /* Città */
  attach($a("sCity"),q=>searchComuni(q).map(c=>({label:c.n,sub:"("+c.p+") · CAP "+capRange(c),pick:()=>{
    const cur=$a("sCap").value.trim();
    if(c.caps.length===1)apply({city:c.n,prov:c.p,cap:c.caps[0]});
    else{apply({city:c.n,prov:c.p,cap:c.caps.includes(cur)?cur:""});if(!c.caps.includes(cur)){$a("sCap").focus();capAc.show()}}}})));
  /* Via (online) */
  attach($a("sAddr"),async q=>{q=(q||"").trim();if(q.length<3)return [];
    const city=$a("sCity").value.trim(),num=(q.match(/\b(\d+[a-z]?(\/[a-z0-9]+)?)\s*$/i)||[])[1]||"";
    const feats=await window.streetSearch(q+(city?", "+city:""));
    const seen=new Set(),out=[];
    feats.forEach(f=>{const p=f.properties||{};if((p.countrycode||"").toUpperCase()!=="IT")return;
      const street=p.street||(p.osm_key==="highway"?p.name:"");if(!street)return;
      const town=p.city||p.town||p.village||p.municipality||p.county||"";const cap=/^\d{5}$/.test(p.postcode||"")?p.postcode:"";
      const k=street+"|"+town;if(seen.has(k))return;seen.add(k);
      const hn=p.housenumber||num;
      out.push({label:street+(hn?" "+hn:""),sub:[cap,town].filter(Boolean).join(" "),pick:()=>{
        let c=cap?comuniByCap(cap).find(x=>nrmA(x.n)===nrmA(town))||comuniByCap(cap)[0]:null;
        if(!c&&town)c=comuneByName(town);
        apply({addr:street+(hn?" "+hn:""),city:c?c.n:town,prov:c?c.p:undefined,cap:cap||(c&&c.caps.length===1?c.caps[0]:$a("sCap").value)})}})});
    return out.slice(0,8)},{delay:350});
}

/* ricerca vie: Photon (OpenStreetMap). Nel programma desktop passa da Python, altrimenti fetch diretto. */
window.streetSearch=async function(q){
  const api=window.pywebview&&window.pywebview.api&&window.pywebview.api.street_search?window.pywebview.api:null;
  if(api){const r=await api.street_search(q);return r&&r.ok?(r.data.features||[]):[]}
  const u="https://photon.komoot.io/api/?limit=10&bbox=6.6,35.4,18.6,47.1&q="+encodeURIComponent(q);
  const r=await fetch(u);if(!r.ok)return [];const j=await r.json();return j.features||[];
};

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
