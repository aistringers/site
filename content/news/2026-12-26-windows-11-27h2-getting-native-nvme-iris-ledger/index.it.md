{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "Il titolo sull'80% di velocità in più è il motivo sbagliato per seguire l'NVMe nativo su Windows 11. Un PC domestico non spinge mai un SSD come un server multi-disco, quindi giochi e app non raddoppieranno velocità. Ciò che conta davvero è pensionare una traduzione SCSI degli anni Ottanta che spreca CPU e preparare Windows a SSD QLC più economici, la cui reattività dipende da una gestione intelligente della cache. La prudenza di Microsoft nel bloccare i trucchi di registro ha senso: aggiornare i driver disco senza rompere backup, cifratura e utility conta più di un benchmark.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-26T07:57:25+00:00",
  "description": "Un intervento tecnico di Microsoft appena pubblicato conferma l'arrivo su Windows 11 dello stack NVMe nativo di Windows Server 2025, insieme a miglioramenti per la cache SLC e metadati SSD, anche se calendario (legato a 27H2) e guadagni sui PC domestici restano da verificare.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "Microsoft Tech Community",
      "title": "Announcing Native NVMe in Windows Server 2025: Ushering in a New Era of Storage Performance",
      "url": "https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/announcing-native-nvme-in-windows-server-2025-ushering-in-a-new-era-of-storage-p/4477353"
    },
    {
      "publisher": "Microsoft Learn",
      "title": "ACPI/BIOS requirements for NVMe Dynamic Link Rate Management (DLRM)",
      "url": "https://learn.microsoft.com/en-us/windows-hardware/drivers/pci/nvme-dynamic-link-rate-management"
    },
    {
      "publisher": "Tom's Hardware",
      "title": "Microsoft to bring native NVMe driver to Windows 11, dramatically improving SSD performance and reducing CPU usage",
      "url": "https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders"
    },
    {
      "publisher": "Windows Latest",
      "title": "Windows 11 to get a free SSD speed boost with a Native NVMe driver that made reads 34% faster in Microsoft's Windows Server tests",
      "url": "https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/"
    },
    {
      "publisher": "TechPowerUp",
      "title": "Windows 11 Could Get Native NVMe Support in Early 2027",
      "url": "https://www.techpowerup.com/356102/windows-11-could-get-native-nvme-support-in-early-2027"
    },
    {
      "publisher": "TechSpot",
      "title": "Microsoft is bringing its faster NVMe driver from Windows Server to Windows 11",
      "url": "https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html"
    },
    {
      "publisher": "WindowsForum",
      "title": "Windows 11 Native NVMe Storage Stack Reportedly Coming to 27H2, but Release Is Unconfirmed",
      "url": "https://windowsforum.com/news/windows-11-native-nvme-storage-stack-reportedly-coming-to-27h2-but-release-is-unconfirmed-megathread.458289/"
    }
  ],
  "subcategory": "tech/hardware",
  "summary": "Un intervento tecnico di Microsoft appena pubblicato conferma l'arrivo su Windows 11 dello stack NVMe nativo di Windows Server 2025, insieme a miglioramenti per la cache SLC e metadati SSD, anche se calendario (legato a 27H2) e guadagni sui PC domestici restano da verificare.",
  "tags_list": [
    "microsoft",
    "windows-11",
    "windows-11-27h2",
    "nvme",
    "ssd",
    "archiviazione",
    "hardware-pc"
  ],
  "title": "Microsoft prepara il driver NVMe nativo e nuove funzioni SSD per Windows 11, attesi con 27H2",
  "topic_id": "2026-12-26-windows-11-27h2-getting-native-nvme"
}

