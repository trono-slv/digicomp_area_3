/* © Dott. Salvatore Trono — Tutti i diritti riservati. Riproduzione vietata (L. 633/1941).
   Teoria a schede: DigComp 2.2 — Area 3 · Creazione di contenuti digitali. */
window.TEORIA = {
  titolo: "DigComp 2.2 · Area 3 — Creazione di contenuti digitali",
  sottotitolo: "Creare e modificare contenuti, rielaborarli, rispettare diritto d'autore e licenze, dare istruzioni a un computer. Le schede seguono le quattro competenze dell'area.",
  area: "digcomp",
  etichettaArea: "DigComp 2.2",
  qualifica: "Formatore · Competenze digitali",
  test: "index.html",
  aree: [
    {
      titolo: "3.1 Sviluppare contenuti digitali",
      icona: "✏️",
      descrizione: "Testi, fogli di calcolo, presentazioni, immagini, audio e video; formati e accessibilità.",
      schede: [
        { titolo: "Scegliere il formato giusto", sintesi: "Ogni contenuto ha il suo formato",
          html: "<div class='tt-kv'><b>Testo modificabile</b><span>DOCX (Word), ODT (LibreOffice), Google Documenti</span><b>Testo da distribuire</b><span>PDF: si vede uguale su ogni dispositivo; PDF/A per la conservazione nel tempo</span><b>Fogli di calcolo</b><span>XLSX, ODS; CSV per scambiare dati semplici a colonne</span><b>Presentazioni</b><span>PPTX, ODP, Google Presentazioni</span><b>Immagini</b><span>JPEG per le foto (compresso con perdita), PNG per grafiche e trasparenze (senza perdita), SVG per loghi e disegni vettoriali che si ingrandiscono senza sgranarsi</span><b>Audio</b><span>MP3 e AAC (compressi), WAV (non compresso), FLAC (compresso senza perdita)</span><b>Video</b><span>MP4 per il web, MOV, WebM</span><b>Libri digitali</b><span>EPUB, che si adatta allo schermo</span></div><p>Prima di creare chiediti: chi lo userà, su quale dispositivo, se dovrà modificarlo o solo leggerlo.</p>",
          ricorda: ["PDF per distribuire, DOCX/ODT per modificare", "PNG per grafiche, JPEG per foto, SVG per loghi", "CSV per scambiare dati"] },
        { titolo: "Videoscrittura: le funzioni che contano", sintesi: "Stili, tabelle, immagini, esportazione",
          html: "<ul><li>Usa gli <b>stili</b> (Titolo 1, Titolo 2, Normale) invece di ingrandire il testo a mano: permettono l'indice automatico e rendono il documento accessibile.</li><li>Formattazione: grassetto (Ctrl+B), corsivo (Ctrl+I), elenchi puntati e numerati, allineamento (a sinistra, centrato, a destra, giustificato).</li><li>Comandi base: copia Ctrl+C, incolla Ctrl+V, taglia Ctrl+X, annulla Ctrl+Z (su Mac Cmd al posto di Ctrl).</li><li>Inserisci tabelle e immagini dal menu <b>Inserisci</b>; aggiungi un testo alternativo alle immagini.</li><li>Il <b>controllo ortografico</b> aiuta, ma non sostituisce la rilettura.</li><li>Per inviare un documento che non deve essere modificato, <b>esportalo in PDF</b>.</li></ul>",
          ricorda: ["Stili per titoli e indice", "Ctrl+C, Ctrl+V, Ctrl+X, Ctrl+Z", "Esporta in PDF per distribuire"] },
        { titolo: "Fogli di calcolo: formule di base", sintesi: "Calcolare e rappresentare i dati",
          html: "<ul><li>Ogni formula inizia con <b>=</b>. Esempi: =SOMMA(B2:B10), =MEDIA(B2:B10), =MAX(B2:B10), =MIN(B2:B10).</li><li>La funzione <b>SE</b> sceglie un risultato in base a una condizione: =SE(B2>=18;\"Maggiorenne\";\"Minorenne\").</li><li>Nella versione italiana gli argomenti si separano con il punto e virgola.</li><li>Il simbolo <b>$</b> blocca una cella quando si copia la formula: $B$1 resta fisso (riferimento assoluto).</li><li>Si possono ordinare e filtrare i dati e creare grafici: torta per le parti di un totale, barre per i confronti, linee per l'andamento nel tempo.</li></ul>",
          ricorda: ["Le formule iniziano con =", "SE(condizione;vero;falso)", "$ blocca la cella"] },
        { titolo: "Immagini, audio e video", sintesi: "Creare e modificare contenuti multimediali",
          html: "<ul><li>Strumenti semplici: Canva per grafiche e infografiche, editor fotografici del telefono, CapCut, Clipchamp o iMovie per i video, Audacity per l'audio.</li><li>In un montaggio video si lavora sulla <b>timeline</b>: si tagliano le clip, si aggiungono musica, testi e transizioni.</li><li>Prima di pubblicare, scegli risoluzione e formato adatti: un video per i social non serve in 4K.</li><li>Musiche e immagini di altri si usano solo se la licenza lo permette (vedi 3.3).</li><li>Un'<b>infografica</b> efficace parte da un messaggio chiaro e da dati affidabili, con pochi colori e testo leggibile.</li></ul>",
          ricorda: ["Timeline per montare i video", "Formato e risoluzione adatti al canale", "Musica e immagini solo con licenza"] },
        { titolo: "Accessibilità dei contenuti", sintesi: "Contenuti per tutti",
          html: "<p>Un contenuto è <b>accessibile</b> quando può essere usato anche da persone con disabilità visive, uditive, motorie o cognitive. Le linee guida internazionali sono le <b>WCAG</b> del W3C, con quattro principi: <b>percepibile, utilizzabile, comprensibile, robusto</b>, e tre livelli di conformità (A, AA, AAA).</p><ul><li><b>Testo alternativo</b> (alt) per le immagini, letto dagli screen reader.</li><li><b>Sottotitoli e trascrizioni</b> per audio e video.</li><li>Buon <b>contrasto</b> tra testo e sfondo, caratteri leggibili, non affidare un'informazione solo al colore.</li><li>Titoli veri (stili), link con testo chiaro (non «clicca qui»).</li><li>Uso completo da <b>tastiera</b>.</li></ul><p>In Italia la Legge Stanca (L. 4/2004) e le linee guida AgID regolano l'accessibilità dei siti pubblici; l'European Accessibility Act estende obblighi anche a molti servizi privati. Strumenti di verifica: WAVE, Lighthouse.</p>",
          ricorda: ["WCAG: percepibile, utilizzabile, comprensibile, robusto", "Testo alternativo e sottotitoli", "Contrasto e uso da tastiera"] },
        { titolo: "Creare con l'intelligenza artificiale", sintesi: "Prompt, verifica e trasparenza",
          html: "<p>L'IA generativa crea testi, immagini, audio e video a partire da una richiesta (<b>prompt</b>). Un buon prompt indica:</p><ul><li><b>obiettivo</b> e <b>destinatario</b>;</li><li><b>contesto</b> e informazioni necessarie;</li><li><b>formato</b>, lunghezza e stile;</li><li>eventuali <b>esempi</b> da imitare.</li></ul><p>Il risultato va sempre <b>controllato e rielaborato</b>: può contenere errori, informazioni inventate, stereotipi presi dai dati di addestramento. Non inserire nei prompt dati personali o riservati. Quando un contenuto è generato o modificato con l'IA, è corretto dichiararlo; l'AI Act chiede di rendere riconoscibili i contenuti sintetici come i deepfake.</p>",
          ricorda: ["Prompt: obiettivo, contesto, formato, esempi", "Controlla e correggi sempre", "Niente dati riservati nei prompt"] }
      ]
    },
    {
      titolo: "3.2 Integrare e rielaborare contenuti",
      icona: "🧩",
      descrizione: "Modificare, migliorare e combinare contenuti esistenti per crearne di nuovi.",
      schede: [
        { titolo: "Modificare e migliorare contenuti esistenti", sintesi: "Aggiornare, adattare, riusare",
          html: "<p>Rielaborare significa partire da un contenuto esistente per migliorarlo o adattarlo: aggiornare dati, cambiare il formato, adattarlo a un altro pubblico o canale.</p><ul><li>Lavora su una <b>copia</b> e tieni l'originale.</li><li>Usa la <b>revisione</b> (modifiche tracciate) quando lavori sul testo di altri.</li><li>Un documento può diventare una presentazione, un'infografica, un post, un video breve.</li><li>Riusa i tuoi <b>modelli</b> (template) per mantenere uno stile coerente.</li><li>Controlla sempre che i dati riutilizzati siano ancora aggiornati.</li></ul>",
          ricorda: ["Lavora su una copia", "Adatta il contenuto al canale", "Verifica che i dati siano aggiornati"] },
        { titolo: "Combinare contenuti diversi", sintesi: "Testo, immagini, dati, audio insieme",
          html: "<ul><li>Si possono inserire in un documento grafici presi da un foglio di calcolo, immagini, link, video.</li><li>Il <b>collegamento</b> a un file (ad esempio un grafico collegato) si aggiorna quando cambia l'origine; l'<b>incorporamento</b> crea una copia fissa.</li><li>Incollare «solo testo» evita di portarsi dietro formattazioni strane da altri siti o documenti.</li><li>Quando si combinano contenuti di altri, si citano le fonti e si rispettano le licenze di ciascuno.</li><li>Il risultato deve restare coerente: stessi caratteri, colori e stile.</li></ul>",
          ricorda: ["Collegato si aggiorna, incorporato no", "Incolla solo testo per evitare formati strani", "Ogni parte con la sua licenza"] },
        { titolo: "Rielaborare con l'IA in modo responsabile", sintesi: "Riassumere, tradurre, riscrivere",
          html: "<p>L'IA aiuta a riassumere, tradurre, cambiare tono, creare varianti di un testo o di un'immagine. Regole da seguire:</p><ul><li>parti da materiale tuo o che hai diritto di usare;</li><li>controlla che il senso non sia cambiato e che non siano stati aggiunti errori;</li><li>non presentare come tuo un contenuto generato senza averlo verificato e rielaborato;</li><li>rispetta le regole della scuola o dell'organizzazione sull'uso dell'IA;</li><li>i contenuti generati possono somigliare a opere protette: attenzione prima di usarli a fini commerciali.</li></ul>",
          ricorda: ["Verifica che il senso non cambi", "Dichiara l'uso dell'IA dove richiesto", "Attenzione alle somiglianze con opere protette"] }
      ]
    },
    {
      titolo: "3.3 Diritto d'autore e licenze",
      icona: "©️",
      descrizione: "Copyright, eccezioni, Creative Commons, licenze del software, protezioni tecniche.",
      schede: [
        { titolo: "Il diritto d'autore", sintesi: "Nasce con l'opera",
          html: "<ul><li>Il diritto d'autore protegge le opere creative (testi, foto, musica, video, software) <b>automaticamente</b>, dal momento in cui sono create: non serve registrarle.</li><li>In Italia è regolato dalla <b>Legge 633/1941</b>. Dura in genere tutta la vita dell'autore e <b>70 anni dopo la morte</b>; poi l'opera entra nel <b>pubblico dominio</b>.</li><li>Ci sono diritti <b>morali</b> (essere riconosciuto autore, opporsi a modifiche che danneggiano la reputazione), che non si cedono, e diritti <b>economici</b> (riprodurre, distribuire, modificare), che si possono cedere o concedere in licenza.</li><li>Il simbolo © non è obbligatorio: un'opera è protetta anche senza.</li><li>Trovata online non vuol dire libera.</li></ul>",
          ricorda: ["Protezione automatica, senza registrazione", "Vita dell'autore + 70 anni", "Online non vuol dire libero"] },
        { titolo: "Le eccezioni", sintesi: "Quando si può usare senza chiedere",
          html: "<p>La legge prevede alcuni casi in cui si può usare una parte di un'opera senza autorizzazione, con limiti precisi:</p><ul><li><b>citazione</b> di brani per critica, discussione o insegnamento, citando autore e fonte e senza fare concorrenza all'opera;</li><li>uso a <b>scopo didattico</b> o di ricerca, nei limiti previsti;</li><li><b>parodia e caricatura</b>;</li><li>copia privata per uso personale, nei casi e con i compensi previsti dalla legge.</li></ul><p>Le eccezioni non permettono di copiare opere intere o di usarle a fini commerciali.</p>",
          ricorda: ["Citazione: parti, con fonte, per critica o insegnamento", "Parodia ammessa", "Mai opere intere o uso commerciale"] },
        { titolo: "Le licenze Creative Commons", sintesi: "Alcuni diritti riservati",
          html: "<p>Le Creative Commons permettono all'autore di indicare in anticipo che cosa gli altri possono fare:</p><div class='tt-kv'><b>BY</b><span>attribuzione: bisogna citare l'autore (presente in tutte le licenze CC)</span><b>NC</b><span>non commerciale</span><b>ND</b><span>non opere derivate: niente modifiche</span><b>SA</b><span>condividi allo stesso modo: le opere derivate vanno distribuite con la stessa licenza</span><b>CC0</b><span>l'autore rinuncia ai diritti, per quanto la legge lo consente: uso libero</span></div><p>La più aperta con attribuzione è <b>CC BY</b>; la più restrittiva è <b>CC BY-NC-ND</b>. Immagini libere si trovano su banche come Wikimedia Commons, Pixabay, Unsplash (ognuna con la sua licenza da leggere).</p>",
          ricorda: ["BY sempre: cita l'autore", "NC no commerciale, ND no modifiche, SA stessa licenza", "CC0 = uso libero"] },
        { titolo: "Licenze del software", sintesi: "Proprietario, open source, freeware",
          html: "<div class='tt-kv'><b>Proprietario</b><span>il codice è chiuso; si acquista una licenza d'uso con condizioni (EULA): perpetua o in abbonamento</span><b>Open source</b><span>il codice sorgente è pubblico, si può studiare, modificare e ridistribuire secondo la licenza (GPL, MIT, Apache)</span><b>Freeware</b><span>gratuito ma con codice chiuso</span><b>Shareware / prova</b><span>si usa gratis per un periodo o con funzioni limitate</span></div><p>Usare software copiato illegalmente (pirata) viola il diritto d'autore ed espone a malware. Le <b>misure tecnologiche di protezione</b> (DRM, chiavi di licenza, blocchi geografici) limitano l'uso dei contenuti; aggirarle è vietato.</p>",
          ricorda: ["Open source = codice pubblico", "Freeware = gratis ma chiuso", "Software pirata: illegale e rischioso"] }
      ]
    },
    {
      titolo: "3.4 Programmazione",
      icona: "💻",
      descrizione: "Algoritmi, istruzioni, sequenze, condizioni, cicli, variabili e coding.",
      schede: [
        { titolo: "Algoritmi e programmi", sintesi: "Istruzioni chiare in un ordine preciso",
          html: "<ul><li>Un <b>algoritmo</b> è una sequenza finita di istruzioni chiare per risolvere un problema: una ricetta è un esempio quotidiano.</li><li>Un <b>programma</b> è un algoritmo scritto in un <b>linguaggio di programmazione</b> che il computer può eseguire (Python, JavaScript, Java, Scratch).</li><li>Il <b>codice sorgente</b> è il testo del programma scritto dal programmatore.</li><li>Il <b>diagramma di flusso</b> rappresenta un algoritmo con simboli: ovali per inizio e fine, rettangoli per le azioni, rombi per le decisioni.</li><li>Un <b>bug</b> è un errore nel programma; il <b>debug</b> è la ricerca e correzione degli errori.</li></ul>",
          ricorda: ["Algoritmo = istruzioni chiare e finite", "Programma = algoritmo in un linguaggio", "Bug = errore; debug = correzione"] },
        { titolo: "Sequenza, condizione, ciclo", sintesi: "I tre mattoni di ogni programma",
          html: "<div class='tt-kv'><b>Sequenza</b><span>istruzioni eseguite una dopo l'altra, nell'ordine scritto</span><b>Selezione (condizione)</b><span>«se… allora… altrimenti»: il programma sceglie che cosa fare in base a una condizione</span><b>Iterazione (ciclo)</b><span>ripete un blocco di istruzioni un certo numero di volte o finché vale una condizione</span></div><p>Le <b>variabili</b> sono contenitori con un nome che memorizzano un valore che può cambiare (ad esempio punteggio = 0). Le <b>funzioni</b> raggruppano istruzioni da riutilizzare.</p><p>Esempio: <b>ripeti 4 volte: avanti di 10 passi, gira a destra di 90°</b> disegna un quadrato.</p>",
          ricorda: ["Sequenza, condizione, ciclo", "Variabile = contenitore con un nome", "Funzione = istruzioni riutilizzabili"] },
        { titolo: "Imparare a programmare", sintesi: "Coding, blocchi e pensiero computazionale",
          html: "<ul><li>Il <b>pensiero computazionale</b> è il modo di affrontare un problema scomponendolo in parti, riconoscendo schemi e descrivendo una soluzione passo passo.</li><li>Con la <b>programmazione a blocchi</b> (Scratch, Code.org) si costruiscono programmi incastrando blocchi colorati, senza errori di scrittura.</li><li>Robot educativi (micro:bit, LEGO Mindstorms/Spike) permettono di vedere il codice in azione.</li><li>Anche nella vita di tutti i giorni si «programma»: le automazioni del telefono, le regole della posta, le macro di un foglio di calcolo.</li><li>Gli assistenti di IA possono aiutare a scrivere codice, ma il codice va capito, provato e controllato.</li></ul>",
          ricorda: ["Scomporre, riconoscere schemi, descrivere passi", "Scratch: programmazione a blocchi", "Il codice scritto con l'IA va provato"] }
      ]
    }
  ]
};
