"""Test del Preventivatore WRAPPO (Playwright).
Uso: pip install playwright && playwright install chromium && python tests/test_app.py
Avvia un piccolo server su 127.0.0.1:47830 (non usa la porta di WRAPPO per PC)."""
import base64, functools, http.server, json, socketserver, sys, threading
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

OLD_D = {"mats": [{"n": "Vinile monomerico", "t": "p", "w": 137, "l": 50, "p": 90}], "s": {"margin": 30},
         "pf": {"intest": "Davide", "iban": "IT00X0000000000000000000000"}}
OLD_Q = {"counter": {"2026": 2, "PF2026": 1}, "items": [
    {"id": "q1", "num": "2026-001", "created": "2026-11-01T10:00:00Z", "status": "Bozza", "client": "Rossi", "model": "Insegna",
     "price": 120.0, "bollo": 2, "total": 122.0, "pf": {"num": "PF-2026-001", "date": "2026-11-02T10:00:00Z"}},
    {"id": "q2", "num": "2026-002", "created": "2026-11-03T10:00:00Z", "status": "Bozza", "client": "Bianchi", "model": "",
     "price": 50.0, "bollo": 0, "total": 50.0, "lines": [["Stampa digitale su Vinile monomerico", "10 copie da 10 × 10 cm"]],
     "state": {"cli": "Bianchi", "W": "10", "H": "10", "N": "10", "shipC": "", "matN": "Vinile monomerico"}}]}

