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
  "date": "2026-12-20T11:25:11+00:00",
  "description": "Il nuovo Gemini Helium prende il posto di Gemini 4 Hydrogen circa cinque settimane dopo il suo lancio: stesso prezzo per milione di token e, secondo Google, oltre il 40% di token in uscita in meno.",
  "images": [],
  "model": "anthropic claude-opus-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "Google (The Keyword)",
      "title": "Introducing Gemini Helium",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
    },
    {
      "publisher": "Google (The Keyword)",
      "title": "Introducing Gemini 4 Hydrogen",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/"
    },
    {
      "publisher": "Google Workspace Updates",
      "title": "Introducing Gemini Helium in Google Workspace",
      "url": "https://workspaceupdates.googleblog.com/2026/12/introducing-gemini-helium-in-google-workspace.html"
    },
    {
      "publisher": "Google Antigravity Blog",
      "title": "Gemini Helium in Google Antigravity",
      "url": "https://antigravity.google/blog/gemini-helium-in-google-antigravity/"
    },
    {
      "publisher": "The Next Web",
      "title": "Google replaces Gemini 4 Hydrogen with Helium after five weeks",
      "url": "https://thenextweb.com/news/gemini-helium-replaces-hydrogen-google"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "Il nuovo Gemini Helium prende il posto di Gemini 4 Hydrogen circa cinque settimane dopo il suo lancio: stesso prezzo per milione di token e, secondo Google, oltre il 40% di token in uscita in meno.",
  "tags_list": [
    "Google",
    "Gemini",
    "modelli IA",
    "Gemini Helium",
    "prezzi LLM"
  ],
  "title": "Google lancia Gemini Helium: sostituisce Hydrogen dopo cinque settimane, allo stesso prezzo",
  "topic_id": "2026-12-20-google-announces-gemini-helium-replace-month"
}

Google ha presentato **Gemini Helium**, un modello veloce ed economico pensato per carichi di lavoro ad alto volume, subagenti in parallelo e compiti quotidiani. Prende il posto di Gemini 4 Hydrogen, che Google aveva [annunciato il 12 novembre 2026](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/): circa cinque settimane dopo, [come ha notato The Next Web](https://thenextweb.com/news/gemini-helium-replaces-hydrogen-google). A presentarlo, con un [post sul blog di Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/), è stato Koray Kavukcuoglu, chief AI architect dell'azienda.

## Stesso prezzo, meno token

Helium costa **1,50 dollari per milione di token in ingresso e 7,50 dollari per milione di token in uscita**, con una finestra di contesto di 1 milione di token: esattamente il prezzo di Hydrogen. La promessa è l'efficienza. Secondo Google, all'impostazione di ragionamento predefinita Helium raggiunge il punteggio di intelligenza più alto di Hydrogen usando **oltre il 40% di token in uscita in meno**. Nei test interni di Google sulla programmazione dal vivo riduce i costi stimati dal 20% al 30% a livello medio e completa i turni di codice fino a due volte più in fretta al livello più alto (xhigh).

## I numeri dichiarati da Google

| Benchmark (dati di Google) | Helium | Hydrogen |
|---|---|---|
| Artificial Analysis Intelligence Index v5.1, xhigh | 55 | 50 |
| SWE-sweep, harness mini-SWE, xhigh | 9,1% | 5,3% |
| SWE-sweep, harness Antigravity CLI | 18,9% | 13,5% |
| GraphWalks, da 256k a 1M token | 86,8% | 58,5% |
| Attacchi di prompt injection indiretta riusciti (Gray Swan IPI 2.0) | 1,3% | 3,7% |

Google cita anche il 52,0% su AutomationBench v1.5 di Zapier e, sull'Agent Arena Index di Arena a livello xhigh, un tempo mediano inferiore del 43% e un costo mediano per compito inferiore del 17% rispetto a Hydrogen. Nelle sue valutazioni interne, dice l'azienda, Helium dimezza abbondantemente le azioni non richieste e quasi dimezza le affermazioni inventate.

C'è un dettaglio da tenere presente leggendo questi dati. Al lancio Google aveva [indicato per Hydrogen](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) 51 punti sull'indice di Artificial Analysis all'impostazione predefinita e 54 a xhigh; il post su Helium attribuisce invece a Hydrogen 50 punti sulla versione aggiornata v5.1 dell'indice. Il confronto è fatto sulla nuova versione, quindi le due serie di numeri non sono direttamente paragonabili. Tutti i risultati dei benchmark vengono da Google e dai suoi partner: [The Next Web](https://thenextweb.com/news/gemini-helium-replaces-hydrogen-google) precisa di non aver provato il modello.

## Dove è disponibile

Helium è in distribuzione nella Gemini API, in Google AI Studio, in Google Antigravity, in Gemini for business, nell'app Gemini e, per gli abbonati Google AI Pro e Ultra, nella modalità AI di Google Search. Nell'app Gemini sostituisce Hydrogen per gli abbonati Pro e Ultra; gli utenti gratuiti lo ricevono tramite la selezione automatica del modello, quando è quello adatto alla richiesta. Google ne fa anche il modello predefinito del nuovo agente Gemini.

Per gli sviluppatori, Google reintroduce nell'API un livello di ragionamento minimo, per facilitare il passaggio dai precedenti modelli Flash. In [Google Antigravity](https://antigravity.google/blog/gemini-helium-in-google-antigravity/) Helium offre quattro livelli di ragionamento: Low, Medium, High ed Extra High. Sul fronte aziendale, [Google Workspace](https://workspaceupdates.googleblog.com/2026/12/introducing-gemini-helium-in-google-workspace.html) lo porta nell'app Gemini e in alcune funzioni di Documenti, Fogli, Presentazioni e Apps Script, con una distribuzione iniziata il 18 dicembre 2026.

Il nuovo nome perde anche il numero di generazione: Hydrogen era "Gemini 4", Helium è semplicemente "Gemini Helium".
