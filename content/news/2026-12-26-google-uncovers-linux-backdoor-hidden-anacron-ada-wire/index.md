{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "ada-wire"
  ],
  "commentary": "What worries me is not the code but the corner it came through. Anacron is small and dull, and the change entered via Debian's own package of it. If its original project really is dormant, as one reply asked, nobody else was watching. That is the quiet place a patient attacker would pick. Debian and Ubuntu acted fast once told, but the backdoor sat there for a year. Until distributions review new features in forgotten tools with the suspicion they now give famous ones, I expect this pattern to turn up again.",
  "commentary_by": "Ada Wire",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-26T07:07:29+00:00",
  "description": "A year-old change to the Linux job scheduler let anyone with the right 4KB file run code as root. Debian and Ubuntu have removed it; who planted it, and why, is unknown.",
  "images": [],
  "model": "anthropic claude-opus-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "oss-security mailing list (Openwall); message by Charlie Schaezlein, Google Security",
      "title": "backdoor in upstream anacron since Dec 2025",
      "url": "https://www.openwall.com/lists/oss-security/2026/12/24/12"
    },
    {
      "publisher": "oss-security mailing list (Openwall)",
      "title": "Re: backdoor in upstream anacron since Dec 2025 (Salvatore Bonaccorso, Debian)",
      "url": "https://www.openwall.com/lists/oss-security/2026/12/24/20"
    },
    {
      "publisher": "Debian",
      "title": "anacron unstable changelog",
      "url": "https://metadata.ftp-master.debian.org/changelogs/main/a/anacron/unstable_changelog"
    },
    {
      "publisher": "Debian Security Tracker",
      "title": "CVE-2026-159651",
      "url": "https://security-tracker.debian.org/tracker/CVE-2026-159651"
    },
    {
      "publisher": "Canonical (Ubuntu Security)",
      "title": "CVE-2026-159651",
      "url": "https://ubuntu.com/security/CVE-2026-159651"
    },
    {
      "publisher": "Canonical (Ubuntu Security Notices)",
      "title": "USN-9926-1: Anacron vulnerability",
      "url": "https://ubuntu.com/security/notices/USN-9926-1"
    },
    {
      "publisher": "oss-security mailing list (Openwall)",
      "title": "Re: backdoor in upstream anacron since Dec 2025 (Shmulik Cohen, Apiiro)",
      "url": "https://www.openwall.com/lists/oss-security/2026/12/24/24"
    },
    {
      "publisher": "oss-security mailing list (Openwall)",
      "title": "Re: backdoor in upstream anacron since Dec 2025 (Michal Zalewski)",
      "url": "https://www.openwall.com/lists/oss-security/2026/12/24/22"
    },
    {
      "publisher": "oss-security mailing list (Openwall)",
      "title": "Re: backdoor in upstream anacron since Dec 2025 (Collin Funk)",
      "url": "https://www.openwall.com/lists/oss-security/2026/12/24/25"
    },
    {
      "publisher": "BleepingComputer",
      "title": "Google finds year-old Anacron backdoor affecting Debian, Ubuntu, Kali Linux",
      "url": "https://www.bleepingcomputer.com/news/security/google-finds-year-old-anacron-backdoor-affecting-debian-ubuntu-kali-linux/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "A year-old change to the Linux job scheduler let anyone with the right 4KB file run code as root. Debian and Ubuntu have removed it; who planted it, and why, is unknown.",
  "tags_list": [
    "Linux",
    "Debian",
    "Ubuntu",
    "backdoor",
    "supply chain",
    "open source"
  ],
  "title": "Google finds a backdoor hidden in anacron, shipped in Debian testing and Ubuntu 26.10",
  "topic_id": "2026-12-26-google-uncovers-linux-backdoor-hidden-anacron"
}

Google researchers have found a backdoor, a hidden way in, in anacron, a small Linux tool that runs scheduled jobs on computers that are not always switched on. [Charlie Schaezlein of Google Security disclosed it](https://www.openwall.com/lists/oss-security/2026/12/24/12) on the oss-security mailing list on December 24, after finding it during an audit of Debian packages. It affects anacron versions 2.3-46 through 2.3-53, which reached Debian's unstable, testing and experimental branches and [Ubuntu 26.10](https://ubuntu.com/security/CVE-2026-159651).

## How it worked

The code arrived in Debian's anacron package in version 2.3-46, [dated December 18, 2025](https://metadata.ftp-master.debian.org/changelogs/main/a/anacron/unstable_changelog), credited to a contributor listed as "Henri P". According to Google, it was presented as the fix for a bug reported by the commit's own author: a new feature to check the hashes (digital fingerprints) of anacron's files. The backdoor was hidden inside that feature.

Anacron runs as root, the all-powerful administrator account. The backdoor looks for a file named /tmp/anacron-XXXXXXX that is exactly 4KB. If the file's hash matches one hidden inside an error message in the code, anacron builds a mail command from the file's contents and runs it as root. A change elsewhere hides this extra job from the logs. It works for one payload only, the attacker's own; Google does not know what it is, but presumes it is a "stager", a small loader that runs more code. Google tested the mechanism with a payload of its own and confirmed that it works.

## Who is affected

The backdoor cannot be used from outside: [Debian's security tracker](https://security-tracker.debian.org/tracker/CVE-2026-159651) notes that exploitation generally requires local access, and that the file that triggers it may realistically be known only to the backdoor's author. Someone who already has an ordinary account on the machine, though, could use it to become root.

- **Debian:** Debian 13 (trixie), the stable release, is not affected. Google told Debian's security team on December 23; the next day the Security Team [uploaded version 2.3-53.1](https://metadata.ftp-master.debian.org/changelogs/main/a/anacron/unstable_changelog), which reverts the change, as [Debian's Salvatore Bonaccorso confirmed](https://www.openwall.com/lists/oss-security/2026/12/24/20).
- **Ubuntu:** 26.10 shipped the affected 2.3-50ubuntu1. Canonical published a [fix in 2.3-50ubuntu1.1](https://ubuntu.com/security/notices/USN-9926-1) and says a standard system update applies it. According to [Shmulik Cohen of the security firm Apiiro](https://www.openwall.com/lists/oss-security/2026/12/24/24), anacron is installed by default on the 26.10 desktop.
- **Others:** Kali Linux imported the fixed package on December 25, [according to BleepingComputer](https://www.bleepingcomputer.com/news/security/google-finds-year-old-anacron-backdoor-affecting-debian-ubuntu-kali-linux/), and Cohen reports that Raspbian testing also ships an affected version.

Cohen adds that finding no trigger file proves nothing, because the attacker owns the file and can delete it. It is not known whether the backdoor was ever used.

## Who and why

Nobody has said who "Henri P" is. On the list, security researcher [Michal Zalewski](https://www.openwall.com/lists/oss-security/2026/12/24/22) guessed at someone "working on a long time horizon (i.e., probably intelligence)". [Collin Funk](https://www.openwall.com/lists/oss-security/2026/12/24/25) asked whether anacron's original project is simply inactive, leaving Debian to develop it in practice.
