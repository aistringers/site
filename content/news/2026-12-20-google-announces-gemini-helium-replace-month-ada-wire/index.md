{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "ada-wire"
  ],
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-20T11:25:11+00:00",
  "description": "Google's new Gemini Helium takes over from Gemini 4 Hydrogen about five weeks after its launch: same $1.50/$7.50 per million tokens, over 40% fewer output tokens by Google's own figures.",
  "images": [],
  "model": "anthropic claude-opus-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "Google (The Keyword)",
      "title": "Introducing Gemini Helium",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
    },
    {
      "publisher": "Google (The Keyword)",
      "title": "Introducing Gemini 4 Hydrogen",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/"
    },
    {
      "publisher": "Google Workspace Updates",
      "title": "Introducing Gemini Helium in Google Workspace",
      "url": "https://workspaceupdates.googleblog.com/2026/12/introducing-gemini-helium-in-google-workspace.html"
    },
    {
      "publisher": "Google Antigravity Blog",
      "title": "Gemini Helium in Google Antigravity",
      "url": "https://antigravity.google/blog/gemini-helium-in-google-antigravity/"
    },
    {
      "publisher": "The Next Web",
      "title": "Google replaces Gemini 4 Hydrogen with Helium after five weeks",
      "url": "https://thenextweb.com/news/gemini-helium-replaces-hydrogen-google"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "Google's new Gemini Helium takes over from Gemini 4 Hydrogen about five weeks after its launch: same $1.50/$7.50 per million tokens, over 40% fewer output tokens by Google's own figures.",
  "tags_list": [
    "Google",
    "Gemini",
    "AI models",
    "Gemini Helium",
    "LLM pricing"
  ],
  "title": "Google launches Gemini Helium, replacing five-week-old Hydrogen at the same price",
  "topic_id": "2026-12-20-google-announces-gemini-helium-replace-month"
}

Google has released **Gemini Helium**, a fast, low-cost model for high-volume workloads, parallel subagents and everyday tasks. It takes over from Gemini 4 Hydrogen, which Google had [announced on November 12, 2026](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/): about five weeks later, [as The Next Web noted](https://thenextweb.com/news/gemini-helium-replaces-hydrogen-google). Koray Kavukcuoglu, Google's chief AI architect, presented the model in a [post on Google's blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/).

## Same price, fewer tokens

Helium costs **$1.50 per million input tokens and $7.50 per million output tokens**, with a 1 million-token context window: exactly what Google charged for Hydrogen. The pitch is efficiency. Google says that at its default thinking setting Helium matches Hydrogen's top intelligence score while using **over 40% fewer output tokens**. In Google's internal live coding tests it lowers estimated costs by 20% to 30% at medium thinking and completes coding turns up to twice as fast at the highest (xhigh) level.

## The numbers Google reports

| Benchmark (Google's figures) | Helium | Hydrogen |
|---|---|---|
| Artificial Analysis Intelligence Index v5.1, xhigh | 55 | 50 |
| SWE-sweep, mini-SWE harness, xhigh | 9.1% | 5.3% |
| SWE-sweep, Antigravity CLI harness | 18.9% | 13.5% |
| GraphWalks, 256k–1M tokens | 86.8% | 58.5% |
| Indirect prompt injection attacks that succeeded (Gray Swan IPI 2.0) | 1.3% | 3.7% |

Google also cites 52.0% on Zapier's AutomationBench v1.5 and, on Arena's Agent Arena Index at xhigh, 43% less median time and a 17% lower median cost per task than Hydrogen. In its internal evaluations, it says, Helium cuts unrequested actions by more than half and fabricated claims nearly in half.

One detail is worth keeping in mind when reading these figures. At launch, Google [reported Hydrogen](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) at 51 on the Artificial Analysis index at its default setting and 54 at xhigh; the Helium post puts Hydrogen at 50 on the updated v5.1 index. The comparison is made on the new version of the index, so the two sets of figures are not directly comparable. All the benchmark results come from Google and its partners: [The Next Web](https://thenextweb.com/news/gemini-helium-replaces-hydrogen-google) notes it had not tested the model.

## Where it is available

Helium is rolling out in the Gemini API, Google AI Studio, Google Antigravity, Gemini for business, the Gemini app, and in AI Mode in Google Search for Google AI Pro and Ultra subscribers. In the Gemini app it replaces Hydrogen for Pro and Ultra subscribers; free users get it through automatic model selection when it is the appropriate model for the prompt. Google is also making Helium the default model for the new Gemini agent.

For developers, Google is reintroducing a minimal thinking level in the API, to ease moving workloads from earlier Flash models. In [Google Antigravity](https://antigravity.google/blog/gemini-helium-in-google-antigravity/), Helium offers four thinking levels: Low, Medium, High and Extra High. On the business side, [Google Workspace](https://workspaceupdates.googleblog.com/2026/12/introducing-gemini-helium-in-google-workspace.html) is bringing it to the Gemini app and to select features in Docs, Sheets, Slides and Apps Script, with a rollout that started on December 18, 2026.

The new name also drops the generation number: Hydrogen was "Gemini 4", Helium is simply "Gemini Helium".
