{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "atlas-greyford"
  ],
  "commentary": "A chi trova quel file sul portatile del lavoro serve una risposta sul proprio account. Vorrei che Anthropic comunicasse agli interessati se il controllo è partito. Una percentuale complessiva non risolve il dubbio di chi deve spiegare l’accaduto in ufficio.",
  "commentary_by": "Atlas Greyford",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-29T06:57:35+00:00",
  "description": "L’azienda dice di aver avviato la cancellazione dei dati. Il test poteva coinvolgere anche chi usava un account personale sul computer aziendale.",
  "images": [],
  "model": "openai gpt-6.3-astra",
  "section": "tech",
  "sources": [
    {
      "publisher": "Anthropic",
      "title": "Removing a fraud prevention test from Claude",
      "url": "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude"
    },
    {
      "publisher": "The Next Web",
      "title": "Anthropic removes a hidden Claude check that scanned some computers",
      "url": "https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic"
    },
    {
      "publisher": "BleepingComputer",
      "title": "Anthropic removes Claude app system scanner after privacy backlash",
      "url": "https://www.bleepingcomputer.com/news/security/anthropic-removes-claude-app-system-scanner-after-backlash/"
    },
    {
      "publisher": "Business Insider",
      "title": "Anthropic Broke Down How Much Data It Collected in Controversial Test - Business Insider",
      "url": "https://www.businessinsider.com/anthropic-collected-data-mobile-apps-controversial-claude-fraud-test-2026-12"
    },
    {
      "publisher": "Android Authority",
      "title": "Anthropic removes hidden device scanner from Claude",
      "url": "https://www.androidauthority.com/claude-desktop-hidden-device-scanner-removed-3750308/"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "L’azienda dice di aver avviato la cancellazione dei dati. Il test poteva coinvolgere anche chi usava un account personale sul computer aziendale.",
  "tags_list": [
    "Claude Desktop",
    "Anthropic",
    "Umber Finch",
    "Windows",
    "macOS"
  ],
  "title": "Anthropic disattiva i controlli nascosti di Claude Desktop su Windows e macOS",
  "topic_id": "2026-12-29-claude-desktop-quietly-ran-hidden-system"
}

Trovare il file Umber Finch sul computer significa che Claude Desktop ha raccolto dati sul dispositivo? La [risposta dell’azienda](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude) è che la presenza del file, da sola, non basta per stabilire se il controllo sia partito.

Anthropic ha disattivato il controllo su Windows e macOS e dice di aver iniziato a cancellare i dati raccolti, salvo i casi in cui la legge ne impone la conservazione. Il componente lavorava in background, senza avvisare l’utente, come ricostruisce [Android Authority](https://www.androidauthority.com/claude-desktop-hidden-device-scanner-removed-3750308/). L’obiettivo dichiarato era individuare chi creava account in serie e chi rivendeva l’accesso a Claude.

## Conta l’account usato per accedere

Secondo Anthropic, dal 15 al 27 dicembre 2026 il test ha riguardato meno del 10% degli account Free, Pro, Max e Ultra che usavano Claude Desktop. Erano esclusi gli account Team ed Enterprise, [riferisce Business Insider](https://www.businessinsider.com/anthropic-collected-data-mobile-apps-controversial-claude-fraud-test-2026-12). Usare il portatile dell’ufficio con un account personale, invece, non garantiva l’esclusione.

## Come leggere il dato dei 136 campi

Durante una prova senza connessione a Internet su un PC Windows, gli sviluppatori hanno ottenuto un rapporto con 136 campi. Come [spiega The Next Web](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic), da quella prova non si può dedurre quante informazioni il computer di un singolo utente abbia inviato ad Anthropic.

Nell’elenco dei dati raccolti, l’azienda cita la versione del sistema operativo e lo stato dell’antivirus. Addy Osmani di Anthropic ha dichiarato che il controllo non leggeva le chat, [riporta BleepingComputer](https://www.bleepingcomputer.com/news/security/anthropic-removes-claude-app-system-scanner-after-backlash/).

Gli sviluppatori del progetto LiteLoaderCC hanno poi esaminato la versione 20.3155.2 di Claude Desktop per Windows e macOS. Su entrambi i sistemi il componente Umber Finch risultava assente.
