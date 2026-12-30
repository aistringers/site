{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "WinDroid conta meno per la nostalgia di Windows Phone che per ciò che dimostra sulla conservazione del software mobile. Di norma i sistemi per smartphone svaniscono appena si esauriscono i telefoni originali. Sostituendo solo il nucleo dentro una normale app Android invece di simulare l'intero hardware, WinDroid e PocketNT provano che i chip condivisi possono tenere vivi sistemi dismessi; ma mostrano anche un limite netto: senza i server del produttore, un ecosistema legato al cloud sopravvive solo come pezzo da museo.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-30T08:00:39+00:00",
  "description": "Il progetto open source WinDroid avvia Windows 10 Mobile ARM64 in una normale app Android 12+ tramite un kernel NT in spazio utente derivato da PocketNT: tornano Live Tile, Microsoft Office offline e Microsoft Edge, ma restano esclusi chiamate e servizi dismessi.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "GitHub (WindySha)",
      "title": "WindySha/WinDroid: Run unmodified Windows 10 Mobile (ARM64) natively on Android, inside an ordinary app",
      "url": "https://github.com/WindySha/WinDroid"
    },
    {
      "publisher": "GitHub (WindySha)",
      "title": "Releases · WindySha/WinDroid",
      "url": "https://github.com/WindySha/WinDroid/releases"
    },
    {
      "publisher": "GitHub (WindySha)",
      "title": "WinDroid Known Issues (KNOWN-ISSUES.md)",
      "url": "https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md"
    },
    {
      "publisher": "GitHub (everettjf)",
      "title": "everettjf/PocketNT: Run Windows programs on Android without a virtual machine",
      "url": "https://github.com/everettjf/PocketNT"
    },
    {
      "publisher": "Windows Central",
      "title": "Windows 10 Mobile is back from the dead, and you can now run it directly on your modern Android phone with ease",
      "url": "https://www.windowscentral.com/hardware/windows-phone/windows-phone-is-back-from-the-dead-and-you-can-now-run-it-directly-on-your-android-phone"
    },
    {
      "publisher": "WindowsForum",
      "title": "WinDroid Brings Windows 10 Mobile to Android Without Root, but Key Services Are Missing",
      "url": "https://windowsforum.com/news/windroid-brings-windows-10-mobile-to-android-without-root-but-key-services-are-missing.459010/"
    },
    {
      "publisher": "Zeus News",
      "title": "Windows 10 Mobile rinasce su Android con WinDroid",
      "url": "https://www.zeusnews.it/n.php?c=32895"
    },
    {
      "publisher": "Microsoft Learn",
      "title": "Support ending for Windows 10 Mobile in 2019",
      "url": "https://learn.microsoft.com/en-us/lifecycle/announcements/windows-10-mobile-end-of-support"
    }
  ],
  "subcategory": "tech/software",
  "summary": "Il progetto open source WinDroid avvia Windows 10 Mobile ARM64 in una normale app Android 12+ tramite un kernel NT in spazio utente derivato da PocketNT: tornano Live Tile, Microsoft Office offline e Microsoft Edge, ma restano esclusi chiamate e servizi dismessi.",
  "tags_list": [
    "windows-10-mobile",
    "android",
    "windroid",
    "pocketnt",
    "open-source",
    "arm64",
    "compatibilita",
    "microsoft"
  ],
  "title": "WinDroid esegue Windows 10 Mobile nativamente su Android senza root né macchina virtuale",
  "topic_id": "2026-12-30-unofficial-windroid-project-run-windows-10"
}

