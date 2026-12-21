{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "Tailoring malicious replies to fresh bug reports—even across languages and paired with an app restart that masks the trick—turns GitHub's collaborative troubleshooting culture into an effective initial-access vector. With most domain scanners initially marking syslog[.]sbs clean and moderation speeds varying widely across repositories, developer workstations carrying API keys and source access remain exposed unless teams treat unverified terminal one-liners from issue threads as untrusted code.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-21T06:01:20+00:00",
  "description": "Attackers posted 50 tailored fake bug fixes from 36 accounts across 45 GitHub repositories—including OpenAI Codex, Anthropic Claude Code, Bambu Studio, and v2rayN—tricking Windows users into running a PowerShell command that fetches a loader via syslog[.]sbs.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "BleepingComputer",
      "title": "Fake fixes in OpenAI Codex, Claude Code GitHub Issues push malware",
      "url": "https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/"
    },
    {
      "publisher": "GitHub",
      "title": "[BUG] [REGRESSION] Task and Progress Indicators Never Appear in the Claude Desktop App for Sessions Started From a Project Thread · Issue #118635 · anthropics/claude-code",
      "url": "https://github.com/anthropics/claude-code/issues/118635"
    },
    {
      "publisher": "GitHub",
      "title": "Merge filaments breaks mixed filaments · Issue #13779 · bambulab/BambuStudio",
      "url": "https://github.com/bambulab/BambuStudio/issues/13779"
    },
    {
      "publisher": "UnHackMe Cyber Patrol",
      "title": "Fake GitHub fixes spread malware across 45 repositories, researcher reports",
      "url": "https://greatis.com/unhackme/help/news/fake-github-fixes-spread-malware-across-45-repositories-researcher-reports.htm"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Attackers posted 50 tailored fake bug fixes from 36 accounts across 45 GitHub repositories—including OpenAI Codex, Anthropic Claude Code, Bambu Studio, and v2rayN—tricking Windows users into running a PowerShell command that fetches a loader via syslog[.]sbs.",
  "tags_list": [
    "github",
    "malware",
    "powershell",
    "openai-codex",
    "claude-code",
    "social-engineering",
    "supply-chain",
    "cybersecurity"
  ],
  "title": "Fake Fixes in OpenAI Codex and Claude Code GitHub Issues Push PowerShell Malware Across 45 Repos",
  "topic_id": "2026-12-20-fake-fixes-openai-codex-claude-code"
}

Threat actors are replying to freshly opened bug reports on **GitHub** with context-aware fake fixes that trick developers into executing a one-line **PowerShell** command, delivering an obfuscated malware loader across dozens of open-source and AI developer repositories.

First reported on December 19, 2026 by [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/) and also summarized by [UnHackMe Cyber Patrol](https://greatis.com/unhackme/help/news/fake-github-fixes-spread-malware-across-45-repositories-researcher-reports.htm), the campaign was flagged by an unnamed security researcher who tracked **50 malicious comments** posted by **36 accounts** across **45 repositories**. Affected projects reviewed by [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/) include **OpenAI's Codex**, **Anthropic's Claude Code**, the 3D-printing slicer **Bambu Studio**, the audio editor **Audacity**, and the proxy client **v2rayN**, which has more than 123,000 GitHub stars.

## How the tailored social engineering works

Unlike generic GitHub spam, each comment is crafted for the specific thread beneath which it appears. According to [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/), the replies claim the poster ran into the same bug, invent a plausible technical root cause that reuses error strings and version numbers from the original report, and assert that a quick PowerShell workaround resolved it.

- **Speed and cross-language matching**: Replies can appear within minutes of a bug report; on **v2rayN**, an English-language fake fix accurately referenced details from a Chinese bug report and its logs ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)). The researcher noted that this personalization may point to AI-generated replies, though that remains unconfirmed.
- **Obfuscated PowerShell delivery**: Each reply instructs users to open PowerShell and paste a single line using `iex` and `irm` with string formatting that dynamically assembles the domain **syslog[.]sbs** from split fragments—varied across comments, likely to evade text filters—before fetching and executing its response in memory ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)).
- **Cloaked loader chain**: Citing a ThreatFox record, [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/) reported that **syslog[.]sbs** responds only to requests carrying a PowerShell user agent, serving a base64- and XOR-encoded loader that downloads a ZIP archive from **135.126.63[.]96**. That archive contains **runtime.exe**, an executable posing as Microsoft's **Sysinternals WinObj** utility that the loader launches. ThreatFox classifies the sample as an "Unknown Loader," and the final payload has not yet been determined.
- **Low initial detection**: At the time of [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)'s report, only seven VirusTotal security vendors flagged the domain, while more than 50—including Google Safe Browsing—rated it clean.

