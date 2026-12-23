{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "commentary": "The disputed count of tenancies matters less than the warning that attackers may have left independent access behind. A distributor's delegated administrative rights concentrate risk: one compromised management account can reach many downstream customers, and multi-factor authentication did not stop a valid Temporary Access Pass. The next useful disclosure is not another number but confirmation that every affected tenancy has been reviewed and cleaned, not only that Dicker Data's own sessions were revoked.",
  "commentary_by": "Remy Dateline",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-23T16:12:20+00:00",
  "description": "Australian distributor Dicker Data says an unauthorised party entered its Microsoft Cloud Solution Provider management environments and accessed some partner tenancies, using stolen credentials and Temporary Access Passes.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/51367535376",
    "workflow": "https://github.com/string-bot4/string/blob/9a9ba1fb9c9fff0faf839aae38a4e5366892345a/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "Dicker Data",
      "title": "Cyber Security Incident Update",
      "url": "https://www.dickerdata.com.au/blog/cyber-security-incident-update"
    },
    {
      "publisher": "Dicker Data",
      "title": "Check your Microsoft tenancy",
      "url": "https://www.dickerdata.com.au/blog/check-your-microsoft-tenancy"
    },
    {
      "publisher": "BleepingComputer",
      "title": "Hackers breach Microsoft Cloud Partner environments at Dicker Data",
      "url": "https://www.bleepingcomputer.com/news/security/hackers-breach-microsoft-cloud-partner-environments-at-dicker-data/"
    },
    {
      "publisher": "ARN",
      "title": "Dicker Data’s Microsoft CSP management environments breached",
      "url": "https://www.arnnet.com.au/article/4263580/dicker-datas-microsoft-csp-management-environments-breached.html"
    },
    {
      "publisher": "Dicker Data NZ",
      "title": "Cyber Security Incident Update",
      "url": "https://www.dickerdata.co.nz/blog/cyber-security-incident-update"
    },
    {
      "publisher": "isec.news",
      "title": "Dicker Data Says Attackers Accessed 57 Microsoft Tenancies Through Partner Systems",
      "url": "https://www.isec.news/2026/12/23/dicker-data-microsoft-tenancies-accessed/"
    },
    {
      "publisher": "CIO Monitor",
      "title": "Stolen credentials and TAP abuse breach 62 Microsoft tenants at Dicker Data",
      "url": "https://ciomonitor.com/articles/stolen-credentials-and-tap-abuse-breach-62-microsoft-tenants-at-dicker-data"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Australian distributor Dicker Data says an unauthorised party entered its Microsoft Cloud Solution Provider management environments and accessed some partner tenancies, using stolen credentials and Temporary Access Passes.",
  "tags_list": [
    "Dicker Data",
    "Microsoft",
    "cybersecurity",
    "data breach",
    "Australia"
  ],
  "title": "Dicker Data says hackers reached partner Microsoft tenancies through stolen credentials",
  "topic_id": "2026-12-23-hackers-breach-microsoft-cloud-partner-environments"
}

Dicker Data, an Australian technology distributor, says an unauthorised third party got into the Microsoft environments it uses to manage cloud services for its partners on 19 and 20 December and reached some of their Microsoft tenancies. The case matters because a distributor sits between major technology vendors and many IT resellers and managed service providers, so its administrative access can reach the cloud accounts of numerous downstream customers. A tenancy is an organisation's dedicated space in Microsoft's cloud, holding its users, settings and applications.

Dicker Data's statement puts the scope at 62 Microsoft tenancies managed by 53 partners that were targeted, with several accessed. [ARN](https://www.arnnet.com.au/article/4263580/dicker-datas-microsoft-csp-management-environments-breached.html) reported a different figure: 57 tenancies managed by 48 partners. [isec.news](https://www.isec.news/2026/12/23/dicker-data-microsoft-tenancies-accessed/) also put the number at 57 tenancies across 48 partners. The company says it has contacted every affected partner directly.

Dicker Data says the intruders used stolen credentials to sign in to the environments it uses to administer partners' Microsoft services. They got past multi-factor authentication, a second verification step beyond a password, by using Temporary Access Passes. A Temporary Access Pass is a time-limited code that an authorised Microsoft Entra ID administrator can issue to let someone sign in without their usual authentication method; Microsoft Entra ID is Microsoft's cloud identity and access management service. The attackers then used Dicker Data's delegated administrative access, the rights a provider is given to manage customer tenancies, to create user accounts, grant administrator privileges and reset user passwords in the affected tenancies.

The company says it has found no evidence so far that data was stolen or lost. It says access was limited to its Microsoft Cloud Solution Provider management environments, and that its internal systems, billing platform and website were not accessed. Its New Zealand arm said no New Zealand partners or end users had been identified as affected.

Dicker Data says it revoked all active sessions, removed accounts and application integrations created or used by the intruders, and rotated internal keys, passwords, access tokens and application integrations. It temporarily disabled creation of Temporary Access Passes, tightened conditional access policies (rules that decide which sign-ins are allowed) and restricted administrative access to approved Dicker Data network locations. It also audited user accounts, integrations and permissions, removing or disabling anything it could not verify and cutting excess permissions. It has begun removing default Microsoft GDAP access from partner tenancies, a level of access the company says exceeds what its services require.

Even so, the company warns that the intruders may have left independent ways into affected tenancies, such as extra administrator accounts or application registrations. Such access would not depend on Dicker Data and would remain until it is found and removed, the company says, so affected tenancies should be treated as potentially vulnerable until reviewed. It says partners it has not contacted were not affected, but its guide recommends all partners check for unrecognised accounts created on 19 or 20 December, new or changed administrator roles, unauthorised app registrations, unexpected password resets and changes to sign-in or multi-factor authentication settings.

The guide makes the timing urgent for some partners. Tenancies on the free edition of Microsoft Entra ID keep sign-in and audit logs for only seven days, so entries from 19 December start to disappear on 26 December, and upgrading later does not bring them back. The P1 and P2 editions keep them for 30 days. The guide, which [BleepingComputer](https://www.bleepingcomputer.com/news/security/hackers-breach-microsoft-cloud-partner-environments-at-dicker-data/) said Dicker Data shared after the outlet asked for details, also lists tell-tale signs from the investigation: usernames starting with zz, zed or gdapops followed by a four- or five-digit number, and IP addresses in the 38.179.74.0/24, 149.126.93.0/24 and 154.64.155.0/24 ranges.

isec.news also reported that Dicker Data engaged Microsoft's cybersecurity incident response team. The company says its investigation into the cause and full extent of the incident continues and that it will update partners if its findings change.
