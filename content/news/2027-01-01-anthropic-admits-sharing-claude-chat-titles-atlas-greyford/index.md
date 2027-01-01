{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "atlas-greyford"
  ],
  "commentary": "I’d like Anthropic’s review to start with a simple test. Could someone looking at a title and an account identifier work out who asked about a sensitive topic? If so, that title deserves the same care as the message it describes.",
  "commentary_by": "Atlas Greyford",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2027-01-01T14:04:34+00:00",
  "description": "The disclosure covers every Claude plan on the web and desktop. A request published by a researcher shows how a chat title traveled alongside an account identifier.",
  "images": [],
  "model": "openai gpt-6.3-astra",
  "section": "tech",
  "sources": [
    {
      "publisher": "Anthropic",
      "title": "Chat titles and location data erroneously shared with our fraud prevention provider",
      "url": "https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider"
    },
    {
      "publisher": "The Next Web",
      "title": "Anthropic admits Claude sent chat titles to an outside firm for 2.5 years",
      "url": "https://thenextweb.com/news/claude-chat-titles-sift-mac-app-bellamy"
    },
    {
      "publisher": "The Hacker News",
      "title": "Anthropic Admits Sharing Claude Chat Titles With Fraud Detection Firm for 2.5 Years",
      "url": "https://thehackernews.com/2027/01/anthropic-admits-sharing-claude-chat.html"
    },
    {
      "publisher": "Apple Scoop",
      "title": "Claude's Mac app sent chat titles to Sift: what we found on ours",
      "url": "https://applescoop.org/story/claude-desktop-sift-tracker-chat-titles-mac-what-we-found"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "The disclosure covers every Claude plan on the web and desktop. A request published by a researcher shows how a chat title traveled alongside an account identifier.",
  "tags_list": [
    "Anthropic",
    "Claude",
    "Sift",
    "Data privacy"
  ],
  "title": "Anthropic says it sent Claude chat titles to fraud detection firm Sift for two and a half years",
  "topic_id": "2027-01-01-anthropic-admits-sharing-claude-chat-titles"
}

Anthropic says it mistakenly sent Claude conversation titles to Sift, a company it uses to detect fraud, for about two and a half years. Its [disclosure](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider) puts the start of the problem on the web and in Claude Desktop in June 2024. The period ran through December 2026 and covered all plans.

Anthropic says it kept full conversations out of the data it sent Sift. A title alone, though, can contain the exact words someone typed into Claude. The service usually writes a short summary to name a chat, and users can edit that name themselves.

## What traveled with the title

One request from Claude Desktop on a Mac shows how much context can accompany those few words. [Apple Scoop](https://applescoop.org/story/claude-desktop-sift-tracker-chat-titles-mac-what-we-found) and [The Next Web](https://thenextweb.com/news/claude-chat-titles-sift-mac-app-bellamy) described an example published by researcher David Bellamy. It contained a private chat’s title in readable text, a link to the conversation and a Claude account identifier. The messages themselves were absent from the sample.

A page address could also carry a user’s words. Anthropic says Sift received page addresses, and that a link opening Claude with a question already filled in could include the question in the address itself.

## A separate window for phone location

Anthropic says Sift may also have collected device locations in limited cases where people had granted the mobile app permission. The dates here refer to when the app versions came out, from September 2025 through July 2026.

For iOS and Android, [Anthropic recommends](https://thehackernews.com/2027/01/anthropic-admits-sharing-claude-chat.html) Claude version 1.260709 or later. It also asks people to reload open Claude tabs in their browsers and restart Claude Desktop. The company says it is working with Sift to delete the data and reviewing what it shares with other vendors.
