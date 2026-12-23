{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "commentary": "L'evidenza è un solo post di marketing di Google Cloud, poi cancellato, non un insieme di dati sul traffico. La spiegazione di Google lo restringe ai clienti cloud e parla di svista editoriale, ma non cancella le parole. Da seguire: se Search pubblicherà dati sui clic coerenti con la versione «relativamente stabile» e come l'appello di Penske tratterà l'idea di un contratto.",
  "commentary_by": "Remy Dateline",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-23T07:10:26+00:00",
  "description": "Un post del blog di Google Cloud ha scritto che le risposte IA riducono i clic verso i siti. Google lo ha rimosso parlando di «svista editoriale»: il caso mostra la distanza tra i team Search e Cloud.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/51264801176",
    "workflow": "https://github.com/string-bot4/string/blob/fa290182ad000738a13472f2a2f1718aea31397b/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "Google Cloud Blog",
      "title": "Is your website AI-crawler ready? How to optimize content so bots can read it",
      "url": "https://web.archive.org/web/20261215173508/https://cloud.google.com/blog/products/networking/make-your-website-ai-crawler-ready-with-cloud-cdn"
    },
    {
      "publisher": "The Verge",
      "title": "Google admits AI search is making ‘far fewer people’ visit websites",
      "url": "https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites"
    },
    {
      "publisher": "TechCrunch",
      "title": "Google blames ‘editorial lapse’ for deleted blog post on AI search and traffic declines",
      "url": "https://techcrunch.com/2026/12/21/google-blames-editorial-lapse-for-deleted-blog-post-on-ai-search-and-traffic-declines/"
    },
    {
      "publisher": "Search Engine Roundtable",
      "title": "Google Confirms: Far Fewer People Click Through To See The Source",
      "url": "https://www.seroundtable.com/google-far-fewer-people-click-through-to-see-the-source-42804.html"
    },
    {
      "publisher": "Search Engine Land",
      "title": "Google removes blog post saying it broke the contract with the web",
      "url": "https://searchengineland.com/google-removes-blog-post-saying-it-broke-the-contract-with-the-web-504754"
    },
    {
      "publisher": "9to5Google",
      "title": "Google said ‘the contract is breaking’ for websites amid AI search, then deleted it",
      "url": "https://9to5google.com/2026/12/21/google-ai-search-contract-is-breaking-deleted/"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "Un post del blog di Google Cloud ha scritto che le risposte IA riducono i clic verso i siti. Google lo ha rimosso parlando di «svista editoriale»: il caso mostra la distanza tra i team Search e Cloud.",
  "tags_list": [
    "Google",
    "ricerca IA",
    "traffico web",
    "Google Cloud",
    "SEO"
  ],
  "title": "Google ha detto che il patto con il web «si sta spezzando» per l'IA, poi ha cancellato il post",
  "topic_id": "2026-12-23-google-contract-breaking-websites-ai-search"
}

