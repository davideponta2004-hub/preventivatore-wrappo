"""Test del programma usato come SITO (link GitHub Pages): stesso codice di WRAPPO per PC.
Uso: python tests/test_sito.py   (porta 47830: si può lanciare anche con WRAPPO aperto)."""
import base64, functools, http.server, json, re, socketserver, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PORT = 47830
class _Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
socketserver.ThreadingTCPServer.daemon_threads = True
socketserver.ThreadingTCPServer.allow_reuse_address = True
try:
    _srv = socketserver.ThreadingTCPServer(("127.0.0.1", PORT), functools.partial(_Quiet, directory=str(ROOT)))
except OSError:
    sys.exit("Porta %d occupata." % PORT)
threading.Thread(target=_srv.serve_forever, daemon=True).start()
URL = "http://127.0.0.1:%d/index.html" % PORT
fails, errs = [], []

def check(name, cond, info=""):
    print(("OK   " if cond else "FAIL ") + name + ((" -> " + str(info)) if (info and not cond) else ""))
    if not cond: fails.append(name)

def unb64(h):
    h = h.replace("-", "+").replace("_", "/"); h += "=" * (-len(h) % 4)
    return json.loads(base64.b64decode(h).decode("utf-8"))

# dati come li lasciava il sito 3.4 (listino online personalizzato, proforma online in pfOn, vecchia PF)
OLD_D = {"mats": [{"n": "Vinile monomerico", "t": "p", "w": 137, "l": 50, "p": 90}, {"n": "Laminato lucido", "t": "l", "w": 137, "l": 50, "p": 110}],
         "s": {"margin": 30}, "pf": {"iban": "IT60X0542811101000000123456", "url": "http://127.0.0.1:47824/ricevi"},
         "lst": {"rev": 1, "minMk": 25, "tgtMk": 40, "area": 3, "items": [{"n": "Vinile monomerico stampato", "k": ["monomeric"], "wl": 0, "cut": 0, "mn": 6, "mx": 20, "src": "x", "mat": "Vinile monomerico"}]}}
OLD_Q = {"counter": {"2026": 2}, "items": [
    {"id": "q1", "num": "2026-001", "created": "2026-12-01T10:00:00Z", "status": "Bozza", "client": "Rossi", "model": "Insegna", "price": 120.0, "bollo": 2, "total": 122.0,
     "pfOn": {"num": "PROW-26-3", "date": "2026-12-03T10:00:00Z"}},
    {"id": "q2", "num": "2026-002", "created": "2026-11-03T10:00:00Z", "status": "Bozza", "client": "Bianchi", "model": "", "price": 50.0, "bollo": 0, "total": 50.0,
     "pf": {"num": "PF-2026-001", "date": "2026-11-04T10:00:00Z"}, "lines": [["Stampa digitale su Vinile monomerico", "10 copie da 10 × 10 cm"]],
     "state": {"cli": "Bianchi", "W": "10", "H": "10", "N": "10", "matN": "Vinile monomerico"}}]}

# cloud finto (stesse chiamate di Supabase: /auth/v1/token e /rest/v1/wrappo_sync)
FAKE = "https://cloud-finto.test"
CLOUD = {}
import datetime; Y = str(datetime.date.today().year)
def fake_cloud(route, request):
    from urllib.parse import urlparse, parse_qs
    u, m = request.url, request.method
    hdr = {"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Content-Type": "application/json"}
    if m == "OPTIONS": return route.fulfill(status=204, headers=hdr)
    if "/auth/v1/token" in u:
        bd = json.loads(request.post_data or "{}")
        if "grant_type=password" in u and not (bd.get("email") == "prova@esempio.it" and bd.get("password") == "segreta-123"):
            return route.fulfill(status=400, headers=hdr, body=json.dumps({"error_description": "Invalid login credentials"}))
        return route.fulfill(status=200, headers=hdr, body=json.dumps({"access_token": "AT", "refresh_token": "RT", "expires_in": 3600, "user": {"id": "u1", "email": "prova@esempio.it"}}))
    if request.headers.get("authorization") != "Bearer AT": return route.fulfill(status=401, headers=hdr, body="{}")
    qs = parse_qs(urlparse(u).query)
    if m == "GET":
        rows = list(CLOUD.values())
        if "k" in qs:
            want = re.findall(r'"([^"]*)"', qs["k"][0]); rows = [r for r in rows if r["k"] in want]
        cols = qs["select"][0].split(",")
        return route.fulfill(status=200, headers=hdr, body=json.dumps([{c: r.get(c) for c in cols} for r in rows]))
    for r in json.loads(request.post_data): CLOUD[r["k"]] = r
    return route.fulfill(status=201, headers=hdr, body="")

