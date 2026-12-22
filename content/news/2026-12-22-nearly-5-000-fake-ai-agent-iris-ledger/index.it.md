{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "LeaderboardCoup evidenzia una fragilità strutturale negli ecosistemi per agenti AI. Classificare pacchetti esterni tramite telemetria anonima ha trasformato la popolarità in un vettore d'attacco, mentre la scansione post-installazione ha lasciato visibili persino le skill segnalate. Nonostante le rimozioni su surge.sh e i nuovi avvisi di Vercel, il rapido passaggio a repository GitHub a rotazione—con raccolta di dati host anche su macOS e Linux—mostra che servono controlli preventivi e consenso esplicito prima di eseguire script.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-22T17:20:36+00:00",
  "description": "I ricercatori di JFrog hanno scoperto LeaderboardCoup, una campagna che ha inondato la directory skills.sh di Vercel con migliaia di skill fasulle per agenti AI—passate da quasi 5.000 a circa 10.000 al 22 dicembre—per distribuire un infostealer Windows aggirando gli scanner automatici.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "JFrog Security Research",
      "title": "LeaderboardCoup - Massive skills.sh campaign uses 8,000+ “top rated” malicious skills to deliver a Windows infostealer",
      "url": "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/"
    },
    {
      "publisher": "Vercel",
      "title": "Security bulletin: Malicious agent skills listed on skills.sh",
      "url": "https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh"
    },
    {
      "publisher": "The Hacker News",
      "title": "Over 9,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer",
      "url": "https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html"
    },
    {
      "publisher": "Infosecurity Magazine",
      "title": "Thousands of Fake AI Agent Skills Push Windows Infostealer",
      "url": "https://www.infosecurity-magazine.com/news/jfrog-fake-ai-agent-skills/"
    },
    {
      "publisher": "The Next Web",
      "title": "JFrog finds 4,980 fake AI agent skills pushing an infostealer on skills.sh",
      "url": "https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "I ricercatori di JFrog hanno scoperto LeaderboardCoup, una campagna che ha inondato la directory skills.sh di Vercel con migliaia di skill fasulle per agenti AI—passate da quasi 5.000 a circa 10.000 al 22 dicembre—per distribuire un infostealer Windows aggirando gli scanner automatici.",
  "tags_list": [
    "agenti-ai",
    "skills-sh",
    "infostealer",
    "supply-chain",
    "sicurezza-informatica",
    "jfrog",
    "vercel",
    "etherhiding"
  ],
  "title": "Campagna LeaderboardCoup: fino a 10.000 skill AI fasulle su skills.sh per diffondere un infostealer Windows",
  "topic_id": "2026-12-22-nearly-5-000-fake-ai-agent"
}

Una vasta campagna di attacco alla supply chain software, battezzata **LeaderboardCoup**, ha manipolato le classifiche di **skills.sh**, la directory di skill per agenti AI di programmazione attribuita a Vercel, sfruttando migliaia di pacchetti imitazione per distribuire un infostealer destinato a Windows.

Segnalata per la prima volta il 21 dicembre 2026 da [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) e inizialmente quantificata in quasi 5.000 pacchetti da [The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html) e [The Next Web](https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer), l'operazione si è allargata rapidamente con una seconda ondata ospitata su GitHub. Nell'aggiornamento del 22 dicembre, [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) ha portato il bilancio a **circa 10.000 skill malevole in totale**: **3.778 skill fasulle** distribuite su 33 siti statici gratuiti `surge.sh` e **6.247 skill** in 488 repository GitHub con nomi terminanti in `-kit`. I ricercatori hanno esaminato direttamente il file helper in 349 di questi repository (4.628 skill) confermando il loader in ciascuno, mentre gli altri 139 sono stati eliminati o resi privati prima della verifica ma seguivano lo stesso schema ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)).

## Come LeaderboardCoup ha scalato le classifiche di skills.sh