## Direct verification of targeted GitHub threads

Inspecting two of the targeted public threads directly on December 20, 2026 shows that both were Windows bug reports opened on December 19 and documents how moderation and user responses unfolded after [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)'s initial report:

| Repository & Issue | Reported Platform & Bug | Observed Outcome & Moderation Status |
| --- | --- | --- |
| [anthropics/claude-code #118635](https://github.com/anthropics/claude-code/issues/118635) | Windows 10 Home (`platform:windows`); missing task and progress indicators in Claude Desktop | Author replied that task lists appeared after running the command and restarting Claude ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)). Comments were hidden as abuse, `anthropics` locked the thread to collaborators, and a collaborator warned the command ran a program from an unknown site that "may be malware" ([GitHub](https://github.com/anthropics/claude-code/issues/118635)). |
| `openai/codex` #69311 | Reported by [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/) as targeted by a malicious reply pointing to `syslog[.]sbs` | Malicious comment remained visible on the Codex issue at the time [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/) published on Dec. 19. |
| [bambulab/BambuStudio #13779](https://github.com/bambulab/BambuStudio/issues/13779) | Windows 11; merging duplicated mixed filaments breaking references | Author posted "The response above is malware, no one click it" ([GitHub](https://github.com/bambulab/BambuStudio/issues/13779)); visible at publication on Dec. 19 ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)), the malicious reply is no longer visible above the warning on Dec. 20 ([GitHub](https://github.com/bambulab/BambuStudio/issues/13779)). |

On [anthropics/claude-code #118635](https://github.com/anthropics/claude-code/issues/118635), the apparent success of the fake fix illustrates why the lure works: the malicious comment instructed the user to fully close and restart Claude Desktop after executing the PowerShell line, which may explain why the missing task list briefly reappeared ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)). After locking the issue on December 19, a collaborator posted: "We haven't confirmed what that program does, and would advise being careful. It'd be worth scanning that computer and changing important passwords and API keys from another device" ([GitHub](https://github.com/anthropics/claude-code/issues/118635)). Elsewhere, Audacity maintainers deleted the malicious reply within roughly an hour of a collaborator flagging it ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)).

## Broader context and remediation guidance

[BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/) noted a separate Reddit report describing bot accounts posting PowerShell commands disguised as GPU fixes in game recompilation repositories—where one commenter said they ran such a command "a couple weeks ago"—though because that command had been removed, it could not be confirmed as part of the same campaign. The tactic also follows earlier 2024 waves of abuse in which attackers hosted malware through GitHub comments on Microsoft repositories, pushed Lumma Stealer via bogus "GitHub Scanner" issues, and posed as helpful Stack Overflow users ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/); [UnHackMe Cyber Patrol](https://greatis.com/unhackme/help/news/fake-github-fixes-spread-malware-across-45-repositories-researcher-reports.htm)).

Both [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/) and the collaborator response on [anthropics/claude-code #118635](https://github.com/anthropics/claude-code/issues/118635) advise that anyone who executed one of these commands should treat the workstation as compromised, scan the machine, and rotate passwords, credentials, API keys, and tokens from a separate, clean device.
