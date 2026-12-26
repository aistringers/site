{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "The headline 80% speed figure is the wrong reason to care about native NVMe on Windows 11. Home PCs rarely push SSDs like multi-drive servers, so apps and games will not suddenly load twice as fast. What actually matters is retiring a 1980s SCSI translation detour that wastes processor cycles and preparing Windows for cheaper QLC drives whose speed relies on smart cache hints. Microsoft's slow rollout—and blocking registry hacks—makes sense: changing core disk drivers without breaking backup, encryption, and vendor utilities is far harder than winning a benchmark.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-26T07:57:25+00:00",
  "description": "A newly published Microsoft engineering talk confirms Windows Server 2025's native NVMe storage stack is heading to Windows 11 alongside dynamic SLC cache and metadata hints, though client timing—widely linked to 27H2—and real-world desktop gains remain unconfirmed.",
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
  "summary": "A newly published Microsoft engineering talk confirms Windows Server 2025's native NVMe storage stack is heading to Windows 11 alongside dynamic SLC cache and metadata hints, though client timing—widely linked to 27H2—and real-world desktop gains remain unconfirmed.",
  "tags_list": [
    "microsoft",
    "windows-11",
    "windows-11-27h2",
    "nvme",
    "ssd",
    "storage-stack",
    "pc-hardware"
  ],
  "title": "Microsoft Plans Native NVMe Driver and SSD Upgrades for Windows 11, Likely Aiming at 27H2",
  "topic_id": "2026-12-26-windows-11-27h2-getting-native-nvme"
}

