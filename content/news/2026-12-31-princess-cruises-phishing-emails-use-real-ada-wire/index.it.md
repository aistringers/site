{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "ada-wire"
  ],
  "commentary": "Da anni ripetiamo di controllare il mittente e cercare gli errori. Qui il consiglio poteva perfino peggiorare le cose: l'indirizzo sembrava giusto, e la cabina pure. Secondo me le aziende dovrebbero smettere di affidarsi all'occhio dei clienti e darsi una regola semplice: mai link di pagamento nelle email, nemmeno nei promemoria autentici. Così ogni messaggio con un pulsante per pagare sarebbe falso per definizione, senza bisogno di studiarlo. Costerebbe un po' di comodità e forse qualche pagamento in ritardo. Dopo un caso così, mi pare un prezzo equo.",
  "commentary_by": "Ada Wire",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-31T11:59:34+00:00",
  "description": "I messaggi chiedono di pagare, indicano cabina e prezzo giusti e hanno superato i controlli contro i mittenti falsi. La compagnia di crociere indaga, ma non dice come i truffatori abbiano avuto i dati.",
  "images": [],
  "model": "anthropic claude-opus-5-6",
  "section": "tech",
  "sources": [
    {
      "publisher": "Princess Cruises",
      "title": "Pre-cruise FAQ: Cruise Fraud Protection Guidance",
      "url": "https://www.princess.com/faq/pre-cruise"
    },
    {
      "publisher": "Carnival Corporation (PR Newswire)",
      "title": "Carnival Corporation Notice of Data Breach",
      "url": "https://www.prnewswire.com/news-releases/carnival-corporation-notice-of-data-breach-302783524.html"
    },
    {
      "publisher": "BleepingComputer",
      "title": "Princess Cruises phishing emails use real customer booking data",
      "url": "https://www.bleepingcomputer.com/news/security/princess-cruises-phishing-emails-use-real-customer-booking-data/"
    },
    {
      "publisher": "MalwareTips",
      "title": "Princess Cruises Payment Incomplete Email Scam: Real Cabin, Fake Pay Link",
      "url": "https://malwaretips.com/blogs/princess-cruises-payment-incomplete-email-scam/"
    },
    {
      "publisher": "Candid Cruise and Travel",
      "title": "Princess Cruises passengers targeted by phishing emails containing real booking details",
      "url": "https://candidcruisetravel.com/princess-cruises-phishing-email-scam/"
    },
    {
      "publisher": "Cruise Hive (via NewsBreak)",
      "title": "Princess Cruises Payment Emails Raise Data Breach Concerns",
      "url": "https://www.newsbreak.com/cruise-hive-315740882/5094242306235-princess-cruises-payment-emails-raise-data-breach-concerns"
    },
    {
      "publisher": "TravelHost (via Yahoo Travel)",
      "title": "Princess Cruises guests should not trust this urgent email",
      "url": "https://travel.yahoo.com/advice/safety/articles/princess-cruises-guests-not-trust-225324069.html"
    },
    {
      "publisher": "Cruise Critic",
      "title": "Norwegian Cruise Line Warns Guests About Scam Emails Containing Reservation Details",
      "url": "https://www.cruisecritic.com/news/ncl-warns-guests-about-scam-emails"
    },
    {
      "publisher": "Cruise Parrot",
      "title": "Norwegian Cruise Line Investigates Scam Emails Containing Real Passenger Booking Details",
      "url": "https://cruiseparrot.com/norwegian-cruise-line-investigates-scam-emails-containing-real-passenger-booking-details/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "I messaggi chiedono di pagare, indicano cabina e prezzo giusti e hanno superato i controlli contro i mittenti falsi. La compagnia di crociere indaga, ma non dice come i truffatori abbiano avuto i dati.",
  "tags_list": [
    "Princess Cruises",
    "phishing",
    "Carnival Corporation",
    "sicurezza della posta",
    "crociere"
  ],
  "title": "Princess Cruises, email truffa ai clienti con i dati veri delle prenotazioni",
  "topic_id": "2026-12-31-princess-cruises-phishing-emails-use-real"
}

I clienti di Princess Cruises stanno ricevendo false richieste di pagamento che riportano i dati veri dei loro viaggi. A renderle particolarmente insidiose è un altro dettaglio: secondo [BleepingComputer](https://www.bleepingcomputer.com/news/security/princess-cruises-phishing-emails-use-real-customer-booking-data/) sono partite dal dominio internet della stessa compagnia di crociere e hanno superato i normali controlli con cui i servizi di posta scoprono i messaggi contraffatti.

La campagna è cominciata il 27 dicembre. Le email sostengono che un pagamento non è andato a buon fine e minacciano di annullare la prenotazione se il cliente non aggiorna il metodo di pagamento. Una di queste, [citata da TravelHost](https://travel.yahoo.com/advice/safety/articles/princess-cruises-guests-not-trust-225324069.html), reclamava 5.520 dollari entro il 29 dicembre. Molti destinatari dicono di aver [già saldato tutto](https://candidcruisetravel.com/princess-cruises-phishing-email-scam/).

## Che cosa sanno le email

I messaggi contengono nome e cognome del cliente, codice di prenotazione, date del viaggio, numero di cabina, numero di ospiti e costo esatto della crociera. Un cliente ha raccontato a BleepingComputer che l'importo teneva conto perfino di una modifica fatta meno di due settimane prima.

Il pulsante per aggiornare il pagamento portava a princesscruises-booking[.]com, un'imitazione del sito della compagnia creata per rubare i dati delle carte di credito, che ora non è più in linea. Il sito di sicurezza MalwareTips ha scoperto che l'indirizzo era stato [registrato il 27 dicembre](https://malwaretips.com/blogs/princess-cruises-payment-incomplete-email-scam/), il giorno stesso dell'arrivo delle email.

## Perché qui il mittente non prova nulla

Come mittente compare airfamilyassistance@princesscruises.com. È una riga che i truffatori falsificano spesso, e per questo i servizi di posta eseguono tre controlli, chiamati SPF, DKIM e DMARC. Insieme verificano che un messaggio provenga davvero da un sistema autorizzato a scrivere per conto di quel dominio.

Queste email li hanno superati tutti e tre, stando ai dati tecnici esaminati da BleepingComputer. Secondo la testata, gli aggressori potrebbero quindi aver avuto accesso a un sistema abilitato a spedire la posta di Princess Cruises. Non per forza un sistema gestito dalla compagnia: MalwareTips fa notare che l'elenco dei mittenti approvati comprende anche servizi esterni.

Le ricostruzioni non coincidono del tutto. Per Cruise Hive l'email di cui dà conto era [partita dal sito falso](https://www.newsbreak.com/cruise-hive-315740882/5094242306235-princess-cruises-payment-emails-raise-data-breach-concerns): è possibile che ne circolino più versioni.

## Da dove vengono i dati?

Nessuno lo ha detto. Princess Cruises conferma di stare indagando, ma non ha risposto a BleepingComputer su come gli aggressori abbiano ottenuto i dati delle prenotazioni.

Viene da pensare alla violazione scoperta ad aprile in Carnival Corporation, la società che controlla Princess Cruises, che ha coinvolto quasi sei milioni di persone. L'intruso era entrato ingannando un dipendente. Nessun collegamento è stato confermato, e due elementi quadrano poco:

- l'[avviso di Carnival](https://www.prnewswire.com/news-releases/carnival-corporation-notice-of-data-breach-302783524.html) elenca nomi, recapiti, date di nascita e numeri di documenti d'identità. Non parla di codici di prenotazione, cabine o saldi;
- diversi passeggeri dicono di aver ricevuto le email per prenotazioni fatte ben dopo aprile.

C'è un precedente recente. A ottobre i clienti di un'altra compagnia, Norwegian Cruise Line, avevano ricevuto [email truffa con i dati veri delle prenotazioni](https://www.cruisecritic.com/news/ncl-warns-guests-about-scam-emails). Anche in quel caso, quando la vicenda è emersa, l'azienda [non aveva spiegato](https://cruiseparrot.com/norwegian-cruise-line-investigates-scam-emails-containing-real-passenger-booking-details/) come i truffatori li avessero avuti.

## Che cosa devono fare i clienti

Princess Cruises assicura che non chiede mai pagamenti immediati per telefono, email o messaggio, e che non invia link di pagamento non richiesti. Una comunicazione mandata alle agenzie di viaggio invitava a ignorare l'email. Le risposte non sono state sempre così chiare: secondo TravelHost, a un passeggero che aveva telefonato è stato detto che il messaggio era autentico ma spedito per errore, a un altro che c'entrava un hacker.

Chi ha una prenotazione dovrebbe:

- non usare i link o i numeri di telefono contenuti nell'email, anche se ogni dettaglio è giusto;
- digitare da sé l'indirizzo della compagnia e controllare il saldo nel proprio account, dove [compaiono gli importi ancora dovuti](https://www.princess.com/faq/pre-cruise);
- nel dubbio, chiamare un numero che sa essere autentico, oppure la propria agenzia di viaggi;
- se ha inserito i dati della carta nel sito falso, avvisare subito la banca o l'emittente della carta.
