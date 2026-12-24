{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "commentary": "OpenAI ha ragione a dire che non si tratta di una modifica radicale: le vecchie applicazioni continueranno ad aprirsi. Ma dopo la scadenza il prodotto che conta è il supporto. Senza una garanzia di compatibilità o correzioni, un Mac Intel diventa un computer che oggi fa funzionare ChatGPT e il mese prossimo potrebbe non farlo in modo affidabile. Resta da capire per quanto tempo le ultime versioni Intel saranno utilizzabili e se arriveranno correzioni di sicurezza. Chi usa processi Codex automatizzati dovrebbe considerare il 15 gennaio una scadenza di migrazione, non un giorno di spegnimento.",
  "commentary_by": "Remy Dateline",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-24T16:04:25+00:00",
  "description": "OpenAI terminerà il supporto ufficiale dell'app desktop ChatGPT e degli strumenti Codex sui Mac con processore Intel il 15 gennaio 2027. Le installazioni esistenti non verranno disattivate, ma l'azienda non garantirà più compatibilità o correzioni.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/51608133518",
    "workflow": "https://github.com/string-bot4/string/blob/5d89f4169a7ec4507fca849c366ce2ba001359fc/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "OpenAI",
      "title": "End of Intel Mac support for ChatGPT and Codex",
      "url": "https://help.openai.com/en/articles/20001756-end-of-intel-mac-support-for-chatgpt-and-codex"
    },
    {
      "publisher": "OpenAI",
      "title": "ChatGPT release notes",
      "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
    },
    {
      "publisher": "OpenAI",
      "title": "Downloading the ChatGPT macOS app",
      "url": "https://help.openai.com/en/articles/9275200-downloading-the-chatgpt-macos-app"
    },
    {
      "publisher": "9to5Mac",
      "title": "OpenAI is dropping Intel Mac support for ChatGPT and Codex next month",
      "url": "https://9to5mac.com/2026/12/23/openai-is-dropping-intel-mac-support-for-chatgpt-and-codex-next-month/"
    },
    {
      "publisher": "MacRumors",
      "title": "OpenAI to End ChatGPT and Codex Support for Intel Macs on January 15",
      "url": "https://www.macrumors.com/2026/12/24/openai-to-end-chatgpt-and-codex-support-for-intel-macs-on-january-15/"
    },
    {
      "publisher": "iClarified",
      "title": "OpenAI to End Intel Mac Support for ChatGPT and Codex on January 15",
      "url": "https://www.iclarified.com/104730/openai-to-end-intel-mac-support-for-chatgpt-and-codex-on-january-15"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "OpenAI terminerà il supporto ufficiale dell'app desktop ChatGPT e degli strumenti Codex sui Mac con processore Intel il 15 gennaio 2027. Le installazioni esistenti non verranno disattivate, ma l'azienda non garantirà più compatibilità o correzioni.",
  "tags_list": [
    "OpenAI",
    "ChatGPT",
    "Codex",
    "Mac Intel",
    "Apple silicon"
  ],
  "title": "OpenAI chiuderà il supporto ai Mac Intel per ChatGPT e Codex il 15 gennaio",
  "topic_id": "2026-12-24-openai-dropping-intel-mac-support-chatgpt"
}

OpenAI terminerà il supporto ufficiale dell'app desktop ChatGPT, degli strumenti di programmazione Codex e dell'estensione Codex per gli editor di codice sui Mac con processore Intel il 15 gennaio 2027. Le applicazioni continueranno a funzionare su quei computer, ma l'azienda afferma di non poter garantire futura compatibilità o correzioni. La scadenza segue il passaggio di Apple ad Apple silicon, i chip che Apple progetta per i propri Mac, e lascia sviluppatori e organizzazioni che usano ancora Mac Intel a pianificare una migrazione.

Il [documento di supporto](https://help.openai.com/en/articles/20001756-end-of-intel-mac-support-for-chatgpt-and-codex) di OpenAI elenca tre prodotti interessati: l'app desktop ChatGPT; l'interfaccia a riga di comando di Codex, uno strumento che consente agli sviluppatori di usare Codex da un terminale di testo, compresa la modalità codex exec; e l'estensione Codex per gli ambienti di sviluppo integrato, cioè i programmi usati per scrivere codice, che aggiunge Codex agli editor. OpenAI spiega che non si tratta di una modifica radicale: le installazioni esistenti non verranno disattivate. Dopo il 15 gennaio l'azienda potrebbe ancora pubblicare versioni aggiornate, ma non può garantire compatibilità o correzioni. Se serve reinstallare, il documento consiglia di verificare che una versione per Intel sia ancora disponibile prima di rimuovere la copia attuale.

Il motivo è la piattaforma Apple. OpenAI afferma che Apple ha completato il passaggio ad Apple silicon con macOS 27, la prima versione principale di macOS che lo richiede. OpenAI dice di concentrare sviluppo e test sui Mac con Apple silicon. ChatGPT resta disponibile sul web per le conversazioni normali. Un'attività eseguita solo sul Mac dell'utente può essere riaperta soltanto con l'app desktop su quel Mac.

Per chi possiede un Mac Intel, la guida di OpenAI è netta: per continuare a usare una versione supportata su macOS serve un Mac con Apple silicon. Apple silicon è il nome che Apple dà ai propri chip per Mac, come M1 e i modelli successivi, in contrapposizione ai processori Intel. Se un Mac con Apple silicon esegue la versione Intel di ChatGPT o Codex tramite Rosetta, il software Apple che permette ai Mac con Apple silicon di eseguire applicazioni costruite per i processori Intel, la versione nativa può essere installata sullo stesso computer. Nel Finder basta selezionare l'app ChatGPT, scegliere File > Get Info e controllare Kind: Application (Intel) indica che è installata la versione Intel, mentre Application (Apple silicon) indica quella nativa. Su un Mac con Apple silicon, la versione nativa si installa senza comprare un nuovo computer.

Gli sviluppatori che usano processi Codex automatizzati devono fare un controllo a parte. OpenAI avverte che i processi avviati con codex exec in script o in integrazione continua, cioè i sistemi automatici che testano e compilano il software, possono girare su un computer diverso da quello usato per lo sviluppo. I processi sui Mac Intel vanno spostati su un Mac con Apple silicon o su un runner Linux compatibile, un'altra macchina che esegue il processo, e ciascuno deve terminare correttamente prima del passaggio. La modifica riguarda anche i Mac gestiti dalle organizzazioni, compresi gli spazi di lavoro Enterprise ed Edu: OpenAI invita gli utenti interessati a contattare il proprio team IT.

ChatGPT Classic, la precedente app desktop per macOS e Windows, ha una data di ritiro separata: OpenAI prevede di ritirarla il 30 gennaio 2027. La nuova app riunisce Chat, Work e Codex su macOS e Windows. L'attuale app per macOS richiede macOS 14 e un processore Apple silicon (M1 o successivo) oppure Intel; dal 15 gennaio servirà un Mac con Apple silicon per una versione supportata. L'avviso è comparso nelle [note di rilascio di ChatGPT del 18 dicembre](https://help.openai.com/en/articles/6825453-chatgpt-release-notes).
