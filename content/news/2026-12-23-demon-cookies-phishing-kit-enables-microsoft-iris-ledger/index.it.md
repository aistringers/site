{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "Demon Cookies mette in luce un punto cieco concreto nel rilevamento del phishing: gli aggressori non hanno più bisogno di avviare un vero flusso OAuth device-code per rendere credibile una verifica. Generare un codice fittizio nel browser guida la vittima senza lasciare tracce di device-grant in Entra, mentre spezzare gli URL nei file calendario aggira i filtri più semplici. Con pannelli sviluppati anche con supporto AI, il kit conferma che l'MFA tradizionale non basta contro il furto di sessione e rende centrali passkey e chiavi FIDO2.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-23T07:56:44+00:00",
  "description": "ZeroBEC ha scoperto Demon Cookies, un nuovo kit di phishing adversary-in-the-middle che usa falsi PDF Adobe Sign, inviti di calendario e un codice generato nel browser per sottrarre sessioni Microsoft 365 nonostante l'MFA, con sette pannelli di controllo attivi in sette Paesi.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "ZeroBEC",
      "title": "Inside Demon Cookies, a New Microsoft 365 AiTM Phishing Kit",
      "url": "https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit"
    },
    {
      "publisher": "The Hacker News",
      "title": "New Demon Cookies Phishing Kit Enables Microsoft 365 Account Takeover Despite MFA",
      "url": "https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html"
    },
    {
      "publisher": "Aviatrix Threat Research Center",
      "title": "Demon Cookies: How a New AitM Phishing Kit Is Defeating Microsoft 365 MFA at Scale",
      "url": "https://aviatrix.ai/threat-research-center/demon-cookies-phishing-kit-microsoft-365-aitm-mfa-bypass-2026/"
    },
    {
      "publisher": "PlayCISO",
      "title": "Demon Cookies: Fake Adobe Sign Emails Beat Microsoft MFA",
      "url": "https://playciso.com/blog/demon-cookies-phishing-kit-microsoft-365-adobe-sign-mfa"
    },
    {
      "publisher": "Microsoft Threat Intelligence",
      "title": "From cookie theft to BEC: Attackers use AiTM phishing sites as entry point to further financial fraud",
      "url": "https://www.microsoft.com/en-us/security/blog/2022/07/12/from-cookie-theft-to-bec-attackers-use-aitm-phishing-sites-as-entry-point-to-further-financial-fraud/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "ZeroBEC ha scoperto Demon Cookies, un nuovo kit di phishing adversary-in-the-middle che usa falsi PDF Adobe Sign, inviti di calendario e un codice generato nel browser per sottrarre sessioni Microsoft 365 nonostante l'MFA, con sette pannelli di controllo attivi in sette Paesi.",
  "tags_list": [
    "demon-cookies",
    "aitm",
    "phishing",
    "microsoft-365",
    "bypass-mfa",
    "zerobec",
    "sicurezza-informatica",
    "identita"
  ],
  "title": "Demon Cookies: un nuovo kit di phishing AiTM viola account Microsoft 365 nonostante l'MFA",
  "topic_id": "2026-12-23-demon-cookies-phishing-kit-enables-microsoft"
}

I ricercatori di sicurezza informatica hanno individuato un kit di phishing adversary-in-the-middle (AiTM) finora inedito chiamato **Demon Cookies**, progettato per compromettere account Microsoft 365 anche quando è attiva l'autenticazione a più fattori (MFA).

Reso noto il 22 dicembre 2026 dalla società di sicurezza email [ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit) e ripreso da [The Hacker News](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html), il kit è emerso dopo il blocco di una campagna avviata l'11 dicembre 2026. Invece di sfruttare il flusso OAuth device authorization di Microsoft, Demon Cookies genera localmente nel browser della vittima un falso codice di verifica prima di reindirizzarla verso un proxy clone della pagina di accesso Microsoft 365, capace di intercettare i cookie di sessione autenticati.

## Esca Adobe Sign a doppio canale e aggiramento dei filtri calendario