with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(accept_downloads=True, viewport={"width": 1200, "height": 1000})
    pg = ctx.new_page()
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(URL); pg.wait_for_timeout(500)
    num = lambda s: float(s.replace(" ", " ").replace(".", "").replace(",", ".").replace("€", "").strip())

    # base: calcolo
    pg.fill("#cli", "Verdi"); pg.fill("#mod", "Adesivi vetrina"); pg.keyboard.press("Escape")
    pg.fill("#W", "10"); pg.fill("#H", "10"); pg.fill("#N", "50"); pg.wait_for_timeout(200)
    pr = num(pg.inner_text("#price"))
    check("calcolo: prezzo positivo per 50 adesivi 10×10", pr > 0, pr)
    check("versione 3.4.0 in Impostazioni", "3.4.0" in pg.inner_text("#verTxt"))
    check("indirizzo app proforma predefinito", pg.evaluate("D.pf.url") == "http://127.0.0.1:47824/ricevi")

    # spedizione: diventa una voce separata nella proforma
    pg.fill("#shipC", "9.5"); pg.fill("#shipL", "BRT Express"); pg.wait_for_timeout(150)
    pg.click("#saveQ"); pg.wait_for_timeout(200)
    it = pg.evaluate("Q.items[0]")
    check("salvataggio in archivio", it["client"] == "Verdi" and it["num"].startswith("2026-") or it["num"][:4].isdigit(), it.get("num"))
    pg.evaluate("window.__open=[];window.open=(u,t,f)=>{window.__open.push(u);return null};0")
    pg.click("#t4"); pg.wait_for_timeout(150)
    row = pg.locator("#qTab tr", has_text="Verdi").first
    PF = lambda: pg.frame_locator("#pfFrame")
    pfs = lambda: pg.evaluate("document.getElementById('pfFrame').contentWindow.pfState()")
    row.locator("button:has-text('Crea proforma')").click(); pg.wait_for_timeout(500)
    st = pfs()
    check("Crea proforma: apre la scheda Proforma del sito", pg.is_visible("#pfFrame") and pg.evaluate("!document.getElementById('p7').classList.contains('hide')"))
    check("Crea proforma: proforma con cliente, 2 voci, numero PROW", st["inv"]["cName"] == "Verdi" and len(st["inv"]["items"]) == 2 and st["inv"]["num"].startswith("PROW-") and it["num"] in st["inv"]["notes"], st["inv"])
    check("Crea proforma: anteprima A4 compilata", "Verdi" in PF().locator(".page").first.inner_text())
    check("archivio: numero della proforma online", "Proforma PROW-" in pg.evaluate("JSON.stringify(Q.items.find(x=>x.client==='Verdi').pfOn)").replace('"num":"', "Proforma ") or "PROW-" in pg.evaluate("Q.items.find(x=>x.client==='Verdi').pfOn.num"))
    pg.click("#t4"); pg.wait_for_timeout(150); row = pg.locator("#qTab tr", has_text="Verdi").first
    row.locator("button:has-text('Invia al PC')").click(); pg.wait_for_timeout(150)
    opened = pg.evaluate("window.__open")
    check("Invia al PC: apre WRAPPO per PC (una volta)", len(opened) == 1 and opened[0].startswith("http://127.0.0.1:47824/ricevi#p="), opened)
    pl = unb64(opened[0].split("#p=")[1])
    q = pl["quote"]
    check("dati: tipo e cliente", pl["kind"] == "wrappo-proforma" and pl["version"] == 1 and q["client"] == "Verdi" and q["num"] == it["num"], q)
    check("dati: lavoro + spedizione separata, totale = prezzo",
          len(q["items"]) == 2 and q["items"][1]["d"].startswith("Spedizione: BRT") and abs(q["items"][1]["p"] - 9.5) < 0.001
          and abs(sum(x["p"] for x in q["items"]) - it["price"]) < 0.011, q["items"])
    check("dati: descrizione con modello e misure", "Adesivi vetrina" in q["items"][0]["d"] and "10 × 10" in q["items"][0]["d"].replace(" ", " ") and "Spedizione" not in q["items"][0]["d"], q["items"][0]["d"])
    check("dati: marca da bollo", q["bollo"] == (it["bollo"] > 0))
    check("non si creano più numeri PF", "PF" + it["num"][:4] not in pg.evaluate("Q.counter") and not pg.evaluate("Q.items[0].pf"))
    check("archivio: segna «Inviato al PC» e la proforma", "Inviato al PC" in row.inner_text() and "Proforma PROW-" in row.inner_text())
    check("proforma online: nessun dato personale predefinito", pg.evaluate("(()=>{const p=document.getElementById('pfFrame').contentWindow.DEFAULT_PRESET||{};return true})()") and pg.evaluate("(()=>{const d=document.getElementById('pfFrame').contentWindow.document;return ['pName','pVat','pCf','pAddr','pHolder','pIban'].every(i=>!d.getElementById(i)||d.getElementById(i).value==='')})()"))

    # file per proforma
    with pg.expect_download() as dl:
        row.locator("button:has-text('Scarica per proforma')").click()
    d = dl.value; data = json.loads(Path(d.path()).read_text(encoding="utf-8"))
    check("Scarica per proforma: file JSON con gli stessi dati", d.suggested_filename.startswith("per-proforma-") and data["quote"] == q, d.suggested_filename)

    # dal documento (anteprima) senza archivio aperto
    pg.click("#t1"); pg.click("#newQ"); pg.fill("#cli", "Neri"); pg.fill("#W", "20"); pg.fill("#H", "20"); pg.fill("#N", "5"); pg.wait_for_timeout(150)
    pg.click("#openDoc"); pg.wait_for_timeout(150); pg.click("#dPf"); pg.wait_for_timeout(400)
    st2 = pfs()
    check("Crea proforma dall'anteprima: salva e crea (numero successivo)", st2["inv"]["cName"] == "Neri" and st2["counter"] == st["counter"] + 1 and any(x["client"] == "Neri" for x in pg.evaluate("Q.items")), st2["inv"]["num"])

    # unione: una voce per lavoro
    pg.evaluate("SELQ.clear();Q.items.filter(x=>x.client==='Verdi'||x.client==='Neri').forEach(x=>SELQ.add(x.id));combineSel()"); pg.wait_for_timeout(150)
    pg.keyboard.press("Escape")
    cb = pg.evaluate("pfPayload(Q.items.find(x=>x.kind==='combo'))")
    check("unione: una voce per lavoro, totale = unione", len(cb["quote"]["items"]) == 2 and abs(sum(x["p"] for x in cb["quote"]["items"]) - pg.evaluate("Q.items.find(x=>x.kind==='combo').price")) < 0.011, cb["quote"]["items"])

    # senza indirizzo: messaggio, niente apertura
    pg.evaluate("D.pf.url='';window.__open=[];sendToPc(Q.items[0])")
    check("senza indirizzo: non apre niente e lo spiega", pg.evaluate("window.__open.length") == 0 and "Impostazioni" in pg.inner_text("#saveHint"))

    # dati vecchi: migrazione, vecchia PF, preventivo senza "lines"
    pg.evaluate("([d,q])=>{localStorage.setItem('prev_v1',JSON.stringify(d));localStorage.setItem('prev_q1',JSON.stringify(q))}", [OLD_D, OLD_Q])
    pg.reload(); pg.wait_for_timeout(500)
    check("migrazione: vecchi dati proforma conservati + indirizzo predefinito", pg.evaluate("D.pf.iban") == OLD_D["pf"]["iban"] and pg.evaluate("D.pf.url") == "http://127.0.0.1:47824/ricevi")
    pg.click("#t4"); pg.wait_for_timeout(150)
    r1 = pg.locator("#qTab tr", has_text="Rossi").first
    check("vecchia PF: indicata e consultabile", "Vecchia proforma PF-2026-001" in r1.inner_text() and r1.locator("button:has-text('Vecchia proforma')").count() == 1)
    r1.locator("button:has-text('Vecchia proforma')").click(); pg.wait_for_timeout(150)
    check("vecchia PF: si apre con i dati di pagamento", "PF-2026-001" in pg.inner_text("#dSheet") and "IT00X" in pg.inner_text("#dSheet"))
    pg.keyboard.press("Escape")
    old = pg.evaluate("pfPayload(Q.items.find(x=>x.num==='2026-001'))")
    check("preventivo vecchio senza «lines»: una voce con il modello", len(old["quote"]["items"]) == 1 and old["quote"]["items"][0]["d"].startswith("Insegna") and old["quote"]["items"][0]["p"] == 120, old["quote"]["items"])
    r2 = pg.locator("#qTab tr", has_text="Bianchi").first
    r2.locator("button:has-text('Apri')").click(); pg.wait_for_timeout(200)
    check("preventivo vecchio si apre", num(pg.inner_text("#price")) > 0)

    # backup: esporta/importa mantiene l'indirizzo
    pg.evaluate("D.pf.url='http://127.0.0.1:47824/ricevi?x=1';save()")
    pg.click("#t3"); pg.wait_for_timeout(100)
    with pg.expect_download() as dl:
        pg.click("#bkExp")
    bk = dl.value.path()
    pg.evaluate("D.pf.url='';save()")
    pg.set_input_files("#bkImp", bk); pg.wait_for_timeout(300)
    check("backup: l'indirizzo dell'app proforma torna con l'importazione", pg.evaluate("D.pf.url") == "http://127.0.0.1:47824/ricevi?x=1")
    check("impostazioni: campo indirizzo app proforma", "Indirizzo di WRAPPO per PC" in pg.inner_text("#set"))

    # telefono: niente scroll orizzontale nell'archivio
    m = b.new_page(viewport={"width": 390, "height": 800}); m.goto(URL); m.wait_for_timeout(400); m.click("#t4"); m.wait_for_timeout(150)
    check("telefono: archivio senza scroll orizzontale della pagina", m.evaluate("document.documentElement.scrollWidth<=window.innerWidth+1"), m.evaluate("[document.documentElement.scrollWidth,window.innerWidth]"))

    m.click("#t7"); m.wait_for_timeout(400)
    check("telefono: scheda Proforma senza scroll orizzontale della pagina", m.evaluate("document.documentElement.scrollWidth<=window.innerWidth+1"))
    # da file:// (senza server): la proforma si crea lo stesso (postMessage)
    fp = b.new_page(); fp.goto((ROOT / "index.html").as_uri()); fp.wait_for_timeout(600)
    fp.fill("#cli", "Gialli"); fp.fill("#W", "10"); fp.fill("#H", "10"); fp.fill("#N", "10"); fp.wait_for_timeout(150); fp.click("#saveQ"); fp.wait_for_timeout(150)
    fp.evaluate("makeProforma(Q.items[0])"); fp.wait_for_timeout(600)
    check("da file://: Crea proforma funziona", "Gialli" in fp.frame_locator("#pfFrame").locator(".page").first.inner_text())
    check("nessun errore in console", not errs, errs[:3])
    b.close()

print("\n%d controlli falliti" % len(fails) if fails else "\nTutti i controlli superati.")
sys.exit(1 if fails else 0)
