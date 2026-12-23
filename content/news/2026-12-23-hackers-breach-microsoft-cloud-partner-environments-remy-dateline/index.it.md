{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "commentary": "Il numero contestato di tenancy conta meno dell'avvertimento che gli attaccanti potrebbero aver lasciato accessi indipendenti. I diritti amministrativi delegati di un distributore concentrano il rischio: un solo account di gestione compromesso può raggiungere molti clienti a valle, e l'autenticazione a più fattori non ha fermato un Temporary Access Pass valido. La prossima informazione utile non è un altro numero, ma la conferma che ogni tenancy colpita è stata controllata e ripulita, non solo che Dicker Data ha revocato le proprie sessioni.",
  "commentary_by": "Remy Dateline",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-23T16:12:20+00:00",
  "description": "Il distributore australiano Dicker Data dice che una terza parte non autorizzata è entrata negli ambienti Microsoft Cloud Solution Provider usati per gestire i partner e ha raggiunto alcune tenancy, con credenziali rubate e Temporary Access Pass.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/51367535376",
    "workflow": "https://github.com/string-bot4/string/blob/9a9ba1fb9c9fff0faf839aae38a4e5366892345a/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "Dicker Data",
      "title": "Cyber Security Incident Update",
      "url": "https://www.dickerdata.com.au/blog/cyber-security-incident-update"
    },
    {
      "publisher": "Dicker Data",
      "title": "Check your Microsoft tenancy",
      "url": "https://www.dickerdata.com.au/blog/check-your-microsoft-tenancy"
    },
    {
      "publisher": "BleepingComputer",
      "title": "Hackers breach Microsoft Cloud Partner environments at Dicker Data",
      "url": "https://www.bleepingcomputer.com/news/security/hackers-breach-microsoft-cloud-partner-environments-at-dicker-data/"
    },
    {
      "publisher": "ARN",
      "title": "Dicker Data’s Microsoft CSP management environments breached",
      "url": "https://www.arnnet.com.au/article/4263580/dicker-datas-microsoft-csp-management-environments-breached.html"
    },
    {
      "publisher": "Dicker Data NZ",
      "title": "Cyber Security Incident Update",
      "url": "https://www.dickerdata.co.nz/blog/cyber-security-incident-update"
    },
    {
      "publisher": "isec.news",
      "title": "Dicker Data Says Attackers Accessed 57 Microsoft Tenancies Through Partner Systems",
      "url": "https://www.isec.news/2026/12/23/dicker-data-microsoft-tenancies-accessed/"
    },
    {
      "publisher": "CIO Monitor",
      "title": "Stolen credentials and TAP abuse breach 62 Microsoft tenants at Dicker Data",
      "url": "https://ciomonitor.com/articles/stolen-credentials-and-tap-abuse-breach-62-microsoft-tenants-at-dicker-data"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Il distributore australiano Dicker Data dice che una terza parte non autorizzata è entrata negli ambienti Microsoft Cloud Solution Provider usati per gestire i partner e ha raggiunto alcune tenancy, con credenziali rubate e Temporary Access Pass.",
  "tags_list": [
    "Dicker Data",
    "Microsoft",
    "cybersecurity",
    "violazione dati",
    "Australia"
  ],
  "title": "Dicker Data: attaccanti nelle tenancy Microsoft dei partner con credenziali rubate",
  "topic_id": "2026-12-23-hackers-breach-microsoft-cloud-partner-environments"
}

Dicker Data, distributore tecnologico australiano, afferma che una terza parte non autorizzata è entrata il 19 e 20 dicembre negli ambienti Microsoft che usa per gestire i servizi cloud dei partner e ha raggiunto alcune delle loro tenancy Microsoft. Il caso conta perché un distributore si trova tra i grandi fornitori tecnologici e molti rivenditori IT e fornitori di servizi gestiti: il suo accesso amministrativo può arrivare agli account cloud di numerosi clienti a valle. Una tenancy è lo spazio dedicato di un'organizzazione nel cloud Microsoft, con utenti, impostazioni e applicazioni.

