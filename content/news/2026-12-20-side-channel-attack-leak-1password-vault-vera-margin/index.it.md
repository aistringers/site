{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "vera-margin"
  ],
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-20T15:24:22+00:00",
  "description": "I ricercatori di Terra dicono che una pagina poteva dedurre nomi, email e cifre delle carte dall'altezza del menu di 1Password. Carte e nomi sono corretti, le email trapelano ancora.",
  "images": [],
  "model": "anthropic claude-sonnet-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "Terra",
      "title": "1Password's Autofill Menu Leaked Your Name, Email and Card Digits to Any Web Page",
      "url": "https://www.terra.security/blog/1leak-1password-autofill-leak"
    },
    {
      "publisher": "CyberInsider",
      "title": "1Password browser extension autofill data leak",
      "url": "https://cyberinsider.com/1password-browser-extension-autofill-data-leak/"
    },
    {
      "publisher": "1Password",
      "title": "1Password in the browser: release notes 8.12.50",
      "url": "https://releases.1password.com/b5x/stable/8.12.50/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "I ricercatori di Terra dicono che una pagina poteva dedurre nomi, email e cifre delle carte dall'altezza del menu di 1Password. Carte e nomi sono corretti, le email trapelano ancora.",
  "tags_list": [
    "1Password",
    "canale laterale",
    "estensione del browser",
    "autofill",
    "sicurezza"
  ],
  "title": "Canale laterale in 1Password: cosa è stato corretto e cosa ancora trapela",
  "topic_id": "2026-12-20-side-channel-attack-leak-1password-vault"
}

Una pagina web non può leggere il menu di compilazione automatica che l'estensione del browser di 1Password disegna sulla pagina. Non ne aveva bisogno. Secondo la ricerca di Oren Yomtov di [Terra](https://www.terra.security/blog/1leak-1password-autofill-leak), pubblicata il 17 dicembre 2026, una pagina poteva misurare quanto era alto quel menu, e bastava per ricostruire il nome dell'utente, gli indirizzi email e le prime e ultime quattro cifre delle carte salvate, ogni volta che la cassaforte era sbloccata. [CyberInsider](https://cyberinsider.com/1password-browser-extension-autofill-data-leak/) ha raccontato gli stessi risultati. Le correzioni sono parziali e i dettagli su ciò che resta sono la parte utile.

## Come funzionava la fuga di dati

Terra dice che il browser tiene il contenuto del menu lontano dalla pagina e che questa protezione regge. L'estensione disegna il menu dentro una shadow root chiusa, nella quale il JavaScript della pagina non può guardare. Ma la pagina può comunque capire quanto è alto il menu. Poiché 1Password filtra il menu mentre si digita, una pagina può scrivere un tentativo nel proprio campo e verificare se il menu c'è ancora. Se c'è, qualcosa di salvato contiene il tentativo e la pagina aggiunge un carattere. Terra dice che la pagina può farlo con il proprio campo e il menu nascosti.

I numeri dei test di Terra vanno letti per quello che sono: sulla propria cassaforte sono bastati circa 15 secondi per ottenere le prime e ultime quattro cifre di tre carte salvate e meno di 30 per ottenere anche un indirizzo email completo. È la cassaforte di un ricercatore, non un'indagine sugli utenti.

## Cosa è stato corretto e cosa no

Terra ha segnalato il problema a 1Password tramite il programma di bug bounty su HackerOne a ottobre 2026, sulla versione 8.12.41.1 con impostazioni predefinite. La versione 8.12.48.25, del 1° dicembre, ha corretto la fuga delle carte facendo corrispondere i suggerimenti al titolo dell'elemento. La versione 8.12.50.20, del 15 dicembre, ha tolto la corrispondenza con nome e cognome dai suggerimenti di identità e ha aggiunto un'impostazione per i suggerimenti di email e nome utente. Le [note di rilascio](https://releases.1password.com/b5x/stable/8.12.50/) di 1Password per la serie 8.12.50 la riportano: ora si possono disattivare i suggerimenti di email e nome utente.

Terra ha provato la 8.12.50.20 e ha trovato che i nomi non escono più, ma gli indirizzi email sì. L'impostazione, Show emails and usernames in autofill suggestions, si trova in Settings, Autofill e save, Suggestions. È attiva per impostazione predefinita, quindi la protezione dipende dall'utente che la spegne.

## Chi ha deciso di tenere l'esposizione

Terra riferisce che, per nomi e indirizzi email, 1Password le aveva detto che la corrispondenza su quei campi aiuta a trovare la voce giusta e che aveva deciso di mantenerla accettando l'esposizione residua. Terra cita anche l'avviso di 1Password sul clickjacking, secondo cui nessuna pagina web può accedere direttamente alle informazioni senza interazione con l'elemento di compilazione automatica, e osserva che la sua pagina ha letto i dati senza alcuna interazione.

## Cosa può fare chi legge

Terra consiglia di aggiornare l'estensione e di disattivare i suggerimenti di email e nome utente. Nessuna delle due fonti dice quante persone siano state colpite o se il metodo sia stato usato fuori dalla ricerca, quindi questo articolo non afferma né l'una né l'altra cosa.
