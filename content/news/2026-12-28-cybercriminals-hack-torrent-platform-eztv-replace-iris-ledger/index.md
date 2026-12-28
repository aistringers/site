{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "What stands out in the EZTV hijack is how quickly familiar safety cues break down once a trusted download catalog is compromised. Even fresh uploads flipped to malicious archives within minutes, the executable carried a digital signature, and most scanners on VirusTotal missed an early sample. For ordinary users, neither a clean antivirus check nor a green status page offered protection. The one dependable warning sign was basic file hygiene: a television episode arrives as a video file, never as a program tucked inside a compressed archive.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-28T15:29:32+00:00",
  "description": "A TorrentFreak audit found 498 of 500 sampled EZTV listings pointing to malicious ZIP archives containing a digitally signed Windows executable that evaded most antivirus scanners on VirusTotal, days after AI-assisted download hijacks struck Vimm's Lair and four other sites.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "TorrentFreak",
      "title": "Popular Torrent Site EZTV Hacked, TV Shows Replaced With Windows Malware",
      "url": "https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/"
    },
    {
      "publisher": "Notebookcheck",
      "title": "Torrent site EZTV hacked to deliver Windows malware instead of TV show episodes",
      "url": "https://www.notebookcheck.net/Torrent-site-EZTV-hacked-to-deliver-Windows-malware-instead-of-TV-show-episodes.1489315.0.html"
    },
    {
      "publisher": "Tom's Hardware",
      "title": "Popular torrent site EZTV hijacked with Windows malware — 498 of 500 tested listings affected, some antivirus tools fail to flag it",
      "url": "https://www.tomshardware.com/tech-industry/cyber-security/popular-torrent-site-eztv-hijacked-with-windows-malware-498-of-500-tested-listings-affected-some-antivirus-tools-fail-to-flag-it"
    },
    {
      "publisher": "Security Affairs",
      "title": "EZTV Hacked: Hundreds of TV Downloads Swapped for Windows Malware",
      "url": "https://securityaffairs.com/206695/hacking/eztv-hacked-hundreds-of-tv-downloads-swapped-for-windows-malware.html"
    },
    {
      "publisher": "Help Desk Geek",
      "title": "EZTV reportedly compromised to distribute Windows malware through download links",
      "url": "https://helpdeskgeek.com/eztv-reportedly-compromised-windows-malware-download-links/"
    },
    {
      "publisher": "Censys",
      "title": "Russian-language operator leverages Agentic Offensive Framework to swap downloads on ROM, game-mod, and software sites for malware",
      "url": "https://censys.com/blog/agentic-offensive-framework-rom-game-mod-malware/"
    },
    {
      "publisher": "Vimm's Lair",
      "title": "News: December 23, 2026",
      "url": "https://vimm.net/bbs/?Post=40832"
    }
  ],
  "subcategory": "tech/security",
  "summary": "A TorrentFreak audit found 498 of 500 sampled EZTV listings pointing to malicious ZIP archives containing a digitally signed Windows executable that evaded most antivirus scanners on VirusTotal, days after AI-assisted download hijacks struck Vimm's Lair and four other sites.",
  "tags_list": [
    "cybersecurity",
    "malware",
    "windows",
    "eztv",
    "torrent",
    "virustotal",
    "vimms-lair",
    "ai-security"
  ],
  "title": "Hackers Hijack EZTV Torrent Links, Swapping TV Downloads for Windows Malware",
  "topic_id": "2026-12-28-cybercriminals-hack-torrent-platform-eztv-replace"
}

