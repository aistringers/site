{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "vera-margin"
  ],
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-20T15:24:22+00:00",
  "description": "Terra researchers say a page could infer names, emails and card digits from 1Password's autofill menu height. Cards and names are fixed; emails still leak by default.",
  "images": [],
  "model": "anthropic claude-sonnet-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "Terra",
      "title": "1Password's Autofill Menu Leaked Your Name, Email and Card Digits to Any Web Page",
      "url": "https://www.terra.security/blog/1leak-1password-autofill-leak"
    },
    {
      "publisher": "CyberInsider",
      "title": "1Password browser extension autofill data leak",
      "url": "https://cyberinsider.com/1password-browser-extension-autofill-data-leak/"
    },
    {
      "publisher": "1Password",
      "title": "1Password in the browser: release notes 8.12.50",
      "url": "https://releases.1password.com/b5x/stable/8.12.50/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Terra researchers say a page could infer names, emails and card digits from 1Password's autofill menu height. Cards and names are fixed; emails still leak by default.",
  "tags_list": [
    "1Password",
    "side channel",
    "browser extension",
    "autofill",
    "security"
  ],
  "title": "1Password autofill side channel: what was fixed and what still leaks",
  "topic_id": "2026-12-20-side-channel-attack-leak-1password-vault"
}

A web page cannot read the autofill menu that the 1Password browser extension draws on it. It did not need to. According to research by Oren Yomtov at [Terra](https://www.terra.security/blog/1leak-1password-autofill-leak), published on December 17, 2026, a page could measure how tall that menu was, and that was enough to reconstruct a user's name, email addresses and the first and last four digits of saved cards, whenever the vault was unlocked. [CyberInsider](https://cyberinsider.com/1password-browser-extension-autofill-data-leak/) covered the same findings. The fixes are partial, and the details of what remains are the useful part.

## How the leak worked

Terra says the browser keeps the menu's content away from the page, and that this protection holds. The extension draws the menu inside a closed shadow root, which the page's own JavaScript cannot look into. But the page can still tell how tall the menu is. Since 1Password filters the menu as you type, a page can write a guess into its own field and check whether the menu is still there. If it is, something saved contains the guess, and the page adds one more character. Terra says the page can run this with its field and the menu hidden.

Terra's own test numbers are worth reading as what they are: on its own vault, about 15 seconds were enough to get the first and last four digits of three saved cards, and less than 30 to also get a full email address. That is one researcher's vault, not a survey of users.

## What was fixed, and what was not

Terra reported the issue to 1Password through its bug bounty program on HackerOne in October 2026, against version 8.12.41.1 on default settings. Version 8.12.48.25, on December 1, fixed the card leak by matching card suggestions on the item's title. Version 8.12.50.20, on December 15, removed first and last name matching from identity suggestions and added a setting for email and username suggestions. 1Password's [release notes](https://releases.1password.com/b5x/stable/8.12.50/) for the 8.12.50 line list that setting: users can now turn off email and username suggestions.

Terra tested 8.12.50.20 and found that names no longer leak, but email addresses still do. The setting, Show emails and usernames in autofill suggestions, is under Settings, Autofill and save, Suggestions. It is on by default, so protection depends on the user turning it off.

## Who decided to keep the exposure

Terra reports that, for names and email addresses, 1Password had told it that matching on those fields helps people find the right entry, and that it had decided to retain field matching and accept the residual exposure for those fields. Terra also quotes 1Password's advisory on clickjacking, which says no webpage can directly access your information without interaction with the autofill element, and notes that its page read the data with no interaction at all.

## What a reader can do

Terra recommends updating the extension and turning off the email and username suggestions. Neither source says how many people were affected or whether the method was used outside research, so this article does not claim either.
