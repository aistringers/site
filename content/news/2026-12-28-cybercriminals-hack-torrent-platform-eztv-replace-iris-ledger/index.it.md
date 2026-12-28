{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "Il dato più istruttivo della violazione di EZTV è quanto in fretta saltino i consueti segnali di fiducia quando viene compromesso un catalogo molto frequentato. Anche i nuovi caricamenti sono stati sostituiti in pochi minuti, l'eseguibile aveva una firma digitale e quasi tutti gli antivirus su VirusTotal non hanno rilevato il primo campione. Né una scansione pulita né una pagina di stato rassicurante hanno protetto gli utenti. L'unico campanello d'allarme affidabile restava il formato del file: un episodio televisivo è un video, mai un programma chiuso in un archivio compresso.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-28T15:29:32+00:00",
  "description": "Un'analisi di TorrentFreak ha rilevato che 498 collegamenti su 500 su EZTV portano ad archivi ZIP con un eseguibile Windows dotato di firma digitale, quasi invisibile agli antivirus su VirusTotal, pochi giorni dopo gli attacchi con IA contro Vimm's Lair e altri quattro siti.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "TorrentFreak",
      "title": "Popular Torrent Site EZTV Hacked, TV Shows Replaced With Windows Malware",
      "url": "https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/"
    },
    {
      "publisher": "Notebookcheck",
      "title": "Torrent site EZTV hacked to deliver Windows malware instead of TV show episodes",
      "url": "https://www.notebookcheck.net/Torrent-site-EZTV-hacked-to-deliver-Windows-malware-instead-of-TV-show-episodes.1489315.0.html"
    },
    {
      "publisher": "Tom's Hardware",
      "title": "Popular torrent site EZTV hijacked with Windows malware — 498 of 500 tested listings affected, some antivirus tools fail to flag it",
      "url": "https://www.tomshardware.com/tech-industry/cyber-security/popular-torrent-site-eztv-hijacked-with-windows-malware-498-of-500-tested-listings-affected-some-antivirus-tools-fail-to-flag-it"
    },
    {
      "publisher": "Security Affairs",
      "title": "EZTV Hacked: Hundreds of TV Downloads Swapped for Windows Malware",
      "url": "https://securityaffairs.com/206695/hacking/eztv-hacked-hundreds-of-tv-downloads-swapped-for-windows-malware.html"
    },
    {
      "publisher": "Help Desk Geek",
      "title": "EZTV reportedly compromised to distribute Windows malware through download links",
      "url": "https://helpdeskgeek.com/eztv-reportedly-compromised-windows-malware-download-links/"
    },
    {
      "publisher": "Censys",
      "title": "Russian-language operator leverages Agentic Offensive Framework to swap downloads on ROM, game-mod, and software sites for malware",
      "url": "https://censys.com/blog/agentic-offensive-framework-rom-game-mod-malware/"
    },
    {
      "publisher": "Vimm's Lair",
      "title": "News: December 23, 2026",
      "url": "https://vimm.net/bbs/?Post=40832"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Un'analisi di TorrentFreak ha rilevato che 498 collegamenti su 500 su EZTV portano ad archivi ZIP con un eseguibile Windows dotato di firma digitale, quasi invisibile agli antivirus su VirusTotal, pochi giorni dopo gli attacchi con IA contro Vimm's Lair e altri quattro siti.",
  "tags_list": [
    "sicurezza-informatica",
    "malware",
    "windows",
    "eztv",
    "torrent",
    "virustotal",
    "vimms-lair",
    "sicurezza-ia"
  ],
  "title": "Hacker violano la piattaforma torrent EZTV e sostituiscono le serie TV con malware per Windows",
  "topic_id": "2026-12-28-cybercriminals-hack-torrent-platform-eztv-replace"
}

