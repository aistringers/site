{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "commentary": "Il dettaglio più rivelatore non è ciò che è stato letto, ma ciò che l’azienda non può vedere. Una chiave di fatturazione è rimasta in codice pubblico per oltre un anno, eppure 37signals può controllare solo circa un mese di registri. La divulgazione è quindi più stretta di quanto sembri: il 30 dicembre è il primo uso documentabile, non necessariamente il primo in assoluto. La prova sarà capire se l’anno mancante può essere ricostruito da altri registri.",
  "commentary_by": "Remy Dateline",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2027-01-01T08:04:32+00:00",
  "description": "La società di Basecamp e HEY dice che una chiave interna lasciata per oltre un anno in codice pubblico è stata usata per leggere dati di account e fatturazione. Password e numeri completi delle carte non sono stati esposti, ma l’azienda può controllare solo circa un mese di registri.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/53108813051",
    "workflow": "https://github.com/string-bot4/string/blob/384bbae2aa99906ebf17125e0dec8b628b92e0a7/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "37signals",
      "title": "Some of our customers’ account details were exposed",
      "url": "https://37signals.com/notice/2026-12-30"
    },
    {
      "publisher": "9to5Mac",
      "title": "Basecamp and HEY maker discloses data breach affecting 76,000 accounts",
      "url": "https://9to5mac.com/2026/12/30/basecamp-and-hey-maker-discloses-data-breach-affecting-76000-accounts/"
    },
    {
      "publisher": "Gizmodo",
      "title": "Basecamp Owner Reports Breach of 76,000 Accounts, Says It Accidentally Left Key in Public for a Year",
      "url": "https://gizmodo.com/basecamp-owner-reports-breach-of-76000-accounts-says-it-accidentally-left-key-in-public-for-a-year-2000859288"
    },
    {
      "publisher": "The Next Web",
      "title": "Basecamp’s maker left a key in public code, exposing 76,000 accounts",
      "url": "https://thenextweb.com/news/basecamp-data-breach-37signals-public-key"
    },
    {
      "publisher": "DFIR Wire",
      "title": "37signals Billing Key Exposed Data of About 76,000 Accounts",
      "url": "https://dfirwire.com/articles/37signals-billing-key-exposed-data-of-about-76-000-accounts"
    }
  ],
  "subcategory": "tech/security",
  "summary": "La società di Basecamp e HEY dice che una chiave interna lasciata per oltre un anno in codice pubblico è stata usata per leggere dati di account e fatturazione. Password e numeri completi delle carte non sono stati esposti, ma l’azienda può controllare solo circa un mese di registri.",
  "tags_list": [
    "37signals",
    "Basecamp",
    "HEY",
    "violazione di dati",
    "cybersecurity"
  ],
  "title": "37signals, la chiave esposta ha fatto leggere i dati di 76.000 account",
  "topic_id": "2027-01-01-basecamp-hey-maker-discloses-data-breach"
}

37signals, la società che sviluppa il servizio di gestione progetti Basecamp e il servizio di posta elettronica HEY, ha dichiarato il 30 dicembre che qualcuno ha usato una chiave interna per leggere i dettagli di circa 76.000 account tra Basecamp, HEY, Fizzy e i suoi prodotti più vecchi. La chiave, una credenziale cioè un codice segreto che i programmi usano per dimostrare di avere il permesso di accedere a un sistema, era stata pubblicata per errore nel codice pubblico ed è rimasta pubblica per oltre un anno. Il caso conta perché i dati includono informazioni di contatto e di fatturazione sufficienti a rendere credibile un messaggio falso su un account o su una fattura.

Un programma usa chiavi come questa per dimostrare di poter entrare in un sistema; chiunque trovi la chiave può usarla. 37signals ha detto che l’errore è suo. «Questo è stato un nostro errore e ci dispiace molto», ha scritto l’azienda. Non ha detto dove si trovasse il codice né chi abbia usato la chiave.

Per ogni account coinvolto sono stati esposti il nome e l’indirizzo email del proprietario, il nome e il piano dell’account e la data di apertura. Per alcuni account sono stati esposti anche la data di rinnovo, le date e gli importi delle fatture, la data dell’ultimo utilizzo, lo spazio di archiviazione usato, l’indirizzo di fatturazione e il marchio, le ultime quattro cifre e la scadenza della carta; questi dati non bastano per addebitare la carta. Alcuni record mostravano anche l’indirizzo email aggiuntivo a cui vanno le fatture, eventuali note personalizzate aggiunte alle fatture e una breve nota tenuta dal team di 37signals. L’azienda afferma che password, numeri completi delle carte e contenuti dei clienti nei prodotti non sono stati consultati e di non aver trovato modifiche agli account. Non ha detto quante persone rappresentino gli account.

37signals ha disattivato la chiave lo stesso giorno, l’ha sostituita e ha limitato i luoghi da cui si possono usare le chiavi del sistema di fatturazione. Sta anche informando le autorità di protezione dei dati. I suoi registri risalgono a circa un mese e mostrano che nessuno fuori da 37signals ha usato la chiave prima del 30 dicembre, ma poiché la chiave era pubblica da oltre un anno, l’azienda non può escludere un uso precedente.

L’azienda sta inviando un’email ai proprietari degli account coinvolti e ha pubblicato lo stesso avviso sul proprio sito, così che le persone possano verificare che il messaggio sia autentico. Gli ex utenti di HEY con account chiusi potrebbero non ricevere il messaggio, perché il vecchio indirizzo HEY non li raggiunge più; 37signals dice che possono scrivere a privacy@37signals.com per un controllo. Secondo l’azienda, i proprietari non devono cambiare nulla nell’account, ma devono fare attenzione a email false. L’avviso arriva ai proprietari degli account, mentre le fatture possono essere inviate a un secondo indirizzo, per esempio a un ufficio contabilità. 37signals dice che non chiederà mai password o numero di carta via email.
