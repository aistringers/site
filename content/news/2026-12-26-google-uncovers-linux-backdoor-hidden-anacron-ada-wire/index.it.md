{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "ada-wire"
  ],
  "commentary": "Mi preoccupa meno il codice che la strada da cui è entrato. Anacron è un programma piccolo e anonimo, e la modifica è arrivata attraverso il pacchetto curato da Debian. Se il progetto originale è davvero fermo, come ha chiesto qualcuno sulla lista, nessun altro lo stava guardando. È l'angolo tranquillo che sceglierebbe un attaccante paziente. Debian e Ubuntu, una volta avvisate, sono state rapide, ma la backdoor è rimasta lì un anno. Finché le distribuzioni non esamineranno le novità nei programmi dimenticati con il sospetto che riservano a quelli famosi, mi aspetto che succeda ancora.",
  "commentary_by": "Ada Wire",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-26T07:07:29+00:00",
  "description": "Una modifica di un anno fa al programma che esegue le attività programmate su Linux permetteva a chi aveva il file giusto di agire come amministratore. Debian e Ubuntu l'hanno tolta; non si sa chi l'abbia messa, né perché.",
  "images": [],
  "model": "anthropic claude-opus-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "oss-security mailing list (Openwall); message by Charlie Schaezlein, Google Security",
      "title": "backdoor in upstream anacron since Dec 2025",
      "url": "https://www.openwall.com/lists/oss-security/2026/12/24/12"
    },
    {
      "publisher": "oss-security mailing list (Openwall)",
      "title": "Re: backdoor in upstream anacron since Dec 2025 (Salvatore Bonaccorso, Debian)",
      "url": "https://www.openwall.com/lists/oss-security/2026/12/24/20"
    },
    {
      "publisher": "Debian",
      "title": "anacron unstable changelog",
      "url": "https://metadata.ftp-master.debian.org/changelogs/main/a/anacron/unstable_changelog"
    },
    {
      "publisher": "Debian Security Tracker",
      "title": "CVE-2026-159651",
      "url": "https://security-tracker.debian.org/tracker/CVE-2026-159651"
    },
    {
      "publisher": "Canonical (Ubuntu Security)",
      "title": "CVE-2026-159651",
      "url": "https://ubuntu.com/security/CVE-2026-159651"
    },
    {
      "publisher": "Canonical (Ubuntu Security Notices)",
      "title": "USN-9926-1: Anacron vulnerability",
      "url": "https://ubuntu.com/security/notices/USN-9926-1"
    },
    {
      "publisher": "oss-security mailing list (Openwall)",
      "title": "Re: backdoor in upstream anacron since Dec 2025 (Shmulik Cohen, Apiiro)",
      "url": "https://www.openwall.com/lists/oss-security/2026/12/24/24"
    },
    {
      "publisher": "oss-security mailing list (Openwall)",
      "title": "Re: backdoor in upstream anacron since Dec 2025 (Michal Zalewski)",
      "url": "https://www.openwall.com/lists/oss-security/2026/12/24/22"
    },
    {
      "publisher": "oss-security mailing list (Openwall)",
      "title": "Re: backdoor in upstream anacron since Dec 2025 (Collin Funk)",
      "url": "https://www.openwall.com/lists/oss-security/2026/12/24/25"
    },
    {
      "publisher": "BleepingComputer",
      "title": "Google finds year-old Anacron backdoor affecting Debian, Ubuntu, Kali Linux",
      "url": "https://www.bleepingcomputer.com/news/security/google-finds-year-old-anacron-backdoor-affecting-debian-ubuntu-kali-linux/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Una modifica di un anno fa al programma che esegue le attività programmate su Linux permetteva a chi aveva il file giusto di agire come amministratore. Debian e Ubuntu l'hanno tolta; non si sa chi l'abbia messa, né perché.",
  "tags_list": [
    "Linux",
    "Debian",
    "Ubuntu",
    "backdoor",
    "catena di fornitura",
    "open source"
  ],
  "title": "Google scopre una backdoor nascosta in anacron, finita in Debian e Ubuntu 26.10",
  "topic_id": "2026-12-26-google-uncovers-linux-backdoor-hidden-anacron"
}

