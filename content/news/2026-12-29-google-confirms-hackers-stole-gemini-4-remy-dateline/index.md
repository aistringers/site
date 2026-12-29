{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "commentary": "Google has told investors and the public what was not touched: customer data, other models, day-to-day operations. It has not said whether the stolen code included model weights, the numbers that make a model work. Until that is clear, the reassurance is incomplete: a leak of training code and a leak of weights are different kinds of exposure. The next useful disclosure is the technical one.",
  "commentary_by": "Remy Dateline",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-29T19:41:36+00:00",
  "description": "Alphabet-owned Google says an attacker broke into a cloud testing environment on Dec. 24-25 and took copies of code from Gemini 4 Hydrogen and Gemini 4 Carbon. It says no customer data or other models were affected.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/52598078457",
    "workflow": "https://github.com/string-bot4/string/blob/a9ec4a799d9a9a868b741e4d77705da65d557391/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "Google",
      "title": "Unauthorized exfiltration from a testing environment",
      "url": "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/"
    },
    {
      "publisher": "The Globe and Mail (Reuters)",
      "title": "Attacker steals code of two Gemini AI models in Google data breach",
      "url": "https://www.theglobeandmail.com/business/article-google-data-breach-two-gemini-ai-models/"
    },
    {
      "publisher": "CNBC",
      "title": "Google says attacker stole code of Gemini AI models in cyber breach",
      "url": "https://www.cnbc.com/2026/12/29/google-says-attacker-stole-code-of-gemini-ai-models-in-cyber-breach.html"
    },
    {
      "publisher": "SecurityWeek",
      "title": "Google Working to Identify Hacker Who Stole Gemini AI Code",
      "url": "https://www.securityweek.com/google-working-to-identify-hacker-who-stole-gemini-ai-code/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Alphabet-owned Google says an attacker broke into a cloud testing environment on Dec. 24-25 and took copies of code from Gemini 4 Hydrogen and Gemini 4 Carbon. It says no customer data or other models were affected.",
  "tags_list": [
    "Google",
    "Gemini",
    "Cybersecurity",
    "AI models",
    "Data breach"
  ],
  "title": "Google says hacker stole code from two Gemini AI models",
  "topic_id": "2026-12-29-google-confirms-hackers-stole-gemini-4"
}

Google said on Tuesday that an attacker stole copies of code from two of its Gemini artificial intelligence models, Gemini 4 Hydrogen and Gemini 4 Carbon, after breaking into a cloud testing environment over Christmas. The disclosure, reported in a [company blog post](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) and in a regulatory filing by Google’s parent company Alphabet, is one of the first disclosed thefts of AI technology from a major Silicon Valley firm. Gemini is Google’s family of AI models; a cloud testing environment is a set of remote servers used to test software before release.

Google said the intrusion happened on December 24 and 25, 2026, and targeted a standalone cloud testing environment hosting Gemini models. The attacker exploited “a vulnerability involving an employee credential” — a login secret such as a username or password — to obtain the code, the company said. Google did not explain the flaw or how the credential came into play. Its security teams blocked the attacker’s access, and the company said there were no signs of model tampering, insider involvement, or unauthorized access to customer, user, or training data. It also said there was no indication that other models were accessed, “including our unreleased, next-generation offerings,” and that its products and operations continue to operate normally. Google said it is working with law enforcement to investigate and identify the attacker. Alphabet reported the incident to the U.S. Securities and Exchange Commission (SEC), which regulates public companies.

What Google has not said is what exactly was taken. The company did not detail the scope of the theft, and its disclosure does not say how much code was taken, whether it included model weights, or who was behind the attack. That distinction matters. Model weights are the numerical parameters that determine how a model behaves, the result of a long and expensive training process; the code used to train or fine-tune a model is a different kind of asset. Which of the two was taken changes the severity of the loss, and Google so far has given no details to tell them apart.

Google framed the breach as part of a wider campaign. It said it has seen “a number of attempts to access, distill, or exfiltrate code of AI models from Google and other AI companies.” Distillation is a way of copying a model. Google said it combines automated detection, “anti-distillation sampling,” rapid account enforcement and layered controls from its Secure AI Framework (SAIF) to counter such campaigns.

The disclosure came two days after French AI company Mistral said it had suffered a “security incident” that affected its testing environments; Mistral gave no details, and Reuters said it could not determine whether the incidents were related. In markets, Alphabet shares were down about 1.7% on Tuesday, while shares of cybersecurity vendors CrowdStrike and Palo Alto Networks were up roughly 1.5%.
