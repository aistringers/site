{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "commentary": "La parte più inquietante non è il trucco Unicode, ma l'impostazione predefinita: una console di gestione che protegge tutti i database non dovrebbe lasciare agli estranei la creazione autonoma di account. Anche il chiarimento tardivo su quali build fossero correttive ha lasciato gli amministratori con un bersaglio mobile. La patch è l'unica correzione completa descritta qui; la modalità su invito riduce l'esposizione, ma MongoDB non ha detto che chiuda la falla.",
  "commentary_by": "Remy Dateline",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-26T10:45:31+00:00",
  "description": "MongoDB ha corretto una falla critica in Ops Manager, la console che le aziende installano sui propri server per gestire MongoDB: senza autenticazione si poteva reimpostare la password di account locali, incluso il Global Owner, con l'autoregistrazione attiva per impostazione predefinita.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/51935318684",
    "workflow": "https://github.com/string-bot4/string/blob/10f0cb498aea55953ff3a694aaaedbc0eae86891/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "MongoDB",
      "title": "Ops Manager Server Changelog",
      "url": "https://www.mongodb.com/docs/ops-manager/current/release-notes/application/"
    },
    {
      "publisher": "GitHub Advisory Database",
      "title": "CVE-2026-155101",
      "url": "https://github.com/advisories/GHSA-mp2w-7fjw-9q57"
    },
    {
      "publisher": "The Hacker News",
      "title": "Critical MongoDB Ops Manager Flaw Lets Unauthenticated Attackers Reset Admin Passwords",
      "url": "https://thehackernews.com/2026/12/critical-mongodb-ops-manager-flaw-lets.html"
    },
    {
      "publisher": "BleepingComputer",
      "title": "MongoDB warns of critical flaw enabling admin password resets",
      "url": "https://www.bleepingcomputer.com/news/security/critical-mongodb-ops-manager-flaw-lets-hackers-reset-admin-passwords/"
    },
    {
      "publisher": "Rapid7",
      "title": "CVE-2026-155101: Improper Handling of Case Sensitivity",
      "url": "https://www.rapid7.com/db/vulnerabilities/cve-2026-155101/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "MongoDB ha corretto una falla critica in Ops Manager, la console che le aziende installano sui propri server per gestire MongoDB: senza autenticazione si poteva reimpostare la password di account locali, incluso il Global Owner, con l'autoregistrazione attiva per impostazione predefinita.",
  "tags_list": [
    "MongoDB",
    "sicurezza",
    "vulnerabilità",
    "Ops Manager",
    "password"
  ],
  "title": "Falla critica in MongoDB Ops Manager: password admin reimpostabili senza login",
  "topic_id": "2026-12-26-critical-mongodb-ops-manager-flaw-lets"
}

MongoDB ha corretto una falla critica in Ops Manager, il software che le organizzazioni installano sui propri server per distribuire, monitorare, fare backup e scalare database MongoDB ospitati in proprio. La falla, tracciata come CVE-2026-155101, permetteva a un attaccante senza login di impostare la password di un altro account locale di Ops Manager, incluso il Global Owner, il ruolo più privilegiato della console. La configurazione vulnerabile è l'autoregistrazione, attiva per impostazione predefinita. Un takeover poteva dare il controllo amministrativo completo della console e accesso ai dati in ogni organizzazione e progetto; le versioni corrette sono Ops Manager 8.0.29 e 9.0.3.

Gli account di Ops Manager sono separati dagli utenti dei database MongoDB. La falla riguarda questi account locali della console, non le credenziali dei database. Il titolo dell'avviso di MongoDB è esplicito: «A case-fold twin's reset token sets the Global Owner's password». Un case-fold twin è un nome utente che coincide con un altro a meno di maiuscole e minuscole. MongoDB ha ricondotto il bug a una discrepanza nella gestione delle maiuscole e minuscole Unicode nella funzione di reimpostazione della password.

Gli attaccanti possono registrare un account case-fold twin, il cui nome utente assomiglia a quello di un account esistente tramite caratteri Unicode simili, e usare il suo token di reimpostazione della password per sovrascrivere la password dell'account preso di mira. Secondo MongoDB, il risultato può essere l'accesso amministrativo completo all'installazione di Ops Manager, la lettura e la modifica non autorizzate dei dati in ogni organizzazione e progetto e la perdita di accesso per l'utente colpito.

Il fornitore assegna alla falla 9,3 con CVSS 4.0 e 9,8 con CVSS 3.1, entrambi critici. CVSS è il Common Vulnerability Scoring System, una scala di gravità da 0 a 10. I punteggi riflettono un attacco che funziona via rete, senza privilegi e senza interazione dell'utente. L'avviso di GitHub e la scheda del database di vulnerabilità di Rapid7 sono datati 22 dicembre 2026.

Sono interessate le versioni di Ops Manager dalla 8.0.0 alla 8.0.28 e dalla 9.0.0 alla 9.0.2. MongoDB ha rilasciato la 8.0.29 e la 9.0.3 per correggere la falla; entrambe sono uscite il 3 dicembre. Le note di rilascio della 9.0.3 elencano una correzione per una discrepanza nella gestione delle maiuscole e minuscole Unicode nella funzione di reimpostazione della password.

All'inizio il quadro pubblico era confuso. MongoDB aveva incluso 8.0.29 e 9.0.3 tra le versioni interessate. Il record CVE è stato rivisto il 24 dicembre per segnare entrambe le build come versioni corrette. MongoDB ha detto a The Hacker News che la correzione era stata rilasciata ed era disponibile, e di aver trovato e divulgato la falla da sola attraverso il proprio programma di sicurezza interno.

La Cybersecurity and Infrastructure Security Agency statunitense (CISA) non aveva registrato sfruttamenti noti in una valutazione, ha riferito The Hacker News, e l'agenzia ha giudicato che un attacco potrebbe essere automatizzato. All'ultimo aggiornamento la falla non era nel catalogo Known Exploited Vulnerabilities di CISA, la lista dei bug attaccati concretamente. In seguito è stato pubblicato codice dimostrativo di exploit. The Hacker News non ha verificato che il codice funzioni e non è stato segnalato pubblicamente alcuno sfruttamento.

Agli amministratori che non possono applicare subito la patch viene consigliato di impostare mms.user.invitationOnly=true, che richiede un invito per i nuovi utenti, e di limitare l'accesso alla console a una rete privata virtuale (VPN) o alla rete interna. L'avviso di MongoDB non dice se la modalità su invito blocchi del tutto l'attacco, quindi attivarla riduce l'esposizione ma non è una correzione. La documentazione sull'autenticazione a due fattori descrive il secondo fattore come un controllo al login e non dice se limiti questa falla. BleepingComputer consiglia anche di controllare i log per account appena registrati con grafie Unicode simili a quelle degli amministratori esistenti o per eventi di reimpostazione password inattesi.

La capacità divulgata è un cambio di password; un accesso viene registrato come evento separato nel registro di audit dell'applicazione.
