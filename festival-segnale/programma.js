// 1. Indirizzi CSV pubblicati dal foglio Google e elementi della pagina.
const URL_EVENTI = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQhhfax1fw1hyMURPdRsgb1u7XpSj6pb5hHV58fQ0w3RV-apzyVXgBZGzxbblz2ZB2VRSTETTZs2j7A/pub?gid=1354247178&single=true&output=csv';
const URL_SEDI = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQhhfax1fw1hyMURPdRsgb1u7XpSj6pb5hHV58fQ0w3RV-apzyVXgBZGzxbblz2ZB2VRSTETTZs2j7A/pub?gid=1482274234&single=true&output=csv';

const elenco = document.getElementById('elenco-eventi');
const messaggio = document.getElementById('messaggio');
let eventi = [];
let sedi = [];

function creaElemento(tag, classe, testo) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (testo !== undefined) elemento.textContent = testo;
  return elemento;
}

function dataLeggibile(data) {
  // L'ora locale evita che il giorno cambi per effetto del fuso orario.
  const giorno = new Date(data + 'T12:00:00');
  return giorno.toLocaleDateString('it-IT', {
    weekday: 'long', day: 'numeric', month: 'long'
  });
}

// 2. Ogni evento trova la propria sede attraverso la chiave esterna (nel CSV i valori sono stringhe).
function creaScheda(evento) {
  const sede = sedi.find(s => String(s.id).trim() === String(evento.sede_id).trim());
  if (!sede) console.warn('Sede inesistente per evento', evento.id, evento.sede_id);

  // 3. Le schede mantengono gli elementi e le classi del sito precedente.
  const scheda = creaElemento('article', 'event-card');
  const immagine = creaElemento('img');
  immagine.src = evento.immagine;
  immagine.alt = evento.immagine_alt;
  immagine.width = 900;
  immagine.height = 600;
  const corpo = creaElemento('div', 'event-body');
  const meta = creaElemento('p', 'event-meta',
    dataLeggibile(evento.data) + ' · ' + evento.orario + ' · ' + evento.categoria);
  const titolo = creaElemento('h3', '', evento.titolo);
  const descrizione = creaElemento('p', '', evento.descrizione);
  const luogo = creaElemento('p', 'event-place');
  const etichetta = creaElemento('strong', '', 'Sede: ');
  luogo.appendChild(etichetta);
  luogo.appendChild(document.createTextNode(sede ? sede.nome : 'Sede da definire'));
  corpo.append(meta, titolo, descrizione, luogo);
  scheda.append(immagine, corpo);
  return scheda;
}

// 4. Elenco vuoto oppure una scheda per ogni evento.
function mostraProgramma() {
  elenco.replaceChildren();
  if (eventi.length === 0) {
    messaggio.textContent = 'Nessun evento in programma.';
    return;
  }
  messaggio.textContent = eventi.length === 1
    ? '1 evento in programma.'
    : eventi.length + ' eventi in programma.';
  for (const evento of eventi) elenco.appendChild(creaScheda(evento));
}

// 5. Scarica e analizza un CSV con Papa Parse.
async function leggiCsv(url, descrizioneErrore) {
  const risposta = await fetch(url);
  if (!risposta.ok) throw new Error(descrizioneErrore);
  const testoCsv = await risposta.text();
  const risultato = Papa.parse(testoCsv, {
    header: true,
    skipEmptyLines: true
  });
  return risultato.data;
}

// 6. Richiesta dei fogli CSV e avvio del rendering.
async function caricaProgramma() {
  elenco.replaceChildren();
  messaggio.textContent = 'Caricamento del programma…';
  try {
    const [datiEventi, datiSedi] = await Promise.all([
      leggiCsv(URL_EVENTI, 'Foglio eventi non disponibile'),
      leggiCsv(URL_SEDI, 'Foglio sedi non disponibile')
    ]);
    eventi = datiEventi;
    sedi = datiSedi;
    mostraProgramma();
  } catch (errore) {
    elenco.replaceChildren();
    messaggio.textContent = 'Il programma non è disponibile. Riprova più tardi.';
    console.error(errore);
  }
}

caricaProgramma();