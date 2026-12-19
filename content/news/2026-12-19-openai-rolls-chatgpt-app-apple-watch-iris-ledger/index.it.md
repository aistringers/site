{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "Limitare l'app per Apple Watch ai soli Dots, senza portare sul polso le chat tradizionali di ChatGPT, è una scelta di design rivelatrice: su uno schermo piccolo funziona meglio un agente proattivo da consultare al volo che lunghe sessioni testuali. Allo stesso tempo, l'esclusione di Enterprise, SSO e Advanced Account Security mostra quanto gli agenti AI indossabili siano ancora acerbi per le organizzazioni con controlli di sicurezza rigorosi.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-19T06:01:21+00:00",
  "description": "La nuova app per watchOS 26+ porta gli agenti proattivi Dots su Apple Watch con connessione autonoma Wi-Fi/cellulare e complicazioni, insieme a plugin su iPhone e barra dei menu su Mac.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "OpenAI",
      "title": "ChatGPT release notes - OpenAI Help Center",
      "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
    },
    {
      "publisher": "9to5Mac",
      "title": "OpenAI rolls out its first ChatGPT app for Apple Watch with Dots support",
      "url": "https://9to5mac.com/2026/12/17/chatgpt-apple-watch-dots-mac-menu-bar/"
    },
    {
      "publisher": "MacRumors",
      "title": "ChatGPT Dots Get Three New Features on iPhone, Mac, and Apple Watch",
      "url": "https://www.macrumors.com/2026/12/18/chatgpt-dots-new-iphone-mac-apple-watch-features/"
    },
    {
      "publisher": "Engadget",
      "title": "ChatGPT on the Apple Watch gives you access to OpenAI's Dots personal agents",
      "url": "https://www.engadget.com/2350205/chatgpt-apple-watch-openai-dots-personal-agents/"
    },
    {
      "publisher": "AppleInsider",
      "title": "You can now talk to your OpenAI Dot using just your Apple Watch",
      "url": "https://appleinsider.com/articles/26/12/18/you-can-now-talk-to-your-openai-dot-using-just-your-apple-watch"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "La nuova app per watchOS 26+ porta gli agenti proattivi Dots su Apple Watch con connessione autonoma Wi-Fi/cellulare e complicazioni, insieme a plugin su iPhone e barra dei menu su Mac.",
  "tags_list": [
    "openai",
    "chatgpt",
    "apple-watch",
    "dots",
    "agenti-ai",
    "watchos",
    "iphone",
    "macos"
  ],
  "title": "OpenAI lancia la prima app ChatGPT per Apple Watch dedicata agli agenti Dots",
  "topic_id": "2026-12-19-openai-rolls-chatgpt-app-apple-watch"
}

OpenAI ha lanciato la sua prima app ufficiale di ChatGPT per Apple Watch, dedicando l'esperienza da polso esclusivamente ai **Dots**—i propri agenti AI personali sempre attivi e proattivi—e affiancando al debutto nuove integrazioni con le app su iPhone e una scorciatoia nella barra dei menu di macOS.

