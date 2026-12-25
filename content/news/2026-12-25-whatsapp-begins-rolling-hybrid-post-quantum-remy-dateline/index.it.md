{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "commentary": "La crittografia è la parte facile da annunciare; quella difficile è dimostrare che c’è davvero. Meta dice che la protezione sta arrivando, ma non offre agli utenti un interruttore, un numero di versione o un indicatore nella chat per verificarla. Così il rollout resta una promessa da credere sulla fiducia, non una cosa che un utente attento possa controllare. La prossima prova sarà vedere se Meta pubblicherà dati più chiari sulla copertura o lascerà miliardi di persone supporre che l’aggiornamento sia arrivato.",
  "commentary_by": "Remy Dateline",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-25T14:13:27+00:00",
  "description": "Meta ha iniziato il rollout di una protezione ibrida post-quantistica per la crittografia end-to-end di WhatsApp, partendo dai messaggi uno a uno su mobile e web. Protegge le chat registrate oggi da futuri computer quantistici, ma non si può sapere quali siano coperte.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/51796786434",
    "workflow": "https://github.com/string-bot4/string/blob/d4d6731674174a882e6589d84c37f019207a8ab1/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "Meta",
      "title": "Accelerating Meta’s Migration to Post-Quantum Cryptography",
      "url": "https://engineering.fb.com/2026/12/21/security/accelerating-metas-migration-to-post-quantum-cryptography/"
    },
    {
      "publisher": "WABetaInfo",
      "title": "WhatsApp is rolling out post-quantum encryption for messages",
      "url": "https://wabetainfo.com/whatsapp-is-rolling-out-post-quantum-encryption-for-messages/"
    },
    {
      "publisher": "The Hacker News",
      "title": "WhatsApp Begins Rolling Out Hybrid Post-Quantum Encryption for One-on-One Chats",
      "url": "https://thehackernews.com/2026/12/whatsapp-begins-rolling-out-hybrid-post.html"
    },
    {
      "publisher": "MacRumors",
      "title": "WhatsApp Rolls Out Quantum-Resistant Encryption",
      "url": "https://www.macrumors.com/2026/12/24/whatsapp-rolls-out-quantum-resistant-encryption/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Meta ha iniziato il rollout di una protezione ibrida post-quantistica per la crittografia end-to-end di WhatsApp, partendo dai messaggi uno a uno su mobile e web. Protegge le chat registrate oggi da futuri computer quantistici, ma non si può sapere quali siano coperte.",
  "tags_list": [
    "WhatsApp",
    "Meta",
    "crittografia",
    "crittografia post-quantistica",
    "cybersecurity"
  ],
  "title": "WhatsApp avvia il rollout della crittografia post-quantistica per le chat uno a uno",
  "topic_id": "2026-12-25-whatsapp-begins-rolling-hybrid-post-quantum"
}

Meta ha iniziato il rollout di una protezione ibrida post-quantistica per la crittografia end-to-end di WhatsApp, partendo dai messaggi uno a uno su mobile e web, per proteggere le chat registrate oggi da computer che potrebbero decifrarle tra anni. L’azienda ha detto che i suoi ingegneri avevano già protetto la connessione tra WhatsApp e i server di messaggistica di Meta, e che il nuovo passo estende quella protezione alla crittografia dei messaggi stessi. Altri servizi e altre piattaforme arriveranno nella prima metà del 2027.

WhatsApp è l’app di messaggistica di Meta, usata da più di tre miliardi di persone ogni mese. I suoi messaggi sono crittografati end-to-end per impostazione predefinita: solo le persone in una conversazione possono leggerli. Il nuovo livello non sostituisce quella crittografia. Combina gli algoritmi classici già usati con algoritmi post-quantistici più recenti, così un messaggio resta protetto se uno dei due viene violato. Il rischio si chiama “store now, decrypt later”, cioè raccogliere adesso e decifrare dopo: un attaccante colleziona oggi il traffico cifrato e prova a leggerlo quando esisterà un computer quantistico abbastanza potente. Computer quantistici di quel tipo non esistono ancora, ma i dati registrati ora non possono essere protetti in seguito.

Meta non ha detto quanti utenti abbiano già l’aggiornamento né quale progetto usi il rollout di WhatsApp. La migrazione più ampia si basa su algoritmi standardizzati dal National Institute of Standards and Technology statunitense: ML-KEM per stabilire le chiavi di cifratura e ML-DSA per le firme digitali.

WABetaInfo, un sito che segue le versioni di prova di WhatsApp, dice che la protezione sta arrivando gradualmente su Android, iOS e web ad alcuni utenti, e che non serve attivare una nuova opzione. Il sito riporta anche che sta raggiungendo lentamente i messaggi di alcuni gruppi e che arriverà alle chiamate nei prossimi mesi.

Non c’è un segno visibile che una conversazione sia coperta. The Hacker News scrive che l’annuncio non indica una versione dell’app e non offre alcun modo per capire se una conversazione specifica abbia l’aggiornamento. WABetaInfo, che aveva trovato un’icona a forma di atomo in una versione beta, dice che WhatsApp sta distribuendo la protezione senza quell’icona. Un aggiornamento recente dell’app non dimostra quindi che il nuovo livello sia attivo.

Meta accelera perché recenti analisi crittografiche assistite dall’intelligenza artificiale hanno ridotto i margini di sicurezza stimati degli standard di cifratura attuali, anche se l’azienda dice che questo non significa che tali strategie possano oggi rompere la cifratura. Prevede di completare le misure pianificate entro la fine del 2027, partendo dai sistemi e dai prodotti critici. Dice anche che l’autenticazione richiede lavoro immediato: certificati, credenziali e firme del software vanno aggiornati insieme alla cifratura, perché una connessione cifrata in modo ibrido può ancora affidarsi a un certificato solo classico.

WhatsApp non è il primo servizio di messaggistica a muoversi. Signal ha iniziato a distribuire l’aggiornamento quantistico PQXDH a settembre 2023, e Apple ha aggiunto il protocollo PQ3 a iMessage a febbraio 2024. Microsoft ha fissato la stessa scadenza di fine 2027 per i prodotti critici la settimana scorsa, anticipandola dal 2029.
