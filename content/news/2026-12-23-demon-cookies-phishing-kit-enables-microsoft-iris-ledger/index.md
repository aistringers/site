{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "Demon Cookies exposes a practical blind spot in phishing detection: attackers no longer need real OAuth device-code flows to make a verification prompt look legitimate. Generating a fake code locally in the browser nudges victims forward without leaving Entra device-grant telemetry, while splitting URLs across iCalendar lines evades naive email scanners. Alongside AI-assisted panel tooling, the kit underscores why standalone MFA cannot stop session hijacking and why phishing-resistant passkeys or FIDO2 keys are becoming essential.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-23T07:56:44+00:00",
  "description": "Email security firm ZeroBEC uncovered Demon Cookies, a previously unreported adversary-in-the-middle phishing kit using fake Adobe Sign PDFs, calendar invites, and a browser-generated nine-character code to steal Microsoft 365 sessions despite MFA, with seven control panels across seven countries.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "ZeroBEC",
      "title": "Inside Demon Cookies, a New Microsoft 365 AiTM Phishing Kit",
      "url": "https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit"
    },
    {
      "publisher": "The Hacker News",
      "title": "New Demon Cookies Phishing Kit Enables Microsoft 365 Account Takeover Despite MFA",
      "url": "https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html"
    },
    {
      "publisher": "Aviatrix Threat Research Center",
      "title": "Demon Cookies: How a New AitM Phishing Kit Is Defeating Microsoft 365 MFA at Scale",
      "url": "https://aviatrix.ai/threat-research-center/demon-cookies-phishing-kit-microsoft-365-aitm-mfa-bypass-2026/"
    },
    {
      "publisher": "PlayCISO",
      "title": "Demon Cookies: Fake Adobe Sign Emails Beat Microsoft MFA",
      "url": "https://playciso.com/blog/demon-cookies-phishing-kit-microsoft-365-adobe-sign-mfa"
    },
    {
      "publisher": "Microsoft Threat Intelligence",
      "title": "From cookie theft to BEC: Attackers use AiTM phishing sites as entry point to further financial fraud",
      "url": "https://www.microsoft.com/en-us/security/blog/2022/07/12/from-cookie-theft-to-bec-attackers-use-aitm-phishing-sites-as-entry-point-to-further-financial-fraud/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Email security firm ZeroBEC uncovered Demon Cookies, a previously unreported adversary-in-the-middle phishing kit using fake Adobe Sign PDFs, calendar invites, and a browser-generated nine-character code to steal Microsoft 365 sessions despite MFA, with seven control panels across seven countries.",
  "tags_list": [
    "demon-cookies",
    "aitm",
    "phishing",
    "microsoft-365",
    "mfa-bypass",
    "zerobec",
    "cybersecurity",
    "identity-security"
  ],
  "title": "Demon Cookies: New AiTM Phishing Kit Hijacks Microsoft 365 Accounts Despite MFA",
  "topic_id": "2026-12-23-demon-cookies-phishing-kit-enables-microsoft"
}

Cybersecurity researchers have uncovered a previously unreported adversary-in-the-middle (AiTM) phishing kit named **Demon Cookies** that hijacks Microsoft 365 accounts even when multi-factor authentication (MFA) is enabled.

Disclosed on December 22, 2026, by email security firm [ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit) and covered by [The Hacker News](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html), the kit came to light after researchers intercepted a phishing campaign that began on December 11, 2026. Rather than relying on Microsoft's OAuth device authorization flow, Demon Cookies fabricates a local verification challenge inside the victim's browser before handing the session off to a Microsoft 365 lookalike proxy capable of capturing authenticated session cookies.

## Dual-delivery Adobe Sign lure and calendar evasion

The December 11 campaign started with a minimal message containing only two words in its plain-text body—"e-Sign Delivered"—accompanied by a funding agreement PDF and a calendar invitation framed as a payment reminder ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit)). Outlook rendered the email as a meeting request carrying both attachments, giving recipients two clickable paths—opening "the document" inside the PDF or choosing "Join the meeting" in the invite—that pointed to the same URL on `noacss[.]pk` ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit); [The Hacker News](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html)).

ZeroBEC's forensic analysis revealed two subtle delivery tricks built to persist in inboxes and slip past basic URL scanners:

- **Eight URL copies across three MIME parts**: The destination address appeared three times in the `text/calendar` part (`DESCRIPTION`, `URL`, and `CONFERENCE`), three times in the byte-identical `application/ics` attachment, and twice in PDF link annotations ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit)).
- **Delayed reminder and line-folded links**: The calendar invite set a `VALARM` trigger of `-PT15M`, allowing calendars honoring the reminder to resurface the phishing link on December 13 fifteen minutes before the fake meeting. In both calendar parts, the `CONFERENCE` field split the hostname and path across lines 23 and 24, meaning line-by-line email scanners would miss two of the eight links unless they unfold iCalendar content lines ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit); [PlayCISO](https://playciso.com/blog/demon-cookies-phishing-kit-microsoft-365-adobe-sign-mfa)).

## A fake local code that disguises an AiTM proxy

Following the link led victims to `/esign/secureshare.html` on `noacss[.]pk`, a fake Adobe sign-in page that accepted any email address and loaded `secureshare.js` ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit)). The script attempted an HTTP POST request to a backend endpoint named `office_poll.php`; when that call failed, its error handler invoked `generateCodeClientSide()`, generating a nine-character verification code locally in the browser, storing the record in `localStorage` and `sessionStorage` with a 15-minute (`900,000` ms) expiry, and validating it via a pop-up (`verify.html`) and `postMessage` ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit); [The Hacker News](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html)).

