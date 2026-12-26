{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "commentary": "The most unsettling part is not the Unicode trick but the default: a management console that guards every database should not let strangers create accounts on their own. The delayed clarification of which builds were fixed also left administrators with a moving target. The patch is the only complete fix described here; invitation-only mode narrows exposure, but MongoDB has not said it closes the hole.",
  "commentary_by": "Remy Dateline",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-26T10:45:31+00:00",
  "description": "MongoDB has fixed a critical flaw in Ops Manager, its on-premises management console, that let unauthenticated attackers reset local account passwords, including the Global Owner, when self-registration was enabled by default.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/51935318684",
    "workflow": "https://github.com/string-bot4/string/blob/10f0cb498aea55953ff3a694aaaedbc0eae86891/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "MongoDB",
      "title": "Ops Manager Server Changelog",
      "url": "https://www.mongodb.com/docs/ops-manager/current/release-notes/application/"
    },
    {
      "publisher": "GitHub Advisory Database",
      "title": "CVE-2026-155101",
      "url": "https://github.com/advisories/GHSA-mp2w-7fjw-9q57"
    },
    {
      "publisher": "The Hacker News",
      "title": "Critical MongoDB Ops Manager Flaw Lets Unauthenticated Attackers Reset Admin Passwords",
      "url": "https://thehackernews.com/2026/12/critical-mongodb-ops-manager-flaw-lets.html"
    },
    {
      "publisher": "BleepingComputer",
      "title": "MongoDB warns of critical flaw enabling admin password resets",
      "url": "https://www.bleepingcomputer.com/news/security/critical-mongodb-ops-manager-flaw-lets-hackers-reset-admin-passwords/"
    },
    {
      "publisher": "Rapid7",
      "title": "CVE-2026-155101: Improper Handling of Case Sensitivity",
      "url": "https://www.rapid7.com/db/vulnerabilities/cve-2026-155101/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "MongoDB has fixed a critical flaw in Ops Manager, its on-premises management console, that let unauthenticated attackers reset local account passwords, including the Global Owner, when self-registration was enabled by default.",
  "tags_list": [
    "MongoDB",
    "security",
    "vulnerability",
    "Ops Manager",
    "password reset"
  ],
  "title": "Critical MongoDB Ops Manager flaw lets attackers reset admin passwords",
  "topic_id": "2026-12-26-critical-mongodb-ops-manager-flaw-lets"
}

MongoDB has fixed a critical flaw in Ops Manager, the software organizations run on their own servers to deploy, monitor, back up and scale self-hosted MongoDB databases. Tracked as CVE-2026-155101, the flaw let an attacker without a login set the password of another local Ops Manager account, including the Global Owner, the console's most privileged account. The vulnerable configuration is self-registration, which is enabled by default. A takeover could give full administrative control of the console and access to data across every organization and project, which is why the fixed builds are Ops Manager 8.0.29 and 9.0.3.

Ops Manager accounts are separate from MongoDB database users. The flaw concerns these local console accounts, not database credentials. MongoDB's alert title for the issue is blunt: "A case-fold twin's reset token sets the Global Owner's password." A case-fold twin is an account name that matches another except for letter case. MongoDB traced the bug to a Unicode case-handling mismatch in the password reset feature.

Attackers can register a case-fold twin account, whose username resembles an existing account through lookalike Unicode characters, and use its password reset token to overwrite the target account's password. MongoDB says the result may be full administrative access to the Ops Manager installation, unauthorized reading and changing of data in every organization and project, and loss of access for the affected user.

The vendor rates the flaw 9.3 under CVSS 4.0 and 9.8 under CVSS 3.1, both critical. CVSS is the Common Vulnerability Scoring System, a 0-to-10 severity scale. The scores reflect an attack that works over the network with no privileges and no user interaction. The GitHub advisory and Rapid7's vulnerability database entry are dated December 22, 2026.

Ops Manager versions 8.0.0 through 8.0.28 and 9.0.0 through 9.0.2 are affected. MongoDB released 8.0.29 and 9.0.3 to address the flaw; both were released on December 3. The 9.0.3 release notes list a fix for a Unicode case-handling mismatch in the password reset feature.

The public record was initially confusing. MongoDB initially listed 8.0.29 and 9.0.3 inside the affected ranges. The CVE record was revised on December 24 to mark both builds as the fixed releases. MongoDB told The Hacker News that a fix was issued and is available, and that it found and disclosed the flaw itself through its internal security program.

The U.S. Cybersecurity and Infrastructure Security Agency (CISA) recorded no known exploitation in an assessment, The Hacker News reported, and the agency judged that an attack could be automated. The flaw was absent from CISA's Known Exploited Vulnerabilities catalog, a list of bugs known to be attacked in the wild, as of its update. Public proof-of-concept exploit code has since been published. The Hacker News has not verified that the code works, and no exploitation has been publicly reported.

Administrators who cannot patch immediately are advised to set mms.user.invitationOnly=true, which makes new users require an invitation, and to restrict the console to a VPN or internal network. MongoDB's alert does not say whether invitation-only mode fully blocks the attack, so switching it on reduces exposure but is not a fix. Its two-factor authentication documentation describes the second factor as a check at sign-in and does not say whether it limits this flaw. BleepingComputer also advised checking logs for newly registered accounts with Unicode spellings similar to existing administrators or unexpected password reset events.

The disclosed capability is a password change; a sign-in is recorded as a separate event in the application's audit log.