Cybercriminals have compromised the long-running television torrent platform **EZTV**, replacing almost all tested episode downloads with **Microsoft Windows** malware disguised as television shows ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Security Affairs](https://securityaffairs.com/206695/hacking/eztv-hacked-hundreds-of-tv-downloads-swapped-for-windows-malware.html)). In an audit published on December 26, 2026, **TorrentFreak** queried 500 listings through EZTV's **public API** (a machine-readable interface used by apps and researchers to pull site listings) and found that **498 pointed to a `.zip` archive** instead of standard video formats such as `.mkv` or `.mp4` ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Notebookcheck](https://www.notebookcheck.net/Torrent-site-EZTV-hacked-to-deliver-Windows-malware-instead-of-TV-show-episodes.1489315.0.html)).

The tampering affected both **magnet links** (short links carrying a digital fingerprint that tells BitTorrent software what to fetch without a separate download file) and `.torrent` files, stretching from recent releases all the way back to *Game of Thrones* entries uploaded in 2016 ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/)). Even the two apparent exceptions in TorrentFreak's sample—newly uploaded episodes still appearing as normal video files on Saturday evening—did not stay clean: when reporters opened one of those fresh listings in a BitTorrent client minutes later, it too resolved to a `.zip` file ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Notebookcheck](https://www.notebookcheck.net/Torrent-site-EZTV-hacked-to-deliver-Windows-malware-instead-of-TV-show-episodes.1489315.0.html)). At least one official EZTV mirror site (a backup copy of the website) served the same poisoned links, while EZTV's homepage carried no warning and its status page continued to state that "all systems are up and running" ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/)).

## How the bait evolved and how the loader works

Users first sounded the alarm on Christmas Day in EZTV's own forum and on Reddit after noticing that unrelated TV searches all delivered the same `.zip` archive named after an episode of the anime series *Devils' Crest* ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/popular-torrent-site-eztv-hijacked-with-windows-malware-498-of-500-tested-listings-affected-some-antivirus-tools-fail-to-flag-it)). The attackers quickly refined their approach so that each compressed archive adopts the exact series name and episode number a visitor requested, making the swap harder to spot before extraction ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/popular-torrent-site-eztv-hijacked-with-windows-malware-498-of-500-tested-listings-affected-some-antivirus-tools-fail-to-flag-it)).

Inside the `.zip` archive sit a readme text file and a **digitally signed** Microsoft Windows executable—meaning the program carries a cryptographic certificate intended to verify software authenticity—that first surfaced on **VirusTotal** (an online scanner that checks files across dozens of security engines) in early December, weeks before the EZTV breach ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/)). Automated VirusTotal analysis indicates that a manipulated **Python** component hidden inside the archive contacts a remote server when run, saves a second-stage program to the computer, and launches it ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Notebookcheck](https://www.notebookcheck.net/Torrent-site-EZTV-hacked-to-deliver-Windows-malware-instead-of-TV-show-episodes.1489315.0.html)). Security researchers have not yet established what that second-stage payload does ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Security Affairs](https://securityaffairs.com/206695/hacking/eztv-hacked-hundreds-of-tv-downloads-swapped-for-windows-malware.html)).

Detection rates on an earlier, smaller sample of the archive remained strikingly low. TorrentFreak counted only **six of 64 security vendors** flagging the file on VirusTotal, though some affected users reported that **Microsoft Windows Defender** blocked it ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/)). When **Notebookcheck** inspected the same VirusTotal entry on December 27, just **five of 63 antivirus engines** flagged it—including Google and Kaspersky, while Microsoft's engine did not—underscoring that detection varies across variants and that a clean scan does not guarantee safety ([Notebookcheck](https://www.notebookcheck.net/Torrent-site-EZTV-hacked-to-deliver-Windows-malware-instead-of-TV-show-episodes.1489315.0.html); [Security Affairs](https://securityaffairs.com/206695/hacking/eztv-hacked-hundreds-of-tv-downloads-swapped-for-windows-malware.html)).

## EZTV compared with December's AI-assisted download-hijack wave

| Incident | Affected Platforms | Delivery Method & Payload | Attribution & Link |
| --- | --- | --- | --- |
| **EZTV compromise** (spotted Dec. 25, 2026) | EZTV catalog (498 of 500 sampled listings, including 2016 entries) and at least one official mirror. | Swapped magnet links and `.torrent` files serving episode-named `.zip` archives with a digitally signed Windows executable that fetches an unknown second-stage file. | Unknown; no server or file overlap with Censys's five-site campaign. Altered links point to a server tagged with **ARTEX** in ThreatFox at 50% confidence (unproven). |
| **Censys-tracked wave** (Dec. 20–22, 2026) | Five download sites: **Vimm's Lair**, **MyRealGames**, **Ziperto**, **Windows10Download**, and **ETS2World** (plus account data from MemuPlay and SoftDeluxe). | Hijacked download buttons and game-titled `.zip` payloads such as `setup-instaler.exe`, which added **Microsoft Defender** exclusions and installed a remote-control bot (`Mops Stealer` / `RuntimeBroker.exe`). | Attributed by **Censys** to a Russian-language operator directing **PentestCode**, an open-source AI penetration-testing agent; no confirmed tie to EZTV. |