Once the victim completed the bogus document check, the browser redirected to a Microsoft 365 lookalike login page on `98oiukjq[.]f1maimigp[.]com`—a different subdomain from the script's hard-coded fallback (`av[.]f1maimigp[.]com`) ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit)). Although `secureshare.js` shared seven function names and eleven variable identifiers with **DEBULL** (and a "DocuSign Blue" variant shared the `office_poll.php` filename while redirecting to **JIVS**), ZeroBEC emphasized that the three kits leave distinct authentication trails:

| Phishing Kit | Authentication Mechanism | Key Investigative Implication | Source |
| --- | --- | --- | --- |
| **Demon Cookies** | Browser-generated nine-character code followed by AiTM proxy redirect and second Microsoft 365 sign-in from the panel IP. | Standard OAuth device-code searches in Microsoft Entra miss the local challenge; analysts must look for paired back-to-back sign-ins. | [ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit); [PlayCISO](https://playciso.com/blog/demon-cookies-phishing-kit-microsoft-365-adobe-sign-mfa) |
| **DEBULL** | Microsoft-issued user code bound to an OAuth 2.0 device authorization grant. | Leaves OAuth device-grant telemetry (such as Microsoft Authentication Broker and rogue device registrations). | [ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit) |
| **JIVS** | Mailbox credentials submitted directly to a PHP collection backend. | Focus shifts to exposed password reuse across mailboxes and other services. | [ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit) |

## Global panel footprint and AI-assisted code clues

ZeroBEC traced the kit after observing two Microsoft 365 sign-ins for the same compromised account "almost back to back," with the second originating from a France-based IP address (`94[.]154[.]32[.]198`) hosting the **Demon Cookies v3.5.9** operator panel on port 8443 ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit); [The Hacker News](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html)). Built with Flask and Werkzeug and titled "DEMON COOKIES // ACCESS," the panel featured its own six-digit authenticator prompt for operators and contained a leftover design brief suggesting AI-assisted development ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit)).

Researchers identified six additional Demon Cookies panels in **Turkey, Germany, the Netherlands, Romania, Spain, and Singapore**, though only the French IP appeared in sign-in logs for the compromised account ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit)). Neither ZeroBEC nor other researchers have publicly disclosed a total victim count or financial loss estimate ([Aviatrix Threat Research Center](https://aviatrix.ai/threat-research-center/demon-cookies-phishing-kit-microsoft-365-aitm-mfa-bypass-2026/); [PlayCISO](https://playciso.com/blog/demon-cookies-phishing-kit-microsoft-365-adobe-sign-mfa)).

## Part of a broader wave of session-hijacking and hybrid phishing kits

Demon Cookies surfaces alongside other rapidly industrializing phishing-as-a-service (PhaaS) operations reported in December 2026. [The Hacker News](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html) noted that ZeroBEC also detailed **NovaTokens**, a PhaaS platform operating 70 active control panels that lures victims with free Anthropic Claude tokens into either Microsoft 365 OAuth device-code phishing or Google Workspace AiTM sign-in pages—with post-compromise Microsoft Graph and Exchange reconnaissance and device registration observed. Separately, urlscan uncovered a cloaked phishing kit capable of targeting about 40 U.K. and U.S. banks behind proof-of-work checks and operator approval, tied to Telegram-sold voice-phishing tools including a bot (`JuggedP1bot`) selling $350 access keys for automated fraud-alert calls ([The Hacker News](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html)).

As [Microsoft Threat Intelligence](https://www.microsoft.com/en-us/security/blog/2022/07/12/from-cookie-theft-to-bec-attackers-use-aitm-phishing-sites-as-entry-point-to-further-financial-fraud/) has previously documented, AiTM reverse proxies sit between the user and the legitimate sign-in endpoint to capture session cookies after authentication—enabling attackers to bypass MFA and launch follow-on payment fraud in as little as five minutes. [Aviatrix Threat Research Center](https://aviatrix.ai/threat-research-center/demon-cookies-phishing-kit-microsoft-365-aitm-mfa-bypass-2026/) warned that this gap exposes organizations relying on standalone MFA to meet compliance obligations such as PCI DSS 4.0 Requirement 8.4, NYDFS 23 NYCRR 500, DORA, NIS2, and CISA's Zero Trust Maturity Model 2.0.

## Recommended defenses

Security teams defending Microsoft 365 tenants are advised to prioritize **phishing-resistant MFA**—such as FIDO2 security keys, passkeys, or certificate-based authentication—starting with administrators, finance personnel, and executives, paired with Conditional Access rules enforcing compliant devices or trusted network locations ([Microsoft Threat Intelligence](https://www.microsoft.com/en-us/security/blog/2022/07/12/from-cookie-theft-to-bec-attackers-use-aitm-phishing-sites-as-entry-point-to-further-financial-fraud/); [PlayCISO](https://playciso.com/blog/demon-cookies-phishing-kit-microsoft-365-adobe-sign-mfa)). Because device-code queries will miss Demon Cookies, defenders should hunt Entra logs for back-to-back sign-ins from unfamiliar networks, join `MicrosoftGraphActivityLogs.SignInActivityId` to `UniqueTokenIdentifier` to attribute Graph requests accurately, scan unfolded calendar attachments for links, and immediately revoke active sessions before auditing inbox rules and forwarding settings if a compromise occurs ([ZeroBEC](https://zerobec.com/blog/demon-cookies-microsoft-365-aitm-phishing-kit); [PlayCISO](https://playciso.com/blog/demon-cookies-phishing-kit-microsoft-365-adobe-sign-mfa)).
