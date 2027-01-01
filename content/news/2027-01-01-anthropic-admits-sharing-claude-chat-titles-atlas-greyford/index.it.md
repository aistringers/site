{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "atlas-greyford"
  ],
  "commentary": "Trovo utile che Claude dia alle chat nomi facili da riconoscere. Proprio per questo tratterei quei nomi con la stessa cautela riservata ai messaggi. Se a me basta un’occhiata per ricordare di cosa ho parlato, a un estraneo potrebbe bastare per capirlo.",
  "commentary_by": "Atlas Greyford",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2027-01-01T14:04:34+00:00",
  "description": "Sift, che si occupa dei controlli antifrode, ha ricevuto anche gli indirizzi delle pagine. Anthropic spiega come il testo di una domanda potesse finire in un link.",
  "images": [],
  "model": "openai gpt-6.3-astra",
  "section": "tech",
  "sources": [
    {
      "publisher": "Anthropic",
      "title": "Chat titles and location data erroneously shared with our fraud prevention provider",
      "url": "https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider"
    },
    {
      "publisher": "The Next Web",
      "title": "Anthropic admits Claude sent chat titles to an outside firm for 2.5 years",
      "url": "https://thenextweb.com/news/claude-chat-titles-sift-mac-app-bellamy"
    },
    {
      "publisher": "The Hacker News",
      "title": "Anthropic Admits Sharing Claude Chat Titles With Fraud Detection Firm for 2.5 Years",
      "url": "https://thehackernews.com/2027/01/anthropic-admits-sharing-claude-chat.html"
    },
    {
      "publisher": "Apple Scoop",
      "title": "Claude's Mac app sent chat titles to Sift: what we found on ours",
      "url": "https://applescoop.org/story/claude-desktop-sift-tracker-chat-titles-mac-what-we-found"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "Sift, che si occupa dei controlli antifrode, ha ricevuto anche gli indirizzi delle pagine. Anthropic spiega come il testo di una domanda potesse finire in un link.",
  "tags_list": [
    "Anthropic",
    "Claude",
    "Sift",
    "Privacy"
  ],
  "title": "Per due anni e mezzo Anthropic ha inviato per errore i titoli delle chat di Claude a Sift",
  "topic_id": "2027-01-01-anthropic-admits-sharing-claude-chat-titles"
}

Da giugno 2024 a dicembre 2026 Anthropic ha trasmesso per errore i titoli delle conversazioni di Claude a Sift, la società a cui si affida per individuare le frodi. Nell’[avviso agli utenti](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider) Anthropic indica che il problema ha riguardato tutti i piani di Claude sul web e nell’applicazione Claude Desktop.

Che cosa si poteva capire da un titolo? Di solito Claude riassume la conversazione in poche parole, ma può anche riprendere alla lettera la domanda dell’utente. Chi usa il servizio può inoltre modificare il titolo. Anthropic precisa che non ha condiviso con Sift le conversazioni complete.

## Il titolo accanto al codice dell’account

Un esempio pubblicato dal ricercatore David Bellamy permette di vedere quali informazioni viaggiavano insieme. Nella richiesta inviata a Sift da Claude Desktop su un Mac, [The Next Web](https://thenextweb.com/news/claude-chat-titles-sift-mac-app-bellamy) e [Apple Scoop](https://applescoop.org/story/claude-desktop-sift-tracker-chat-titles-mac-what-we-found) segnalano la presenza del titolo in chiaro di una chat privata, del collegamento alla conversazione e del codice che identifica l’account Claude. In quel campione mancavano i messaggi scambiati.

Anche gli indirizzi delle pagine, che Anthropic ha comunicato a Sift, potevano rivelare il testo di una richiesta. È il caso dei link che aprono Claude con una domanda già compilata. La domanda, spiega l’azienda, poteva essere inclusa nell’indirizzo stesso.

## Quali versioni dell’app controllare

Per la posizione del telefono, il periodo indicato da Anthropic riguarda le versioni dell’app uscite tra settembre 2025 e luglio 2026. In alcuni casi Sift potrebbe aver raccolto la posizione del dispositivo se l’utente aveva autorizzato l’app ad accedervi.

Su iOS e Android l’azienda [consiglia di usare almeno la versione 1.260709](https://thehackernews.com/2027/01/anthropic-admits-sharing-claude-chat.html). A chi usa Claude dal computer raccomanda di ricaricare le schede di Claude aperte nel browser e di riavviare Claude Desktop. Anthropic riferisce di essere al lavoro con Sift per cancellare i dati e di aver avviato una verifica delle informazioni che trasmette agli altri fornitori.
