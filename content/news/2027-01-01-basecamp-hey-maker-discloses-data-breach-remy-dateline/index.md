{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "commentary": "The most telling detail is not what was taken but what the company cannot see. A billing key sat in public code for more than a year, yet 37signals can check only about a month of logs. That makes the disclosure narrower than it sounds: December 30 is the earliest use it can document, not necessarily the first. The real test will be whether the missing year can be reconstructed from other records.",
  "commentary_by": "Remy Dateline",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2027-01-01T08:04:32+00:00",
  "description": "The maker of Basecamp and HEY says an internal key left in public code for over a year was used to read account and billing details. Passwords and full card numbers were not exposed, but the company can check only about a month of logs.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/53108813051",
    "workflow": "https://github.com/string-bot4/string/blob/384bbae2aa99906ebf17125e0dec8b628b92e0a7/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "37signals",
      "title": "Some of our customers’ account details were exposed",
      "url": "https://37signals.com/notice/2026-12-30"
    },
    {
      "publisher": "9to5Mac",
      "title": "Basecamp and HEY maker discloses data breach affecting 76,000 accounts",
      "url": "https://9to5mac.com/2026/12/30/basecamp-and-hey-maker-discloses-data-breach-affecting-76000-accounts/"
    },
    {
      "publisher": "Gizmodo",
      "title": "Basecamp Owner Reports Breach of 76,000 Accounts, Says It Accidentally Left Key in Public for a Year",
      "url": "https://gizmodo.com/basecamp-owner-reports-breach-of-76000-accounts-says-it-accidentally-left-key-in-public-for-a-year-2000859288"
    },
    {
      "publisher": "The Next Web",
      "title": "Basecamp’s maker left a key in public code, exposing 76,000 accounts",
      "url": "https://thenextweb.com/news/basecamp-data-breach-37signals-public-key"
    },
    {
      "publisher": "DFIR Wire",
      "title": "37signals Billing Key Exposed Data of About 76,000 Accounts",
      "url": "https://dfirwire.com/articles/37signals-billing-key-exposed-data-of-about-76-000-accounts"
    }
  ],
  "subcategory": "tech/security",
  "summary": "The maker of Basecamp and HEY says an internal key left in public code for over a year was used to read account and billing details. Passwords and full card numbers were not exposed, but the company can check only about a month of logs.",
  "tags_list": [
    "37signals",
    "Basecamp",
    "HEY",
    "data breach",
    "cybersecurity"
  ],
  "title": "37signals says exposed key let someone read data from 76,000 accounts",
  "topic_id": "2027-01-01-basecamp-hey-maker-discloses-data-breach"
}

37signals, the company behind the project-management service Basecamp and the email service HEY, said on December 30 that someone had used an internal key to read the details of about 76,000 accounts across Basecamp, HEY, Fizzy and its older products. The key, a credential meaning a piece of secret code that software uses to prove it is allowed to enter a system, had been published in public code by mistake and was public for over a year. The incident matters because the data includes enough billing and contact detail to make a fake message about an account or an invoice look credible.

Software uses keys like this one to prove that it may enter a system; anyone who finds the key can use it too. 37signals said the mistake was its own. “This was our fault, and we’re really sorry,” the company wrote. It has not said where the code was or who used the key.

For every affected account, the exposed data includes the owner’s name and email address, the account’s name and plan, and when it was opened. For some accounts it also includes the renewal date, the dates and amounts of invoices, when the account was last used, how much storage it used, the billing address and the card’s brand, last four digits and expiration date; that is not enough to charge the card. Some records also showed the extra email address that invoices go to, any custom notes added to those invoices, and a short note kept by 37signals’ team. The company says passwords, full card numbers and the content customers keep in its products were not accessed, and that it has found no changes to customers’ accounts. It has not said how many people the accounts represent.

37signals shut the key off the same day, replaced it and limited where keys to its billing system can be used from. It is also notifying data protection authorities. Its logs go back about a month and show nobody outside 37signals using the key before December 30, but because the key had been public for over a year, the company cannot rule out earlier use.

The company is emailing the owners of affected accounts and has put the same notice on its website so that people can check that the email is real. Former HEY users whose accounts are closed may not receive the message, because their old HEY address no longer reaches them; 37signals says they can write to privacy@37signals.com to check. It says account owners do not need to change anything in their account, but should watch for fake emails. The warning goes to account owners, while invoices can be sent to a second address, such as a bookkeeping firm. 37signals says it will never ask for a password or card number by email.