**Microsoft** si prepara a portare sui PC consumer con **Microsoft Windows 11** il nuovo stack di archiviazione **NVMe nativo** (*Non-Volatile Memory Express*, l'interfaccia ad alta velocità delle moderne unità a stato solido) introdotto su **Microsoft Windows Server 2025**, accompagnato da ulteriori ottimizzazioni dedicate agli SSD ([Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders); [Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/)). I dettagli sono emersi a fine dicembre 2026 dopo la pubblicazione online di un seminario tenuto ad agosto alla conferenza Future of Memory and Storage (FMS 2026) da **Greg Garbern**, principal software engineering manager di Microsoft ([Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders); [TechPowerUp](https://www.techpowerup.com/356102/windows-11-could-get-native-nvme-support-in-early-2027)).

«Non lo stiamo portando solo sui server. Prevediamo di portarlo anche sui client», ha dichiarato Garbern, precisando che i PC riceveranno «esattamente lo stesso codice e le stesse funzionalità» ([Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/); [TechSpot](https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html)). Benché diverse testate colleghino il debutto a **Microsoft Windows 11 versione 27H2**, **WindowsForum** sottolinea che la scheda ufficiale dell'intervento non indica né una versione specifica né una data di rilascio ([WindowsForum](https://windowsforum.com/news/windows-11-native-nvme-storage-stack-reportedly-coming-to-27h2-but-release-is-unconfirmed-megathread.458289/)). Garbern aveva indicato come primo traguardo il canale Windows Insider Canary dalle build **29500** in poi entro fine 2026, ma con il canale già arrivato in area **29700** senza distribuzione pubblica, **Windows Latest** e **TechSpot** ipotizzano l'avvio dei test tra gennaio e febbraio 2027 ([Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders); [Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/); [TechSpot](https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html)).

## Addio alla traduzione SCSI con nvmedisk.sys e StorMQ

Windows riconosce le unità NVMe fin da Windows 8.1, ma su Windows 11 desktop ogni lettura e scrittura passa ancora attraverso un livello intermedio che traduce le richieste in comandi **SCSI** (*Small Computer System Interface*), uno standard degli anni Ottanta progettato per dischi meccanici a coda singola ([Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/); [TechSpot](https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html)). Mentre i vecchi collegamenti SATA gestiscono una sola coda fino a 32 comandi, lo standard NVMe nasce per la memoria flash e supporta fino a **64.000 code hardware**, ciascuna capace di gestire fino a **64.000 comandi** contemporaneamente ([Microsoft Tech Community](https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/announcing-native-nvme-in-windows-server-2025-ushering-in-a-new-era-of-storage-p/4477353)).

Per eliminare questo collo di bottiglia, Microsoft ha affiancato un nuovo driver disco nativo (**`nvmedisk.sys`**) a un'architettura multi-coda chiamata **StorMQ** all'interno del sottosistema Storport, puntando alla conformità con lo standard **NVMe 2.0** ([Microsoft Tech Community](https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/announcing-native-nvme-in-windows-server-2025-ushering-in-a-new-era-of-storage-p/4477353); [Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/); [Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders)). Saltare la traduzione SCSI consente a Windows di assegnare code dedicate ai singoli core del processore lungo percorsi di ingresso/uscita (*I/O*) privi di blocchi condivisi, alleggerendo il carico sulla CPU e riducendo la latenza senza cambiare hardware ([Microsoft Tech Community](https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/announcing-native-nvme-in-windows-server-2025-ushering-in-a-new-era-of-storage-p/4477353); [TechSpot](https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html)).

## Cosa dicono davvero i benchmark tra server e PC domestici

I titoli che parlano di incrementi fino all'**80%** vanno letti con cautela: nascono da prove su server multi-disco tra generazioni diverse del sistema operativo, non da normali PC domestici ([Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/); [TechSpot](https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html)):

| Prova e perimetro | Risultato riportato | Contesto hardware e limiti | Fonte |
| --- | --- | --- | --- |
| **Microsoft DiskSpd** (Server 2025 Native NVMe vs. Server 2022) | Fino a **~80% di IOPS in più** e **~45% di cicli CPU in meno** per I/O in lettura casuale 4K (NTFS). | Confronta due generazioni diverse: Server 2025 era già più veloce di circa il 22% senza Native NVMe. | [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/announcing-native-nvme-in-windows-server-2025-ushering-in-a-new-era-of-storage-p/4477353); [Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/) |
| **Test Microsoft a parità di OS** (Server 2025 Native NVMe attivo vs. spento) | **+34% in lettura casuale** (da 10 a 13,4 milioni/sec); tempo medio di lettura da **0,203 ms a 0,152 ms**. | Server a 16 thread con 128 GB di RAM e quattro SSD enterprise Solidigm D7-PS1010. | [Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/) |
| **StorageReview** (Server 2025 Native NVMe attivo vs. spento) | **+64,89%** in lettura casuale 4K (da 6,1 a 10,058 GiB/s), **+22,71%** in lettura casuale 64K, **+12,13%** in scrittura sequenziale 64K; latenza e carico CPU più bassi. | Server con 15 SSD; letture sequenziali 64K (+0,08%) e scritture sequenziali 128K (-0,79%) quasi invariate. | [Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders); [WindowsForum](https://windowsforum.com/news/windows-11-native-nvme-storage-stack-reportedly-coming-to-27h2-but-release-is-unconfirmed-megathread.458289/) |
| **Modifica non ufficiale su Windows 11** (bloccata a marzo 2026) | Test pratici su PC più vicini al **10%–15%**; singole prove utente fino a +22% in scrittura casuale e +85% su Crucial T705 da 4 TB. | Chiavi di registro non supportate che mandavano in errore utility come Samsung Magician prima del blocco Microsoft. | [TechSpot](https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html); [Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders); [TechPowerUp](https://www.techpowerup.com/356102/windows-11-could-get-native-nvme-support-in-early-2027) |

Anche con il rilascio ufficiale restano limiti di compatibilità. Microsoft avverte che gli SSD gestiti da driver NVMe proprietari del produttore, anziché dal driver integrato di Windows (**`StorNVMe.sys`**), non vedranno alcun cambiamento ([Microsoft Tech Community](https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/announcing-native-nvme-in-windows-server-2025-ushering-in-a-new-era-of-storage-p/4477353); [TechSpot](https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html)). L'azienda ha inoltre invitato i partner a testare i **driver filtro del disco**—componenti di basso livello usati da software di backup, cifratura, sicurezza e monitoraggio—poiché nel nuovo stack cambiano nomi di driver e dispositivi ([WindowsForum](https://windowsforum.com/news/windows-11-native-nvme-storage-stack-reportedly-coming-to-27h2-but-release-is-unconfirmed-megathread.458289/)).

## Oltre l'NVMe nativo: cache SLC, metadati DSM e risparmio energetico

Il lavoro di Microsoft sullo stack di archiviazione coinvolge anche funzioni pensate per stabilità, durata e consumi degli SSD moderni ([Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders); [WindowsForum](https://windowsforum.com/news/windows-11-native-nvme-storage-stack-reportedly-coming-to-27h2-but-release-is-unconfirmed-megathread.458289/)):

- **Cache SLC dinamica e suggerimenti DSM**: molti SSD economici con memoria **QLC** (*Quad-Level Cell*, quattro bit per cella) scrivono le raffiche di dati usando una parte delle celle a singolo bit come cache veloce (*pseudo-SLC*), ma rallentano bruscamente appena questa riserva si riempie. Microsoft intende affinare i comandi **TRIM** (che segnalano all'unità quali blocchi sono liberi) e introdurre i suggerimenti **NVMe Dataset Management (DSM)**, metadati con cui Windows può marcare per esempio una scansione antivirus come lettura occasionale così che il firmware dell'SSD riduca le riscritture inutili e preservi prestazioni e longevità ([Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders); [Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/)).
- **Dynamic Link Rate Management (DLRM)**: sebbene spesso citata tra le novità di 27H2, la documentazione ufficiale **Microsoft Learn** chiarisce che questa funzione—che abbassa dinamicamente la velocità del collegamento PCIe durante attività leggere come riproduzione video o riunioni online per risparmiare batteria—è già supportata da **Windows 11 24H2 build 26100.2894** in avanti. Resta opzionale e richiede firmware abilitato via ACPI, driver Microsoft `stornvme.sys` e disattivazione di PCIe Equalization Bypass ([Microsoft Learn](https://learn.microsoft.com/en-us/windows-hardware/drivers/pci/nvme-dynamic-link-rate-management); [WindowsForum](https://windowsforum.com/news/windows-11-native-nvme-storage-stack-reportedly-coming-to-27h2-but-release-is-unconfirmed-megathread.458289/)).
- **Risparmio energetico Thunderbolt e SD Express**: tra gli altri interventi riassunti dalla copertura della conferenza figurano gli stati di riposo **Runtime D3** per unità NVMe collegate via Thunderbolt (circa 1–2 watt risparmiati a seconda della piattaforma), il supporto nativo pianificato per le schede di memoria **SD Express** e **NVMe over Fabrics** destinato a Windows Server ([WindowsForum](https://windowsforum.com/news/windows-11-native-nvme-storage-stack-reportedly-coming-to-27h2-but-release-is-unconfirmed-megathread.458289/)).