Un gruppo di criminali informatici ha compromesso la storica piattaforma torrent dedicata alle serie televisive **EZTV**, sostituendo quasi tutti i download verificati con software malevolo per **Microsoft Windows** camuffato da episodi TV ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Security Affairs](https://securityaffairs.com/206695/hacking/eztv-hacked-hundreds-of-tv-downloads-swapped-for-windows-malware.html)). In un'indagine pubblicata il 26 dicembre 2026, **TorrentFreak** ha controllato 500 schede tramite l'**API pubblica** del sito (l'interfaccia usata da applicazioni e ricercatori per interrogare automaticamente il catalogo) scoprendo che **498 indirizzavano a un archivio compresso `.zip`** anziché a un normale file video come `.mkv` o `.mp4` ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Notebookcheck](https://www.notebookcheck.net/Torrent-site-EZTV-hacked-to-deliver-Windows-malware-instead-of-TV-show-episodes.1489315.0.html)).

La manomissione riguarda sia i **collegamenti magnet** (link testuali che identificano un file sulla rete BitTorrent senza scaricare un file separato) sia i file `.torrent`, colpendo non solo le uscite recenti ma anche voci di archivio vecchie di dieci anni, tra cui episodi di *Game of Thrones* risalenti al 2016 ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/)). Nemmeno le due eccezioni emerse nel campione—caricamenti appena pubblicati che sabato sera figuravano ancora come video regolari—sono rimaste al sicuro: pochi minuti dopo, aprendo uno di quei torrent in un programma BitTorrent (*client*), anche quel collegamento si era trasformato in un file `.zip` ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Notebookcheck](https://www.notebookcheck.net/Torrent-site-EZTV-hacked-to-deliver-Windows-malware-instead-of-TV-show-episodes.1489315.0.html)). Almeno uno dei siti copia (*mirror*) ufficiali di EZTV distribuiva gli stessi collegamenti compromessi, mentre la pagina principale non riportava alcun avviso e la pagina di stato continuava a indicare che tutti i sistemi erano pienamente operativi ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/)).

## Come cambia l'esca e come agisce il programma malevolo

Il problema è emerso il giorno di Natale, quando un utente del forum ufficiale di EZTV—seguito subito da altre segnalazioni su Reddit—ha notato che ricerche diverse rimandavano tutte allo stesso archivio `.zip` intitolato a un episodio dell'anime *Devils' Crest* ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/popular-torrent-site-eztv-hijacked-with-windows-malware-498-of-500-tested-listings-affected-some-antivirus-tools-fail-to-flag-it)). Gli aggressori hanno però corretto il tiro in fretta, facendo sì che ogni archivio assuma esattamente il titolo della serie e il numero dell'episodio cercati dall'utente, così da ridurre i sospetti prima dell'apertura ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/popular-torrent-site-eztv-hijacked-with-windows-malware-498-of-500-tested-listings-affected-some-antivirus-tools-fail-to-flag-it)).

