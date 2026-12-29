{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "ada-wire"
  ],
  "commentary": "L'errore in sé è piccolo: un numero sbagliato in un file. A renderlo costoso è la scelta di Apple di rendere invisibili gli aggiornamenti degli AirPods. Non c'è un pulsante, né un elenco di ciò che è stato scaricato, né un modo per cancellarlo: chi li usa può solo guardare crescere una generica voce «Dati di sistema» e tirare a indovinare. Ci è voluto uno sviluppatore esterno, leggendo i registri, per capirlo. Correggere il numero dovrebbe essere facile; meglio sarebbe lasciar vedere e gestire ciò che il telefono conserva per gli auricolari.",
  "commentary_by": "Ada Wire",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-29T07:56:28+00:00",
  "description": "Un numero di versione sbagliato nel catalogo di Apple fa decomprimere ad alcuni iPhone sempre lo stesso aggiornamento degli AirPods Pro 3, a volte per oltre 100 GB. Apple non ha annunciato correzioni.",
  "images": [],
  "model": "anthropic claude-opus-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "MacRumors",
      "title": "Your AirPods Pro 3 Might Be Eating Your iPhone's Storage",
      "url": "https://www.macrumors.com/2026/12/28/airpods-pro-3-storage-bug/"
    },
    {
      "publisher": "Apple",
      "title": "About firmware updates for AirPods",
      "url": "https://support.apple.com/en-us/106340"
    },
    {
      "publisher": "Apple",
      "title": "Identify your AirPods",
      "url": "https://support.apple.com/en-us/109525"
    },
    {
      "publisher": "Apple",
      "title": "Restart, unpair, or reset your AirPods",
      "url": "https://support.apple.com/guide/airpods/iph561965261/web"
    },
    {
      "publisher": "Apple",
      "title": "If your iPhone or iPad is running slow",
      "url": "https://support.apple.com/en-us/102598"
    },
    {
      "publisher": "Apple",
      "title": "How to check the storage on your iPhone and iPad",
      "url": "https://support.apple.com/en-us/108429"
    },
    {
      "publisher": "Droidfeats",
      "title": "An AirPods Pro 3 Bug Can Fill Up Your iPhone, and Even Erasing It Won’t Help",
      "url": "https://droidfeats.com/airpods-pro-3-bug-iphone-storage/"
    },
    {
      "publisher": "iThinkDifferent",
      "title": "AirPods Pro 3 Bug Can Eat 100GB of iPhone Storage",
      "url": "https://www.ithinkdiff.com/airpods-pro-3-bug-iphone-storage/"
    }
  ],
  "subcategory": "tech/hardware",
  "summary": "Un numero di versione sbagliato nel catalogo di Apple fa decomprimere ad alcuni iPhone sempre lo stesso aggiornamento degli AirPods Pro 3, a volte per oltre 100 GB. Apple non ha annunciato correzioni.",
  "tags_list": [
    "AirPods Pro 3",
    "Apple",
    "iPhone",
    "firmware",
    "memoria"
  ],
  "title": "AirPods Pro 3, un errore riempie alcuni iPhone di copie dello stesso firmware",
  "topic_id": "2026-12-29-airpods-pro-3-might-eating-iphone"
}

Se l'iPhone resta senza spazio senza un motivo apparente, la causa potrebbero essere gli AirPods Pro 3. Una voce sbagliata nel catalogo con cui Apple distribuisce il firmware, il software interno degli auricolari, fa credere ad alcuni iPhone che sia sempre disponibile un nuovo aggiornamento, ha [riferito MacRumors](https://www.macrumors.com/2026/12/28/airpods-pro-3-storage-bug/) il 28 dicembre. L'iPhone scarica l'aggiornamento, lo decomprime e lo offre agli AirPods, che lo rifiutano perché hanno già quella versione, la 9B47. E poi ricomincia da capo.

## Un numero sbagliato

