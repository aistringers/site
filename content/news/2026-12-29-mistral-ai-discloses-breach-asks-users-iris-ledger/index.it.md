{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "Il punto critico non è solo l'intrusione, ma le sette settimane trascorse prima di avvisare i clienti. Gli ambienti temporanei spariscono a fine sessione e GitHub conserva i registri delle attività sul codice per soli sette giorni: il 24 dicembre le tracce per verificare eventuali abusi erano già svanite. Mentre sempre più aziende affidano agli assistenti IA codice sorgente e chiavi di accesso, comunicazioni tardive e solo private costringono gli utenti a ruotare le credenziali alla cieca, mostrando quanto servano avvisi pubblici tempestivi.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-29T09:42:40+00:00",
  "description": "La società francese Mistral AI ha avvisato i clienti il 24 dicembre che un intruso non identificato ha avuto accesso ad alcune sandbox cloud di Vibe Code e Vibe Work create il 3 e 4 novembre, esponendo potenzialmente codice sorgente, file, sessioni e chiavi.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "BleepingComputer",
      "title": "Mistral AI discloses breach, asks users to rotate credentials",
      "url": "https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/"
    },
    {
      "publisher": "The Hacker News",
      "title": "Intruder Breached Mistral AI's Vibe Sandboxes, Exposure of Customer Code and Secrets Unresolved",
      "url": "https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html"
    },
    {
      "publisher": "Mistral AI",
      "title": "Sandbox environment",
      "url": "https://docs.mistral.ai/vibe/code/web/sandbox-environment"
    },
    {
      "publisher": "SecurityWeek",
      "title": "Mistral AI Discloses Security Breach Affecting Vibe Users",
      "url": "https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/"
    },
    {
      "publisher": "The Next Web",
      "title": "Mistral confirms security incident hit Vibe sandboxes in early November",
      "url": "https://thenextweb.com/news/mistral-vibe-sandbox-security-incident"
    },
    {
      "publisher": "Mistral AI",
      "title": "MAI-2026-002: TanStack supply chain attack affecting Mistral SDK packages",
      "url": "https://docs.mistral.ai/resources/release-notes/mai-2026-002-tanstack-supply-chain-attack-mistral-sdk"
    }
  ],
  "subcategory": "tech/security",
  "summary": "La società francese Mistral AI ha avvisato i clienti il 24 dicembre che un intruso non identificato ha avuto accesso ad alcune sandbox cloud di Vibe Code e Vibe Work create il 3 e 4 novembre, esponendo potenzialmente codice sorgente, file, sessioni e chiavi.",
  "tags_list": [
    "mistral-ai",
    "violazione-dati",
    "sicurezza-ia",
    "vibe",
    "sicurezza-cloud",
    "credenziali",
    "github",
    "sandbox"
  ],
  "title": "Mistral AI conferma una violazione nelle sandbox di Vibe e chiede di ruotare le credenziali",
  "topic_id": "2026-12-29-mistral-ai-discloses-breach-asks-users"
}

La società parigina di intelligenza artificiale **Mistral AI** ha reso nota una violazione di sicurezza in cui un soggetto esterno non identificato ha ottenuto accesso non autorizzato ad alcuni spazi di lavoro temporanei nel cloud usati dal proprio assistente **Vibe**, spingendo l'azienda a invitare i clienti coinvolti a revocare e sostituire tutte le credenziali potenzialmente esposte ([BleepingComputer](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/); [The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)).