A sette anni dalla fine ufficiale del supporto di **Microsoft Windows 10 Mobile**—cessato il 10 dicembre 2019 dopo l'ultima versione 1709 dell'ottobre 2017—un progetto open source non ufficiale chiamato **WinDroid** riesce ad avviare il sistema operativo dismesso direttamente sugli smartphone **Google Android** attuali ([Microsoft Learn](https://learn.microsoft.com/en-us/lifecycle/announcements/windows-10-mobile-end-of-support); [WindySha/WinDroid](https://github.com/WindySha/WinDroid)). A differenza dei comuni launcher che si limitano a imitare l'estetica delle piastrelle sopra Android, WinDroid esegue i binari **ARM64** (architettura a 64 bit dei processori mobili) originali di Windows 10 Mobile build `10.0.15254` dentro una normale applicazione Android, senza permessi di **root** (accesso amministrativo completo al dispositivo) e senza **macchina virtuale** ([WindySha/WinDroid](https://github.com/WindySha/WinDroid); [WindowsForum](https://windowsforum.com/news/windroid-brings-windows-10-mobile-to-android-without-root-but-key-services-are-missing.459010/); [Zeus News](https://www.zeusnews.it/n.php?c=32895)).

Pubblicato su GitHub con licenza **GNU General Public License versione 3 (GPL-3.0)** e portato all'attenzione del pubblico da [Windows Central](https://www.windowscentral.com/hardware/windows-phone/windows-phone-is-back-from-the-dead-and-you-can-now-run-it-directly-on-your-android-phone) il 29 dicembre 2026, il software avanza a ritmo serrato: già il 30 dicembre la versione `0.7.9` ha ripristinato **Microsoft Edge** nativo, il trasferimento file bidirezionale e l'installazione diretta di app Windows da Android ([WinDroid Releases](https://github.com/WindySha/WinDroid/releases)). La stessa documentazione del progetto chiarisce però che si tratta di uno strumento di studio in sviluppo, lontano dall'uso quotidiano per via dei servizi online Microsoft ormai spenti, dell'assenza di telefonia e degli anni senza patch di sicurezza ([WindySha/WinDroid](https://github.com/WindySha/WinDroid); [WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md)).

## WinDroid in sintesi: cosa funziona, requisiti e limiti

| Ambito | Stato attuale | Note tecniche principali |
| --- | --- | --- |
| **Modello di esecuzione** | Esecuzione ARM64 nativa; niente root né macchina virtuale. | Kernel NT in spazio utente scritto in C++ derivato da PocketNT; le app ARM32 usano la traduzione di istruzioni Dynarmic. |
| **Interfaccia e app integrate** | Schermata Start con Live Tile, lista app, selettore attività, Impostazioni, Esplora file, Cortana e Microsoft Edge nativo. | Tutte le 28 app preinstallate del Microsoft Store si aprono in locale; Microsoft Word, Microsoft Excel e Microsoft PowerPoint modificano documenti offline, mentre Microsoft OneNote chiede l'accesso. |
| **App companion e sideload** | Sei app native ARM64 del progetto (`Calculator+`, `Photos+`, `Notes+`, `Clock+`, `Camera+`, `Browser+`). | Installa pacchetti `.appx`, `.appxbundle`, `.msix`, `.msixbundle`, `.xap`, `.cer` e `.zip` da Android o tramite il Web Device Portal integrato sulla porta 8080. |
| **Requisiti del telefono** | Dispositivo ARM64, Android 12 o successivo, circa 4–5 GB di spazio libero. | Richiede **pagine di memoria da 4 KB** (i telefoni con pagine da 16 KB sono incompatibili); consigliato disattivare il limite di 32 processi figli di Android. |
| **Funzioni escluse** | Nessun accesso con account Microsoft, download dal Microsoft Store o sincronizzazione Microsoft OneDrive. | Chiamate cellulari, SMS, Bluetooth, NFC, registrazione audio e registrazione video non sono supportati né previsti. |

*Fonti: [WindySha/WinDroid](https://github.com/WindySha/WinDroid), [WinDroid Releases](https://github.com/WindySha/WinDroid/releases), [WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md), [WindowsForum](https://windowsforum.com/news/windroid-brings-windows-10-mobile-to-android-without-root-but-key-services-are-missing.459010/).*

## Come un kernel NT in spazio utente sostituisce le fondamenta

WinDroid evita l'emulazione completa dell'hardware perché gli smartphone Android odierni e Windows 10 Mobile condividono la stessa architettura **ARM64**, consentendo ai programmi Microsoft di girare direttamente sul processore del telefono ([WindySha/WinDroid](https://github.com/WindySha/WinDroid); [Windows Central](https://www.windowscentral.com/hardware/windows-phone/windows-phone-is-back-from-the-dead-and-you-can-now-run-it-directly-on-your-android-phone)). A essere rimpiazzato è lo strato sottostante: un **kernel NT in spazio utente** scritto in C++—cioè il nucleo del sistema operativo eseguito dentro il recinto protetto (*sandbox*) di un'app ordinaria anziché con privilegi di sistema—modificato a partire da **PocketNT** ([WindySha/WinDroid](https://github.com/WindySha/WinDroid)).

Realizzato da Everett come implementazione indipendente (*clean room*) basata su documentazione pubblica e osservazione del comportamento a runtime senza codice Microsoft, [PocketNT](https://github.com/everettjf/PocketNT) esegue programmi desktop Windows 11 ARM64, x64 e x86 su Android senza macchina virtuale, e riconosce a sua volta l'ispirazione di **iDroid**, il progetto che avvia app Apple iOS su Android con la stessa tecnica ([PocketNT](https://github.com/everettjf/PocketNT); [WindySha/WinDroid](https://github.com/WindySha/WinDroid)). In WinDroid ogni processo Windows corrisponde a un vero processo Linux nella sandbox dell'app, mentre lo stato condiviso del kernel risiede in memoria condivisa ([WindySha/WinDroid](https://github.com/WindySha/WinDroid)). Quando il codice Windows invoca una **chiamata di sistema** (un'istruzione `svc` per accedere a memoria, file o finestre), il filtro **seccomp** (*secure computing*) di Android la intercetta generando un segnale a cui il kernel di WinDroid risponde nello stesso processo, leggendo i numeri delle chiamate direttamente dalle librerie di sistema (`DLL`) di Windows ([WindySha/WinDroid](https://github.com/WindySha/WinDroid)).

Poiché barra di stato, barra di navigazione e schermata Start appartengono al gestore grafico originale di Windows (`dwm.exe`), restano intatti mentre l'app Android in Kotlin e Rust espone a Windows schermo tattile, altoparlanti, fotocamera, batteria e rete attraverso le interfacce Android **Vulkan**, **AAudio** e **Camera2** ([WindySha/WinDroid](https://github.com/WindySha/WinDroid)). Solo i vecchi programmi a 32 bit (**ARM32**) richiedono traduzione delle istruzioni tramite **Dynarmic**, con un costo misurabile: secondo [WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md), una piccola app ARM32 impiega 3,9 secondi ad avviarsi contro 1,1 secondi dell'equivalente ARM64 e consuma circa il triplo della memoria.

## Che cosa funziona oggi e le novità della versione 0.7.9

Al primo avvio WinDroid scarica automaticamente l'immagine di Windows 10 Mobile (`windows.w10p`) oppure consente di importarne una creata dall'utente, completa la configurazione iniziale in uno-tre minuti, aggiorna le app segnaposto preinstallate ai relativi pacchetti offline completi e installa sei app native ARM64 scritte dal progetto: **Calculator+**, **Photos+**, **Notes+**, **Clock+**, **Camera+** e **Browser+** ([WindySha/WinDroid](https://github.com/WindySha/WinDroid)). Tutte le 28 app preinstallate del Microsoft Store si aprono in locale e, dalla versione `0.7.6`, **Microsoft Word**, **Microsoft Excel** e **Microsoft PowerPoint** creano e modificano documenti offline, mentre **Microsoft OneNote** e le funzioni legate ai server dismessi continuano a chiedere il login senza connettersi ([WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md)).

Gli aggiornamenti si susseguono nel giro di poche ore. Il 29 dicembre [WindowsForum](https://windowsforum.com/news/windroid-brings-windows-10-mobile-to-android-without-root-but-key-services-are-missing.459010/) segnalava il caso di un utente con la versione `0.7.3` su OnePlus 12 in difficoltà nel portare pacchetti `.appx` o `.xap` dentro Windows. Il 30 dicembre alle 01:53 UTC la versione `0.7.9` ha introdotto il trasferimento file bidirezionale tra Android e Windows—da Impostazioni, con pressione prolungata sull'icona, dal menu Condividi o dall'app File di Android, oltre a un **Web Device Portal** opzionale sulla porta `8080`—e l'installazione diretta di pacchetti `.appx`, `.appxbundle`, `.msix`, `.msixbundle`, `.xap`, `.cer` e `.zip`, inclusi pacchetti non firmati tramite la modalità sviluppatore di Windows ([WindySha/WinDroid](https://github.com/WindySha/WinDroid); [WinDroid Releases](https://github.com/WindySha/WinDroid/releases)).

La stessa versione `0.7.9` ha riattivato **Microsoft Edge** nativo come browser predefinito per link web, file `.htm` e `.pdf`, risolto l'avvio su Android 12 con kernel Linux 4.14 e i blocchi dei giochi XNA a 32 bit, e aggiunto opzioni di prestazione per disegnare le app con la GPU tramite Vulkan invece del renderer software **WARP** di Microsoft, regolare la frequenza di aggiornamento, mostrare i fotogrammi al secondo e precompilare le app a 32 bit (opzione spenta di default perché richiede minuti e fino a 15 GB di spazio) ([WinDroid Releases](https://github.com/WindySha/WinDroid/releases)). Già la `0.7.7` aveva integrato un sistema di aggiornamento interno che controlla GitHub Releases ogni 12 ore verificando impronte **SHA-256** e catena di firma dell'APK ([WinDroid Releases](https://github.com/WindySha/WinDroid/releases)).

## Requisiti hardware, limiti pratici e nodi di sicurezza

Per provare WinDroid servono uno smartphone ARM64 con **Android 12 o successivo**, **4–5 GB di spazio libero** (circa 2,6 GB per Windows estratto più 0,65 GB per il file `windows.w10p` durante download e decompressione) e **pagine di memoria da 4 KB** ([WindySha/WinDroid](https://github.com/WindySha/WinDroid)). I telefoni recenti configurati con **pagine di memoria da 16 KB** non possono eseguire i programmi Windows, progettati per pagine da 4 KB; l'app avvisa all'avvio e [WindowsForum](https://windowsforum.com/news/windroid-brings-windows-10-mobile-to-android-without-root-but-key-services-are-missing.459010/) ricorda che si può verificare in anticipo tramite lo strumento **Android Debug Bridge (`adb`)** con `adb shell getconf PAGE_SIZE`, controllando che restituisca `4096`. Poiché Android termina i processi figli di un'app oltre la soglia di 32—spegnendo con essi Windows—il progetto raccomanda di disattivare le restrizioni sui processi figli nelle Opzioni sviluppatore, oppure tramite un comando `adb` su Android 12 e su alcuni modelli Android 13 privi dell'interruttore ([WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md)).

I limiti restano evidenti anche perché quasi tutti i test avvengono su macchine virtuali Android 12 e 16, con verifiche solo parziali su telefoni fisici come Google Pixel 10 e Samsung Galaxy S26 ([WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md); [Zeus News](https://www.zeusnews.it/n.php?c=32895)). L'immagine resta fissa a `1440x2560`—l'unica risoluzione per cui questa build include le risorse grafiche—scalata allo schermo con bande nere; l'audio parte solo dal secondo avvio e non registra; la fotocamera scatta foto ma non gira video; e tanto Microsoft Edge nativo (`EdgeHTML 15`) quanto Browser+ hanno l'età di Windows 10 Mobile, rendendo imperfetta la visualizzazione di molti siti moderni ([WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md); [Zeus News](https://www.zeusnews.it/n.php?c=32895)). Restano inoltre inutilizzabili l'accesso con account Microsoft, il download dal Microsoft Store e la sincronizzazione con Microsoft OneDrive, mentre chiamate cellulari, SMS, Bluetooth e NFC non rientrano negli obiettivi del progetto ([WindySha/WinDroid](https://github.com/WindySha/WinDroid)).

Altrettanto netti i confini su sicurezza e licenze. Poiché Windows 10 Mobile non riceve aggiornamenti di sicurezza gratuiti né correzioni dal 10 dicembre 2019 e dentro la sandbox Android le protezioni interne di Windows sono applicate solo in parte, WinDroid sconsiglia esplicitamente di usarlo per account, password o siti non affidabili ([Microsoft Learn](https://learn.microsoft.com/en-us/lifecycle/announcements/windows-10-mobile-end-of-support); [WindySha/WinDroid](https://github.com/WindySha/WinDroid)). L'elenco dei problemi noti aggiunge che **Windows SmartScreen** invia gli indirizzi web visitati a Microsoft senza un'opzione per disattivarlo, e che tutte le installazioni condividono la stessa identità macchina e la stessa chiave di avvio per il database degli account ([WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md)). Infine, il repository e l'APK non contengono codice né file Microsoft—lasciando all'utente la responsabilità di rispettare la licenza Microsoft per l'immagine di Windows—e [WindowsForum](https://windowsforum.com/news/windroid-brings-windows-10-mobile-to-android-without-root-but-key-services-are-missing.459010/) invita a controllare bene il repository, poiché altri progetti GitHub chiamati WinDroid fanno l'opposto, portando app Android su Windows.