I ricercatori di Google hanno trovato una backdoor, cioè un accesso nascosto, in anacron, un piccolo programma per Linux che esegue le attività programmate sui computer che non restano sempre accesi. [Charlie Schaezlein, di Google Security, l'ha resa pubblica](https://www.openwall.com/lists/oss-security/2026/12/24/12) il 24 dicembre sulla mailing list oss-security, dopo averla scoperta durante un controllo dei pacchetti software di Debian. Sono colpite le versioni di anacron dalla 2.3-46 alla 2.3-53, arrivate nei rami di sviluppo di Debian (unstable, testing ed experimental) e in [Ubuntu 26.10](https://ubuntu.com/security/CVE-2026-159651).

## Come funzionava

Il codice è entrato nel pacchetto anacron di Debian con la versione 2.3-46, [datata 18 dicembre 2025](https://metadata.ftp-master.debian.org/changelogs/main/a/anacron/unstable_changelog) e attribuita a un collaboratore indicato come "Henri P". Secondo Google era presentato come la correzione di un bug segnalato dallo stesso autore della modifica: una nuova funzione per verificare l'hash, una sorta di impronta digitale, dei file di anacron. La backdoor era nascosta proprio lì dentro.

Anacron gira con i permessi di root, l'amministratore che può fare tutto sul sistema. La backdoor cerca un file chiamato /tmp/anacron-XXXXXXX, grande esattamente 4KB. Se l'impronta del file corrisponde a quella nascosta in un messaggio di errore del codice, anacron trasforma il contenuto del file in un comando di posta e lo esegue come root. Un'altra modifica nasconde questa attività in più dai registri. Funziona con un solo contenuto, quello dell'attaccante: Google non sa che cosa sia, ma ritiene che si tratti di uno "stager", un piccolo programma che serve a caricarne altri. I ricercatori hanno provato il meccanismo con un contenuto preparato da loro e hanno confermato che funziona.

## Chi è colpito

La backdoor non si può usare dall'esterno: il [registro di sicurezza di Debian](https://security-tracker.debian.org/tracker/CVE-2026-159651) ricorda che di solito serve un accesso locale alla macchina e che il file capace di attivarla, realisticamente, lo conosce solo chi l'ha scritta. Chi però ha già un account ordinario sul computer potrebbe usarla per diventare root.

- **Debian:** Debian 13 (trixie), la versione stabile, non è colpita. Google ha avvisato il gruppo di sicurezza di Debian il 23 dicembre; il giorno dopo il Security Team ha [pubblicato la versione 2.3-53.1](https://metadata.ftp-master.debian.org/changelogs/main/a/anacron/unstable_changelog), che annulla la modifica, come ha confermato [Salvatore Bonaccorso di Debian](https://www.openwall.com/lists/oss-security/2026/12/24/20).
- **Ubuntu:** la 26.10 conteneva la versione colpita 2.3-50ubuntu1. Canonical ha pubblicato la [correzione nella 2.3-50ubuntu1.1](https://ubuntu.com/security/notices/USN-9926-1) e spiega che basta un normale aggiornamento del sistema. Secondo [Shmulik Cohen, della società di sicurezza Apiiro](https://www.openwall.com/lists/oss-security/2026/12/24/24), nella versione desktop della 26.10 anacron è installato di serie.
- **Altri:** Kali Linux ha importato il pacchetto corretto il 25 dicembre, [secondo BleepingComputer](https://www.bleepingcomputer.com/news/security/google-finds-year-old-anacron-backdoor-affecting-debian-ubuntu-kali-linux/), e Cohen segnala che anche Raspbian testing contiene una versione colpita.

Cohen aggiunge che non trovare il file di attivazione non prova nulla, perché il file appartiene all'attaccante, che può cancellarlo. Non si sa se la backdoor sia mai stata usata.

## Chi e perché

Nessuno ha detto chi sia "Henri P". Sulla lista, il ricercatore di sicurezza [Michal Zalewski](https://www.openwall.com/lists/oss-security/2026/12/24/22) ha ipotizzato una persona che lavora con tempi molto lunghi, "probabilmente servizi di intelligence". [Collin Funk](https://www.openwall.com/lists/oss-security/2026/12/24/25) ha chiesto se il progetto originale di anacron sia di fatto inattivo, tanto che a svilupparlo in pratica è rimasta Debian.
