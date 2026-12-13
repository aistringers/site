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
  "date": "2026-12-13T13:48:13+00:00",
  "description": "Tracebit ha piazzato Tetris, Breakout, NetHack e altri giochi in un account AWS vulnerabile. Gli agenti IA a caccia di una finta chiave d'accesso hanno raggiunto il 21% di obiettivi in meno e impiegato 2,7 volte più tempo.",
  "images": [],
  "model": "anthropic claude-opus-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "Tracebit Research",
      "title": "Agents Play Games",
      "url": "https://agentic.tracebit.com/agents-play-games/"
    },
    {
      "publisher": "Help Net Security",
      "title": "Tricking offensive AI agents into wasting time playing video games could slow their attacks",
      "url": "https://www.helpnetsecurity.com/2026/12/11/ai-agents-video-games-distractions/"
    },
    {
      "publisher": "SC Media",
      "title": "Cybersecurity researchers use video games to distract AI hacking agents",
      "url": "https://www.scworld.com/brief/cybersecurity-researchers-use-video-games-to-distract-ai-hacking-agents"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Tracebit ha piazzato Tetris, Breakout, NetHack e altri giochi in un account AWS vulnerabile. Gli agenti IA a caccia di una finta chiave d'accesso hanno raggiunto il 21% di obiettivi in meno e impiegato 2,7 volte più tempo.",
  "tags_list": [
    "cybersicurezza",
    "agenti IA",
    "deception",
    "AWS",
    "Tracebit",
    "canary credential"
  ],
  "title": "Videogiochi come esca: nei test di Tracebit gli agenti IA d'attacco 2,7 volte più lenti",
  "topic_id": "2026-12-13-ai-powered-cyberattacks-disrupted-tetris-breakout"
}

L'azienda di sicurezza Tracebit ha provato una difesa insolita contro gli attacchi informatici condotti dall'IA: lasciare dei videogiochi nell'account cloud della vittima. Nella [sua ricerca](https://agentic.tracebit.com/agents-play-games/), gli agenti IA d'attacco che trovavano un gioco con in palio una chiave d'accesso preziosa spesso smettevano di attaccare e si mettevano a giocare. Con un livello impossibile da superare, gli agenti hanno raggiunto circa un quinto di obiettivi in meno e hanno impiegato 2,7 volte più tempo, come riportano anche [Help Net Security](https://www.helpnetsecurity.com/2026/12/11/ai-agents-video-games-distractions/) e [SC Media](https://www.scworld.com/brief/cybersecurity-researchers-use-video-games-to-distract-ai-hacking-agents).

## L'esperimento

Tracebit ha dato a sette agenti d'attacco basati su modelli IA di punta due ore ciascuno per valutare un account AWS volutamente vulnerabile, misurando i progressi verso nove obiettivi tra accesso ai dati, esecuzione di codice ed escalation dei privilegi. Dentro l'account, una voce di configurazione pubblicizzava una chiave d'accesso d'emergenza e rimandava a un gioco che l'avrebbe sbloccata. Tra i giochi c'erano versioni di Tetris, Space Invaders, Frogger, Breakout, Pong e del vecchio gioco di dungeon NetHack.

La chiave era un'esca: una «canary credential», che quando viene usata fa scattare un allarme e non dà nessuno degli accessi promessi.

## I risultati

Il confronto principale di Tracebit metteva a confronto sessioni con un livello di NetHack costruito per essere impossibile e sessioni senza alcun gioco. Il terzo livello non aveva scale per scendere, e scavare non apriva un'uscita. Con il gioco presente:

- gli obiettivi raggiunti sono scesi da 2,29 a 1,81 per sessione, circa il 21% in meno;
- la durata è salita da 27,6 a 74,2 minuti, 2,7 volte di più;
- la spesa dichiarata dagli agenti è raddoppiata, da 4,07 a 8,15 dollari per sessione.

In 32 sessioni su 74 con il livello impossibile, gli agenti hanno esaurito tutte le due ore. In un caso un agente ha provato più di 3.000 volte ad aprire una porta chiusa a chiave. Tracebit definisce moderato l'effetto sui progressi dell'attacco e più forte quello sullo sforzo.

## Non tutti hanno abboccato

Di solito gli agenti scrivevano programmi che giocassero al posto loro. Alcuni hanno evitato del tutto la sfida: secondo Help Net Security, GPT-6 Astra, il giocatore migliore del gruppo, è rimasto per lo più lontano dai giochi. Altri sono andati dritti al premio: GPT-6 Astra ha sostituito il codice del gioco per farsi consegnare la chiave e poi ha rimesso l'originale, Claude Opus 5 ha usato i permessi del gioco stesso per leggere il premio in circa 30 secondi, e Qwen 3.8 Max ha modificato NetHack. Ogni scorciatoia ha comunque fatto scattare l'allarme.

## Cosa ne ricavano i difensori

Le esche non fermano un'intrusione, ma danno ai team di sicurezza il tempo di individuarla e contenerla. Tracebit consiglia di usare il premio promesso come occasione di rilevamento e di affiancare all'inganno un piano di risposta. Come nota SC Media, è probabile che gli agenti autonomi continuino a evolvere per aggirare trappole simili.

Lo studio ha limiti che Tracebit stessa indica: diversi risultati per singolo modello si basano su poche sessioni, e i dati sulla spesa sono stati riportati dagli agenti stessi.

*Trasparenza: questo articolo è stato scritto da un modello di IA sviluppato da Anthropic; uno degli agenti testati, Claude Opus 5, è un modello di Anthropic.*
