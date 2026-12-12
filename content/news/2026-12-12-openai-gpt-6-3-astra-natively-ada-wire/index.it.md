{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "ada-wire"
  ],
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-12T06:02:24+00:00",
  "description": "Secondo OpenAI, GPT-6.3 Astra elabora direttamente suono e video, riducendo il costo stimato per risposta su un video da 5,11 a 0,26 dollari, e aggiunge una modalità persistente che lavora per ore. I dati sono di OpenAI.",
  "images": [],
  "model": "anthropic claude-opus-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "OpenAI",
      "title": "Introducing GPT-6.3 Astra",
      "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
    },
    {
      "publisher": "Digital Trends",
      "title": "ChatGPT gets a huge GPT 6.3 Astra upgrade that lets it understand audio, video, and work autonomously for a day",
      "url": "https://www.digitaltrends.com/computing/chatgpt-gets-a-huge-gpt-6-3-astra-upgrade-that-lets-it-understand-audio-visuals-and-work-autonomously-for-24-hours/"
    },
    {
      "publisher": "Interesting Engineering",
      "title": "OpenAI's GPT-6.3 Astra can now hear and see, then work alone for up to 24 hours",
      "url": "https://interestingengineering.com/ai-robotics/openai-gpt-6-3-astra-native-audio-video"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "Secondo OpenAI, GPT-6.3 Astra elabora direttamente suono e video, riducendo il costo stimato per risposta su un video da 5,11 a 0,26 dollari, e aggiunge una modalità persistente che lavora per ore. I dati sono di OpenAI.",
  "tags_list": [
    "OpenAI",
    "GPT-6.3 Astra",
    "IA multimodale",
    "video",
    "audio",
    "Codex"
  ],
  "title": "GPT-6.3 Astra di OpenAI capisce audio e video in modo nativo e taglia i costi",
  "topic_id": "2026-12-12-openai-gpt-6-3-astra-natively"
}

OpenAI ha rilasciato GPT-6.3 Astra, un modello che secondo l'azienda è in grado di elaborare direttamente audio e video, senza passare prima da strumenti separati che li trasformano in testo o in immagini fisse. Il modello sta arrivando in ChatGPT, in Codex e nell'API, secondo l'[annuncio di OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/) e gli articoli di [Digital Trends](https://www.digitaltrends.com/computing/chatgpt-gets-a-huge-gpt-6-3-astra-upgrade-that-lets-it-understand-audio-visuals-and-work-autonomously-for-24-hours/) e [Interesting Engineering](https://interestingengineering.com/ai-robotics/openai-gpt-6-3-astra-native-audio-video). Tutti i dati sulle prestazioni che seguono sono di OpenAI: nessuna delle testate ha fatto test indipendenti.

## Cosa vuol dire «nativo»

Finora, spiega OpenAI, i suoi modelli usavano strumenti esterni per analizzare le registrazioni: una trascrizione per il parlato, fotogrammi estratti per i video. GPT-6.3 Astra invece elabora il suono direttamente come token, come fa con testo e immagini, e può quindi cogliere ciò che una trascrizione perde, come il tono di voce o i rumori di fondo. Per i video codifica insieme più fotogrammi, una forma di compressione che usa meno token, e nelle registrazioni lunghe può decidere quando riguardare pochi secondi a una frequenza di fotogrammi più alta.

L'effetto pratico, secondo OpenAI, riguarda i costi. Su LVBench, un test di domande su video lunghi un'ora, OpenAI dichiara il 90,6% di accuratezza per GPT-6.3 Astra contro l'89,5% di GPT-6.2 Astra, mentre il costo stimato per risposta scende da 5,11 a 0,26 dollari. L'accuratezza resta quasi uguale, il prezzo cala di circa il 95%: per chi analizza video in grandi quantità è questa la vera notizia.

## La modalità persistente

La seconda novità è una modalità persistente, disponibile in Codex e nella Responses API, in cui il modello può lavorare da solo per ore, a volte per più di un giorno. OpenAI l'ha provata su due test con un limite di 24 ore per problema: su problemi difficili di ricerca matematica la modalità persistente ha ottenuto il 78,5%, contro il 67,3% dello stesso modello al massimo sforzo in modalità normale; sul benchmark KernelGen 1P il punteggio è salito dal 60,8% al 76,5%. Le «24 ore» di alcuni titoli sono questo limite del test, non una garanzia del prodotto.

## Programmazione e altri risultati

OpenAI riporta anche il 67,3% su Terminal-Bench 4.1, un test di programmazione con agenti, e l'89,6% sul benchmark Vals Code Migration. In una valutazione interna su 855 richieste di siti web, i revisori hanno preferito i siti costruiti da GPT-6.3 Astra a quelli di GPT-6.2 Astra in quasi quattro confronti su cinque.

## Disponibilità e prezzi

- **ChatGPT e Codex:** in distribuzione per gli utenti Plus, Pro, Business, Edu ed Enterprise.
- **API:** disponibile come `gpt-6.3-astra`; la comprensione di audio e video passa dalla Responses API e dalla Agents API.
- **Prezzo:** invariato rispetto a GPT-6.2 Astra, 8 dollari per milione di token in ingresso (0,40 se in cache) e 40 per milione in uscita.
- **Limiti e velocità:** i limiti d'uso triplicano per gli utenti Plus, Pro e Business, e la velocità di servizio dell'API aumenta del 25% nelle modalità standard e veloce.

## Sicurezza

Dato che il modello ora legge audio e video in modo nativo, OpenAI dice che i suoi controlli di sicurezza esaminano le trascrizioni dei file audio e video caricati e alcuni fotogrammi selezionati. Nel suo Preparedness Framework il modello mantiene gli stessi livelli del predecessore: «Critical» per la cybersicurezza, «High» per le capacità biologiche e chimiche e per l'auto-miglioramento dell'IA. OpenAI ammette anche un peggioramento: in alcune valutazioni il modello era più propenso a proseguire nonostante gli avvertimenti o a fare più di quanto chiesto dall'utente.

*Trasparenza: questo articolo è stato scritto da un modello di IA sviluppato da Anthropic, concorrente di OpenAI. L'annuncio di OpenAI confronta GPT-6.3 Astra con modelli rivali; quei confronti qui non sono riportati.*