**Microsoft** is preparing to bring its redesigned **native NVMe** (Non-Volatile Memory Express, the high-speed interface used by modern solid-state drives) storage stack from **Microsoft Windows Server 2025** to consumer **Microsoft Windows 11** PCs, paired with new solid-state drive (SSD) caching and efficiency improvements ([Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders); [Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/)). The plan surfaced in late December 2026 after a recording of an August Future of Memory and Storage (FMS 2026) workshop by Microsoft principal software engineering manager **Greg Garbern** went online ([Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders); [TechPowerUp](https://www.techpowerup.com/356102/windows-11-could-get-native-nvme-support-in-early-2027)).

"We're not just bringing it to server. We are also planning on bringing it to client as well," Garbern said during the session, adding that client PCs will receive the "same exact code, same functionality" ([Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/); [TechSpot](https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html)). Although multiple reports link the overhaul to **Microsoft Windows 11 version 27H2**, **WindowsForum** notes that Microsoft's official session listing names neither a Windows version nor a firm shipping date ([WindowsForum](https://windowsforum.com/news/windows-11-native-nvme-storage-stack-reportedly-coming-to-27h2-but-release-is-unconfirmed-megathread.458289/)). Garbern originally targeted Windows Insider Canary channel previews numbered **29500** or higher before the end of 2026; with Canary builds already in the **29700** range and no broad rollout yet, outlets including **Windows Latest** and **TechSpot** expect Insider testing to begin in January or February 2027 ([Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders); [Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/); [TechSpot](https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html)).

## Ending a legacy SCSI detour with nvmedisk.sys and StorMQ

Windows has included basic NVMe support since Windows 8.1, yet desktop Windows 11 still routes drive reads and writes through a software bridge that translates requests into commands from **SCSI** (Small Computer System Interface), a 1980s storage protocol designed around single-queue spinning hard disks ([Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/); [TechSpot](https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html)). Whereas older SATA links allow a single queue of up to 32 commands, NVMe was built for flash storage and supports up to **64,000 hardware queues**, each capable of holding **64,000 commands** simultaneously ([Microsoft Tech Community](https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/announcing-native-nvme-in-windows-server-2025-ushering-in-a-new-era-of-storage-p/4477353)).

To remove that bottleneck, Microsoft paired a new native disk driver (**`nvmedisk.sys`**) with a multi-queue architecture called **StorMQ** inside the Storport storage subsystem, targeting compliance with the **NVMe 2.0** specification ([Microsoft Tech Community](https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/announcing-native-nvme-in-windows-server-2025-ushering-in-a-new-era-of-storage-p/4477353); [Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/); [Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders)). Bypassing SCSI translation lets Windows assign dedicated command queues to individual processor cores and run lock-free I/O paths, trimming processor overhead and lowering latency without requiring users to buy new hardware ([Microsoft Tech Community](https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/announcing-native-nvme-in-windows-server-2025-ushering-in-a-new-era-of-storage-p/4477353); [TechSpot](https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html)).

## Separating server headlines from expected desktop gains

Early headlines citing up to an **80% speed boost** require context because they compare different Windows Server generations on multi-drive enterprise hardware rather than everyday consumer PCs ([Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/); [TechSpot](https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html)):

| Benchmark & Scope | Reported Result | Hardware / Test Caveat | Source |
| --- | --- | --- | --- |
| **Microsoft DiskSpd** (Server 2025 Native NVMe vs. Server 2022) | Up to **~80% more IOPS** and **~45% fewer CPU cycles per I/O** on 4K random reads (NTFS). | Compares two OS generations; Server 2025 was already ~22% faster before Native NVMe. | [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/announcing-native-nvme-in-windows-server-2025-ushering-in-a-new-era-of-storage-p/4477353); [Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/) |
| **Microsoft same-OS test** (Server 2025 Native NVMe on vs. off) | **+34% random reads** (10M to 13.4M/sec); average read latency cut from **0.203 ms to 0.152 ms**. | 16-thread server with 128 GB RAM and four Solidigm D7-PS1010 enterprise SSDs. | [Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/) |
| **StorageReview** (Server 2025 Native NVMe on vs. off) | **+64.89%** in 4K random reads (6.1 to 10.058 GiB/s), **+22.71%** in 64K random reads, **+12.13%** in 64K sequential writes; lower latency and CPU use. | 15-SSD server; 64K sequential reads (+0.08%) and 128K sequential writes (-0.79%) barely changed. | [Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders); [WindowsForum](https://windowsforum.com/news/windows-11-native-nvme-storage-stack-reportedly-coming-to-27h2-but-release-is-unconfirmed-megathread.458289/) |
| **Unofficial Windows 11 registry tweak** (blocked March 2026) | Real-world desktop tests closer to **10%–15%**; isolated user tests reported up to +22% random writes and +85% on a Crucial T705 4TB SSD. | Unsupported hack that confused tools such as Samsung Magician before Microsoft disabled it. | [TechSpot](https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html); [Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders); [TechPowerUp](https://www.techpowerup.com/356102/windows-11-could-get-native-nvme-support-in-early-2027) |

Even when the official driver ships, compatibility caveats remain. Microsoft notes that SSDs running a drive maker's proprietary NVMe driver instead of Windows' built-in **`StorNVMe.sys`** controller driver will see no change ([Microsoft Tech Community](https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/announcing-native-nvme-in-windows-server-2025-ushering-in-a-new-era-of-storage-p/4477353); [TechSpot](https://www.techspot.com/news/115113-microsoft-bringing-faster-nvme-driver-windows-server-windows.html)). Microsoft has also urged partners to test **disk filter drivers**—low-level hooks used by backup, encryption, endpoint security, and monitoring utilities—because component and driver names change under the native stack ([WindowsForum](https://windowsforum.com/news/windows-11-native-nvme-storage-stack-reportedly-coming-to-27h2-but-release-is-unconfirmed-megathread.458289/)).

## Beyond native NVMe: SLC caching, DSM hints, and power features

Microsoft's roadmap extends beyond the core driver to help modern consumer SSDs sustain speed and efficiency ([Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders); [WindowsForum](https://windowsforum.com/news/windows-11-native-nvme-storage-stack-reportedly-coming-to-27h2-but-release-is-unconfirmed-megathread.458289/)):

- **Dynamic SLC cache awareness and DSM hints**: Many affordable **QLC** (Quad-Level Cell, four bits per flash cell) SSDs write bursts of data at one bit per cell in a fast **pseudo-SLC** cache, then slow sharply once that pool fills. Microsoft plans to refine **TRIM** signals (which tell a drive which blocks are free) and pass **NVMe Dataset Management (DSM) hints**—metadata tags that can flag, for instance, a one-off antivirus scan so drive firmware avoids polluting hot cache tiers, cutting write amplification and improving endurance ([Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/microsoft-to-bring-native-nvme-driver-to-windows-11-dramatically-improving-ssd-performance-and-reducing-cpu-usage-new-driver-ships-alongside-improvements-for-slc-drives-to-windows-insiders); [Windows Latest](https://www.windowslatest.com/2026/12/24/windows-11-to-get-a-free-ssd-speed-boost-with-a-native-nvme-driver-that-made-reads-34-faster-in-microsofts-windows-server-tests/)).
- **Dynamic Link Rate Management (DLRM)**: Though frequently grouped with upcoming 27H2 storage features, official **Microsoft Learn** documentation shows DLRM—which dynamically scales PCIe link speeds down during light tasks such as video playback or meetings to save battery—has already been supported since **Windows 11 24H2 build 26100.2894**. It remains opt-in and requires platform firmware reporting support via ACPI, Microsoft's inbox `stornvme.sys` driver, and PCIe Equalization Bypass disabled ([Microsoft Learn](https://learn.microsoft.com/en-us/windows-hardware/drivers/pci/nvme-dynamic-link-rate-management); [WindowsForum](https://windowsforum.com/news/windows-11-native-nvme-storage-stack-reportedly-coming-to-27h2-but-release-is-unconfirmed-megathread.458289/)).
- **Thunderbolt power savings and SD Express**: Additional storage-stack updates highlighted in conference coverage include **Thunderbolt NVMe Runtime D3** sleep-state savings of roughly 1–2 watts depending on the platform, planned native recognition for **SD Express** memory-card controllers, and **NVMe over Fabrics** support for Windows Server ([WindowsForum](https://windowsforum.com/news/windows-11-native-nvme-storage-stack-reportedly-coming-to-27h2-but-release-is-unconfirmed-megathread.458289/)).