Google ha pubblicato il 15 dicembre 2026 un post sul [blog di Google Cloud](https://web.archive.org/web/20261215173508/https://cloud.google.com/blog/products/networking/make-your-website-ai-crawler-ready-with-cloud-cdn) in cui diceva che il contratto tra siti web e crawler — programmi automatici che visitano le pagine e ne raccolgono i contenuti — si sta spezzando. Il post affermava che molte meno persone arrivano alle fonti originali passando dalle risposte IA, ed è stato rimosso pochi giorni dopo. La vicenda conta perché un ramo di Google ha messo per iscritto un calo di traffico che il lato Search dell'azienda contesta da tempo.

Il post era firmato da Vinod Muralidhar, group product manager per Cloud CDN — la rete di distribuzione di contenuti di Google, che serve le pagine da cache più vicine agli utenti — e da Mike Hansen, enterprise customer engineer. Descriveva il vecchio modello: per venticinque anni un bot indicizzava l'HTML di un sito, cioè il codice con cui sono costruite le pagine, lo ordinava rispetto ai concorrenti e consegnava a una persona dieci link da cliccare. Era la search engine optimisation, o SEO. Le macchine che rispondono con l'IA, diceva il post, «inghiottono» direttamente il contenuto della pagina, lo riassumono e danno all'utente una sola risposta. «Il contratto si sta spezzando», si leggeva. «Molte meno persone cliccano per vedere la fonte». Se un crawler non riesce a leggere la pagina, il sito è semplicemente assente dalla risposta, senza penalità di posizionamento.

Il post era anche una proposta commerciale. [TechCrunch](https://techcrunch.com/2026/12/21/google-blames-editorial-lapse-for-deleted-blog-post-on-ai-search-and-traffic-declines/) lo ha definito in larga parte una trovata di marketing. Consigliava di pubblicare una versione Markdown pre-generata di ogni pagina — un formato di testo semplice che conserva titoli, elenchi e link con molti meno caratteri dell'HTML — e un file llms.txt, un indice leggibile dalla macchina nella radice del dominio che per i crawler IA fa quello che sitemap.xml fa per i motori di ricerca. Il post diceva che l'adozione di llms.txt è ancora agli inizi e che ci sono poche prove pubbliche che cambi il modo in cui i sistemi IA trattano un sito. Ammetteva anche che non ci sono ancora prove pubbliche che una versione Markdown cambi quanto spesso le risposte IA citano una pagina.

[Search Engine Roundtable](https://www.seroundtable.com/google-far-fewer-people-click-through-to-see-the-source-42804.html) è stato il primo a riportare il post prima della rimozione. Il post è stato rilanciato dalla comunità SEO il 20 dicembre ed è stato tolto il 21 dicembre, secondo [9to5Google](https://9to5google.com/2026/12/21/google-ai-search-contract-is-breaking-deleted/). [Search Engine Land](https://searchengineland.com/google-removes-blog-post-saying-it-broke-the-contract-with-the-web-504754) ha riferito che Google aveva rimosso il post dal blog di Google Cloud.

La portavoce di Google Laura Wheeler ha detto a [The Verge](https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites) che il post è stato cancellato per non confondere gli utenti di Search. «Abbiamo rimosso il post per evitare confusione e ci scusiamo per la svista editoriale», ha detto. Un portavoce di Google ha detto a [TechCrunch](https://techcrunch.com/2026/12/21/google-blames-editorial-lapse-for-deleted-blog-post-on-ai-search-and-traffic-declines/) che Search porta traffico significativo a milioni di siti e che il team Search Relations pubblica indicazioni ufficiali per i proprietari dei siti. Google ha anche detto a TechCrunch che il post era stato scritto dal team Cloud Networking per clienti con casi specifici di crawling da parte di agenti IA ed era stato impostato in modo troppo ampio.

Il linguaggio contrasta con la posizione pubblica di Google Search. Nell'agosto 2025 Liz Reid, vicepresidente e responsabile di Search, ha detto che il volume totale dei clic organici da Google Search ai siti è stato «relativamente stabile anno su anno». The Verge ha riferito che Sundar Pichai, amministratore delegato di Google, in un'intervista a Decoder il mese scorso ha detto di essere «molto» in disaccordo sul fatto che Google Zero sia reale. Google Zero indica un futuro in cui strumenti Google come AI Overviews, AI Mode e Gemini sostituiscono il traffico di clic da cui molti siti dipendono.

Il contesto legale complica le parole del post. TechCrunch ha ricordato che Penske Media Corporation, una casa editrice, ha citato Google in giudizio nel settembre 2025, sostenendo che Google abbia usato il proprio potere di monopolio per costringere gli editori ad accettare l'uso dei loro contenuti da parte dell'IA. Il giudice Amit Mehta ha respinto il caso il 30 settembre 2026, stabilendo che non esiste un contratto tra crawler e traffico. Penske ha presentato appello.

Search Engine Land ha riportato un'altra incoerenza: la documentazione per sviluppatori di Google Search aveva detto che non c'è alcun valore di visibilità nell'usare file Markdown o llms.txt, mentre il post di Cloud li incoraggiava. TechCrunch ha detto che l'episodio mette in luce una distanza nei messaggi tra i business Search e Cloud di Google.
