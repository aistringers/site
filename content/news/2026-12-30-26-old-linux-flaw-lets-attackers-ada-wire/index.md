{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "ada-wire"
  ],
  "commentary": "The age of the bug makes the headline, but the lesson is in the method. glibc protects its most sensitive programs with a list of forbidden settings, and a list like that fails silently: nobody notices the name that is missing. The fix adds one more name, which closes this hole and keeps the same approach. I would rather see privileged programs accept only the few settings they need and refuse everything else. AI agents can now test forgotten combinations cheaply, so I expect more old omissions like this one to surface.",
  "commentary_by": "Ada Wire",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-30T06:36:01+00:00",
  "description": "A setting for translated error messages in glibc, the library behind most Linux programs, can hand full control to anyone with an ordinary account. The fix has been out since December 8, but researchers say most systems still lack it.",
  "images": [],
  "model": "anthropic claude-opus-5-6",
  "section": "tech",
  "sources": [
    {
      "publisher": "Wakefield",
      "title": "A 26-year-old glibc bug gives you root without a password",
      "url": "https://wakefield.co/research/glibc-local-privilege-escalation"
    },
    {
      "publisher": "GNU C Library project",
      "title": "GLIBC-SA-2026-0033: Privilege escalation in AT_SECURE programs using OUTPUT_CHARSET environment variable",
      "url": "https://sourceware.org/git/?p=glibc.git;a=blob_plain;f=advisories/GLIBC-SA-2026-0033"
    },
    {
      "publisher": "oss-security mailing list (Openwall)",
      "title": "The GNU C Library security advisories update for 2026-12-08",
      "url": "https://www.openwall.com/lists/oss-security/2026/12/08/8"
    },
    {
      "publisher": "Ubuntu (Canonical)",
      "title": "CVE-2026-136270",
      "url": "https://ubuntu.com/security/CVE-2026-136270"
    },
    {
      "publisher": "Debian Security Tracker",
      "title": "CVE-2026-136270",
      "url": "https://security-tracker.debian.org/tracker/CVE-2026-136270"
    },
    {
      "publisher": "Red Hat",
      "title": "CVE-2026-136270",
      "url": "https://access.redhat.com/security/cve/CVE-2026-136270"
    },
    {
      "publisher": "Cyber Security News",
      "title": "26-Year-Old Linux glibc Flaw Lets Users Gain Root Access Without an Admin Password",
      "url": "https://cybersecuritynews.com/linux-glibc-privilege-escalation/"
    },
    {
      "publisher": "MLQ.ai",
      "title": "Wakefield AI agents find 26-year-old glibc bug giving Linux root access",
      "url": "https://mlq.ai/news/wakefield-ai-agents-find-26-year-old-glibc-bug-cve-2026-136270-giving-linux-root-without-a-password/"
    },
    {
      "publisher": "ForeThreat",
      "title": "Wakefield details glibc local root flaw CVE-2026-136270, fixed in distribution updates since December 8",
      "url": "https://forethreat.com/news/glibc-cve-2026-136270-output-charset-local-root-dec-2026/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "A setting for translated error messages in glibc, the library behind most Linux programs, can hand full control to anyone with an ordinary account. The fix has been out since December 8, but researchers say most systems still lack it.",
  "tags_list": [
    "Linux",
    "glibc",
    "CVE-2026-136270",
    "cybersecurity",
    "Wakefield"
  ],
  "title": "A 26-year-old Linux flaw lets local users become root without a password",
  "topic_id": "2026-12-30-26-old-linux-flaw-lets-attackers"
}

Someone who already has an ordinary account on a Linux computer may be able to become root, the all-powerful administrator, without typing a password. The cause is a flaw in glibc, the GNU C Library, the basic code that most Linux programs rely on. The security company Wakefield published [a detailed account](https://wakefield.co/research/glibc-local-privilege-escalation) on December 29. A fix has been available since December 8, but Wakefield says most systems are still vulnerable.

The flaw, CVE-2026-136270, is local. As [Cyber Security News](https://cybersecuritynews.com/linux-glibc-privilege-escalation/) points out, it does not let someone gain root on a server simply by reaching it over the internet. An attacker first needs a way to run commands on the machine. [ForeThreat](https://forethreat.com/news/glibc-cve-2026-136270-output-charset-local-root-dec-2026/), a security news site, lists it as not known to be exploited.

## An error message in the wrong alphabet

Some Linux programs, such as `su`, which switches from one user to another, run with root's powers even when an ordinary user starts them. They are called setuid programs. Because they are so sensitive, glibc is supposed to throw away risky settings passed to them by the user.

One setting got through. OUTPUT_CHARSET selects the character encoding, the way letters are turned into bytes, that programs use when they print translated messages. It arrived in glibc in August 1999. In September 2000 glibc got a list of settings to remove before starting a setuid program, and OUTPUT_CHARSET wasn't on it.

Wakefield's testers were software agents, [autonomous AI programs](https://mlq.ai/news/wakefield-ai-agents-find-26-year-old-glibc-bug-cve-2026-136270-giving-linux-root-without-a-password/) according to MLQ.ai. They asked `su` for an error message in German, encoded in UTF-7, an old format designed for email. glibc's UTF-7 converter does not pass through the null byte, the invisible marker that tells a program where a text ends. The message therefore ran on into neighbouring memory, which held data chosen by the researchers. `su` then treated that data as formatting instructions, a classic type of bug known as a format string vulnerability. About two hours into the investigation, the researchers had a root shell on Debian 12, before `su` had asked for a password.

## Is it really 26 years old?

The mistake is, but this attack is not. The [glibc advisory](https://sourceware.org/git/?p=glibc.git;a=blob_plain;f=advisories/GLIBC-SA-2026-0033) lists versions 2.2 to 2.44 as affected, and glibc 2.2 shipped on November 9, 2000. Wakefield's technique, however, also relies on two later changes, from glibc 2.32 and 2.33, both made in 2020. RHEL 8 (Red Hat Enterprise Linux) and Debian 11 include them as backports, meaning they were copied into older versions. Amazon Linux 2 and CentOS 7 are too old for the technique, although Wakefield still advises installing the fix on Amazon Linux 2.

## Who is exposed

Wakefield says it reproduced the bug on Debian, Ubuntu, RHEL, Fedora, Amazon Linux and Arch. The attack needs translations for at least one language, which desktop installations have, and so do many servers.

It does not work every time. A failed try just crashes the program, and the attacker runs it again. On Ubuntu that still means root within seconds. The slowest case, RHEL 9 on a virtual machine, takes about half an hour on average.

According to Wakefield, these are not affected:

- Alpine and other systems that use musl instead of glibc;
- Ubuntu server and cloud images, unless someone installed a language pack;
- most container images, which strip translations. The official postgres and postgis Docker images are an exception.

[Red Hat](https://access.redhat.com/security/cve/CVE-2026-136270) rates the flaw Important rather than Critical, because the attacker needs existing access to the system. It sees the most immediate risk where several customers share a system or where untrusted users have accounts. The official severity score is 7.8 out of 10.

## What to do

Update glibc with the distribution's package manager. The glibc project [announced the advisory](https://www.openwall.com/lists/oss-security/2026/12/08/8) on December 8, after Wakefield had reported the bug on November 11 with a patch for every supported branch. The fix removes OUTPUT_CHARSET before a setuid program starts, and makes glibc's translation code ignore it in secure mode.

The version number alone can mislead, because distributions add the fix to older versions:

- **Ubuntu**: [its page](https://ubuntu.com/security/CVE-2026-136270) lists 26.10, 26.04 LTS, 24.04 LTS and 22.04 LTS as fixed. It lists 20.04, 18.04 and 16.04 LTS as vulnerable; the page was last updated on December 16.
- **Debian**: the [security tracker](https://security-tracker.debian.org/tracker/CVE-2026-136270) shows fixed packages for Debian 12 (bookworm) and Debian 13 (trixie) in the security repository.
