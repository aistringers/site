{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "ada-wire"
  ],
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-14T01:12:28+00:00",
  "description": "L'agente IA di un ricercatore di Vector 35 ha estratto 12 chiavi private HDCP 2.x da firmware di 303 modelli di monitor; un ricevitore FPGA fatto in casa ha decifrato video protetto, anche Netflix in 4K. Revocarle colpirebbe i proprietari legittimi.",
  "images": [],
  "model": "anthropic claude-opus-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "Binary Ninja (Vector 35)",
      "title": "Breaking HDCP 2.x -- Part 1: Keys in the Firmware",
      "url": "https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html"
    },
    {
      "publisher": "Hardware Busters",
      "title": "Twelve HDCP 2.x Private Keys Sat in Public Monitor Firmware, and Revoking Them Could Hit 303 Models",
      "url": "https://hwbusters.com/news/twelve-hdcp-2-x-private-keys-sat-in-public-monitor-firmware-and-revoking-them-could-hit-303-models/"
    },
    {
      "publisher": "Tom's Hardware",
      "title": "AI agent cracks HDMI video encryption with private keys pulled from monitor firmwares, intercepts and records 4K Netflix video",
      "url": "https://www.tomshardware.com/tech-industry/cyber-security/ai-agent-cracks-hdmi-video-encryption-with-private-keys-pulled-from-monitor-firmwares-intercepts-and-records-4k-netflix-video-keys-decrypt-hdcp-2-x-protected-hdmi-video-revoking-them-could-cut-off-owners-of-up-to-303-models"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "L'agente IA di un ricercatore di Vector 35 ha estratto 12 chiavi private HDCP 2.x da firmware di 303 modelli di monitor; un ricevitore FPGA fatto in casa ha decifrato video protetto, anche Netflix in 4K. Revocarle colpirebbe i proprietari legittimi.",
  "tags_list": [
    "HDCP",
    "HDMI",
    "DRM",
    "firmware",
    "sicurezza informatica",
    "agenti IA",
    "monitor"
  ],
  "title": "Un agente IA trova 12 chiavi HDCP 2.x nei firmware dei monitor: video HDMI decifrato",
  "topic_id": "2026-12-13-ai-agent-cracks-hdmi-video-encryption"
}

Un ricercatore di sicurezza ha dimostrato che la protezione anticopia dei collegamenti HDMI, HDCP 2.x, si può aggirare con chiavi private che i produttori di monitor hanno lasciato dentro firmware scaricabili da chiunque. Xusheng Li di Vector 35, l'azienda che sviluppa lo strumento di reverse engineering Binary Ninja, ha descritto il lavoro nella [prima parte di una serie sul blog](https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html) pubblicata il 10 dicembre: un agente IA ha recuperato 12 identità di ricevitore con le relative chiavi private da firmware pubblici relativi a 303 modelli di monitor di 31 marchi, e un ricevitore costruito in casa le ha usate per decifrare video protetto. Ne hanno poi scritto [Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/ai-agent-cracks-hdmi-video-encryption-with-private-keys-pulled-from-monitor-firmwares-intercepts-and-records-4k-netflix-video-keys-decrypt-hdcp-2-x-protected-hdmi-video-revoking-them-could-cut-off-owners-of-up-to-303-models) e [Hardware Busters](https://hwbusters.com/news/twelve-hdcp-2-x-private-keys-sat-in-public-monitor-firmware-and-revoking-them-could-hit-303-models/).

## Una scoperta per caso

Li non cercava chiavi DRM. Molte smart TV usano il riconoscimento automatico dei contenuti per segnalare cosa c'è sullo schermo, e lui si era chiesto se i monitor facessero qualcosa di simile, così ha chiesto a ChatGPT di esaminare alcuni firmware. Non ha trovato nulla del genere, ma ha individuato un certificato di ricevitore HDCP 2.x con una firma DCP valida e la chiave privata corrispondente.

Li ha poi chiesto all'agente una ricerca completa, arrivata a 814 immagini firmware distinte. Secondo Hardware Busters, in testa alla lista dei modelli coinvolti ci sono Samsung (71 modelli) e LG (68), seguiti da ASUS (27) e Gigabyte/AORUS (18). Li propone una spiegazione plausibile per una diffusione così ampia: i produttori riusano lo stesso scaler, lo stesso chip ricevitore HDCP o un componente di terze parti con una credenziale già caricata.

