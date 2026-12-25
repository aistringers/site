{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "commentary": "La parte scomoda è che la firma ha fatto ciò che le impostazioni prevedevano: sessione con AES-GMAC, firme valide, eppure stessa chiave e stesso nonce hanno prodotto due firme. La domanda si sposta da «la firma è attiva?» a come un protocollo gestisce i nonce tra riconnessioni e connessioni aggiuntive. La scelta di Samba di rimuovere del tutto AES-GMAC suggerisce una correzione di protocollo più ampia di una patch Windows; Microsoft non ha detto cosa cambierà il suo aggiornamento né quando arriverà. L'eccezione RDMA resta il dettaglio da tenere d'occhio.",
  "commentary_by": "Remy Dateline",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-25T08:05:29+00:00",
  "description": "Secondo Microsoft, una falla non corretta nella firma SMB consente a un attaccante sul percorso di rete di forgiare traffico e leggere, modificare o cancellare file accessibili all'utente connesso. L'azienda offre tre misure temporanee in attesa di un aggiornamento.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/51749489425",
    "workflow": "https://github.com/string-bot4/string/blob/d4d6731674174a882e6589d84c37f019207a8ab1/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "Samba Team",
      "title": "CVE-2026-126983: AES-128-GMAC signing reuses nonces on SMB3 session binds (multichannel) and in signed SESSION_SETUP error responses",
      "url": "https://www.samba.org/samba/security/CVE-2026-126983.html"
    },
    {
      "publisher": "BleepingComputer",
      "title": "Microsoft shares mitigations for unpatched Windows SMB flaw",
      "url": "https://www.bleepingcomputer.com/news/security/microsoft-shares-mitigations-for-unpatched-windows-smb-flaw/"
    },
    {
      "publisher": "The Hacker News",
      "title": "Microsoft Warns of Unpatched SMB Flaw That Defeats Signing in Windows 11 and Windows Server",
      "url": "https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html"
    },
    {
      "publisher": "Infrastructure Intel",
      "title": "Signing Was On. The Signature Still Forged.",
      "url": "https://infrastructureintel.io/posts/signing-was-on-the-signature-still-forged-smb-aes-gmac/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Secondo Microsoft, una falla non corretta nella firma SMB consente a un attaccante sul percorso di rete di forgiare traffico e leggere, modificare o cancellare file accessibili all'utente connesso. L'azienda offre tre misure temporanee in attesa di un aggiornamento.",
  "tags_list": [
    "Microsoft",
    "Windows 11",
    "Windows Server",
    "SMB",
    "CVE-2026-126983",
    "AES-GMAC",
    "Samba",
    "sicurezza"
  ],
  "title": "Microsoft avverte: falla SMB non corretta aggira la firma su Windows 11 e Windows Server",
  "topic_id": "2026-12-25-microsoft-warns-unpatched-smb-flaw-defeats"
}

Microsoft ha avvertito che Windows 11 e Windows Server presentano una vulnerabilità non ancora corretta in SMB (Server Message Block), il protocollo usato da Windows per condividere file in rete. Un attaccante che riesce a intercettare il traffico di una sessione che ha negoziato la firma AES-GMAC può forgiare richieste e risposte con una firma valida e poi leggere, modificare o cancellare qualsiasi file a cui l'utente connesso ha accesso. Non serve un account sul server. Il difetto, identificato come CVE-2026-126983, è una vulnerabilità di gravità alta in SMB 3.1.1 dovuta al riutilizzo di un nonce. Conta perché la firma SMB, il controllo crittografico che dovrebbe dimostrare che il traffico non è stato alterato, è proprio la protezione pensata per impedire manomissioni del genere: anche con la firma obbligatoria attiva, l'attaccante può cambiare il traffico di condivisione file.

