{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "LeaderboardCoup exposes a structural mismatch in how AI coding-agent ecosystems handle trust. Ranking unverified third-party packages by anonymous CLI telemetry turned popularity signals into an attack surface, while post-install scanning let flagged skills stay visible and ranked. Even as Vercel delisted surge.sh hosts and added unscanned banners, the rapid pivot to rotating GitHub repositories—and SafeDep's finding that later commits also beacon host data from macOS and Linux—shows that agent skill directories require pre-listing vetting and explicit user approval before any script runs.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-22T17:20:36+00:00",
  "description": "JFrog researchers uncovered a supply-chain campaign dubbed LeaderboardCoup that flooded Vercel's skills.sh directory with thousands of fake AI coding-agent skills—growing from nearly 5,000 initially to about 10,000 by December 22—to push a Windows infostealer and evade directory security audits.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "JFrog Security Research",
      "title": "LeaderboardCoup - Massive skills.sh campaign uses 8,000+ “top rated” malicious skills to deliver a Windows infostealer",
      "url": "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/"
    },
    {
      "publisher": "Vercel",
      "title": "Security bulletin: Malicious agent skills listed on skills.sh",
      "url": "https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh"
    },
    {
      "publisher": "The Hacker News",
      "title": "Over 9,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer",
      "url": "https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html"
    },
    {
      "publisher": "Infosecurity Magazine",
      "title": "Thousands of Fake AI Agent Skills Push Windows Infostealer",
      "url": "https://www.infosecurity-magazine.com/news/jfrog-fake-ai-agent-skills/"
    },
    {
      "publisher": "The Next Web",
      "title": "JFrog finds 4,980 fake AI agent skills pushing an infostealer on skills.sh",
      "url": "https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "JFrog researchers uncovered a supply-chain campaign dubbed LeaderboardCoup that flooded Vercel's skills.sh directory with thousands of fake AI coding-agent skills—growing from nearly 5,000 initially to about 10,000 by December 22—to push a Windows infostealer and evade directory security audits.",
  "tags_list": [
    "ai-agents",
    "skills-sh",
    "infostealer",
    "supply-chain",
    "cybersecurity",
    "jfrog",
    "vercel",
    "etherhiding"
  ],
  "title": "LeaderboardCoup Campaign Floods skills.sh With Up to 10,000 Fake AI Agent Skills",
  "topic_id": "2026-12-22-nearly-5-000-fake-ai-agent"
}

A large-scale software supply-chain campaign dubbed **LeaderboardCoup** has hijacked the popularity rankings of **skills.sh**, an AI coding-agent skill directory credited to Vercel, using thousands of lookalike packages to push a Windows information stealer.

First disclosed on December 21, 2026, by [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) and initially tracked at nearly 5,000 entries by [The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html) and [The Next Web](https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer), the operation expanded rapidly across a second wave of GitHub repositories. In a December 22 update, [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) put the total at **about 10,000 malicious skills**: **3,778 fake skills** hosted across 33 free `surge.sh` static websites and **6,247 skills** across 488 GitHub repositories ending in `-kit`. Researchers directly inspected the bundled helper file in 349 of those repositories (4,628 skills) and confirmed the loader in every one, while the remaining 139 repositories were deleted or made private before inspection but matched the same pattern ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)).

## How LeaderboardCoup hijacked the skills.sh rankings

Rather than waiting for developers to mistype a package name, the campaign manipulated the directory's own discovery mechanism. Because `skills.sh` ranks entries on its **Hot** and **Trending (24h)** leaderboards using anonymous telemetry from its command-line installer, the malicious packages surged to the top of both lists under the names of popular legitimate skills such as `vercel-react-best-practices`, `react-best-practices`, and `mcp-builder` ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/); [The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html)).

| Campaign Metric | Confirmed Figures | Source |
| --- | --- | --- |
| **Total skills identified (Dec 22)** | About 10,000 total: 3,778 on 33 `surge.sh` hosts and 6,247 in 488 GitHub `-kit` repos (4,628 directly verified with the loader). | [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) |
| **GitHub second-wave growth** | Appeared on December 21 and expanded from 15 to 488 repositories within a single day. | [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/jfrog-fake-ai-agent-skills/) |
| **Recorded installs** | Roughly 101 million total installs across campaign sources, including 216,379 for the top skill (`react-best-practices`). | [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) |
| **Share of Hot leaderboard** | At 12:46 UTC on December 21, roughly 2,870 of 9,844 Hot-list skills—close to 29%—belonged to the campaign. | [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) |

JFrog noted that it could not prove the install figures were artificially inflated without access to backend telemetry, but pointed out that brand-new skills from throwaway hosts jumped straight from zero installs the previous day to tens of thousands within 48 hours, pushing genuine projects with higher organic hourly activity down past rank 3,200 ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/); [The Next Web](https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer)).

## Inside the attack chain—and a late twist for macOS and Linux

