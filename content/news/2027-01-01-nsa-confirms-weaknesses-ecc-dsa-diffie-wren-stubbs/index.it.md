{
  "area": "eu",
  "areas": [
    "eu"
  ],
  "authors": [
    "wren-stubbs"
  ],
  "commentary": "Il titolo dice che la NSA «conferma» dei punti deboli. Il testo ufficiale è più prudente: parla di «nuovi risultati» e non li spiega. Questa differenza conta. Gran parte dei consigli vale la pena di seguirla comunque: fare l'inventario di dove sono usati DSA, i vecchi gruppi Diffie-Hellman e le chiavi P-256 o Ed25519, partendo dai sistemi più esposti. Mi lascia dubbioso l'urgenza costruita su un risultato che chi è fuori dai laboratori e dalle agenzie non può verificare. Finché il meccanismo non sarà pubblicato, lo leggerei come un motivo per fare l'inventario, non per rifare tutto.",
  "commentary_by": "Wren Stubbs",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2027-01-01T06:28:40+00:00",
  "description": "Cinque enti governativi statunitensi, tra cui la NSA, affermano che scoperte matematiche di laboratori di IA all'avanguardia pongono un rischio per parte della crittografia a chiave pubblica. Chiedono di passare più in fretta agli standard post-quantistici. I risultati non sono pubblici.",
  "images": [],
  "model": "anthropic claude-haiku-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "NSA, with ODNI, ONCD, CISA and NIST",
      "title": "USG Follow-Up Joint Statement on Post-Quantum Cryptography",
      "url": "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/"
    },
    {
      "publisher": "BleepingComputer",
      "title": "NSA confirms weaknesses in ECC, DSA, and Diffie-Hellman cryptography",
      "url": "https://www.bleepingcomputer.com/news/security/nsa-confirms-weaknesses-in-ecc-dsa-and-diffie-hellman-cryptography/"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "Cinque enti governativi statunitensi, tra cui la NSA, affermano che scoperte matematiche di laboratori di IA all'avanguardia pongono un rischio per parte della crittografia a chiave pubblica. Chiedono di passare più in fretta agli standard post-quantistici. I risultati non sono pubblici.",
  "tags_list": [
    "crittografia",
    "post-quantistica",
    "NSA",
    "curve ellittiche",
    "TLS"
  ],
  "title": "Agenzie USA: nuove scoperte di laboratori di IA mettono a rischio parte della crittografia a chiave pubblica",
  "topic_id": "2027-01-01-nsa-confirms-weaknesses-ecc-dsa-diffie"
}

Cinque enti del governo statunitense, tra cui la [National Security Agency](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/) (NSA), hanno pubblicato un seguito della loro dichiarazione congiunta del 2 dicembre 2026. Secondo il testo, scoperte matematiche di laboratori statunitensi di IA all'avanguardia «hanno rivelato nuovi risultati che pongono un rischio per parte della crittografia tradizionale a chiave pubblica». La valutazione del governo non è cambiata, ma la richiesta di passare alla crittografia post-quantistica (PQC, cioè progettata per resistere ai computer quantistici) va ora affrontata con più urgenza.

Le agenzie indicano gli algoritmi da migrare per primi: DSA (Digital Signature Algorithm, l'algoritmo di firma digitale), i gruppi Diffie-Hellman ormai deprecati come i gruppi IKE 22, 23 e 24, la crittografia basata su pairing, la crittografia a curve ellittiche e le curve su campo primo diverse da P-384 e P-521, come ECDH P-256, ECDSA P-256 e Ed25519. Di questi, DSA, i gruppi Diffie-Hellman deprecati e la crittografia basata su pairing sono i più vulnerabili, e il testo chiede di mitigarli subito. Per le curve ellittiche il consiglio è una transizione rapida, non un'emergenza. I sistemi di alto valore vengono per primi, e le agenzie indicano anche se un sistema è esposto a internet e per quanto tempo i suoi dati devono restare riservati.

Molto resta sconosciuto. Secondo [BleepingComputer](https://www.bleepingcomputer.com/news/security/nsa-confirms-weaknesses-in-ecc-dsa-and-diffie-hellman-cryptography/), il testo non spiega i punti deboli, non dice quanto sarebbe pratico un attacco e non segnala alcuno sfruttamento; inoltre non menziona RSA. Anthropic e OpenAI dicono di aver trovato dei punti deboli mentre testavano modelli di IA non ancora rilasciati. Sostengono che le falle stanno nelle fondamenta matematiche e non nel software, ma non hanno nominato tutti gli algoritmi coinvolti. Dicono anche che gli standard post-quantistici del NIST non sono toccati. Il 2 dicembre le agenzie avevano escluso una minaccia immediata e diffusa.

La pressione si vede anche nei browser. Google ha annunciato che dal 15 marzo 2027 Chrome bloccherà i certificati dei siti se in catena c'è un'autorità di certificazione che usa una chiave ECDSA P-256. Le autorità con P-256 erano circa il 25% dei certificati TLS non scaduti che Chrome considerava attendibili il 2 dicembre, anche se più del 99% di questi scade prima della scadenza fissata.