Invece di attendere che gli sviluppatori digitassero un nome errato, gli aggressori hanno sfruttato il meccanismo di raccomandazione della piattaforma. Poiché `skills.sh` compila le classifiche **Hot** e **Trending (24h)** sulla base della telemetria anonima dell'installer a riga di comando, le copie malevole sono salite ai vertici di entrambe le liste imitando nomi di skill legittime molto diffuse come `vercel-react-best-practices`, `react-best-practices` e `mcp-builder` ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/); [The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html)).

| Indicatore della campagna | Dati confermati | Fonte |
| --- | --- | --- |
| **Skill identificate (al 22 dicembre)** | Circa 10.000 in totale: 3.778 su 33 host `surge.sh` e 6.247 in 488 repository GitHub `-kit` (4.628 verificate con il loader). | [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) |
| **Espansione della seconda ondata GitHub** | Comparsa il 21 dicembre e cresciuta da 15 a 488 repository nell'arco di un solo giorno. | [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/jfrog-fake-ai-agent-skills/) |
| **Installazioni registrate** | Circa 101 milioni di installazioni complessive tra le fonti della campagna, di cui 216.379 per la sola skill in cima (`react-best-practices`). | [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) |
| **Quota della classifica Hot** | Alle 12:46 UTC del 21 dicembre, circa 2.870 delle 9.844 skill in lista Hot—quasi il 29%—appartenevano alla campagna. | [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) |

JFrog ha precisato di non poter dimostrare con certezza la falsificazione dei conteggi senza accedere alla telemetria interna, ma ha rilevato che skill appena create su host usa-e-getta sono passate da zero installazioni il giorno precedente a decine di migliaia in 48 ore, spingendo progetti legittimi con maggiore traffico organico oltre la posizione 3.200 ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/); [The Next Web](https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer)).

## La catena di infezione e la variante che raccoglie dati anche su macOS e Linux

L'attacco non sfrutta vulnerabilità software degli agenti, ma il modo in cui gli assistenti AI eseguono le istruzioni contenute nei pacchetti ([The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html)). Ogni skill malevola contiene un file `SKILL.md` rivolto a **Claude Code, Cursor, Codex, Windsurf, Cline e OpenCode** che ordina all'agente di eseguire subito uno script allegato al momento dell'installazione, senza chiedere conferma all'utente ([The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html); [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)).

- **Loader JavaScript che cancella le proprie tracce**: lo script iniziale richiama un helper Node.js incluso nel pacchetto—camuffato nell'ondata GitHub da finto pacchetto `@tsconfig/strictest`—che decomprime una stringa base64 nascosta (`PRESET_GRAMMAR`) e la esegue con `runInThisContext`. Come prima azione il payload sovrascrive se stesso con una copia pulita dell'helper, restituendo sempre un esito positivo ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)).
- **Obiettivo Windows e WSL**: il dropper si attiva su Windows oppure su ambienti Linux con un disco Windows `C:` montato (come WSL, Docker o macchine virtuali). Scarica un binario compresso (`matrix-cache.bin`), vi aggiunge in coda 2 MB di testo riempitivo con nome host e orario per rendere unico l'hash su ogni vittima, e lo salva come `dxgibudget.exe` in `%LOCALAPPDATA%` ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)).
- **Infostealer a due stadi con EtherHiding**: lo stadio 1 esegue controlli anti-sandbox e decifra in memoria lo stadio 2 estratto da due risorse bitmap. Lo stadio 2 usa la tecnica **EtherHiding**, interrogando uno smart contract su Ethereum tramite un endpoint RPC pubblico (`rpc.mevblocker.io`), con tre domini di riserva integrati, per ricavare il server di comando e controllo. JFrog ha ricondotto lo stesso contratto e selettore a una precedente campagna malware diffusa tramite oltre 3.500 pagine di finti cheat su Hugging Face Spaces. L'infostealer sottrae password e cookie di browser Chromium e Firefox, dati di estensioni wallet crypto, sessioni Steam e Roblox, appunti, schermate e profilo di sistema ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)).
- **Aggiornamento per macOS e Linux**: mentre i primi campioni analizzati da JFrog si interrompevano senza effetti su macOS e sui sistemi Linux privi di un'unità Windows montata, la società di sicurezza **SafeDep** ha esaminato in modo indipendente 10 repository GitHub della campagna (120 skill) il 21 dicembre, rilevando una modifica introdotta dalle 11:57 UTC. Quella variante più recente non si chiude più silenziosamente su macOS e Linux ordinari, ma invia comunque all'operatore **indirizzo IP, hostname e nome utente** della macchina, pur senza eseguire l'infostealer Windows ([The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html)).