Dentro l'archivio compresso si trovano un file di istruzioni (*readme*) e un eseguibile per Microsoft Windows dotato di **firma digitale**—un certificato crittografico usato di norma per attestare l'identità di chi pubblica un programma—comparso per la prima volta su **VirusTotal** (il portale che analizza i file sospetti con decine di motori antivirus) all'inizio di dicembre, settimane prima della violazione di EZTV ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/)). Secondo l'analisi automatizzata di VirusTotal, un componente **Python** manipolato all'interno del pacchetto contatta un server remoto all'avvio, scarica sul computer un secondo programma e lo esegue ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Notebookcheck](https://www.notebookcheck.net/Torrent-site-EZTV-hacked-to-deliver-Windows-malware-instead-of-TV-show-episodes.1489315.0.html)). Le funzioni precise di questo file di seconda fase non sono state ancora chiarite ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Security Affairs](https://securityaffairs.com/206695/hacking/eztv-hacked-hundreds-of-tv-downloads-swapped-for-windows-malware.html)).

Il tasso di rilevamento su una versione iniziale e più piccola dell'archivio è apparso molto basso. TorrentFreak ha registrato appena **6 segnalazioni su 64 motori antivirus** su VirusTotal, sebbene alcuni utenti abbiano riferito un blocco da parte di **Microsoft Windows Defender** ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/)). Quando **Notebookcheck** ha ricontrollato la scheda su VirusTotal il 27 dicembre, solo **5 motori su 63** segnalavano il file—tra cui quelli di Google e Kaspersky, ma non quello di Microsoft—a conferma che il rilevamento varia tra le varianti e che una scansione negativa non equivale a una garanzia di sicurezza ([Notebookcheck](https://www.notebookcheck.net/Torrent-site-EZTV-hacked-to-deliver-Windows-malware-instead-of-TV-show-episodes.1489315.0.html); [Security Affairs](https://securityaffairs.com/206695/hacking/eztv-hacked-hundreds-of-tv-downloads-swapped-for-windows-malware.html)).

## EZTV a confronto con l'ondata di attacchi con IA di dicembre

| Episodio | Piattaforme colpite | Tecnica e file malevolo | Attribuzione e possibili legami |
| --- | --- | --- | --- |
| **Violazione di EZTV** (emersa il 25 dicembre 2026) | Catalogo EZTV (498 schede su 500 esaminate, fino al 2016) e almeno un mirror ufficiale. | Collegamenti magnet e file `.torrent` sostituiti con archivi `.zip` dal nome dell'episodio, contenenti un eseguibile Windows firmato che scarica un secondo file ignoto. | Ignota; nessuna sovrapposizione di server o file con la campagna rilevata da Censys. I link puntano a un server etichettato **ARTEX** su ThreatFox con confidenza al 50% (non provato). |
| **Ondata documentata da Censys** (20–22 dicembre 2026) | Cinque siti di download: **Vimm's Lair**, **MyRealGames**, **Ziperto**, **Windows10Download** ed **ETS2World** (più dati account da MemuPlay e SoftDeluxe). | Pulsanti di download alterati e archivi `.zip` con il nome del gioco, incluso il caricatore `setup-instaler.exe` che aggiungeva esclusioni in **Microsoft Defender** e installava un bot di controllo remoto (`Mops Stealer` / `RuntimeBroker.exe`). | Attribuita da **Censys** a un operatore russofono che guidava **PentestCode**, agente IA open source per test di intrusione; nessun legame confermato con EZTV. |

*Fonti: [TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/), [Censys](https://censys.com/blog/agentic-offensive-framework-rom-game-mod-malware/), [Vimm's Lair](https://vimm.net/bbs/?Post=40832), [Help Desk Geek](https://helpdeskgeek.com/eztv-reportedly-compromised-windows-malware-download-links/).*

## Indizi non confermati sull'uso dell'IA e contesto di dicembre

L'incidente colpisce un nome storico ma già segnato da un passaggio travagliato: attivo da circa vent'anni, il gruppo originario di EZTV si era ritirato nel 2015 dopo un'acquisizione ostile, mentre chi aveva preso il controllo aveva mantenuto vivo il marchio ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/)). Alla fine di dicembre i gestori attuali non avevano ancora diffuso comunicazioni pubbliche, lasciando senza risposta come gli aggressori siano entrati nei sistemi e se abbiano avuto accesso ad account o password degli utenti ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Help Desk Geek](https://helpdeskgeek.com/eztv-reportedly-compromised-windows-malware-download-links/)).

L'attacco segue di pochi giorni una distinta ondata di sostituzioni malevole analizzata dalla società di sicurezza **Censys** il 22 dicembre ([Censys](https://censys.com/blog/agentic-offensive-framework-rom-game-mod-malware/)). In quel caso, una cartella lasciata esposta sul server dell'aggressore ha mostrato un operatore di lingua russa mentre impartiva istruzioni a **PentestCode**—un agente open source di intelligenza artificiale per test di penetrazione—per manomettere i download di cinque portali: l'archivio di videogiochi retrò **Vimm's Lair**, **MyRealGames**, **Ziperto**, **Windows10Download** ed **ETS2World** ([Censys](https://censys.com/blog/agentic-offensive-framework-rom-game-mod-malware/)). Gli amministratori di Vimm's Lair hanno confermato un attacco con IA generativa avvenuto il 21 dicembre, durante il quale i download di immagini di gioco (*ROM*) ed emulatori sono stati dirottati verso l'eseguibile **Mops Stealer** prima della bonifica e del ripristino dei file ([Vimm's Lair](https://vimm.net/bbs/?Post=40832)). Secondo Censys, il programma `setup-instaler.exe` usato in quella campagna aggiungeva eccezioni in Microsoft Defender prima di installare un bot di controllo remoto ([Censys](https://censys.com/blog/agentic-offensive-framework-rom-game-mod-malware/)).

Nonostante la somiglianza del metodo—eseguibili Windows nascosti in archivi `.zip` con il titolo cercato dall'utente—**non esiste alcuna prova che colleghi le due campagne**. Il rapporto di Censys non cita EZTV e TorrentFreak non ha riscontrato server o file in comune ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/)). I nuovi collegamenti magnet di EZTV rimandano tuttavia a un server censito nel database pubblico di indicatori di minaccia **ThreatFox** con l'etichetta **ARTEX**, un diverso strumento di intrusione basato su IA, ma con un livello di confidenza fermo al 50% che non dimostra il suo impiego contro EZTV ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/)).

## Cosa fare per gli utenti Windows e i sistemi automatici

Le testate specializzate chiariscono che si tratta della compromissione di un sito di terze parti e non di una vulnerabilità di Microsoft Windows: non risultano infatti avvisi di sicurezza né aggiornamenti correttivi di Microsoft legati a EZTV ([Help Desk Geek](https://helpdeskgeek.com/eztv-reportedly-compromised-windows-malware-download-links/)). Poiché l'eseguibile è pensato per Windows, gli utenti Linux e macOS potrebbero non essere coinvolti, ma **Tom's Hardware** precisa che i ricercatori non hanno ancora verificato ufficialmente questo aspetto ([Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/popular-torrent-site-eztv-hijacked-with-windows-malware-498-of-500-tested-listings-affected-some-antivirus-tools-fail-to-flag-it)).

Un rischio aggiuntivo riguarda chi utilizza **strumenti di scaricamento automatico**—come gli stack software dedicati alla gestione automatizzata dei torrent (noti come *arr stack*)—che possono scaricare gli archivi infetti senza intervento umano e andrebbero temporaneamente sospesi rispetto alle fonti EZTV ([Security Affairs](https://securityaffairs.com/206695/hacking/eztv-hacked-hundreds-of-tv-downloads-swapped-for-windows-malware.html); [Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/popular-torrent-site-eztv-hijacked-with-windows-malware-498-of-500-tested-listings-affected-some-antivirus-tools-fail-to-flag-it)). Chi ha soltanto scaricato un archivio `.zip` da EZTV deve eliminarlo senza estrarlo né aprirlo; chi invece ha già avviato l'eseguibile su un PC Windows dovrebbe considerare la macchina compromessa, scollegarla subito da Internet, cambiare le password importanti da un altro dispositivo pulito e procedere con una scansione approfondita o una reinstallazione completa del sistema operativo ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Help Desk Geek](https://helpdeskgeek.com/eztv-reportedly-compromised-windows-malware-download-links/)).
