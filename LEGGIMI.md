# WRAPPO: preventivatore e fatture proforma

Questo sito è **lo stesso programma di WRAPPO per PC**. Ha lo stesso codice e le stesse funzioni, e si apre da qualsiasi browser, anche dal telefono:
https://davideponta2004-hub.github.io/preventivatore-wrappo/

## Versione 4.0.0: un solo programma per PC e link
Schede: Preventivo, Proforma, Materiali, Archivio, Spedizioni, Listino online, Impostazioni.

Dal link puoi fare tutto quello che fai nel programma per PC:
- prezzo concorrenza online e prezzo a mano;
- quantità consigliate e scelta ecologica in carta e Overcoat;
- varianti di materiale e protezione;
- unioni con spedizione unica e ordine di lavoro;
- prezzi reali Packlink (con la tua chiave);
- indirizzi con CAP e comuni, lettura dei PDF;
- proforma a riquadri con QR, backup e "Importa e unisci".

**Differenze del link rispetto al PC:**
- I file si scaricano invece di aprire la finestra "Salva con nome".
- I backup automatici in Documenti\WRAPPO backup ci sono solo sul PC: dal link usa "Esporta backup".
- Le proforma hanno numeri **PROW-AA-N** invece di PRO-AA-N, così non si scontrano.
- In Archivio ci sono anche "Invia al PC" e "Scarica per proforma", per creare la proforma in WRAPPO per PC.
- I dati del Preset della proforma (nome, P.IVA, codice fiscale, banca, IBAN) **non** sono nel codice, perché il sito è pubblico. Si inseriscono una volta nella scheda Proforma, oppure con "Importa backup" del Preset esportato dal PC.

**Dalla 4.1.0 i dati sono sincronizzati** tra PC e link: Impostazioni → "Sincronizzazione PC e link", accesso con l'utente del progetto cloud (Supabase). Preventivi, materiali, impostazioni e dati della proforma si aggiornano da soli; la chiave Packlink resta su ogni dispositivo. Senza accesso i dati restano solo nel browser: per spostarli usa Impostazioni → Backup ("Importa e unisci" non cancella niente).

## Come si aggiorna
Il codice si modifica nel progetto di WRAPPO per PC (cartella `web\`). Poi:
- `aggiorna.ps1` installa il programma sul PC;
- `pubblica-sito.ps1` esegue i test del sito, controlla che non ci siano dati personali, copia qui i file e fa il push.

GitHub Pages pubblica da solo e su PC e telefono compare "Ricarica ora".

## Test
```
pip install playwright
playwright install chromium
python tests/test_sito.py
```
`test_sito.py` prova il programma come sito sulla porta 47830.
`test_app.py` prova il programma per PC sulla porta 47823 (con WRAPPO chiuso).

## Note
I valori predefiniti (prezzi dei materiali, tariffe dei corrieri, fasce di mercato, m² dei veicoli) sono **stime**, non listini veri.