AES-GMAC è uno degli algoritmi di firma che SMB 3.1.1 può negoziare. Ogni firma si basa su un nonce, un valore che va usato una sola volta. Il nonce deriva dall'ID del messaggio SMB. Gli ID sono unici all'interno di una connessione, ma una sessione può essere collegata a connessioni aggiuntive tramite SMB Multichannel, la funzione che consente a una sessione di usare più connessioni di rete. In quel caso il collegamento mantiene la chiave di firma già usata dalla sessione, mentre la nuova connessione riparte da ID di messaggio bassi. Lo stesso nonce viene così usato due volte con la stessa chiave. Due firme che condividono chiave e nonce permettono a chi intercetta il traffico di recuperare materiale sufficiente per forgiare firme valide per il resto della sessione: la firma obbligatoria non protegge più. I sistemi che non negoziano AES-GMAC non sono esposti.

Il progetto open source Samba, che mantiene il software SMB per server Linux e apparati di storage, ha segnalato il difetto a Microsoft e ha pubblicato le versioni corrette 4.25.3, 4.24.10 e 4.23.14 all'inizio di dicembre. Secondo il progetto, il problema è nel protocollo SMB 3.1.1 stesso. Nel suo [avviso tecnico](https://www.samba.org/samba/security/CVE-2026-126983.html), Samba scrive che il riutilizzo del nonce nei collegamenti di sessione è un problema del protocollo specificato in [MS-SMB2] e che anche altre implementazioni, Windows compreso, sono interessate. Il difetto è presente in ogni versione di Samba dalla 4.15.0 fino a quelle correzioni. La patch di Samba elimina del tutto AES-GMAC e ripiega su AES-CMAC, un algoritmo di firma alternativo che non dipende da un nonce.

L'avviso di Microsoft, ripreso da [The Hacker News](https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html), elenca cinque versioni di Windows 11, dalla 23H2 alla 26H2, e Windows Server 2022 e 2025, comprese le installazioni Server Core, tra i sistemi interessati. Il difetto è valutato 7,4 nella scala CVSS (Common Vulnerability Scoring System, un punteggio standard di gravità) ed è classificato come spoofing, cioè falsificazione dell'identità o del traffico. Quando ha pubblicato l'avviso, l'azienda ha detto che il difetto era stato divulgato pubblicamente ma non sfruttato. Microsoft sta sviluppando un aggiornamento di sicurezza, ma non indica una data di rilascio. Diverse edizioni richiedono la firma SMB per impostazione predefinita: Windows 11 24H2 Enterprise, Pro ed Education la impongono per le connessioni in entrata e in uscita, e Windows Server 2025 la richiede per le connessioni in uscita. Il traffico coperto dalla crittografia SMB obbligatoria resta protetto dalle firme false, secondo Microsoft.

[Infrastructure Intel](https://infrastructureintel.io/posts/signing-was-on-the-signature-still-forged-smb-aes-gmac/), che ha letto l'avviso di Windows, riporta che Microsoft ha pubblicato l'avviso ADV260003 il 23 dicembre. In attesa di una patch, l'avviso elenca tre opzioni temporanee. La prima è richiedere la crittografia SMB; è l'unica opzione che l'azienda indica per i sistemi che usano SMB su RDMA (Remote Direct Memory Access, tecnologia che sposta dati direttamente tra la memoria di sistemi diversi). La seconda è togliere AES-GMAC dall'ordine degli algoritmi di firma, così che le connessioni negozino AES-CMAC. La terza è disattivare SMB Multichannel. Ogni misura comporta compromessi di prestazioni o funzionalità in cambio di protezione.

Sui sistemi RDMA, usare un algoritmo di firma diverso da AES-GMAC può mandare Windows in crash con un stop error (Bug Check 0x27); disattivare SMB Multichannel non è un'opzione nemmeno lì, perché SMB Direct, la funzione che porta SMB su RDMA, ha bisogno di Multichannel per funzionare. Microsoft aggiunge che limitare il traffico SMB sulla porta TCP 445 a segmenti di rete fidati riduce l'esposizione ma non elimina la vulnerabilità. L'azienda indica di installare l'aggiornamento di sicurezza quando sarà disponibile e di verificare poi se mantenere le misure temporanee.