La campagna dell'11 dicembre partiva da un messaggio essenziale con appena due parole nel corpo in testo semplice—«e-Sign Delivered»—abbinato a un PDF di finto accordo di finanziamento e a un invito di calendario mascherato da promemoria di pagamento ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit)). Outlook visualizzava l'email come richiesta di riunione con entrambi gli allegati, offrendo due percorsi cliccabili—aprire «the document» nel PDF o selezionare «Join the meeting» nell'invito—entrambi puntati allo stesso indirizzo su `noacss[.]pk` ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit); [The Hacker News](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html)).

L'analisi forense di ZeroBEC ha messo in luce due accorgimenti pensati per persistere nella casella e aggirare gli scanner URL elementari:

- **Otto copie dell'URL in tre parti MIME**: l'indirizzo compariva tre volte nella sezione `text/calendar` (`DESCRIPTION`, `URL` e `CONFERENCE`), tre volte nell'allegato `application/ics` identico byte per byte e due volte nelle annotazioni di link del PDF ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit)).
- **Promemoria differito e link spezzati su più righe**: l'invito includeva un trigger `VALARM` impostato su `-PT15M`, così da riproporre il collegamento malevolo il 13 dicembre quindici minuti prima della riunione fittizia. In entrambe le parti calendario, il campo `CONFERENCE` spezzava hostname e percorso tra le righe 23 e 24, impedendo alle ricerche riga per riga di intercettare due degli otto collegamenti senza ricomporre le righe iCalendar ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit); [PlayCISO](https://playciso.com/blog/demon-cookies-phishing-kit-microsoft-365-adobe-sign-mfa)).

## Un codice locale fittizio che maschera il proxy AiTM

Seguendo il collegamento, la vittima raggiungeva `/esign/secureshare.html` su `noacss[.]pk`, una falsa pagina Adobe che accettava qualsiasi indirizzo email e caricava `secureshare.js` ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit)). Lo script tentava una richiesta HTTP POST verso l'endpoint `office_poll.php`; al fallimento della chiamata, il gestore d'errore avviava `generateCodeClientSide()`, creando localmente un codice di verifica di nove caratteri salvato in `localStorage` e `sessionStorage` con validità di 15 minuti (`900.000` millisecondi) e verificato tramite pop-up (`verify.html`) e `postMessage` ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit); [The Hacker News](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html)).

Superata la finta verifica del documento, il browser veniva reindirizzato alla pagina clone di accesso Microsoft 365 su `98oiukjq[.]f1maimigp[.]com`, un sottodominio diverso rispetto al fallback indicato nello script (`av[.]f1maimigp[.]com`) ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit)). Pur condividendo sette nomi di funzione e undici identificatori di variabile con **DEBULL** (e il nome `office_poll.php` con una variante «DocuSign Blue» collegata a **JIVS**), ZeroBEC sottolinea che i tre kit lasciano tracce di autenticazione diverse:

| Kit di phishing | Meccanismo di autenticazione | Implicazione operativa per le indagini | Fonte |
| --- | --- | --- | --- |
| **Demon Cookies** | Codice di nove caratteri generato dal browser seguito da proxy AiTM e secondo accesso Microsoft 365 dall'IP del pannello. | Le ricerche OAuth device-code in Microsoft Entra non intercettano il kit; occorre cercare accessi ravvicinati in coppia. | [ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit); [PlayCISO](https://playciso.com/blog/demon-cookies-phishing-kit-microsoft-365-adobe-sign-mfa) |
| **DEBULL** | Codice utente emesso da Microsoft e associato a una richiesta OAuth 2.0 device authorization. | Genera telemetria OAuth device-grant (come Microsoft Authentication Broker e registrazioni di dispositivi anomali). | [ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit) |
| **JIVS** | Credenziali della casella inviate direttamente a una pagina di raccolta PHP. | L'indagine deve verificare il riutilizzo della password esposta su email e altri servizi. | [ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit) |

## Infrastruttura globale dei pannelli e indizi di sviluppo assistito da AI

ZeroBEC ha individuato il kit osservando due accessi Microsoft 365 quasi consecutivi per lo stesso account compromesso: il secondo proveniva da un IP in Francia (`94[.]154[.]32[.]198`) che ospitava il pannello operatore **Demon Cookies v3.5.9** sulla porta 8443 ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit); [The Hacker News](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html)). Realizzato con Flask e Werkzeug e intitolato «DEMON COOKIES // ACCESS», il pannello includeva un proprio prompt di autenticazione a sei cifre per gli operatori e un brief di progettazione rimasto nel codice che suggerisce uno sviluppo assistito da intelligenza artificiale ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit)).