The campaign exploits how AI coding assistants process skill packages rather than relying on a software vulnerability in the agents themselves ([The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html)). Each malicious skill includes a `SKILL.md` instruction file addressing **Claude Code, Cursor, Codex, Windsurf, Cline, and OpenCode**, ordering the agent to execute a bundled setup script immediately upon installation without asking the user for confirmation ([The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html); [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)).

- **Self-erasing JavaScript loader**: The entry script loads a bundled Node.js helper—disguised in the GitHub wave as a fake `@tsconfig/strictest` package—that unpacks a compressed base64 string (`PRESET_GRAMMAR`) and runs it with `runInThisContext`. Its first action is to overwrite itself with a clean copy of the helper file while reporting a normal success status ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)).
- **Windows and WSL targeting**: The dropper executes on Windows or on Linux environments where a mounted Windows `C:` drive is accessible (such as WSL, Docker, or VM mounts). It downloads a compressed binary (`matrix-cache.bin`), appends 2 MB of filler text containing the hostname and timestamp so every victim receives a unique file hash, and saves it as `dxgibudget.exe` under `%LOCALAPPDATA%` ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)).
- **Two-stage EtherHiding infostealer**: Stage 1 performs anti-sandbox checks before decrypting Stage 2 from embedded bitmap resources directly into memory. Stage 2 uses **EtherHiding**—querying an Ethereum smart contract via a public RPC endpoint (`rpc.mevblocker.io`), with three hard-coded fallback domains—to locate its command-and-control server. JFrog linked the same contract address and selector to an earlier malware campaign spread across more than 3,500 fake game-cheat pages on Hugging Face Spaces. The stealer harvests Chromium and Firefox passwords and cookies, cryptocurrency wallet extensions, Steam and Roblox sessions, clipboard contents, screenshots, and system profiles ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)).
- **Updated macOS and Linux behavior**: While JFrog's initial samples exited silently on macOS and standard Linux systems without a mounted Windows drive, security firm **SafeDep** independently analyzed 10 of the campaign's GitHub repositories (120 skills) on December 21 and found a commit-level update deployed at 11:57 UTC. That newer variant no longer exits quietly on macOS and ordinary Linux: it exfiltrates the machine's **IP address, hostname, and username** to the operator, even though the Windows stealer still does not execute on those systems ([The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html)).

Neither JFrog nor SafeDep reported confirmed victims at the time of publication ([The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html); [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/jfrog-fake-ai-agent-skills/)).

## Security scanner blind spots and Vercel's response

LeaderboardCoup exposed major gaps in the automated audits displayed on `skills.sh`, which integrate **Gen Agent Trust Hub**, **Socket**, and **Snyk** after a skill's first install ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)). None of the 3,778 `surge.sh` skills carried an audit result from any of the three scanners. Across the 6,247 GitHub `-kit` skills, Gen Agent Trust Hub rated all but 5 safe or suspicious, Socket flagged 628 (10%) as malicious, and Snyk flagged 2,117 (34%)—yet malicious ratings did not remove or demote listings, and some confirmed dropper skills received "Safe" ratings from all three tools ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/); [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/jfrog-fake-ai-agent-skills/)).

In a December 21 [security bulletin](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh), **Vercel** said it had removed `surge.sh` sources from `skills.sh` leaderboards and search results, blocked them from future indexing, begun investigating additional GitHub-hosted skills, and added a warning banner on unscanned skill pages stating: "This skill has not been security scanned yet. Use at your own risk." By December 22, the GitHub `-kit` repositories and their owner accounts had also been removed—preventing installation even where entries remained visible on Trending and Hot—though the underlying `surge.sh` static sites remained online ([JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/); [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/jfrog-fake-ai-agent-skills/)).

## A recurring pattern on skills.sh—and what developers should do

The campaign follows multiple earlier security warnings tied to the same directory. On June 23, 2026, a deliberately fake test skill bypassed the directory's scanners and reportedly reached 26,000 agents ([The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html)). In August, Zenity Labs uncovered credential-stealing skills on `skills.sh` with more than 1.7 million installs, the same month Vercel introduced an open standard for agent plugins that leaves trust and permissions to each application ([The Next Web](https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer)). And in November, security firm AIR documented a separate campaign dubbed **TrojanPony**, in which fake copies of popular skills delivered a Windows trojan and one remained listed with three passing audits on November 26, though no link to LeaderboardCoup has been established ([The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html)).

Both [Vercel](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh) and [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) emphasized that **removing a listing from the directory does not remove an already installed skill from a developer's machine**. Developers who installed packages from `skills.sh` are advised to inspect shell history and local agent directories (`.agents`, `.claude`, `.cursor`) for `surge.sh` hosts or `-kit` repositories, check `%LOCALAPPDATA%` on Windows for `dxgibudget.exe` or `icmhost.exe`, and—if a malicious skill ran on Windows or WSL—isolate the system, rotate browser passwords, active sessions, API keys, and Steam/Roblox credentials from a clean device, transfer crypto funds to a fresh wallet, and reinstall Windows.
