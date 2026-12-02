<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Segnale — Festival di design</title>
  <link rel="stylesheet"
    href="https://fonts.googleapis.com/css2?family=Lora:wght@400;700&amp;display=swap">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip-link" href="#contenuto">Vai al contenuto</a>
  <header class="site-header">
    <div class="container">
      <a class="brand" href="index.html">Segnale<span>Festival di design</span></a>
      <nav>
        <a href="index.html">Home</a>
        <a href="programma.html">Programma</a>
        <a href="info.html">Info e luoghi</a>
      </nav>
    </div>
  </header>

  <main id="contenuto" class="container">
    <section class="intro">
      <p class="eyebrow">12–13 giugno · Torino · Festival immaginario</p>
      <h1 id="titolo-home">Il design lascia un segnale.</h1>
      <p class="lead">Due giorni per incontrare persone, esplorare materiali e guardare la città con occhi nuovi.</p>
      <p class="reading-text">Segnale è un festival immaginario dedicato al design e alla comunicazione visiva. Incontri, laboratori e mostre mettono in dialogo idee, oggetti e spazi. Non servono conoscenze specialistiche: basta la curiosità.</p>
      <a class="button-link" href="programma.html">Esplora il programma</a>
    </section>

    <section class="content-section">
      <p class="eyebrow">Idee da incontrare</p>
      <h2 id="titolo-festival">Sei appuntamenti, tre luoghi.</h2>
      <p class="reading-text">Il venerdì esploriamo lettere, materiali e immagini. Il sabato lavoriamo su oggetti, mappe e progetti condivisi. Nel Programma trovi orari, sedi e descrizioni.</p>
      <img class="festival-image" src="assets/festival.svg" alt="Composizione geometrica di cerchi e rettangoli nei colori del festival" width="1200" height="600">
    </section>

    <section class="content-section">
      <h2 id="titolo-luoghi">I luoghi</h2>
      <ul class="venues">
        <li><strong>Officina Nord — Sede centrale:</strong> incontri e progetti condivisi.</li>
        <li><strong>Spazio Forma — Sede al Valentino:</strong> laboratori e sperimentazioni.</li>
        <li><strong>Cortile Comune — Sede di Mirafiori:</strong> mostre e percorsi.</li>
      </ul>
      <p><a href="info.html">Scopri le sedi e come arrivare</a></p>
      <p class="reading-text">Festival ed eventi sono immaginari. I nomi degli spazi sono di fantasia; le sedi del Politecnico sono riferimenti geografici per questo progetto didattico. Non si tratta di un evento reale.</p>
    </section>

    <section class="content-section" id="notizie-torino">
      <p class="eyebrow">Dal territorio</p>
      <h2 id="titolo-notizie">Notizie da Torino</h2>
      <p id="messaggio-notizie">Caricamento delle notizie…</p>
      <ul id="elenco-notizie" class="venues"></ul>
      <p class="reading-text" id="fonte-notizie">Notizie dal feed RSS di ANSA Piemonte. I contenuti appartengono ad ANSA.</p>
    </section>
  </main>

  <footer class="site-footer"><div class="container"><p>Segnale · Progetto didattico · Festival immaginario</p></div></footer>

  <script src="https://cdn.jsdelivr.net/npm/papaparse@5.4.1/papaparse.min.js"></script>
  <script>
    const URL_NOTIZIE = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQhhfax1fw1hyMURPdRsgb1u7XpSj6pb5hHV58fQ0w3RV-apzyVXgBZGzxbblz2ZB2VRSTETTZs2j7A/pub?gid=398493319&single=true&output=csv';

    const elencoNotizie = document.getElementById('elenco-notizie');
    const messaggioNotizie = document.getElementById('messaggio-notizie');

    function formattaDataItaliana(valoreData) {
      if (!valoreData) return '';
      const data = new Date(valoreData);
      if (Number.isNaN(data.getTime())) return String(valoreData).trim();
      return data.toLocaleDateString('it-IT', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    }

    async function caricaNotizie() {
      try {
        const risposta = await fetch(URL_NOTIZIE);
        if (!risposta.ok) throw new Error('Risposta HTTP non valida per le notizie');
        const testoCsv = await risposta.text();
        if (typeof Papa === 'undefined') throw new Error('Papa Parse non caricato');

        const parsed = Papa.parse(testoCsv, {
          header: true,
          skipEmptyLines: true
        });

        const righe = (parsed.data || [])
          .filter(riga => riga && String(riga.titolo || '').trim() && String(riga.link || '').trim())
          .slice(0, 5);

        elencoNotizie.replaceChildren();

        if (righe.length === 0) {
          messaggioNotizie.textContent = 'Nessuna notizia disponibile al momento.';
          return;
        }

        messaggioNotizie.textContent = '';
        for (const notizia of righe) {
          const item = document.createElement('li');
          const titoloTesto = String