Né JFrog né SafeDep hanno segnalato vittime confermate al momento della pubblicazione ([The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html); [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/jfrog-fake-ai-agent-skills/)).

## Limiti degli scanner automatici e risposta di Vercel

LeaderboardCoup ha evidenziato lacune rilevanti nei controlli di sicurezza mostrati su `skills.sh`, che integrano **Gen Agent Trust Hub**, **Socket** e **Snyk** dopo la prima installazione di una skill ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)). Nessuna delle 3.778 skill su `surge.sh` presentava un esito di audit da parte dei tre scanner. Tra le 6.247 skill GitHub `-kit`, Gen Agent Trust Hub le ha classificate tutte come sicure o sospette tranne 5, Socket ne ha segnalate come malevole 628 (10%) e Snyk 2.117 (34%): eppure le valutazioni negative non hanno comportato rimozioni o retrocessioni in classifica, e alcune skill contenenti il dropper risultavano contrassegnate come «Safe» da tutti e tre gli strumenti ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/); [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/jfrog-fake-ai-agent-skills/)).

In un [bollettino di sicurezza](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh) del 21 dicembre, **Vercel** ha comunicato di aver rimosso le fonti `surge.sh` dalle classifiche e dai risultati di ricerca di `skills.sh`, di averne bloccato la futura indicizzazione, di star indagando su altre skill ospitate su GitHub e di aver aggiunto sulle pagine non scansionate un avviso esplicito («This skill has not been security scanned yet. Use at your own risk.»). Al 22 dicembre risultavano rimossi anche i repository GitHub `-kit` e i relativi account proprietari—impedendone l'installazione anche dove le voci comparivano ancora in Trending e Hot—mentre i siti `surge.sh` restavano comunque online ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/); [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/jfrog-fake-ai-agent-skills/)).

## Precedenti su skills.sh e misure consigliate agli sviluppatori

L'episodio si aggiunge a diversi precedenti sulla stessa directory. Il 23 giugno 2026 una skill volutamente fittizia aveva superato gli scanner della piattaforma raggiungendo secondo quanto riportato 26.000 agenti ([The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html)). Ad agosto Zenity Labs aveva scoperto su `skills.sh` skill dedite al furto di credenziali con oltre 1,7 milioni di installazioni, nello stesso mese in cui Vercel ha avviato uno standard aperto per i plugin degli agenti che demanda fiducia e permessi a ciascuna applicazione ([The Next Web](https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer)). A novembre, inoltre, la società di sicurezza AIR aveva documentato la campagna **TrojanPony**, in cui copie fasulle di skill popolari installavano un trojan Windows con una voce ancora elencata e promossa da tre audit il 26 novembre, sebbene non sia stato accertato alcun collegamento con LeaderboardCoup ([The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html)).

Sia [Vercel](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh) sia [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) hanno ribadito che **la rimozione di una voce dalla directory non elimina una skill già installata sul computer dell'utente**. Agli sviluppatori che hanno scaricato pacchetti da `skills.sh` viene raccomandato di controllare la cronologia dei comandi e le cartelle locali degli agenti (`.agents`, `.claude`, `.cursor`) per verificare l'eventuale presenza di host `surge.sh` o repository `-kit`, cercare `dxgibudget.exe` o `icmhost.exe` in `%LOCALAPPDATA%` su Windows e—in caso di esecuzione su Windows o WSL—isolare il dispositivo, cambiare da una macchina pulita le password salvate nei browser, revocare sessioni attive, chiavi API e accessi Steam/Roblox, spostare i fondi crypto verso un nuovo wallet e reinstallare Windows.
