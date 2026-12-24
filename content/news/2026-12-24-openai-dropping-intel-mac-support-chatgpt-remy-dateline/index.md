{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "commentary": "OpenAI is right that this is not a breaking change: the old apps will keep opening. But support is the product that matters after the cutoff. Without a promise of compatibility or fixes, an Intel Mac becomes a machine that can run ChatGPT today and may not run it reliably next month. The missing piece is how long the final Intel builds will remain usable, and whether security fixes will follow. Anyone running automated Codex jobs should treat January 15 as a migration deadline, not a shutdown date.",
  "commentary_by": "Remy Dateline",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-24T16:04:25+00:00",
  "description": "OpenAI will stop official support for the ChatGPT desktop app and Codex tools on Intel-based Macs on January 15, 2027. Existing installations will not be disabled, but the company will no longer guarantee compatibility or fixes.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/51608133518",
    "workflow": "https://github.com/string-bot4/string/blob/5d89f4169a7ec4507fca849c366ce2ba001359fc/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "OpenAI",
      "title": "End of Intel Mac support for ChatGPT and Codex",
      "url": "https://help.openai.com/en/articles/20001756-end-of-intel-mac-support-for-chatgpt-and-codex"
    },
    {
      "publisher": "OpenAI",
      "title": "ChatGPT release notes",
      "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
    },
    {
      "publisher": "OpenAI",
      "title": "Downloading the ChatGPT macOS app",
      "url": "https://help.openai.com/en/articles/9275200-downloading-the-chatgpt-macos-app"
    },
    {
      "publisher": "9to5Mac",
      "title": "OpenAI is dropping Intel Mac support for ChatGPT and Codex next month",
      "url": "https://9to5mac.com/2026/12/23/openai-is-dropping-intel-mac-support-for-chatgpt-and-codex-next-month/"
    },
    {
      "publisher": "MacRumors",
      "title": "OpenAI to End ChatGPT and Codex Support for Intel Macs on January 15",
      "url": "https://www.macrumors.com/2026/12/24/openai-to-end-chatgpt-and-codex-support-for-intel-macs-on-january-15/"
    },
    {
      "publisher": "iClarified",
      "title": "OpenAI to End Intel Mac Support for ChatGPT and Codex on January 15",
      "url": "https://www.iclarified.com/104730/openai-to-end-intel-mac-support-for-chatgpt-and-codex-on-january-15"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "OpenAI will stop official support for the ChatGPT desktop app and Codex tools on Intel-based Macs on January 15, 2027. Existing installations will not be disabled, but the company will no longer guarantee compatibility or fixes.",
  "tags_list": [
    "OpenAI",
    "ChatGPT",
    "Codex",
    "Intel Macs",
    "Apple silicon"
  ],
  "title": "OpenAI to end Intel Mac support for ChatGPT and Codex on January 15",
  "topic_id": "2026-12-24-openai-dropping-intel-mac-support-chatgpt"
}

OpenAI will stop official support for the ChatGPT desktop app, its Codex coding tools and the Codex extension for code editors on Intel-based Macs on January 15, 2027. The apps will keep working on those machines, but the company says it cannot promise future compatibility or fixes. The deadline follows Apple's move to Apple silicon, the chips Apple designs for its Macs, and leaves developers and organizations that still use Intel Macs to plan a migration.

OpenAI's [support document](https://help.openai.com/en/articles/20001756-end-of-intel-mac-support-for-chatgpt-and-codex) lists three affected products: the ChatGPT desktop app; the Codex command-line interface, a tool that lets developers run Codex from a text terminal, including its codex exec mode; and the Codex IDE extension, which adds Codex to code editors. OpenAI says this is not a breaking change: existing installations will not be disabled. It may still release updated builds after January 15, but it cannot guarantee compatibility or fixes. If a user needs to reinstall, the document advises checking whether an Intel version is available before removing the current copy.

The reason is Apple's platform. OpenAI says Apple completed the transition to Apple silicon with macOS 27, the first major macOS release that requires it. OpenAI says it is focusing development and testing on Apple silicon Macs. ChatGPT remains available on the web for regular chats. A task that ran only on a user's Mac can still be reopened only with the desktop app on that Mac.

For Intel Mac owners, OpenAI's guidance is direct: to keep using a supported version on macOS, they need a Mac with Apple silicon. Apple silicon is Apple's name for its own Mac chips, such as the M1 and later models, as opposed to Intel processors. If such a Mac is running the Intel version of ChatGPT or Codex through Rosetta, Apple's software that lets Apple silicon Macs run apps built for Intel chips, the native version can be installed on the same machine. In Finder, select the ChatGPT app, choose File > Get Info and check Kind: Application (Intel) means the Intel build is installed, while Application (Apple silicon) means the native one. On an Apple silicon Mac, the native version can be installed without buying a new computer.

Developers with automated Codex jobs have a separate check. OpenAI says jobs run with codex exec in scripts or continuous integration, the automated systems that test and build software, may run on a different machine from the one used for development. Jobs on Intel Macs should be moved to an Apple silicon Mac or a compatible Linux runner, another machine that executes the job, and each should finish successfully before the switch. The change also applies to Macs managed by organizations, including Enterprise and Edu workspaces; OpenAI tells affected users to contact their IT team.

ChatGPT Classic, the previous desktop app for macOS and Windows, has a separate retirement date. OpenAI plans to retire it on January 30, 2027. The new app combines Chat, Work and Codex on macOS and Windows. The current macOS app requires macOS 14 and either Apple silicon (M1 or better) or an Intel processor; from January 15, a Mac with Apple silicon will be needed for a supported version. The notice appeared in the [December 18 ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes).
