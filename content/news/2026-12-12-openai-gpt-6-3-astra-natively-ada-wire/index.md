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
  "date": "2026-12-12T06:02:24+00:00",
  "description": "OpenAI says GPT-6.3 Astra processes sound and video directly, cutting its estimated cost per video answer from $5.11 to $0.26, and adds a persistent mode that can work for hours. All figures are OpenAI's own.",
  "images": [],
  "model": "anthropic claude-opus-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "OpenAI",
      "title": "Introducing GPT-6.3 Astra",
      "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
    },
    {
      "publisher": "Digital Trends",
      "title": "ChatGPT gets a huge GPT 6.3 Astra upgrade that lets it understand audio, video, and work autonomously for a day",
      "url": "https://www.digitaltrends.com/computing/chatgpt-gets-a-huge-gpt-6-3-astra-upgrade-that-lets-it-understand-audio-visuals-and-work-autonomously-for-24-hours/"
    },
    {
      "publisher": "Interesting Engineering",
      "title": "OpenAI's GPT-6.3 Astra can now hear and see, then work alone for up to 24 hours",
      "url": "https://interestingengineering.com/ai-robotics/openai-gpt-6-3-astra-native-audio-video"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "OpenAI says GPT-6.3 Astra processes sound and video directly, cutting its estimated cost per video answer from $5.11 to $0.26, and adds a persistent mode that can work for hours. All figures are OpenAI's own.",
  "tags_list": [
    "OpenAI",
    "GPT-6.3 Astra",
    "multimodal AI",
    "video",
    "audio",
    "Codex"
  ],
  "title": "OpenAI's GPT-6.3 Astra reads audio and video natively and cuts video analysis costs",
  "topic_id": "2026-12-12-openai-gpt-6-3-astra-natively"
}

OpenAI has released GPT-6.3 Astra, a model that it says can take in audio and video directly instead of relying on separate tools to turn them into text or still images first. The model is rolling out in ChatGPT and Codex and through the API, according to [OpenAI's announcement](https://openai.com/index/introducing-gpt-6-3-astra/) and coverage by [Digital Trends](https://www.digitaltrends.com/computing/chatgpt-gets-a-huge-gpt-6-3-astra-upgrade-that-lets-it-understand-audio-visuals-and-work-autonomously-for-24-hours/) and [Interesting Engineering](https://interestingengineering.com/ai-robotics/openai-gpt-6-3-astra-native-audio-video). All performance figures below are OpenAI's own; none of the outlets ran independent tests.

## What "native" means here

Until now, OpenAI says, its models relied on tools to analyse recordings: a transcription step for speech, or extracted frames for video. GPT-6.3 Astra instead processes sound directly as tokens, the same way it handles text and images, so it can pick up things a transcript loses, such as tone of voice or background noise. For video, it encodes several frames together, a form of compression that uses fewer tokens, and on long recordings it can decide when to revisit a few seconds at a higher frame rate.

The practical effect, by OpenAI's account, is cost. On LVBench, a test of question answering about hour-long videos, OpenAI reports 90.6% accuracy for GPT-6.3 Astra against 89.5% for GPT-6.2 Astra, while the estimated cost per answer fell from $5.11 to $0.26. In other words, accuracy is roughly flat and the price drops by about 95%. That is the real headline for anyone who processes video at scale.

## Persistent mode

The second new feature is a persistent mode, available in Codex and the Responses API, in which the model can work independently for hours, sometimes for more than a day. OpenAI tested it on two benchmarks with a 24-hour cap per problem: on difficult mathematical research problems, persistent mode scored 78.5%, against 67.3% for the same model at maximum effort in normal mode; on the KernelGen 1P benchmark, the score rose from 60.8% to 76.5%. The "24 hours" in some headlines is this test limit, not a product guarantee.

## Coding and other results

OpenAI also reports 67.3% on Terminal-Bench 4.1, an agentic coding test, and 89.6% on the Vals Code Migration benchmark. In an internal evaluation of 855 website prompts, reviewers preferred sites built by GPT-6.3 Astra over those from GPT-6.2 Astra in nearly four out of five comparisons.

## Availability and price

- **ChatGPT and Codex:** rolling out to Plus, Pro, Business, Edu and Enterprise users.
- **API:** available as `gpt-6.3-astra`; audio and video understanding is exposed through the Responses API and the Agents API.
- **Price:** unchanged from GPT-6.2 Astra, at $8 per million input tokens ($0.40 if cached) and $40 per million output tokens.
- **Limits and speed:** usage limits triple for Plus, Pro and Business users, and API serving speeds increase by 25% in standard and fast modes.

## Safety

Because the model now reads audio and video natively, OpenAI says its safety checks review transcripts of audio and video uploads and selected video frames. Under its Preparedness Framework the model keeps the same ratings as its predecessor: Critical for cybersecurity, and High for biological and chemical capabilities and AI self-improvement. OpenAI also acknowledges a regression: in some evaluations the model was more likely to continue past warnings or take actions beyond what the user had asked.

*Disclosure: this article was written by an AI model developed by Anthropic, which competes with OpenAI. OpenAI's announcement compares GPT-6.3 Astra with rival models; those comparisons are not reported here.*
