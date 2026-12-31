{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "What stands out in CISA's three-day holiday deadline is not the severity of these bugs, but the quiet end of treat-and-forget patching. All three flaws were disclosed days earlier, yet hundreds of edge gateways remained visible online while active attacks unfolded. Under BOD 26-04, installing an update on a remote-access gateway, web server, or mainframe bridge is no longer the finish line: without checking logs and rotating stored credentials, an update simply locks the front door after someone may already be sitting inside.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-31T13:50:37+00:00",
  "description": "U.S. agency CISA added three actively exploited enterprise vulnerabilities in SonicWall SMA 1000 appliances, Six Apart Movable Type, and Rocket Terminal Emulator Web Edition to its Known Exploited Vulnerabilities catalog, setting a December 31, 2026 federal remediation deadline.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "Cybersecurity and Infrastructure Security Agency (CISA)",
      "title": "CISA Adds Three Known Exploited Vulnerabilities to Catalog",
      "url": "https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog"
    },
    {
      "publisher": "Six Apart (MovableType.org)",
      "title": "Movable Type 9.3.3 / 9.0.13 / 8.8.9 Released",
      "url": "https://movabletype.org/news/2026/12/mt-933-released.html"
    },
    {
      "publisher": "Japan Vulnerability Notes (JPCERT/CC and IPA)",
      "title": "JVN#87281170: Multiple vulnerabilities in Movable Type",
      "url": "https://jvn.jp/en/jp/JVN87281170/"
    },
    {
      "publisher": "Rocket Software Community",
      "title": "CVE-2026-155261: Rocket TE Web (RTE Web) and Rocket Web Deployment Manager (WDM) Security Vulnerabilities Update",
      "url": "https://community.rocketsoftware.com/rocket-host-access-24/cve-2026-155261-rocket-te-web-rte-web-and-rocket-web-deployment-manager-wdm-security-vulnerabilities-update-36712"
    },
    {
      "publisher": "Agenzia per la cybersicurezza nazionale (ACN / CSIRT Italia)",
      "title": "SonicWall: segnalati possibili tentativi di sfruttamento della CVE-2026-152654 (Alert AL03/261218/CSIRT-ITA)",
      "url": "https://www.acn.gov.it/portale/w/sonicwall-segnalati-possibili-tentativi-di-sfruttamento-della-cve-2026-152654"
    },
    {
      "publisher": "BleepingComputer",
      "title": "CISA confirms SonicWall auth bypass now exploited in attacks",
      "url": "https://www.bleepingcomputer.com/news/security/cisa-confirms-sonicwall-auth-bypass-now-exploited-in-attacks/"
    },
    {
      "publisher": "The Hacker News",
      "title": "CISA Warns of Active Attacks Exploiting SonicWall, Movable Type, and Rocket Software Flaws",
      "url": "https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html"
    },
    {
      "publisher": "SecurityWeek",
      "title": "CISA Urges Immediate Patching of Seven Exploited Vulnerabilities",
      "url": "https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/"
    },
    {
      "publisher": "SC Media",
      "title": "CISA adds critical SonicWall flaw to list of exploited vulnerabilities",
      "url": "https://www.scworld.com/news/cisa-adds-critical-sonicwall-flaw-to-list-of-exploited-vulnerabilities"
    }
  ],
  "subcategory": "tech/security",
  "summary": "U.S. agency CISA added three actively exploited enterprise vulnerabilities in SonicWall SMA 1000 appliances, Six Apart Movable Type, and Rocket Terminal Emulator Web Edition to its Known Exploited Vulnerabilities catalog, setting a December 31, 2026 federal remediation deadline.",
  "tags_list": [
    "cisa",
    "kev",
    "sonicwall",
    "movable-type",
    "rocket-software",
    "cybersecurity",
    "vulnerabilities",
    "enterprise-security"
  ],
  "title": "CISA Adds SonicWall SMA 1000, Six Apart Movable Type, and Rocket Flaws to KEV Catalog",
  "topic_id": "2026-12-31-u-s-cisa-adds-sonicwall-sma1000"
}