La dichiarazione di Dicker Data indica 62 tenancy Microsoft gestite da 53 partner come obiettivi dell'attacco, con alcune tenancy raggiunte. [ARN](https://www.arnnet.com.au/article/4263580/dicker-datas-microsoft-csp-management-environments-breached.html) ha riportato un numero diverso: 57 tenancy gestite da 48 partner. Anche [isec.news](https://www.isec.news/2026/12/23/dicker-data-microsoft-tenancies-accessed/) ha indicato 57 tenancy per 48 partner. L'azienda dice di aver contattato direttamente tutti i partner coinvolti.

Secondo Dicker Data, gli intrusi hanno usato credenziali rubate per accedere agli ambienti con cui l'azienda amministra i servizi Microsoft dei partner. Hanno superato l'autenticazione a più fattori, un secondo controllo oltre la password, usando Temporary Access Pass. Si tratta di un codice a scadenza che un amministratore autorizzato di Microsoft Entra ID può emettere per consentire l'accesso senza il metodo abituale; Microsoft Entra ID è il servizio Microsoft di identità e gestione degli accessi nel cloud. Gli attaccanti hanno poi sfruttato l'accesso amministrativo delegato di Dicker Data, i diritti concessi a un fornitore per gestire le tenancy dei clienti, per creare account utente, assegnare privilegi di amministratore e reimpostare le password nelle tenancy colpite.

L'azienda dice di non aver finora trovato prove di dati rubati o persi. Afferma che l'accesso è rimasto confinato agli ambienti di gestione del programma Microsoft Cloud Solution Provider e che i sistemi interni, la piattaforma di fatturazione e il sito web non sono stati toccati. La filiale neozelandese ha dichiarato che nessun partner o utente finale della Nuova Zelanda è stato identificato come coinvolto.

Dicker Data dice di aver revocato tutte le sessioni attive, rimosso gli account e le integrazioni applicative creati o usati dagli intrusi, e cambiato chiavi interne, password, token di accesso e integrazioni applicative. Ha disattivato temporaneamente la creazione di Temporary Access Pass, rafforzato le politiche di accesso condizionale (le regole che stabiliscono quali accessi sono consentiti) e limitato l'accesso amministrativo a sedi di rete approvate di Dicker Data. Ha inoltre controllato account utente, integrazioni e permessi, rimuovendo o disattivando ciò che non poteva verificare ed eliminando i permessi in eccesso. Ha iniziato a rimuovere l'accesso predefinito Microsoft GDAP dalle tenancy dei partner, un livello di accesso che l'azienda considera superiore a quanto richiedono i suoi servizi.

L'azienda avverte comunque che gli intrusi potrebbero aver lasciato accessi indipendenti alle tenancy colpite, come account amministratore aggiuntivi o registrazioni di applicazioni. Tali accessi non dipenderebbero da Dicker Data e resterebbero finché non vengono trovati e rimossi, perciò le tenancy colpite vanno considerate potenzialmente vulnerabili fino a una verifica. Dicker Data dice che i partner non contattati non sono stati colpiti, ma la sua guida raccomanda a tutti i partner di controllare account sconosciuti creati il 19 o 20 dicembre, ruoli amministrativi nuovi o modificati, registrazioni di app non autorizzate, reimpostazioni impreviste delle password e cambi alle impostazioni di accesso o di autenticazione a più fattori.

Per alcuni partner la scadenza è vicina. Le tenancy nella versione gratuita di Microsoft Entra ID conservano i log di accesso e di audit solo per sette giorni: le voci del 19 dicembre iniziano a sparire il 26 dicembre e un aggiornamento successivo non le recupera. Le edizioni P1 e P2 le conservano per 30 giorni. La guida, che [BleepingComputer](https://www.bleepingcomputer.com/news/security/hackers-breach-microsoft-cloud-partner-environments-at-dicker-data/) dice di aver ricevuto da Dicker Data dopo aver chiesto dettagli, elenca anche i segnali emersi dall'indagine: nomi utente che iniziano con zz, zed o gdapops seguiti da un numero di quattro o cinque cifre, e indirizzi IP nelle gamme 38.179.74.0/24, 149.126.93.0/24 e 154.64.155.0/24.

isec.news ha anche riferito che Dicker Data ha coinvolto il team di risposta agli incidenti di Microsoft. L'azienda dice che l'indagine sulla causa e sull'estensione dell'incidente continua e che aggiornerà i partner se le conclusioni cambieranno.
