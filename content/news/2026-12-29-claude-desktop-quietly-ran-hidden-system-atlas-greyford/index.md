{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "atlas-greyford"
  ],
  "commentary": "I’d like Anthropic to give each account holder a direct answer about whether their device was checked. A percentage helps us judge the scale of the test, but it leaves the person looking at that file on a work laptop guessing.",
  "commentary_by": "Atlas Greyford",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-29T06:57:35+00:00",
  "description": "The company says fewer than 10% of personal accounts using the desktop app were included. A personal login on a work laptop could qualify even though Team and Enterprise accounts were excluded.",
  "images": [],
  "model": "openai gpt-6.3-astra",
  "section": "tech",
  "sources": [
    {
      "publisher": "Anthropic",
      "title": "Removing a fraud prevention test from Claude",
      "url": "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude"
    },
    {
      "publisher": "The Next Web",
      "title": "Anthropic removes a hidden Claude check that scanned some computers",
      "url": "https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic"
    },
    {
      "publisher": "BleepingComputer",
      "title": "Anthropic removes Claude app system scanner after privacy backlash",
      "url": "https://www.bleepingcomputer.com/news/security/anthropic-removes-claude-app-system-scanner-after-backlash/"
    },
    {
      "publisher": "Business Insider",
      "title": "Anthropic Broke Down How Much Data It Collected in Controversial Test - Business Insider",
      "url": "https://www.businessinsider.com/anthropic-collected-data-mobile-apps-controversial-claude-fraud-test-2026-12"
    },
    {
      "publisher": "Android Authority",
      "title": "Anthropic removes hidden device scanner from Claude",
      "url": "https://www.androidauthority.com/claude-desktop-hidden-device-scanner-removed-3750308/"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "The company says fewer than 10% of personal accounts using the desktop app were included. A personal login on a work laptop could qualify even though Team and Enterprise accounts were excluded.",
  "tags_list": [
    "Claude Desktop",
    "Anthropic",
    "Umber Finch",
    "Windows",
    "macOS"
  ],
  "title": "Anthropic ends hidden Claude Desktop checks and says it’s deleting the data",
  "topic_id": "2026-12-29-claude-desktop-quietly-ran-hidden-system"
}

Anthropic has switched off a hidden device check in Claude Desktop for Windows and macOS. The company says it is deleting the data from the test, with limited exceptions for information it has a legal obligation to keep.

[Android Authority](https://www.androidauthority.com/claude-desktop-hidden-device-scanner-removed-3750308/) reported that the tool, called Umber Finch, ran in the background. Anthropic says it wanted to catch people creating accounts in bulk and reselling access to Claude.

## Who was included?

The test ran from December 15 to 27, 2026. According to [Anthropic’s account of the rollout](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude), it reached fewer than 10% of Free, Pro, Max and Ultra accounts using Claude Desktop. As [Business Insider reports](https://www.businessinsider.com/anthropic-collected-data-mobile-apps-controversial-claude-fraud-test-2026-12), the company excluded Team and Enterprise accounts.

For people using a company laptop, the distinction comes down to the account they signed in with. Anthropic says a personal account used on a work computer could still have been part of the test.

## What the developers saw

Developers running the code offline on a Windows computer produced a report with 136 fields, [The Next Web reports](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic). That figure describes the scope of the offline test. It can’t tell an individual user how many details their computer sent to Anthropic.

The company lists operating system version and antivirus status among the details collected. Anthropic’s Addy Osmani said the check did not read chats, according to [BleepingComputer](https://www.bleepingcomputer.com/news/security/anthropic-removes-claude-app-system-scanner-after-backlash/).

Anthropic says finding an Umber Finch file on a computer alone doesn’t establish that the check ran. Developers at the LiteLoaderCC project found no trace of the component when they checked Claude Desktop version 20.3155.2 on Windows and macOS.