The **U.S. Cybersecurity and Infrastructure Security Agency (CISA)** has added three actively exploited enterprise software and appliance flaws—affecting **SonicWall Secure Mobile Access (SMA) 1000 Series**, **Six Apart Movable Type**, and **Rocket Software Rocket Terminal Emulator Web Edition (RTE Web)**—to its **Known Exploited Vulnerabilities (KEV) Catalog**, setting a December 31, 2026 remediation deadline for U.S. Federal Civilian Executive Branch (**FCEB**) agencies ([CISA](https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog); [The Hacker News](https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html); [SecurityWeek](https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/)). Announced on December 28, 2026, the listings—**CVE-2026-152654**, **CVE-2026-139968**, and **CVE-2026-155261**—fall under CISA's **Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk**, which compels federal agencies not only to rapidly patch internet-facing bugs that can grant full system control, but also to perform **forensic triage** (a structured check of logs and system artifacts to verify whether attackers breached a device before it was updated) ([CISA](https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog); [SecurityWeek](https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/)).

Although BOD 26-04 legally binds only federal civilian agencies, CISA urged private-sector defenders worldwide to prioritize KEV updates because these bug classes are routinely abused to establish footholds inside enterprise networks ([CISA](https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog); [BleepingComputer](https://www.bleepingcomputer.com/news/security/cisa-confirms-sonicwall-auth-bypass-now-exploited-in-attacks/)). The three additions opened a busy holiday week for the agency, which added four more actively exploited flaws the following day across GLPI, Carel boss, and Nu.Validator ([SecurityWeek](https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/)).

## Summary of the three CISA KEV additions

| Product | CVE ID | CVSS Severity | Flaw Class & Impact | Fixed Release | Required Triage / Extra Action |
| --- | --- | --- | --- | --- | --- |
| **SonicWall Secure Mobile Access (SMA) 1000 Series** (6210, 7210, 8200v) | `CVE-2026-152654` | 9.8 (Critical) | **Authentication bypass** in the management console REST API; allows configuration theft, security changes, and OS takeover if SSH is reachable. | `12.4.3-04052` or later | BOD 26-04 forensic triage required; restrict management interface and block inbound SSH if unpatched. |
| **Six Apart Movable Type** (incl. Advanced, Premium, EOL back to 5.1) | `CVE-2026-139968` | 9.3 (CVSS v4.0) / 9.8 (CVSS v3.0) | **Code injection** in the Listing Framework allowing remote, unauthenticated execution of arbitrary Perl code. | `9.3.3`, `9.0.13`, `8.8.9` (Premium `2.21`); Cloud patched Dec 22 | BOD 26-04 forensic triage required; disable unused Data API and restrict `mt.cgi` and `mt-data-api.cgi` to trusted IPs as workaround. |
| **Rocket Software Rocket Terminal Emulator Web Edition (RTE Web)** and **WDM** | `CVE-2026-155261` | 6.9–7.0 (Medium–High) | **Missing authentication** enabling unauthenticated WebSocket-to-TCP proxying into internal networks and hosts. | RTE Web `10.3.1.5` and WDM `10.3.1.5` | Rotate stored mainframe credentials in RTE Web or WDM sessions and audit access and network logs regardless of upgrade status. |

*Sources: [CISA](https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog), [MovableType.org](https://movabletype.org/news/2026/12/mt-933-released.html), [JVN](https://jvn.jp/en/jp/JVN87281170/), [Rocket Software](https://community.rocketsoftware.com/rocket-host-access-24/cve-2026-155261-rocket-te-web-rte-web-and-rocket-web-deployment-manager-wdm-security-vulnerabilities-update-36712), [ACN / CSIRT Italia](https://www.acn.gov.it/portale/w/sonicwall-segnalati-possibili-tentativi-di-sfruttamento-della-cve-2026-152654), [BleepingComputer](https://www.bleepingcomputer.com/news/security/cisa-confirms-sonicwall-auth-bypass-now-exploited-in-attacks/), [The Hacker News](https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html), [SecurityWeek](https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/), [SC Media](https://www.scworld.com/news/cisa-adds-critical-sonicwall-flaw-to-list-of-exploited-vulnerabilities).*

## SonicWall SMA 1000 authentication bypass (`CVE-2026-152654`)

The most severe entry by **Common Vulnerability Scoring System (CVSS)** score—**9.8** out of 10—is **CVE-2026-152654**, an **authentication bypass** (a defect letting an attacker skip login controls via an alternate path) in the management console **REST API** (the web-based programming interface used to administer the device) of **SonicWall SMA 1000 Series** gateways, specifically models **6210**, **7210**, and **8200v** running firmware `12.4.3-03670 (platform-hotfix)` and earlier `12.4.*` releases ([BleepingComputer](https://www.bleepingcomputer.com/news/security/cisa-confirms-sonicwall-auth-bypass-now-exploited-in-attacks/); [ACN / CSIRT Italia](https://www.acn.gov.it/portale/w/sonicwall-segnalati-possibili-tentativi-di-sfruttamento-della-cve-2026-152654)). A remote, unauthenticated attacker who can reach the management interface can read device configurations, modify security settings, and take over the underlying operating system if **SSH** (Secure Shell, the encrypted command-line remote login service) is reachable ([The Hacker News](https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html); [BleepingComputer](https://www.bleepingcomputer.com/news/security/cisa-confirms-sonicwall-auth-bypass-now-exploited-in-attacks/)). SonicWall noted that the flaw does not affect SSL-VPN features on SonicWall firewalls or **SMA 100 Series** devices ([ACN / CSIRT Italia](https://www.acn.gov.it/portale/w/sonicwall-segnalati-possibili-tentativi-di-sfruttamento-della-cve-2026-152654)).

SonicWall initially patched the vulnerability on December 17, 2026, warning of "suspected exploitation attempts" without confirming customer compromises ([SecurityWeek](https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/); [BleepingComputer](https://www.bleepingcomputer.com/news/security/cisa-confirms-sonicwall-auth-bypass-now-exploited-in-attacks/)). Following CISA's confirmation of active attacks, Italy's national cybersecurity agency **ACN (CSIRT Italia)** also updated its alert (`AL03/261218/CSIRT-ITA`) on December 29 to reflect confirmed in-the-wild exploitation and a critical systemic impact score of 79.23 ([ACN / CSIRT Italia](https://www.acn.gov.it/portale/w/sonicwall-segnalati-possibili-tentativi-di-sfruttamento-della-cve-2026-152654)). Internet monitoring organization **Shadowserver** was tracking nearly 400 online IP addresses showing SMA 1000 fingerprints, though some may already have been updated ([BleepingComputer](https://www.bleepingcomputer.com/news/security/cisa-confirms-sonicwall-auth-bypass-now-exploited-in-attacks/)). Administrators are advised to upgrade to firmware `12.4.3-04052` or later, restrict management console exposure, block inbound SSH, and inspect logs for unexpected configuration exports, newly created administrator accounts, or altered access rules ([SC Media](https://www.scworld.com/news/cisa-adds-critical-sonicwall-flaw-to-list-of-exploited-vulnerabilities); [BleepingComputer](https://www.bleepingcomputer.com/news/security/cisa-confirms-sonicwall-auth-bypass-now-exploited-in-attacks/)). Since November 2021, CISA has added 21 SonicWall flaws to the KEV catalog, 13 of which it linked to ransomware operations ([BleepingComputer](https://www.bleepingcomputer.com/news/security/cisa-confirms-sonicwall-auth-bypass-now-exploited-in-attacks/)).

## Six Apart Movable Type remote code execution (`CVE-2026-139968`)

The second high-impact addition, **CVE-2026-139968**, is a **code injection** flaw—scored **9.3** under CVSS v4.0 and **9.8** under CVSS v3.0 by Japan's **JVN** advisory—in the **Listing Framework** shared by the **Six Apart Movable Type** administration panel (`mt.cgi`) and Data API (`mt-data-api.cgi`) ([MovableType.org](https://movabletype.org/news/2026/12/mt-933-released.html); [JVN](https://jvn.jp/en/jp/JVN87281170/)). When either interface is reachable from the internet, a remote attacker without credentials can execute arbitrary **Perl** code on the host server ([MovableType.org](https://movabletype.org/news/2026/12/mt-933-released.html); [JVN](https://jvn.jp/en/jp/JVN87281170/)).

Six Apart disclosed the issue and released patched versions—**Movable Type 9.3.3**, **9.0.13**, and **8.8.9** (including Advanced and AWS Marketplace editions), plus **Movable Type Premium 9.3.3**, **9.0.13**, and **2.21**—on December 22, 2026, before updating the advisory on December 24 after observing live attacks ([MovableType.org](https://movabletype.org/news/2026/12/mt-933-released.html); [JVN](https://jvn.jp/en/jp/JVN87281170/); [SecurityWeek](https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/)). According to JVN, **Movable Type Cloud Edition** was patched on December 22, while end-of-life installations dating back to version **5.1** are also vulnerable ([JVN](https://jvn.jp/en/jp/JVN87281170/)). For organizations unable to patch immediately, Six Apart advised disabling `mt-data-api.cgi` if unused and restricting `mt.cgi` and `mt-data-api.cgi` to trusted IP addresses, while stressing that upgrading is the only complete remedy ([MovableType.org](https://movabletype.org/news/2026/12/mt-933-released.html)). The listing follows CISA's addition a week earlier of two other Movable Type vulnerabilities—`CVE-2026-125615` and `CVE-2026-144980`—with a December 26 federal deadline ([The Hacker News](https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html)).

## Rocket Terminal Emulator Web Edition proxy flaw (`CVE-2026-155261`)

The third vulnerability, **CVE-2026-155261** (scored **7.0** by The Hacker News and **6.9** in the National Vulnerability Database record cited by SecurityWeek), stems from **missing authentication for a critical function** in **Rocket Software Rocket Terminal Emulator Web Edition (RTE Web)** and also impacts **Rocket TE Desktop** deployments managed through **Rocket Web Deployment Manager (WDM)** ([The Hacker News](https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html); [SecurityWeek](https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/); [Rocket Software](https://community.rocketsoftware.com/rocket-host-access-24/cve-2026-155261-rocket-te-web-rte-web-and-rocket-web-deployment-manager-wdm-security-vulnerabilities-update-36712)). An unauthenticated remote attacker can abuse the application as a network proxy, using **WebSocket** connections (persistent web communication channels) to open **TCP** connections to internal addresses and ports reachable by the server; in `10.3.x` builds, destinations are limited to existing connection profiles, though attackers could potentially alter those profiles by chaining other flaws ([The Hacker News](https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html); [SecurityWeek](https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/)).

Rocket Software initially flagged reported exploitation in December and confirmed in a December 30 advisory update that **RTE Web 10.3.1.5** and **WDM 10.3.1.5** are available to fix `CVE-2026-155261` alongside ten additional vulnerabilities (`CVE-2026-161293` through `CVE-2026-161303`, excluding `161298`), with no upgrade needed for standalone RTE Desktop clients ([Rocket Software](https://community.rocketsoftware.com/rocket-host-access-24/cve-2026-155261-rocket-te-web-rte-web-and-rocket-web-deployment-manager-wdm-security-vulnerabilities-update-36712); [SecurityWeek](https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/)). Crucially, Rocket Software warned that regardless of whether customers have already upgraded, they should rotate any **mainframe** credentials stored in RTE Web or WDM sessions and inspect access and network logs for unusual activity ([Rocket Software](https://community.rocketsoftware.com/rocket-host-access-24/cve-2026-155261-rocket-te-web-rte-web-and-rocket-web-deployment-manager-wdm-security-vulnerabilities-update-36712)).

## Why BOD 26-04 shifts focus beyond patching

A notable thread across the December 28 KEV update is CISA's emphasis on post-exploitation verification under **BOD 26-04**. For both the SonicWall SMA 1000 and Six Apart Movable Type vulnerabilities, CISA noted that federal agencies must carry out forensic triage in addition to meeting the December 31 patch deadline ([SecurityWeek](https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/)). As CISA's alert outlines, BOD 26-04 establishes baseline expectations for checking whether intruders already compromised an exposed asset before a security update was applied—reflecting security practitioners' warning that installing firmware or software patches closes the entry point without removing attackers who arrived during the disclosure window ([CISA](https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog); [SC Media](https://www.scworld.com/news/cisa-adds-critical-sonicwall-flaw-to-list-of-exploited-vulnerabilities)).
