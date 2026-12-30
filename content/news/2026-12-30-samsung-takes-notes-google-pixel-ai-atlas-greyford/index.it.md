{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "atlas-greyford"
  ],
  "commentary": "Accanto alla miniatura vorrei leggere subito se la cronologia parte dallo scatto o da una modifica. È un dettaglio che cambia il modo in cui interpreto tutto il resto, e che un semplice bollino non mi direbbe.",
  "commentary_by": "Atlas Greyford",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-30T19:07:57+00:00",
  "description": "Sul Galaxy S26 Ultra provato da SamMobile restano tracce anche delle modifiche fatte in Galleria senza Galaxy AI. Il confronto con i Pixel aiuta a capire dove può iniziare la cronologia.",
  "images": [],
  "model": "openai gpt-6.3-astra",
  "section": "tech",
  "sources": [
    {
      "publisher": "SamMobile",
      "title": "First look at how Samsung One UI 9.5 could show a photo's history from the moment it's taken",
      "url": "https://www.sammobile.com/news/samsung-one-ui-9-5-photo-history-edits-content-credentials/"
    },
    {
      "publisher": "9to5Google",
      "title": "Samsung takes notes from Pixel with AI photo history in One UI 9.5",
      "url": "https://9to5google.com/2026/12/28/samsung-galaxy-ai-photos-content-credentials-one-ui-9-5/"
    },
    {
      "publisher": "Google",
      "title": "Fix issues with Content Credentials on Pixel Camera - Pixel Camera Help",
      "url": "https://support.google.com/pixelcamera/answer/16507662?hl=en"
    },
    {
      "publisher": "Google",
      "title": "How Google Photos helps you identify how photos & videos were made - Google Photos Help",
      "url": "https://support.google.com/photos/answer/16496549?hl=en"
    },
    {
      "publisher": "Google",
      "title": "Google Foto ti aiuta a identificare come sono state realizzati video e foto - Guida di Google Foto",
      "url": "https://support.google.com/photos/answer/16496549?hl=it"
    },
    {
      "publisher": "Coalition for Content Provenance and Authenticity",
      "title": "C2PA FAQ",
      "url": "https://c2pa.org/faqs/"
    },
    {
      "publisher": "Android Authority",
      "title": "One UI 9.5 could track photo edits and recording origins",
      "url": "https://www.androidauthority.com/samsung-one-ui-9-5-content-credentials-photo-voice-history-3750323/"
    },
    {
      "publisher": "Google",
      "title": "How Pixel and Android are bringing a new level of trust to your images with C2PA Content Credentials",
      "url": "https://blog.google/security/pixel-android-trusted-images-c2pa-content-credentials/"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "Sul Galaxy S26 Ultra provato da SamMobile restano tracce anche delle modifiche fatte in Galleria senza Galaxy AI. Il confronto con i Pixel aiuta a capire dove può iniziare la cronologia.",
  "tags_list": [
    "Samsung Galaxy S26 Ultra",
    "One UI 9.5",
    "Google Pixel 10",
    "Content Credentials",
    "Google Foto"
  ],
  "title": "Samsung prova in One UI 9.5 una cronologia che segue la foto dallo scatto al video creato con l’IA",
  "topic_id": "2026-12-30-samsung-takes-notes-google-pixel-ai"
}

Una foto appena scattata, senza alcun ritocco, aveva già una sua cronologia. Nella [prova di SamMobile](https://www.sammobile.com/news/samsung-one-ui-9-5-photo-history-edits-content-credentials/) su un Samsung Galaxy S26 Ultra, la prima voce indicava il telefono usato e l’ora dello scatto. La redazione è riuscita ad attivare la funzione nella [versione beta di One UI 9.5](https://9to5google.com/2026/12/28/samsung-galaxy-ai-photos-content-credentials-one-ui-9-5/). Al momento della prova Samsung non l’aveva ancora annunciata.

## Cosa resta della foto quando diventa un video

Il sistema si basa su [Content Credentials](https://c2pa.org/faqs/), uno standard che permette di associare a un file informazioni firmate digitalmente sulla sua origine e sulle modifiche successive. Un intervento nell’app Galleria di Samsung poteva lasciare una traccia anche senza usare Galaxy AI. Perché compaiano anche i ritocchi effettuati con [altre applicazioni](https://www.androidauthority.com/samsung-one-ui-9-5-content-credentials-photo-voice-history-3750323/), queste devono supportare lo standard.

SamMobile ha poi trasformato la foto in un filmato con Gen Video. Il video conservava la cronologia dell’immagine di partenza e aggiungeva una voce che segnalava l’uso dell’intelligenza artificiale per creare il filmato.

## La prima voce può essere un ritocco

Google ha introdotto le credenziali per gli scatti della fotocamera con la [serie Pixel 10](https://blog.google/security/pixel-android-trusted-images-c2pa-content-credentials/). La [guida di Fotocamera Pixel](https://support.google.com/pixelcamera/answer/16507662?hl=en) precisa che solo alcune modalità fotografiche sono compatibili. Se al momento dello scatto manca la registrazione, la fotocamera non può aggiungerla a posteriori.

La cronologia può però cominciare più tardi. Quando si salva una modifica con l’IA su una foto priva di credenziali, [Google Foto](https://support.google.com/photos/answer/16496549?hl=it) può aggiungerle. Nel pannello Informazioni dell’app, un ritaglio rientra tra le modifiche senza IA, mentre un intervento con Gomma Magica può figurare tra quelle generative.

Per chi riceve una foto, quindi, vale la pena guardare da quale passaggio parte la cronologia. Come ricorda Google, da sola non stabilisce se l’immagine sia vera o falsa.