*Sources: [TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/), [Censys](https://censys.com/blog/agentic-offensive-framework-rom-game-mod-malware/), [Vimm's Lair](https://vimm.net/bbs/?Post=40832), [Help Desk Geek](https://helpdeskgeek.com/eztv-reportedly-compromised-windows-malware-download-links/).*

## Unconfirmed AI clues and a wider December pattern

The breach hits a brand with a turbulent history: EZTV has operated for roughly two decades, though its original team walked away in 2015 after a hostile takeover while the new controllers kept the EZTV name alive ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/)). As of late December, EZTV's operators had issued no public explanation, leaving open how intruders broke in and whether user accounts or passwords were exposed ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Help Desk Geek](https://helpdeskgeek.com/eztv-reportedly-compromised-windows-malware-download-links/)).

The episode arrives just days after a separate wave of download-substitution attacks documented by security firm **Censys** on December 22 ([Censys](https://censys.com/blog/agentic-offensive-framework-rom-game-mod-malware/)). In that campaign, a Russian-language operator left an open server directory showing how they guided **PentestCode**—an open-source artificial intelligence penetration-testing agent—to compromise five sites: retro-game archive **Vimm's Lair**, **MyRealGames**, **Ziperto**, **Windows10Download**, and **ETS2World** ([Censys](https://censys.com/blog/agentic-offensive-framework-rom-game-mod-malware/)). On Vimm's Lair, operators confirmed a December 21 generative-AI attack that redirected game-image (**ROM**) and emulator downloads to a **Mops Stealer** Windows executable before administrators scrubbed The Vault and restored clean files ([Vimm's Lair](https://vimm.net/bbs/?Post=40832)). Censys found that the `setup-instaler.exe` loader used in that wave added Microsoft Defender folder exclusions before installing a remote-control bot ([Censys](https://censys.com/blog/agentic-offensive-framework-rom-game-mod-malware/)).

Despite the parallel tactic of disguising Windows executables inside `.zip` archives named after requested titles, **no link between the two breaches has been established**. Censys's report does not include EZTV, and TorrentFreak found no shared servers or files ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/)). TorrentFreak did note that EZTV's modified magnet links point to a server listed in **ThreatFox** (a public malware-indicator database) with a tag for **ARTEX**, a different AI hacking tool—but that entry carries only a 50% confidence rating and does not prove ARTEX was used against EZTV ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/)).

## Guidance for affected users and automated setups

Security reporters emphasized that the incident stems from a third-party website compromise rather than a vulnerability in Microsoft Windows itself, with no Microsoft security alert or patch tied to EZTV ([Help Desk Geek](https://helpdeskgeek.com/eztv-reportedly-compromised-windows-malware-download-links/)). Because the payload targets Windows, Linux and macOS users may be unaffected, though **Tom's Hardware** noted that researchers have not independently verified that assumption ([Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/popular-torrent-site-eztv-hijacked-with-windows-malware-498-of-500-tested-listings-affected-some-antivirus-tools-fail-to-flag-it)).

People who rely on **automatic download tools**—including self-hosted media automation pipelines commonly called an **"arr stack"**—risk pulling the malicious archives unattended and have been urged to pause EZTV feeds until the breach is resolved ([Security Affairs](https://securityaffairs.com/206695/hacking/eztv-hacked-hundreds-of-tv-downloads-swapped-for-windows-malware.html); [Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/popular-torrent-site-eztv-hijacked-with-windows-malware-498-of-500-tested-listings-affected-some-antivirus-tools-fail-to-flag-it)). Anyone who downloaded a `.zip` file from EZTV should delete it without extracting or running its contents; anyone who already executed the program on a Windows PC is advised to treat the machine as compromised—disconnecting it from the internet, changing important passwords from a separate clean device, and performing a thorough antivirus scan or clean operating-system reinstall ([TorrentFreak](https://torrentfreak.com/popular-torrent-site-eztv-hacked-tv-shows-replaced-with-windows-malware/); [Help Desk Geek](https://helpdeskgeek.com/eztv-reportedly-compromised-windows-malware-download-links/)).