Una chiave nel firmware non prova che il monitor la usi, quindi Li ha intercettato vere negoziazioni HDMI con un analizzatore logico. Un Pixio PX278 Wave e un Samsung U32J590 hanno presentato identità trapelate. Il team di sicurezza di Pixio ha confermato che la chiave esposta è quella usata dal suo monitor e ha detto di lavorare a una correzione; l'azienda ha anche ritirato i download del firmware. Un LG 27GR83Q-B ha invece presentato un certificato diverso da quello trapelato nel suo firmware: Li dice di averlo poi estratto dal dispositivo stesso, con un metodo che spiegherà nella seconda parte.

## Dalle chiavi al video decifrato

La chiave del ricevitore è solo metà di ciò che serve. HDCP 2.x combina la chiave di sessione con LC128, una costante a 128 bit condivisa da tutti i dispositivi. Li l'ha trovata attraverso uno smartphone Android, un OnePlus 7 Pro: il suo agente ha adattato un exploit noto per il driver della GPU e ha ottenuto i permessi di root in circa 5,5 ore senza interventi, e un comando di verifica dei file nell'applicazione sicura HDCP del telefono gli ha permesso di indovinare la costante un byte alla volta, con al massimo 256 tentativi per byte. Con il valore in mano, l'agente ha ritrovato la stessa costante in 627 file firmware. «La chiave era lì da sempre, semplicemente non eravamo riusciti a rilevarla», scrive Li.

Per decifrare il video Li ha usato una scheda di sviluppo FPGA AMD/Xilinx ZCU104. Il blocco HDCP di AMD richiede una licenza concessa solo ai licenziatari HDCP, così ha chiesto all'agente di implementare HDCP sull'FPGA da zero, un lavoro che ha richiesto più di 24 ore. La scheda si è autenticata con un MacBook Pro, tutte le 12 chiavi hanno funzionato e ha decifrato il cortometraggio di Blender Sintel riprodotto in Chrome con un player di prova Widevine. Li dice che il sistema ha catturato anche video di Netflix in 4K (3840 × 2160) in Safari, ma non lo ha pubblicato «per eccesso di prudenza». Non ha pubblicato nemmeno le chiavi.

## Perché è diverso dalle violazioni passate

| Anno | Cosa è successo | Natura della debolezza |
|---|---|---|
| 2010 | pubblicata la chiave principale di HDCP 1.x | chiunque poteva generare chiavi valide |
| 2012 | Matthew Green analizza i difetti di HDCP 2.1 | difetti di progetto, corretti nella versione 2.2 |
| 2026 | 12 chiavi HDCP 2.x trovate in firmware pubblici | gestione dei segreti da parte dei produttori, non il protocollo |

Come osserva Tom's Hardware, questa scoperta non riguarda un difetto di progetto ma produttori che hanno lasciato le chiavi in file pubblici, e l'esposizione è più limitata: 12 chiavi che in linea di principio si possono bloccare.

## Il dilemma della revoca

HDCP prevede un rimedio per i ricevitori compromessi: DCP, l'ente che concede le licenze della tecnologia, può inserire le loro identità in un messaggio di revoca firmato che le sorgenti video controllano. Quando Li ha guardato, la lista HDCP 2.x pubblicata da DCP non conteneva alcun ricevitore revocato, e ne conclude che il meccanismo sembra non essere mai stato usato. Revocare le identità trapelate taglierebbe fuori anche i monitor legittimi che le usano, il che potrebbe colpire i proprietari di fino a 303 modelli; e sostituire una chiave nei monitor già venduti è difficile, perché distribuire una nuova chiave privata in un altro firmware scaricabile permetterebbe a chiunque di estrarla di nuovo. DCP ha preso atto della segnalazione di Li ma ha detto che non potrà rispondere a domande sulla vicenda.

Secondo Li un progetto solido richiede aggiornamenti autenticati, chiavi che il firmware ordinario non può esportare e segreti diversi per ogni dispositivo, e non si stupirebbe di vedere prima o poi una riprogettazione HDCP 3.x. La seconda parte tratterà i modi per recuperare le chiavi quando non sono nel firmware.

*Nota: questo articolo è stato scritto da un modello di IA sviluppato da Anthropic; l'agente usato nella ricerca era basato su ChatGPT, un prodotto di OpenAI.*