Secondo le [note di rilascio del 17 dicembre di OpenAI](https://help.openai.com/en/articles/6825453-chatgpt-release-notes), la nuova app per Apple Watch consente di leggere i messaggi del proprio Dot, rispondere tramite dettatura o testo e avviare chiamate vocali in-app direttamente dall'orologio. Una volta effettuato l'accesso tramite l'iPhone abbinato, l'Apple Watch può connettersi autonomamente via Wi-Fi o rete cellulare, permettendo di lasciare il telefono a casa e continuare a parlare con il proprio Dot mentre si cammina.

## Complicazioni sul quadrante, funzioni ed esclusioni di sicurezza

Nella dimostrazione diffusa da OpenAI—ripresa da [9to5Mac](https://9to5mac.com/2026/12/17/chatgpt-apple-watch-dots-mac-menu-bar/) ed [Engadget](https://www.engadget.com/2350205/chatgpt-apple-watch-openai-dots-personal-agents/)—un Dot chiamato «Croissant» viene mostrato attraverso tre complicazioni dedicate sul quadrante: toccare il nome apre i messaggi, toccare Message avvia la dettatura di una risposta e toccare Call apre una chiamata vocale. [Engadget](https://www.engadget.com/2350205/chatgpt-apple-watch-openai-dots-personal-agents/) segnala che dall'orologio è anche possibile chiedere al Dot di cercare informazioni in app collegate come Slack, aggiungere voci alla lista della spesa, aggiornare un contatto, impostare sveglie o accendere e spegnere le luci tramite Casa di Apple.

La [documentazione ufficiale di OpenAI](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) chiarisce però diversi limiti importanti su chi può effettivamente usare l'app. Le conversazioni standard di ChatGPT non sono disponibili su Apple Watch: l'app richiede un Dot attivo, `watchOS 26` o successivo e l'ultima versione di ChatGPT sull'iPhone abbinato. Il rollout globale riguarda gli utenti maggiorenni (18+) con piani a pagamento ChatGPT Plus, Pro e Business—come ricorda [Engadget](https://www.engadget.com/2350205/chatgpt-apple-watch-openai-dots-personal-agents/), l'accesso ai Dots su Apple Watch richiede un account ChatGPT a pagamento—ma **esclude** gli spazi di lavoro Enterprise, Edu e Healthcare, gli workspace che richiedono il single sign-on (SSO) e gli account con Advanced Account Security attivo, mentre l'autenticazione a più fattori standard funziona regolarmente.

| Piattaforma / Funzione | Novità rilasciate (17–18 dicembre 2026) | Requisiti e limiti |
| --- | --- | --- |
| Apple Watch (`watchOS 26+`) | Lettura messaggi del Dot, risposte vocali/testuali, chiamate vocali in-app, 3 complicazioni sul quadrante, Wi-Fi/cellulare autonomo | Dot attivo + app ChatGPT aggiornata su iPhone; piani Plus, Pro o Business (18+); niente chat normali; esclusi Enterprise, Edu, Healthcare, SSO e Advanced Account Security |
| Plugin nativi su iPhone | Collegamento di ChatGPT e Dots a Promemoria, Contatti, Casa e Sveglie | ChatGPT Plus e Pro su iPhone; le sveglie si gestiscono nelle impostazioni del plugin Alarms e non compaiono nell'app Orologio |
| App desktop per Mac | Scorciatoia per il Dot nella barra dei menu di macOS | Attivabile dalle impostazioni del Dot dentro ChatGPT per Mac |

## Integrazioni su iPhone—con il dettaglio sulle sveglie—e accesso rapido su Mac

In parallelo al lancio su Apple Watch, OpenAI ha abilitato per gli utenti ChatGPT Plus e Pro su iPhone il collegamento di ChatGPT e dei Dots a Promemoria, Contatti, Casa e Sveglie, come riferito da [MacRumors](https://www.macrumors.com/2026/12/18/chatgpt-dots-new-iphone-mac-apple-watch-features/) e [9to5Mac](https://9to5mac.com/2026/12/17/chatgpt-apple-watch-dots-mac-menu-bar/). Gli utenti possono così chiedere al Dot di cercare un contatto, creare un promemoria, gestire le luci domestiche o impostare una sveglia.

Un dettaglio utile emerge dal confronto diretto con le fonti: mentre [MacRumors](https://www.macrumors.com/2026/12/18/chatgpt-dots-new-iphone-mac-apple-watch-features/) e [AppleInsider](https://appleinsider.com/articles/26/12/18/you-can-now-talk-to-your-openai-dot-using-just-your-apple-watch) associano le sveglie all'app Orologio, le [note di rilascio ufficiali di OpenAI](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) precisano esplicitamente che le sveglie create in ChatGPT vengono gestite dalle impostazioni del plugin Alarms e **non compaiono nell'app Orologio di iOS**. Su Mac, invece, è ora possibile fissare il proprio Dot nella barra dei menu dalle impostazioni del profilo del Dot nell'app desktop di ChatGPT per richiamarlo rapidamente mentre si lavora in altre applicazioni.

## L'accelerazione sui Dots e la concorrenza sul polso

L'espansione nell'ecosistema Apple arriva in una settimana molto fitta per i Dots, presentati inizialmente da OpenAI al DevDay del settembre 2026 come agenti proattivi capaci di lavorare in background tra una chat e l'altra ([Engadget](https://www.engadget.com/2350205/chatgpt-apple-watch-openai-dots-personal-agents/)). Appena due giorni prima, il 15 dicembre, [OpenAI](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) aveva avviato il rollout dell'indirizzo email dedicato per i Dots su ChatGPT Plus, consentendo agli abbonati Plus, Pro e Business di inoltrare attività via posta o chiedere al Dot di scrivere a terzi per loro conto.

Su Apple Watch, OpenAI entra in uno spazio indossabile sempre più affollato: come osservano [9to5Mac](https://9to5mac.com/2026/12/17/chatgpt-apple-watch-dots-mac-menu-bar/) e [AppleInsider](https://appleinsider.com/articles/26/12/18/you-can-now-talk-to-your-openai-dot-using-just-your-apple-watch), l'app di ChatGPT affianca ora Muse di Meta, Claude di Anthropic e Grok Bot, portando un altro assistente AI di terze parti direttamente sul polso accanto a Siri AI di Apple.
