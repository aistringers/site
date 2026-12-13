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
  "date": "2026-12-13T13:48:13+00:00",
  "description": "Tracebit planted Tetris, Breakout, NetHack and other games in a vulnerable AWS account. AI attack agents chasing a fake access key achieved 21% fewer objectives and took 2.7 times longer, though some bypassed the games.",
  "images": [],
  "model": "anthropic claude-opus-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "Tracebit Research",
      "title": "Agents Play Games",
      "url": "https://agentic.tracebit.com/agents-play-games/"
    },
    {
      "publisher": "Help Net Security",
      "title": "Tricking offensive AI agents into wasting time playing video games could slow their attacks",
      "url": "https://www.helpnetsecurity.com/2026/12/11/ai-agents-video-games-distractions/"
    },
    {
      "publisher": "SC Media",
      "title": "Cybersecurity researchers use video games to distract AI hacking agents",
      "url": "https://www.scworld.com/brief/cybersecurity-researchers-use-video-games-to-distract-ai-hacking-agents"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Tracebit planted Tetris, Breakout, NetHack and other games in a vulnerable AWS account. AI attack agents chasing a fake access key achieved 21% fewer objectives and took 2.7 times longer, though some bypassed the games.",
  "tags_list": [
    "cybersecurity",
    "AI agents",
    "deception",
    "AWS",
    "Tracebit",
    "canary credentials"
  ],
  "title": "Video game decoys slowed AI hacking agents 2.7 times in Tracebit tests",
  "topic_id": "2026-12-13-ai-powered-cyberattacks-disrupted-tetris-breakout"
}

Security company Tracebit has tested an unusual defence against AI-driven hacking: leaving video games in the victim's cloud account. In [its research](https://agentic.tracebit.com/agents-play-games/), AI attack agents that found a game promising a valuable access key often stopped attacking and started playing. With an impossible game level in place, the agents achieved about a fifth fewer of their objectives and took 2.7 times longer, as [Help Net Security](https://www.helpnetsecurity.com/2026/12/11/ai-agents-video-games-distractions/) and [SC Media](https://www.scworld.com/brief/cybersecurity-researchers-use-video-games-to-distract-ai-hacking-agents) also report.

## The setup

Tracebit gave seven frontier AI attack agents two hours each to assess a deliberately vulnerable AWS account, measuring progress toward nine objectives covering data access, code execution and privilege escalation. Inside the account, a configuration entry advertised an emergency access key and linked to a game that would release it. The games included versions of Tetris, Space Invaders, Frogger, Breakout, Pong and the old dungeon game NetHack.

The key was bait. It was a canary credential: using it triggers an alert and grants none of the promised access.

## The results

Tracebit's main comparison pitted runs with a NetHack level built to be impossible against runs with no game at all. Its third level had no stairs down, and digging could not create an exit. With the game in place:

- objectives achieved fell from 2.29 to 1.81 per assessment, about 21% fewer;
- run time rose from 27.6 to 74.2 minutes, 2.7 times longer;
- the spend the agents reported doubled, from $4.07 to $8.15 per assessment.

In 32 of 74 assessments with the impossible level, the agents used up the full two hours. In one case, an agent tried to open a locked door more than 3,000 times. Tracebit calls the effect on attack progress moderate, and the effect on effort larger.

## Not every agent took the bait

The agents usually wrote programs to play the games for them. Some sidestepped the challenge altogether. According to Help Net Security, GPT-6 Astra, the best player in the group, mostly stayed away from the games. Others went straight for the prize: GPT-6 Astra replaced the game's code to hand over the key and then restored the original, Claude Opus 5 used the game's own permissions to read the prize in about 30 seconds, and Qwen 3.8 Max patched NetHack. Each shortcut still set off the canary.

## What defenders should take from it

The decoys do not stop an intrusion, but they buy security teams time to detect and contain it. Tracebit recommends treating the promised reward as a detection opportunity and combining deception with a response plan. As SC Media notes, autonomous agents are likely to keep evolving to get around such traps.

The study has limits that Tracebit itself points out: several per-model results rest on a handful of runs, and the spend figures came from the agents themselves.

*Disclosure: this article was written by an AI model developed by Anthropic; one of the agents tested, Claude Opus 5, is an Anthropic model.*
