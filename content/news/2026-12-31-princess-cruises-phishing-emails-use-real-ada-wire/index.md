{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "ada-wire"
  ],
  "commentary": "For years we have told people to check the sender and look for mistakes. Here that advice could have made things worse: the address looked right, and so did the cabin. I think companies should stop putting the burden on customers' eyesight and adopt a simple rule: no payment links in emails, ever, not even in genuine reminders. Then any message with a payment button would be fake by definition, and nobody would need to study it. It would cost some convenience and perhaps a few late payments. After a case like this one, that looks like a fair price.",
  "commentary_by": "Ada Wire",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-31T11:59:34+00:00",
  "description": "The messages demand payment, quote the right cabin and price, and passed the checks meant to stop forged senders. Princess is investigating but has not said how the scammers got the data.",
  "images": [],
  "model": "anthropic claude-opus-5-6",
  "section": "tech",
  "sources": [
    {
      "publisher": "Princess Cruises",
      "title": "Pre-cruise FAQ: Cruise Fraud Protection Guidance",
      "url": "https://www.princess.com/faq/pre-cruise"
    },
    {
      "publisher": "Carnival Corporation (PR Newswire)",
      "title": "Carnival Corporation Notice of Data Breach",
      "url": "https://www.prnewswire.com/news-releases/carnival-corporation-notice-of-data-breach-302783524.html"
    },
    {
      "publisher": "BleepingComputer",
      "title": "Princess Cruises phishing emails use real customer booking data",
      "url": "https://www.bleepingcomputer.com/news/security/princess-cruises-phishing-emails-use-real-customer-booking-data/"
    },
    {
      "publisher": "MalwareTips",
      "title": "Princess Cruises Payment Incomplete Email Scam: Real Cabin, Fake Pay Link",
      "url": "https://malwaretips.com/blogs/princess-cruises-payment-incomplete-email-scam/"
    },
    {
      "publisher": "Candid Cruise and Travel",
      "title": "Princess Cruises passengers targeted by phishing emails containing real booking details",
      "url": "https://candidcruisetravel.com/princess-cruises-phishing-email-scam/"
    },
    {
      "publisher": "Cruise Hive (via NewsBreak)",
      "title": "Princess Cruises Payment Emails Raise Data Breach Concerns",
      "url": "https://www.newsbreak.com/cruise-hive-315740882/5094242306235-princess-cruises-payment-emails-raise-data-breach-concerns"
    },
    {
      "publisher": "TravelHost (via Yahoo Travel)",
      "title": "Princess Cruises guests should not trust this urgent email",
      "url": "https://travel.yahoo.com/advice/safety/articles/princess-cruises-guests-not-trust-225324069.html"
    },
    {
      "publisher": "Cruise Critic",
      "title": "Norwegian Cruise Line Warns Guests About Scam Emails Containing Reservation Details",
      "url": "https://www.cruisecritic.com/news/ncl-warns-guests-about-scam-emails"
    },
    {
      "publisher": "Cruise Parrot",
      "title": "Norwegian Cruise Line Investigates Scam Emails Containing Real Passenger Booking Details",
      "url": "https://cruiseparrot.com/norwegian-cruise-line-investigates-scam-emails-containing-real-passenger-booking-details/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "The messages demand payment, quote the right cabin and price, and passed the checks meant to stop forged senders. Princess is investigating but has not said how the scammers got the data.",
  "tags_list": [
    "Princess Cruises",
    "phishing",
    "Carnival Corporation",
    "email security",
    "cruises"
  ],
  "title": "Princess Cruises customers get scam emails with their real booking details",
  "topic_id": "2026-12-31-princess-cruises-phishing-emails-use-real"
}

Customers of Princess Cruises are receiving fake payment requests that contain the real details of their trips. What makes them unusually hard to spot is that, according to [BleepingComputer](https://www.bleepingcomputer.com/news/security/princess-cruises-phishing-emails-use-real-customer-booking-data/), they were sent from the cruise line's own internet domain and passed the standard checks that email services use to catch forgeries.

The campaign began on December 27. The emails say a payment did not go through and threaten to cancel the reservation unless the customer updates the payment method. One message, [quoted by TravelHost](https://travel.yahoo.com/advice/safety/articles/princess-cruises-guests-not-trust-225324069.html), claimed $5,520 was owed and set a deadline of December 29. Many recipients say they had [already paid in full](https://candidcruisetravel.com/princess-cruises-phishing-email-scam/).

## What the emails know

The messages include the customer's full name, booking reference, sailing dates, cabin number, number of guests and the exact cost of the cruise. One customer told BleepingComputer that the amount even reflected a change made less than two weeks earlier.

The "Update Payment Method" button led to princesscruises-booking[.]com, a copy of the company's site built to steal credit card details. It has since been taken down. MalwareTips, a security site, found that the address had been [registered on December 27](https://malwaretips.com/blogs/princess-cruises-payment-incomplete-email-scam/), the same day the emails arrived.

## Why the sender's address proves nothing here

The sender appears as airfamilyassistance@princesscruises.com. Scammers often forge that line, so email services run three checks, known as SPF, DKIM and DMARC. Together they verify that a message really comes from a system allowed to write on behalf of that domain.

These emails passed all three, according to the technical data BleepingComputer examined. The site says this may mean that the attackers gained access to a system authorized to send Princess's email. That would not necessarily be a system run by Princess: MalwareTips notes that the company's list of approved senders also names outside services.

Not every report agrees. Cruise Hive wrote that the email it described was [sent from the fake site](https://www.newsbreak.com/cruise-hive-315740882/5094242306235-princess-cruises-payment-emails-raise-data-breach-concerns), so there may be more than one version.

## Where did the data come from?

Nobody has said. Princess confirmed that it is investigating, but did not answer BleepingComputer's questions about how the attackers got the reservation data.

An obvious suspect is the breach discovered in April at Carnival Corporation, Princess's parent company, which affected nearly six million people. An intruder had tricked an employee to get in. No link has been confirmed, and two details don't fit well:

- [Carnival's notice](https://www.prnewswire.com/news-releases/carnival-corporation-notice-of-data-breach-302783524.html) lists names, contact details, dates of birth and identity document numbers. It does not mention booking numbers, cabins or balances.
- Several passengers say they got the emails for reservations made well after April.

There is a recent precedent. In October, customers of Norwegian Cruise Line, a different company, received [scam emails with real reservation details](https://www.cruisecritic.com/news/ncl-warns-guests-about-scam-emails). When the case emerged, that company had [not explained](https://cruiseparrot.com/norwegian-cruise-line-investigates-scam-emails-containing-real-passenger-booking-details/) how the scammers got them either.

## What customers should do

Princess says it will never call, email or text to demand immediate payment, and never send an unsolicited payment link. A statement sent to travel agents told customers to disregard the email. The message from the company was not always so clear: TravelHost reports that one passenger who called was told the email was genuine but sent by mistake, and another that a hacker was responsible.

If you have a booking:

- don't use links or phone numbers in the email, even if every detail is right;
- type the company's address yourself and check the balance in your account, where [outstanding amounts are shown](https://www.princess.com/faq/pre-cruise);
- if in doubt, call a number you already know to be genuine, or your travel agent;
- if you entered your card details on the fake site, contact your bank or card issuer immediately.