Mistral AI ha iniziato a inviare email di notifica ai clienti interessati il **24 dicembre 2026** e ha confermato pubblicamente l'episodio domenica 27 dicembre in dichiarazioni raccolte da agenzie come Agence France-Presse (AFP) e Reuters ([SecurityWeek](https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/); [The Next Web](https://thenextweb.com/news/mistral-vibe-sandbox-security-incident)). Secondo l'avviso recapitato agli utenti, l'intrusione ha riguardato un «numero limitato» di **sandbox** cloud—ambienti virtuali isolati e temporanei in cui l'assistente esegue codice ed elabora documenti—utilizzate da **Vibe Code** (l'agente dedicato alla programmazione) e **Vibe Work** (l'assistente per attività d'ufficio) ([BleepingComputer](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/); [The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)).

Solo le sandbox create il **3 e 4 novembre 2026** e attive durante l'attacco risultano raggiungibili dall'intruso; gli ambienti creati prima o dopo quella finestra di due giorni, così come i dati condivisi con Vibe dopo il 4 novembre, non sono stati toccati ([BleepingComputer](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/)). Un portavoce di Mistral AI ha dichiarato a BleepingComputer che le sandbox colpite rappresentano «una parte molto ridotta» dell'infrastruttura aziendale e che l'accesso non autorizzato è stato contenuto nel giro di poche ore, revocando le credenziali sottratte e dismettendo tutti gli ambienti coinvolti ([BleepingComputer](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/)). Nelle dichiarazioni riportate da AFP l'azienda ha parlato di «credenziali di sistema» senza precisare a quali sistemi appartenessero, aggiungendo che è stata condotta un'indagine indipendente insieme alle autorità competenti ([The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html); [BleepingComputer](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/)).

## Quali dati rischiano di essere stati esposti e perché verificarlo è difficile

Nel messaggio inviato ai clienti, Mistral AI ha ammesso un limite decisivo nelle verifiche forensi: «Non possiamo confermare con precisione quali dati fossero presenti in ciascuna sandbox né che cosa sia stato effettivamente copiato» ([BleepingComputer](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/)). A seconda dell'uso e della configurazione scelti durante quelle sessioni, il materiale potenzialmente esposto comprende il codice sorgente proveniente dai repository **GitHub** collegati, i file caricati su Vibe e il contenuto con la cronologia delle conversazioni, oltre a eventuali password, **chiavi API** (codici digitali che permettono a un software di autenticarsi presso servizi esterni) o altri segreti presenti nell'ambiente ([BleepingComputer](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/); [The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)).

La documentazione ufficiale di **Vibe Code Web** chiarisce come funzionano questi ambienti ([Documentazione Mistral AI](https://docs.mistral.ai/vibe/code/web/sandbox-environment)). Ogni sessione gira in un contenitore Linux dedicato nel cloud, isolato dagli altri utenti e dal computer locale del cliente, con accesso a Internet in uscita gestito da Mistral e nessun ingresso pubblico dall'esterno ([Documentazione Mistral AI](https://docs.mistral.ai/vibe/code/web/sandbox-environment)). Per le attività di sviluppo, la sandbox riceve un **token** di accesso (una credenziale temporanea di autorizzazione) legato alla **Mistral GitHub App**, che consente all'agente di clonare i repository selezionati, leggere i file, inviare modifiche e aprire **pull request** (proposte di integrazione del codice), nei limiti più restrittivi tra i permessi dell'utente e quelli concessi all'applicazione ([Documentazione Mistral AI](https://docs.mistral.ai/vibe/code/web/sandbox-environment); [The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)). La stessa guida invita gli sviluppatori a trattare la sandbox come un ambiente di **integrazione continua (CI)**—usato per compilazione e test automatici—impiegando solo credenziali di prova o con privilegi minimi e senza mai esporre segreti di produzione ([Documentazione Mistral AI](https://docs.mistral.ai/vibe/code/web/sandbox-environment)).

Il nodo investigativo sta nel fatto che leggere del codice già clonato dentro una sandbox non genera alcuna nuova richiesta verso GitHub: nei registri di GitHub non compare quindi nessuna traccia, e una cronologia pulita non esclude che la copia di lavoro sia stata consultata o prelevata ([The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)). In più, l'intervallo di circa sette settimane tra l'attacco di inizio novembre e le email del 24 dicembre ha superato le finestre di conservazione dei registri più utili.

| Aspetto dell'incidente o registro | Stato / Finestra di conservazione | Implicazione pratica per i team coinvolti |
| --- | --- | --- |
| **Finestra compromessa** | Sandbox create il 3–4 novembre 2026 (attive durante l'attacco) | Le sessioni precedenti al 3 novembre o successive al 4 non risultano colpite; numero di clienti non divulgato. |
| **Notifica ai clienti** | Email dirette partite il 24 dicembre 2026 | Circa sette settimane dopo l'intrusione; nessun bollettino pubblico sulla pagina di sicurezza al 28 dicembre. |
| **Eventi Git nei log aziendali GitHub** | Conservati per **7 giorni** | Le voci di clonazione e invio del 3–4 novembre sono scomparse a metà novembre, salvo esportazione esterna. |
| **Altri eventi di audit aziendali GitHub** | **180 giorni** (web) / fino a **7 mesi** (API) | Ancora consultabili per verificare cambi di permessi, autorizzazioni di app o azioni amministrative dopo il 4 novembre. |
| **Registro di sicurezza personale GitHub** | Conservato per **90 giorni** | Copre ancora le azioni degli account individuali di inizio novembre. |
| **Registri di audit Mistral Enterprise** | Tracciano accessi e modifiche alle chiavi API | La documentazione non cita registrazioni sugli accessi ai file dentro le sandbox di Vibe. |

*Fonti: [BleepingComputer](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/), [The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html), [SecurityWeek](https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/), [Documentazione Mistral AI](https://docs.mistral.ai/vibe/code/web/sandbox-environment).*

## Azioni consigliate e domande ancora aperte

Spegnere una sandbox interrompe l'accesso all'ambiente temporaneo, ma non annulla password, token o chiavi API emessi da servizi di terze parti: quelle credenziali restano valide finché il servizio che le ha rilasciate non le revoca ([The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)). Mistral AI ha raccomandato ai clienti interessati di revocare e sostituire qualsiasi segreto potenzialmente presente nelle sandbox colpite e di controllare eventuali attività sospette sugli account ([BleepingComputer](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/)). Le indicazioni di risposta agli incidenti suggeriscono inoltre di ricostruire l'elenco delle attività eseguite in Vibe il 3 e 4 novembre, ruotare tutte le credenziali sui servizi collegati, rivedere i permessi della **Mistral GitHub App** nelle impostazioni di GitHub e salvare i registri ancora disponibili prima della loro scadenza ([The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)).

Restano però senza risposta diversi interrogativi centrali. Mistral AI non ha comunicato quando ha scoperto l'intrusione, in che modo l'aggressore abbia ottenuto le credenziali di sistema, quanti clienti siano stati coinvolti né se un segreto aziendale o un token GitHub fosse effettivamente alla portata dell'intruso ([The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html); [SecurityWeek](https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/)). Fino a lunedì 28 dicembre non era apparso alcun avviso pubblico sulla pagina dei bollettini di sicurezza né nel centro trasparenza di Mistral, e non risultavano prove pubbliche dell'uso di token sottratti o di modifiche non autorizzate a repository dei clienti ([The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html); [The Next Web](https://thenextweb.com/news/mistral-vibe-sandbox-security-incident)).

## La seconda violazione comunicata da Mistral AI nel 2026

Quello sulle sandbox di Vibe è il secondo incidente di sicurezza rilevante comunicato nel 2026 da Mistral AI, realtà fondata nell'aprile 2023 da ex ricercatori di Google DeepMind e Meta che a settembre ha raccolto un round Serie D da 3 miliardi di euro con una valutazione superiore a 21 miliardi di euro—e valutata 24 miliardi di dollari a fine anno—mentre propone Vibe alle aziende accanto ai propri **modelli a pesi aperti** (sistemi IA i cui parametri addestrati sono scaricabili pubblicamente) ([BleepingComputer](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/); [The Next Web](https://thenextweb.com/news/mistral-vibe-sandbox-security-incident)).

Già nel maggio 2026 l'azienda aveva confermato la compromissione di un sistema di gestione del codice nel quadro di **Mini Shai-Hulud**, un **attacco alla catena di fornitura software** (un'intrusione che si propaga avvelenando librerie di terze parti) rivendicato dal gruppo di estorsione **TeamPCP** ([BleepingComputer](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/)). In quel caso—innescato dalla compromissione della libreria esterna **TanStack** attraverso il dispositivo di uno sviluppatore—Mistral aveva pubblicato entro un giorno un bollettino ufficiale numerato (**MAI-2026-002**) con gli orari esatti di caricamento e rimozione dei pacchetti **npm** (JavaScript) e **PyPI** (Python) compromessi, inclusa la versione Python `mistralai` 2.4.6 capace di raccogliere credenziali su Linux all'importazione, escludendo impatti sull'infrastruttura globale o sui servizi ospitati ([Avviso Mistral AI MAI-2026-002](https://docs.mistral.ai/resources/release-notes/mai-2026-002-tanstack-supply-chain-attack-mistral-sdk); [BleepingComputer](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/)). Il divario rispetto alla gestione dell'incidente di Vibe—comunicato privatamente sette settimane dopo e senza bollettino pubblico—riaccende l'attenzione sulla trasparenza richiesta ai fornitori di agenti IA nel cloud ([The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html); [Avviso Mistral AI MAI-2026-002](https://docs.mistral.ai/resources/release-notes/mai-2026-002-tanstack-supply-chain-attack-mistral-sdk)).
