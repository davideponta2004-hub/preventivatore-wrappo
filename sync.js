/* ===== Sincronizzazione PC ↔ link (Supabase, solo fetch REST, niente librerie) =====
   Una riga per «record» nella tabella wrappo_sync (owner, k, v, device):
   D = materiali e impostazioni · qc = contatore preventivi · q:<id> = un preventivo
   pf:preset (senza prefisso PRO/PROW) · pf:clients · pf:counter:<prefisso>.
   «device» = gettone di versione scritto da chi ha inviato: se è diverso da quello che conosco, la riga è cambiata.
   Regole: se qui non è cambiato niente vince il cloud; se sono cambiati entrambi: preventivo più recente,
   contatori al massimo, clienti uniti, impostazioni di questo dispositivo. Numeri doppi: si rinumera il più recente.
   La password non viene mai salvata: solo il «refresh token» in localStorage (fuori dai backup). */
(function(){
const DEFURL="https://rvmkrnfboonzjckzlpvi.supabase.co",DEFKEY="sb_publishable_LVGCoCGsSLourRuB-1kkDg_aMmd3o6X";
const SK="wrappo_sync",WATCH=new Set(["prev_v1","prev_q1","preset","counter","clients"]);
const origSet=Storage.prototype.setItem;let applying=false,busy=false,again=false,timer=null;
const rd=()=>{try{return JSON.parse(localStorage.getItem(SK))||{}}catch(e){return {}}};
let S=rd();
const keep=()=>{try{origSet.call(localStorage,SK,JSON.stringify(S))}catch(e){}};
const on=()=>!!S.rt;
const base=()=>(S.url||DEFURL).replace(/\/+$/,""),akey=()=>S.key||DEFKEY;
if(!S.dev){S.dev=(IS_PC?"pc-":"web-")+Math.random().toString(36).slice(2,8);keep()}
const hh=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(Math.imul(h,33)^s.charCodeAt(i))>>>0;return h.toString(36)+"."+s.length};
const hv=v=>v===undefined||v===null?"del":hh(JSON.stringify(v));
const clone=v=>JSON.parse(JSON.stringify(v));

/* ogni salvataggio (anche della proforma, che scrive dall'iframe → evento storage) fa partire una sincronizzazione */
Storage.prototype.setItem=function(k,v){origSet.call(this,k,v);if(!applying&&WATCH.has(k))soon()};
window.addEventListener("storage",e=>{if(WATCH.has(e.key))soon()});
function soon(){if(!on())return;clearTimeout(timer);timer=setTimeout(()=>sync(),3000)}

function pfPrefix(){const p=lsGet("preset");return (p&&p.prefix)||(IS_PC?"PRO":"PROW")}
function local(){const r={D,qc:Q.counter};Q.items.forEach(x=>{r["q:"+x.id]=x});
  const p=lsGet("preset");if(p&&typeof p==="object"){const c=Object.assign({},p);delete c.prefix;r["pf:preset"]=c}
  const cl=lsGet("clients");if(Array.isArray(cl))r["pf:clients"]=cl;
  const n=lsGet("counter");if(typeof n==="number")r["pf:counter:"+pfPrefix()]=n;
  return r}

/* ---- rete ---- */
async function auth(body,grant){
  const r=await fetch(base()+"/auth/v1/token?grant_type="+grant,{method:"POST",headers:{apikey:akey(),"Content-Type":"application/json"},body:JSON.stringify(body)});
  const j=await r.json().catch(()=>({}));
  if(!r.ok){const e=new Error(j.error_description||j.msg||j.message||("errore "+r.status));e.status=r.status;throw e}
  S.at=j.access_token;S.rt=j.refresh_token;S.exp=Date.now()+(+j.expires_in||3600)*1000;
  if(j.user){S.uid=j.user.id;S.email=j.user.email||S.email}keep()}
async function token(){if(!S.rt)throw new Error("non collegato");if(S.at&&Date.now()<(S.exp||0)-60000)return;
  try{await auth({refresh_token:S.rt},"refresh_token")}
  catch(e){if(e.status>=400&&e.status<500){S.rt="";S.at="";keep()}throw e}}
async function req(path,opt,retry){opt=opt||{};await token();
  const r=await fetch(base()+path,Object.assign({},opt,{headers:Object.assign({apikey:akey(),Authorization:"Bearer "+S.at,"Content-Type":"application/json"},opt.headers||{})}));
  if(r.status===401&&retry!==false){S.exp=0;return req(path,opt,false)}
  const t=await r.text();if(!r.ok)throw new Error("cloud: errore "+r.status+" "+t.slice(0,160));
  return t?JSON.parse(t):null}

/* ---- applicazione dei dati arrivati ---- */
function normD(d){d.s=Object.assign({},DEF.s,d.s);shipInit(d);lstInit(d);d.pf=Object.assign({},PFDEF,d.pf);return d}
function stamp(x){return x?(x.updated||x.created||""):""}
function fixDupNums(){let n=0;const now=new Date().toISOString();
  Q.items.forEach(x=>{const m=/^(\d{4})-(\d+)$/.exec(x.num||"");if(m)Q.counter[m[1]]=Math.max(Q.counter[m[1]]||0,+m[2])});
  const seen=new Set();
  Q.items.slice().sort((a,b)=>(a.created||"").localeCompare(b.created||"")||String(a.id).localeCompare(String(b.id))).forEach(x=>{
    if(!x.num)return;if(!seen.has(x.num)){seen.add(x.num);return}
    const y=(/^(\d{4})/.exec(x.num)||[,String(new Date().getFullYear())])[1];Q.counter[y]=(Q.counter[y]||0)+1;
    x.note=(x.note?x.note+" · ":"")+"numero già usato su un altro dispositivo, era n. "+x.num;
    x.num=y+"-"+String(Q.counter[y]).padStart(3,"0");x.updated=now;seen.add(x.num);n++});
  return n}

async function sync(){
  if(!on())return;if(busy){again=true;return}busy=true;
  const st=rd();["at","rt","exp","uid","email","url","key"].forEach(k=>{if(st[k]!==undefined)S[k]=st[k]});
  S.meta=S.meta||{};const first=!Object.keys(S.meta).length,got={in:0,out:0,ren:0};ui("Sincronizzo…");
  try{
    const rows=await req("/rest/v1/wrappo_sync?select=k,device&limit=20000")||[];
    const need=rows.filter(r=>!S.meta[r.k]||S.meta[r.k].u!==r.device).map(r=>r.k),rem={};
    for(let i=0;i<need.length;i+=40){
      const f="in.("+need.slice(i,i+40).map(k=>'"'+String(k).replace(/["\\]/g,"")+'"').join(",")+")";
      (await req("/rest/v1/wrappo_sync?select=k,v,device&k="+encodeURIComponent(f))||[]).forEach(r=>{rem[r.k]=r})}
    const keys=Object.keys(rem);
    if(keys.length){
      const loc=local(),ch={};let useCloud=null;
      const pick=()=>{if(useCloud===null)useCloud=confirm("Nel cloud ci sono già materiali, impostazioni e dati della proforma, arrivati da un altro dispositivo.\n\nOK = usa quelli del cloud anche qui (consigliato)\nAnnulla = tieni quelli di questo dispositivo e mandali al cloud\n\nI preventivi vengono sempre uniti: non se ne perde nessuno.");return useCloud};
      applying=true;
      try{
        keys.forEach(k=>{const r=rem[k],rv=r.v,lv=loc[k],lh=hv(lv),rh=hv(rv),m=S.meta[k];
          const done=h=>{S.meta[k]={u:r.device,h:h}};
          if(lh===rh){done(lh);return}
          const unchanged=m?lh===m.h:lv===undefined;
          if(k==="qc"||k.startsWith("pf:counter:")){
            if(k.startsWith("pf:counter:")&&k!=="pf:counter:"+pfPrefix()){done(rh);return}
            if(k==="qc"){Object.keys(rv||{}).forEach(y=>{Q.counter[y]=Math.max(Q.counter[y]||0,+rv[y]||0)});ch.Q=1}
            else{const v=Math.max(+lv||0,+rv||0);lsSet("counter",v);ch.pf=1}
            done(rh);return}
          if(k.startsWith("q:")){const id=k.slice(2),i=Q.items.findIndex(x=>x.id===id);
            const cloudWins=unchanged||(rv&&stamp(rv)>stamp(lv));
            if(!cloudWins){done(rh);return}
            if(rv===null){if(i>=0){Q.items.splice(i,1);got.in++;ch.Q=1}done("del");return}
            if(i>=0)Q.items[i]=clone(rv);else Q.items.push(clone(rv));got.in++;ch.Q=1;done(hv(rv));return}
          if(k==="pf:clients"){let v=Array.isArray(rv)?clone(rv):[];
            if(!unchanged&&Array.isArray(lv)){const cur=clone(lv);v.forEach(c=>{if(c&&c.cName&&!cur.some(x=>x.cName===c.cName))cur.push(c)});v=cur}
            lsSet("clients",v);ch.pf=1;done(unchanged?hv(v):rh);return}
          if(k==="D"||k==="pf:preset"){
            if(rv===null){done(rh);return}
            const take=unchanged&&!(first&&lv!==undefined)?true:(first?pick():false);
            if(!take){done(rh);return}
            if(k==="D"){D=normD(clone(rv));ch.D=1;done(hv(D))}
            else{const v=Object.assign({},clone(rv),{prefix:pfPrefix()});lsSet("preset",v);ch.pf=1;const c=Object.assign({},v);delete c.prefix;done(hv(c))}
            got.in++;return}
          done(rh)});
        if(ch.Q){Q.items.sort((a,b)=>(b.created||"").localeCompare(a.created||""));got.ren=fixDupNums()}
        if(ch.D)save();if(ch.Q||got.ren)saveQ();
      }finally{applying=false}
      refresh(ch);
    }else if(first){fixDupNums()}
    /* invio di ciò che è cambiato qui */
    const loc=local(),out=[],tok=S.dev+"."+Date.now().toString(36);
    Object.keys(loc).forEach(k=>{const h=hv(loc[k]),m=S.meta[k];if(!m||m.h!==h)out.push({k,v:loc[k],h})});
    Object.keys(S.meta).forEach(k=>{if(k.startsWith("q:")&&!(k in loc)&&S.meta[k].h!=="del")out.push({k,v:null,h:"del"})});
    let i=0;while(i<out.length){const part=[];let size=0;
      while(i<out.length&&(part.length===0||size<1500000)){const o=out[i++];size+=JSON.stringify(o.v).length;part.push(o)}
      const t=tok+"."+i.toString(36);
      await req("/rest/v1/wrappo_sync?on_conflict=owner,k",{method:"POST",headers:{Prefer:"resolution=merge-duplicates,return=minimal"},
        body:JSON.stringify(part.map(o=>({owner:S.uid,k:o.k,v:o.v,device:t,updated_at:new Date().toISOString()})))});
      part.forEach(o=>{S.meta[o.k]={u:t,h:o.h}});got.out+=part.length}
    S.last=new Date().toISOString();S.err="";
    if(got.in||got.ren)S.lastIn=got.in+" aggiornamenti arrivati"+(got.ren?", "+got.ren+" preventivi rinumerati (numero già usato)":"");
  }catch(e){S.err=String(e&&e.message||e);if(/fetch|network|Failed/i.test(S.err))S.err="nessuna connessione: riprovo più tardi"}
  finally{keep();busy=false;ui();if(again){again=false;soon()}}
  return got}

function refresh(ch){
  try{if(ch.D){buildMats();renderAnn();const p3=$("p3");if(p3&&!p3.classList.contains("hide")&&!p3.contains(document.activeElement))buildSettings()}
    if(ch.Q||ch.D)renderArchive();if(ch.D)calc()}catch(e){}}

/* ---- Impostazioni → Sincronizzazione ---- */
const dt=s=>{if(!s)return "mai";const d=new Date(s);return d.toLocaleDateString("it-IT",{day:"numeric",month:"short"})+" alle "+d.toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"})};
function ui(msg){const st=$("syStat");if(!st)return;
  if(!on()){st.textContent=S.err?"⚠ "+S.err:"Non collegato.";return}
  st.textContent=msg||(S.err?"⚠ "+S.err+" · ultima riuscita: "+dt(S.last):"Sincronizzato: "+dt(S.last)+(S.lastIn?" · "+S.lastIn:""))}
window.buildSyncSettings=function(){const c=document.createElement("div");c.className="card";c.id="syCard";
  const esc2=s=>String(s||"").replace(/[&<>"]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
  c.innerHTML="<h2>Sincronizzazione PC e link</h2><div class='mu' style='margin-bottom:10px'>Gli stessi preventivi, materiali, impostazioni e dati della proforma su WRAPPO per PC e sul link (anche dal telefono). Si aggiorna da sola dopo ogni modifica e ogni minuto. La chiave Packlink resta su ogni dispositivo.</div>"+
    (on()?"<div style='margin-bottom:8px'>Collegato come <b>"+esc2(S.email)+"</b></div><div id='syStat' class='mu' style='margin-bottom:10px'></div><div style='display:flex;gap:8px;flex-wrap:wrap'><button type='button' class='btn p' id='syNow'>Sincronizza ora</button><button type='button' class='btn' id='syOut'>Esci</button></div>"
    :"<div class='grid' style='grid-template-columns:1fr 1fr;gap:8px'><label>Email<input type='email' id='syEmail' autocomplete='username' value='"+esc2(S.email)+"'></label><label>Password<input type='password' id='syPass' autocomplete='current-password'></label></div>"+
     "<div style='display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px'><button type='button' class='btn p' id='syLogin'>Accedi e sincronizza</button><span id='syStat' class='mu'></span></div>"+
     "<details style='margin-top:10px'><summary class='mu'>Progetto cloud</summary><div class='grid' style='grid-template-columns:1fr 1fr;gap:8px;margin-top:6px'><label>Indirizzo<input type='text' id='syUrl' value='"+esc2(base())+"'></label><label>Chiave pubblica<input type='text' id='syKey' value='"+esc2(akey())+"'></label></div></details>");
  $("set").appendChild(c);ui();
  if(on()){$("syNow").onclick=()=>sync();
    $("syOut").onclick=()=>{if(!confirm("Scollegare questo dispositivo dal cloud?\n\nI dati restano qui e nel cloud; smette solo di sincronizzarsi."))return;S.rt="";S.at="";S.meta={};S.err="";keep();buildSettings()};return}
  $("syLogin").onclick=async()=>{const em=$("syEmail").value.trim(),pw=$("syPass").value;if(!em||!pw){ui();$("syStat").textContent="Scrivi email e password.";return}
    S.url=$("syUrl").value.trim()||DEFURL;S.key=$("syKey").value.trim()||DEFKEY;S.err="";$("syStat").textContent="Accesso…";
    try{await auth({email:em,password:pw},"password")}catch(e){$("syPass").value="";$("syStat").textContent="⚠ Accesso non riuscito: "+(/invalid/i.test(e.message)?"email o password sbagliate":e.message);return}
    $("syPass").value="";S.meta={};keep();
    if(window.autoBackup&&IS_PC)await autoBackup("prima-sincronizzazione");
    buildSettings();await sync();buildSettings()}};

window.wrappoSync=sync;window.syncState=()=>S; // per i test
if(on())setTimeout(sync,2500);
setInterval(()=>{if(on())sync()},60000);
const wake=()=>{if(on()&&document.visibilityState==="visible"&&(!S.last||Date.now()-new Date(S.last)>15000))sync()};
document.addEventListener("visibilitychange",wake);window.addEventListener("focus",wake);
})();