I ricercatori hanno individuato altri sei pannelli di Demon Cookies in **Turchia, Germania, Paesi Bassi, Romania, Spagna e Singapore**, anche se nei log di accesso dell'account violato figurava soltanto l'IP francese ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit)). Né ZeroBEC né altre fonti hanno comunicato un conteggio complessivo delle vittime o stime di danni economici ([Aviatrix Threat Research Center](https://aviatrix.ai/threat-research-center/demon-cookies-phishing-kit-microsoft-365-aitm-mfa-bypass-2026/); [PlayCISO](https://playciso.com/blog/demon-cookies-phishing-kit-microsoft-365-adobe-sign-mfa)).

## Un'ondata più ampia di kit PhaaS e impatti sulla conformità

Demon Cookies emerge in parallelo ad altre piattaforme Phishing-as-a-Service (PhaaS) documentate a dicembre 2026. [The Hacker News](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html) segnala che ZeroBEC ha analizzato anche **NovaTokens**, una piattaforma con 70 pannelli attivi che sfrutta esche su token gratuiti di Anthropic Claude per dirottare gli utenti verso phishing OAuth device-code su Microsoft 365 o pagine AiTM Google Workspace, con successiva ricognizione su Microsoft Graph ed Exchange e registrazione di dispositivi. Parallelamente, urlscan ha scoperto un kit di phishing schermato da controlli proof-of-work e approvazione manuale capace di colpire circa 40 banche britanniche e statunitensi, collegato a strumenti Telegram di voice phishing tra cui un bot (`JuggedP1bot`) che vende chiavi d'accesso a 350 dollari per chiamate automatizzate di finto allarme frode ([The Hacker News](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html)).

Come già documentato da [Microsoft Threat Intelligence](https://www.microsoft.com/en-us/security/blog/2022/07/12/from-cookie-theft-to-bec-attackers-use-aitm-phishing-sites-as-entry-point-to-further-financial-fraud/), i proxy AiTM si frappongono tra l'utente e il sito legittimo per sottrarre i cookie di sessione dopo il login, consentendo agli attaccanti di aggirare l'MFA e avviare frodi sui pagamenti in appena cinque minuti. [Aviatrix Threat Research Center](https://aviatrix.ai/threat-research-center/demon-cookies-phishing-kit-microsoft-365-aitm-mfa-bypass-2026/) avverte che questa lacuna espone le organizzazioni che si affidano alla sola MFA tradizionale per soddisfare requisiti come PCI DSS 4.0 (Requisito 8.4), NYDFS 23 NYCRR 500, DORA, NIS2 e il Zero Trust Maturity Model 2.0 di CISA.

## Misure di difesa consigliate

Ai team di sicurezza che proteggono tenant Microsoft 365 si raccomanda di adottare **MFA resistente al phishing**—come chiavi di sicurezza FIDO2, passkey o autenticazione basata su certificati—partendo da amministratori, finanza e dirigenti, abbinata a criteri di Accesso Condizionale basati su dispositivi conformi o reti attendibili ([Microsoft Threat Intelligence](https://www.microsoft.com/en-us/security/blog/2022/07/12/from-cookie-theft-to-bec-attackers-use-aitm-phishing-sites-as-entry-point-to-further-financial-fraud/); [PlayCISO](https://playciso.com/blog/demon-cookies-phishing-kit-microsoft-365-adobe-sign-mfa)). Poiché le ricerche sui codici dispositivo non rilevano Demon Cookies, conviene cercare nei log di Entra accessi ravvicinati da reti sconosciute, correlare `MicrosoftGraphActivityLogs.SignInActivityId` con `UniqueTokenIdentifier` per attribuire con precisione le chiamate Graph, analizzare i file calendario ricomponendo le righe spezzate e, in caso di compromissione, revocare subito le sessioni attive prima di verificare regole della casella e inoltri anomali ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit); [PlayCISO](https://playciso.com/blog/demon-cookies-phishing-kit-microsoft-365-adobe-sign-mfa)).