with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(accept_downloads=True, viewport={"width": 1250, "height": 1000})
    ctx.add_init_script("window.UI_ALL=true"); pg = ctx.new_page()
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" and "packlink" not in m.text.lower() and "401" not in m.text else None)
    pg.goto(URL); pg.wait_for_timeout(800)
    num = lambda s: float(s.replace(" ", " ").replace(".", "").replace(",", ".").replace("€", "").strip())
    pg.click("#t3"); pg.wait_for_timeout(150)
    check("sito: versione 4.5.2", "4.5.2" in pg.inner_text("#verTxt"))
    check("sito: è riconosciuto come sito (non PC)", pg.evaluate("IS_PC") is False)
    check("sito: impostazione collegamento con WRAPPO per PC", "Collegamento con WRAPPO per PC" in pg.inner_text("#set"))
    tabs = pg.inner_text(".seg")
    check("sito: tutte le schede del PC + Listino online", all(t in tabs for t in ["Preventivo", "Proforma", "Materiali", "Archivio", "Spedizioni", "Listino online", "Impostazioni"]), tabs)

    # Listino online
    pg.click("#t7"); pg.wait_for_timeout(1200)
    rows = pg.locator("#lstT tr").count()
    prices = [c for c in pg.locator("#lstT tr td:nth-child(10)").all_inner_texts() if "€" in c]
    check("Listino online: tabella con prezzi calcolati", rows > 5 and len(prices) >= 2, (rows, prices[:3]))
    pg.click("#t1"); pg.wait_for_timeout(200)
    check("Listino online: il preventivo aperto resta com'era", pg.input_value("#W") != "100" or pg.input_value("#N") != "1")

    # preventivo + archivio
    pg.click("#newQ"); pg.fill("#cli", "Verdi"); pg.fill("#mod", "Adesivi vetrina"); pg.keyboard.press("Escape")
    pg.fill("#W", "10"); pg.fill("#H", "10"); pg.fill("#N", "50"); pg.fill("#shipC", "9.5"); pg.wait_for_timeout(300)
    check("preventivo: prezzo calcolato", num(pg.inner_text("#price")) > 0)
    pg.click("#saveQ"); pg.wait_for_timeout(300)
    pg.evaluate("window.__open=[];window.open=(u,t,f)=>{window.__open.push(u);return null};0")
    pg.click("#t4"); pg.wait_for_timeout(200)
    row = pg.locator("#qTab tr", has_text="Verdi").first
    check("archivio sito: pulsanti Invia al PC e Scarica per proforma", row.locator("button:has-text('Invia al PC')").count() == 1 and row.locator("button:has-text('Scarica per proforma')").count() == 1)
    row.locator("button:has-text('Invia al PC')").click(); pg.wait_for_timeout(200)
    op = pg.evaluate("window.__open")
    pl = unb64(op[0].split("#p=")[1]) if op else {}
    check("Invia al PC: apre WRAPPO per PC con i dati", len(op) == 1 and op[0].startswith("http://127.0.0.1:47824/ricevi#p=") and pl["quote"]["client"] == "Verdi"
          and abs(sum(x["p"] for x in pl["quote"]["items"]) - pg.evaluate("Q.items.find(x=>x.client==='Verdi').price")) < 0.011, op[:1])
    with pg.expect_download() as dl:
        row.locator("button:has-text('Scarica per proforma')").click()
    data = json.loads(Path(dl.value.path()).read_text(encoding="utf-8"))
    check("Scarica per proforma: file per WRAPPO per PC", data["kind"] == "wrappo-proforma" and data["quote"]["client"] == "Verdi")

    # proforma (come nel PC, con riquadri) e numerazione PROW
    pg.click("#t4"); pg.wait_for_timeout(150)
    pg.locator("#qTab tr", has_text="Verdi").first.locator("button:has-text('Crea proforma')").click(); pg.wait_for_timeout(700)
    pf = pg.frame_locator("#pfFrame")
    st = pg.evaluate("document.getElementById('pfFrame').contentWindow.pfState()")
    check("Crea proforma sul sito: numero PROW e riquadri prodotto", st["inv"]["num"].startswith("PROW-") and pf.locator("#vTiles .ptile").count() >= 1, st["inv"]["num"])
    empty = pg.evaluate("(()=>{const d=document.getElementById('pfFrame').contentWindow.document;return ['pName','pAddr','pVat','pCf','pBank','pHolder'].map(i=>d.getElementById(i)&&d.getElementById(i).value)})()")
    check("proforma sul sito: nessun dato personale predefinito", all(v == "" for v in empty), empty)

    # Packlink dal browser (senza programma): chiave finta → risposta 401 letta e spiegata
    pg.click("#t3"); pg.wait_for_timeout(150); pg.fill("#plKey", "chiave-finta-di-prova"); pg.click("#plTest"); pg.wait_for_timeout(6000)
    hint = pg.inner_text("#plHint")
    check("Packlink dal sito: chiama Packlink direttamente (401 con chiave finta)", "401" in hint or "non valida" in hint, hint)
    pg.evaluate("localStorage.removeItem('packlink_key');0")

    # cache offline: tutti i file del service worker esistono
    sw = (ROOT / "sw.js").read_text(encoding="utf-8")
    files = json.loads(re.search(r"FILES=(\[.*?\])", sw).group(1))
    missing = [f for f in files if f != "./" and not (ROOT / f).exists()]
    check("offline: tutti i file della cache esistono", not missing and "lst.js" in files and "proforma.html" in files, missing)
    check("aggiornamenti: versione uguale in ship.js e sw.js", re.search(r'APP_VERSION="([^"]+)"', sw).group(1) == re.search(r'APP_VERSION="([^"]+)"', (ROOT / "ship.js").read_text(encoding="utf-8")).group(1))

    # dati del sito 3.4: migrazione
    pg.evaluate("([d,q])=>{localStorage.setItem('prev_v1',JSON.stringify(d));localStorage.setItem('prev_q1',JSON.stringify(q))}", [OLD_D, OLD_Q])
    pg.reload(); pg.wait_for_timeout(800)
    mig = pg.evaluate("({lst:D.lst.minMk+'/'+D.lst.tgtMk+'/'+D.lst.area,mat:D.lst.items[0].mat,n:D.lst.items.length,url:D.pf.url,pf:Q.items[0].pf&&Q.items[0].pf.num,pfOn:Q.items[0].pfOn||null,comp:!!(D.comp&&D.comp.cats)})")
    check("migrazione 3.4: listino online e indirizzo PC conservati", mig["lst"] == "25/40/3" and mig["mat"] == "Vinile monomerico" and mig["n"] > 1 and mig["url"].endswith("/ricevi") and mig["comp"], mig)
    check("migrazione 3.4: proforma online → stessa proforma riaperta", mig["pf"] == "PROW-26-3" and mig["pfOn"] is None, mig)
    pg.click("#t4"); pg.wait_for_timeout(200)
    r2 = pg.locator("#qTab tr", has_text="Bianchi").first
    check("migrazione 3.4: vecchio preventivo si apre", r2.count() == 1)
    r2.locator("button:has-text('Apri')").click(); pg.wait_for_timeout(300)
    check("migrazione 3.4: prezzo del vecchio preventivo", num(pg.inner_text("#price")) > 0)

    # telefono
    m = b.new_page(viewport={"width": 390, "height": 800}); m.goto(URL); m.wait_for_timeout(600)
    for t in ["t1", "t6", "t4", "t5", "t7", "t3"]:
        m.click("#" + t); m.wait_for_timeout(300)
        if not m.evaluate("document.documentElement.scrollWidth<=window.innerWidth+1"):
            check("telefono: niente scroll orizzontale in " + t, False, m.evaluate("[document.documentElement.scrollWidth,innerWidth]"))
    check("telefono: schede controllate", True)

    # aperto da file:// (senza server): Crea proforma funziona con postMessage
    fp = b.new_page(); fp.on("pageerror", lambda e: errs.append("file:// " + str(e)))
    fp.goto((ROOT / "index.html").as_uri()); fp.wait_for_timeout(1000)
    fp.fill("#cli", "Gialli"); fp.fill("#W", "10"); fp.fill("#H", "10"); fp.fill("#N", "10"); fp.wait_for_timeout(300); fp.click("#saveQ"); fp.wait_for_timeout(300)
    fp.evaluate("makeProforma(Q.items[0])")
    try: fp.wait_for_function("Q.items[0].pf&&Q.items[0].pf.num", timeout=15000)  # PC carico: la proforma può metterci più di un secondo
    except Exception: pass
    fp.wait_for_timeout(500)
    check("da file://: Crea proforma funziona", "Gialli" in fp.frame_locator("#pfFrame").locator("#vClient").inner_text())
    check("da file://: numero della proforma salvato nel preventivo", (fp.evaluate("Q.items[0].pf&&Q.items[0].pf.num") or "").startswith("PROW-"))

    # sincronizzazione PC ↔ link con un cloud FINTO (nessun dato va su internet)
    def sctx(name):
        c = b.new_context(viewport={"width": 1250, "height": 1000}); c.route(FAKE + "/**", fake_cloud)
        s = c.new_page(); s.on("pageerror", lambda e: errs.append(name + " " + str(e))); s.goto(URL); s.wait_for_timeout(900); return c, s
    def mkq(s, cli):
        s.fill("#cli", cli); s.fill("#W", "10"); s.fill("#H", "10"); s.fill("#N", "20"); s.wait_for_timeout(300); s.click("#saveQ"); s.wait_for_timeout(200)
    def login(s, pw):
        s.click("#t3"); s.wait_for_timeout(200); s.click("#syCard summary"); s.fill("#syUrl", FAKE)
        s.fill("#syEmail", "prova@esempio.it"); s.fill("#syPass", pw); s.click("#syLogin"); s.wait_for_timeout(2000)
    ca, A = sctx("A"); mkq(A, "Alfa")
    A.evaluate("D.mats[0].p=123.45;save();lsSet('preset',Object.assign(lsGet('preset')||{},{name:'Ditta Sync',prefix:'PRO'}));lsSet('counter',7);0")
    login(A, "sbagliata")
    check("sync: password sbagliata → messaggio, niente inviato", "sbagliate" in A.inner_text("#syStat") and not CLOUD, A.inner_text("#syStat"))
    login(A, "segreta-123")
    ks = sorted(CLOUD)
    check("sync: primo dispositivo invia tutto", "D" in ks and "qc" in ks and "pf:preset" in ks and "pf:counter:PRO" in ks and any(CLOUD[k]["v"] and CLOUD[k]["v"].get("client") == "Alfa" for k in ks if k.startswith("q:")), ks)
    check("sync: prefisso proforma non inviato", "prefix" not in CLOUD["pf:preset"]["v"])
    check("sync: password mai salvata", "segreta-123" not in A.evaluate("JSON.stringify(localStorage)"))
    check("sync: stato collegato", "Sincronizzato" in A.inner_text("#syStat") and "prova@esempio.it" in A.inner_text("#syCard"), A.inner_text("#syCard"))
    cb, B = sctx("B"); mkq(B, "Beta")
    dlg = []; B.on("dialog", lambda d: (dlg.append(d.message), d.accept()))
    login(B, "segreta-123")
    bs = B.evaluate("({p:D.mats[0].p,q:Q.items.map(x=>x.client+'='+x.num+'|'+(x.note||'')).sort(),pre:lsGet('preset'),fr:document.getElementById('pfFrame').contentWindow.document.getElementById('pName').value})")
    check("sync: secondo dispositivo chiede se usare i dati del cloud", len(dlg) == 1 and "cloud" in dlg[0], dlg)
    check("sync: materiali e impostazioni arrivati", bs["p"] == 123.45, bs["p"])
    check("sync: preventivi uniti, numero doppio rinumerato", len(bs["q"]) == 2 and bs["q"][0].startswith("Alfa=" + Y + "-001") and bs["q"][1].startswith("Beta=" + Y + "-002") and "era n. " + Y + "-001" in bs["q"][1], bs["q"])
    check("sync: preset proforma arrivato, prefisso del sito tenuto", bs["pre"]["name"] == "Ditta Sync" and bs["pre"]["prefix"] == "PROW" and bs["fr"] == "Ditta Sync", (bs["pre"].get("name"), bs["pre"].get("prefix"), bs["fr"]))
    A.evaluate("wrappoSync()")
    check("sync: il preventivo dell'altro dispositivo arriva", A.evaluate("Q.items.some(x=>x.client==='Beta'&&x.num==='2026-002')&&Q.counter[2026]===2"))
    A.evaluate("Q.items.splice(Q.items.findIndex(x=>x.client==='Alfa'),1);saveQ();0"); A.evaluate("wrappoSync()"); B.evaluate("wrappoSync()")
    check("sync: preventivo eliminato sparisce anche sull'altro", B.evaluate("Q.items.map(x=>x.client)") == ["Beta"], B.evaluate("Q.items.map(x=>x.client)"))
    B.evaluate("Q.items[0].client='Beta modificato';Q.items[0].updated=new Date().toISOString();saveQ();0"); B.wait_for_timeout(3800)
    A.evaluate("wrappoSync()")
    check("sync: modifica inviata da sola dopo il salvataggio", A.evaluate("Q.items[0].client") == "Beta modificato", A.evaluate("Q.items[0].client"))
    check("sync: contatore proforma separato per prefisso", "pf:counter:PRO" in CLOUD and B.evaluate("lsGet('counter')") != 7)
    B.click("#t3"); B.wait_for_timeout(200); B.click("#syOut"); B.wait_for_timeout(300)
    check("sync: Esci scollega il dispositivo", B.evaluate("!syncState().rt") and B.locator("#syLogin").count() == 1)
    ca.close(); cb.close()

    check("nessun errore in console", not errs, errs[:3])
    b.close()

print("\n%d controlli falliti" % len(fails) if fails else "\nTutti i controlli superati.")
sys.exit(1 if fails else 0)