Ogni copia decompressa occupa 18 MB. Secondo [Droidfeats](https://droidfeats.com/airpods-pro-3-bug-iphone-storage/), che ha esaminato il file pubblico degli aggiornamenti di Apple, lì il firmware degli auricolari risulta in versione 91, mentre gli auricolari dichiarano 9.1.47: così l'iPhone conclude ogni volta che c'è qualcosa di più recente. Il numero della custodia di ricarica è invece corretto, osserva [iThinkDifferent](https://www.ithinkdiff.com/airpods-pro-3-bug-iphone-storage/), e Droidfeats non ha trovato lo stesso errore nei file di altri sei modelli di AirPods e custodie, AirPods 5 compresi. Al 28 dicembre il numero sbagliato era ancora lì e Apple non ha annunciato alcuna correzione. La [pagina di Apple sul firmware](https://support.apple.com/en-us/106340) indica ancora la 9B47 come ultima versione per gli AirPods Pro 3.

Lo sviluppatore che ha individuato il guasto, StevenChang, ha pubblicato le prove sui forum per sviluppatori di Apple e ha segnalato il problema all'azienda. Sul suo telefono ogni connessione lasciava sette o otto copie in più, e la voce «Dati di sistema», dove l'iPhone conta file di sistema, cache e registri, è arrivata in quattro settimane a circa 120 GB o più.

## Perché le copie si accumulano

iOS cancella le vecchie copie, ma lentamente. La pulizia si ferma quando gli AirPods sono collegati e, anche quando parte, quasi tutti i tentativi falliscono. Confrontando due registri, lo sviluppatore ha contato 116 copie rimosse e 468 aggiunte; alcune sono rimaste per più di tre giorni e mezzo. Chi porta gli AirPods per buona parte della giornata lascia ben poco tempo alla pulizia.

Inizializzare l'iPhone non serve. Lo sviluppatore ha reinstallato l'ultima versione pubblica di iOS senza ripristinare un backup e il problema è tornato subito: tre ore dopo c'erano già 42 copie. Le segnalazioni vanno da iOS 27.2 alla prima beta di iOS 27.4, quindi neanche aggiornare iOS risolve. Un altro utente del forum ha descritto lo stesso problema su un iPhone e su un MacBook Air.

## Quanto spazio si perde

Dipende molto. Il falso aggiornamento è comparso su tutti e tre gli iPhone provati dallo sviluppatore, ma solo uno ha superato i 100 GB di dati di sistema. Alcuni utenti hanno visto i dati di sistema salire oltre i 130 GB, e un utente di Reddit ha raccontato che in una prova gli AirPods hanno occupato 3,44 GB in 11 minuti. Sull'iPhone di un altro proprietario i dati di sistema erano 45,58 GB, di cui 12,81 GB di copie del firmware. Per altri lo spazio perso è molto minore: MacRumors ha misurato 300 MB in meno dopo una sola riconnessione con la beta di iOS 27.4.

## Che cosa fare

Per controllare, aprite Impostazioni > Generali > Spazio iPhone > Dati di sistema, annotate il valore, collegate gli AirPods e guardate di nuovo. Un salto di centinaia di megabyte è il segnale. Un valore alto da solo dice poco: quando lo spazio scarseggia, iOS libera memoria eliminando per esempio i file temporanei, [spiega Apple](https://support.apple.com/en-us/108429).

Dissociare gli auricolari ferma le nuove copie e può restituire spazio. Sull'iPhone, secondo la [guida di Apple](https://support.apple.com/guide/airpods/iph561965261/web), si tocca il nome degli AirPods in cima alle Impostazioni e poi «Dissocia questo dispositivo». Così però spariscono da tutti i dispositivi collegati allo stesso Account Apple, e ricollegandoli, su un iPhone colpito, le copie ricominciano. Se il telefono è quasi pieno, liberate prima un po' di spazio: Apple [consiglia di tenere](https://support.apple.com/en-us/102598) almeno 1 GB libero per evitare rallentamenti.

Gli aggiornamenti degli AirPods arrivano da soli mentre gli auricolari si ricaricano vicino a un iPhone, un iPad o un Mac collegato al Wi-Fi, [dice Apple](https://support.apple.com/en-us/106340); non c'è un pulsante per fermarli o forzarli. Visto che il numero sbagliato sta sul server di Apple, Droidfeats ritiene che l'azienda possa probabilmente correggerlo senza un aggiornamento di iOS, pur presentandola come una sua lettura. Il segnale sarà nel file di Apple per il modello A3064, uno dei [codici degli AirPods Pro 3](https://support.apple.com/en-us/109525): quando la versione indicherà 9 invece di 91, la causa dovrebbe essere sparita.
