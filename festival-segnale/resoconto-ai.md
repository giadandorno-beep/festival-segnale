# Resoconto uso dell'AI — Segnale

## Sessione 1 — Migrazione a Foglio Google (CSV + Papa Parse) e notizie da Torino

- **Obiettivo:** collegare il Programma a un Foglio Google pubblicato in CSV tramite Papa Parse e aggiungere la sezione facoltativa *Notizie da Torino* nella Home.
- **Passi svolti:**
  1. Conversione di `dati/eventi.json` (6 eventi) e `dati/sedi.json` (3 sedi) in `dati/eventi.csv` e `dati/sedi.csv` con intestazioni nella prima riga.
  2. Importazione dei dati nel Foglio Google *Segnale — dati*, pubblicazione sul web delle schede `eventi` e `sedi` in formato CSV e aggiornamento di `programma.html` e `programma.js` con Papa Parse da CDN.
  3. Risoluzione dell'errore iniziale (`ReferenceError: Papa is not defined`) verificando il caricamento dello script Papa Parse prima di `programma.js`.
  4. Configurazione della scheda `notizie` nel Foglio Google tramite `IMPORTFEED` e `CHOOSECOLS` sul feed RSS di ANSA Piemonte, pubblicazione in CSV e inserimento della sezione *Notizie da Torino* in `index.html`.
  5. Aggiornamento di `dati/SCHEMA.md` per documentare la nuova struttura basata sui fogli CSV pubblicati.
- **Verifica e prossimi passi:** controllo visivo in locale, esecuzione delle prove di verifica (cambio nome sede, `sede_id` inesistente, assenza eventi ed errori di rete sui CSV), push sulla repository GitHub e verifica finale sul sito pubblicato su GitHub Pages.