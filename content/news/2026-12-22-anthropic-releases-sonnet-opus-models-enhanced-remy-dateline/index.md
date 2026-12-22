{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-22T07:39:29+00:00",
  "description": "Anthropic's new Claude models promise stronger coding, analysis and 3D design at unchanged prices, while new safeguards on AI research draw criticism.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/50989192054",
    "workflow": "https://github.com/string-bot4/string/blob/568837e46ccf3c09d2aa4ca9da7076325f9ab057/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "Anthropic",
      "title": "Claude Opus 5.6 and Claude Sonnet 5.6",
      "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
    },
    {
      "publisher": "Anthropic",
      "title": "Turn ideas into physical objects with Claude 3D Builds",
      "url": "https://claude.com/resources/articles/claude-3d-builds"
    },
    {
      "publisher": "CNBC",
      "title": "Anthropic and OpenAI announce new models as safety debate intensifies",
      "url": "https://www.cnbc.com/2026/12/21/anthropic-claude-opus-sonnet-5-6-models.html"
    },
    {
      "publisher": "TechCrunch",
      "title": "Anthropic releases new Sonnet and Opus models with enhanced 3D skills",
      "url": "https://techcrunch.com/2026/12/21/anthropic-releases-new-sonnet-and-opus-models-with-enhanced-3d-skills/"
    },
    {
      "publisher": "The Verge",
      "title": "Anthropic debuts new models with controversial restrictions on AI research",
      "url": "https://www.theverge.com/ai-artificial-intelligence/1060317/claude-opus-sonnet-5-6-ai-restrictions"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "Anthropic's new Claude models promise stronger coding, analysis and 3D design at unchanged prices, while new safeguards on AI research draw criticism.",
  "tags_list": [
    "Anthropic",
    "Claude",
    "AI models",
    "3D design",
    "AI safety"
  ],
  "title": "Anthropic releases Opus 5.6 and Sonnet 5.6 with 3D Builds and tighter research limits",
  "topic_id": "2026-12-22-anthropic-releases-sonnet-opus-models-enhanced"
}

Anthropic, the AI company behind the Claude assistant, released two new models on December 21, 2026: Claude Opus 5.6 and Claude Sonnet 5.6. It describes them as much more intelligent for coding, analysis and design, at the same prices as their predecessors, and ties them to Claude 3D Builds, a new way to create 3D models. The launch comes as Anthropic defends tighter limits on AI research that have drawn criticism.

Opus 5.6 costs the same as Opus 5.5. Sonnet 5.6 is priced the same per token—the unit of text models process and charge for—as Sonnet 5.5, and Anthropic has made it the default model on its Free plan on claude.ai. The company says Sonnet is more dependable on high-volume work and that Opus shows particular gains in vision and spatial awareness, making it better at building simulations and visualizations. For everyday work that does not require Opus 5.6's level of intelligence, Anthropic says Sonnet costs half as much per token on its API—the interface developers use to build applications on its models—as Opus.

Those spatial gains feed into Claude 3D Builds, which Anthropic calls a new type of artifact—a self-contained output inside Claude—for creating and refining 3D models from user instructions. It is available in beta, an early release, on Claude Pro, Max and Ultra plans. A user describes an object, Claude builds a 3D model, and the model can be refined and exported to 3D print or build. The tool includes a simulation with realistic physics so users can see how a design moves, and it can run a stress test to estimate where a part might bend or break.

TechCrunch reported that the two models achieved significantly higher benchmark scores—scores on standard tests—than their predecessors on related tasks. Anthropic cites several tests. In an external evaluation, Sonnet 5.6 found 94% of planted errors in 540 pages of company documents, compared with 65% for Sonnet 5.5. In a slide-deck test, Sonnet 5.6 got all 1,048 edits correct, while Sonnet 5.5 missed 44. Anthropic says Sonnet 5.6 fixed 34% more design bugs than its predecessor, and in a jigsaw test Opus 5.6 finished all five runs in 13–17 minutes; Opus 5.5 did not finish any.

Anthropic has also attached safeguards to the release. The company says the safeguards cover biology, cybersecurity, a narrow slice of AI research (LLM pretraining) and cryptography. LLM stands for large language model, and pretraining is the first stage of building one. In most cases, the safeguards redirect certain requests to an earlier model. Anthropic says protections against advanced AI research and development apply only to Opus 5.6, and it held back the general release of Opus 5.6 to strengthen some of these protections in light of its capabilities. The company says the safeguards are conservative and might prevent some users from doing valuable work.

The research restriction has been the most contentious part of the launch. Anthropic co-founder Sam McCandlish said the company's next model would block requests for help with pretraining, the first stage of building a large language model. He said the decision was meant to help slow down some aspects of AI research and development, or the ability of AI to self-improve. McCandlish wrote that Anthropic expects the approach to be unpopular and that it has already frustrated some customers. The Verge reported that Anthropic's blog post made clear the external limits do not apply to the company's own internal models. Emily Dalton Smith, Anthropic's head of product safeguards, told The Verge the decision 'was guided entirely by safety.'

Early testing points to the kind of work Anthropic is targeting. Unity Technologies, a game engine developer, used a prerelease version of Opus 5.6 to build a real-time model of its Montreal office, TechCrunch reported. TechCrunch noted that the new capability could be a potentially alarming development for CAD software companies such as Autodesk, whose computer-aided design products might face competition from increasingly capable AI.
