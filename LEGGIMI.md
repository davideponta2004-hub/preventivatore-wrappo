# Preventivatore WRAPPO

Programma privato per i preventivi di stampa digitale e wrapping (WRAPPO).
È fatto in HTML/CSS/JS puro, senza librerie né build, e funziona anche aperto da file:// e offline.
È pubblicato con GitHub Pages: ogni push su `main` aggiorna il sito, poi su PC e telefono compare "Ricarica ora".

## Versione 3.3.0: collegamento con l'app proforma
Le fatture proforma ora si creano nell'**app proforma** (WRAPPO per PC), non più qui.

- **Crea proforma** (Archivio e anteprima): apre `http://127.0.0.1:47824/ricevi` con i dati del preventivo nell'indirizzo, dopo `#`, quindi non vengono mandati a nessun server.
  Passano cliente, numero del preventivo, una voce per lavoro (la spedizione come voce separata) e la marca da bollo.
  WRAPPO deve essere aperto sul PC: mostra il preventivo arrivato e chiede conferma prima di creare la proforma, con il suo numero PRO-AA-N.
- **Scarica per proforma**: scarica gli stessi dati in un file `per-proforma-….json`. In WRAPPO va importato da Proforma → **Importa preventivo (file)**.
  Serve dal telefono, con WRAPPO chiuso o se il collegamento non si apre.
- I numeri **PF-anno-NNN** non vengono più creati. I preventivi che ne hanno già uno lo conservano: in Archivio c'è il pulsante **Vecchia proforma** per rivederla.
- Impostazioni → **Fatture proforma**:
  - "Indirizzo dell'app proforma", predefinito `http://127.0.0.1:47824/ricevi`;
  - i vecchi dati di pagamento, usati solo dalle vecchie PF.
- Dati: `D.pf.url` ha un valore predefinito e una migrazione automatica. I backup lo esportano e lo importano. I vecchi preventivi senza `lines` funzionano.

## Test
```
pip install playwright
playwright install chromium
python tests/test_app.py
```
Il test usa un server locale sulla porta 47830.

## Note
I valori predefiniti (prezzi dei materiali, tariffe dei corrieri, fasce di mercato, m² dei veicoli) sono **stime**, non listini veri: controllali in Impostazioni e in Materiali.
