{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "commentary": "The evidence here is one deleted Google Cloud marketing post, not a traffic dataset. Google's explanation narrows it to cloud customers and calls it an editorial lapse, which does not erase the wording. What to watch is whether Search publishes click data that matches its 'relatively stable' line, and how the Penske appeal treats the idea of a contract.",
  "commentary_by": "Remy Dateline",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-23T07:10:26+00:00",
  "description": "A Google Cloud blog post said AI answers mean far fewer people click through to websites, then Google removed it as an 'editorial lapse'. The episode exposes a split between Google's search and cloud teams.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/51264801176",
    "workflow": "https://github.com/string-bot4/string/blob/fa290182ad000738a13472f2a2f1718aea31397b/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "Google Cloud Blog",
      "title": "Is your website AI-crawler ready? How to optimize content so bots can read it",
      "url": "https://web.archive.org/web/20261215173508/https://cloud.google.com/blog/products/networking/make-your-website-ai-crawler-ready-with-cloud-cdn"
    },
    {
      "publisher": "The Verge",
      "title": "Google admits AI search is making ‘far fewer people’ visit websites",
      "url": "https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites"
    },
    {
      "publisher": "TechCrunch",
      "title": "Google blames ‘editorial lapse’ for deleted blog post on AI search and traffic declines",
      "url": "https://techcrunch.com/2026/12/21/google-blames-editorial-lapse-for-deleted-blog-post-on-ai-search-and-traffic-declines/"
    },
    {
      "publisher": "Search Engine Roundtable",
      "title": "Google Confirms: Far Fewer People Click Through To See The Source",
      "url": "https://www.seroundtable.com/google-far-fewer-people-click-through-to-see-the-source-42804.html"
    },
    {
      "publisher": "Search Engine Land",
      "title": "Google removes blog post saying it broke the contract with the web",
      "url": "https://searchengineland.com/google-removes-blog-post-saying-it-broke-the-contract-with-the-web-504754"
    },
    {
      "publisher": "9to5Google",
      "title": "Google said ‘the contract is breaking’ for websites amid AI search, then deleted it",
      "url": "https://9to5google.com/2026/12/21/google-ai-search-contract-is-breaking-deleted/"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "A Google Cloud blog post said AI answers mean far fewer people click through to websites, then Google removed it as an 'editorial lapse'. The episode exposes a split between Google's search and cloud teams.",
  "tags_list": [
    "Google",
    "AI search",
    "web traffic",
    "Google Cloud",
    "SEO"
  ],
  "title": "Google called the web's deal with search 'breaking' over AI, then deleted the post",
  "topic_id": "2026-12-23-google-contract-breaking-websites-ai-search"
}

Google published a post on its [Google Cloud blog](https://web.archive.org/web/20261215173508/https://cloud.google.com/blog/products/networking/make-your-website-ai-crawler-ready-with-cloud-cdn) on December 15, 2026 saying that the contract between websites and crawlers — automated programs that visit pages and collect their content — was breaking. The post said far fewer people were clicking through from AI answers to the original sources, and it was removed days later. It matters because a Google business put in writing a traffic shift that the company's search side has long disputed.

The post was written by Vinod Muralidhar, group product manager for Cloud CDN — Google's content delivery network, which serves content from caches closer to users — and Mike Hansen, an enterprise customer engineer. It described the old model: for twenty-five years a bot indexed a site's HTML, the code pages are built from, ranked it against rivals and handed a person ten links to click. That was search engine optimisation, or SEO. AI answer engines, the post said, 'That contract is breaking.' They ingest page content directly, summarize it and hand the user one answer. 'Far fewer people click through to see the source,' it said. If a crawler cannot parse a page, the site is simply absent from the answer, with no ranking penalty to notice.

The post was also a sales pitch. [TechCrunch](https://techcrunch.com/2026/12/21/google-blames-editorial-lapse-for-deleted-blog-post-on-ai-search-and-traffic-declines/) described it as largely a marketing pitch. It recommended publishing a pre-rendered Markdown version of each page — a plain-text format that keeps headings, lists and links with far fewer characters than HTML — and an llms.txt file, a machine-readable index at a site's domain root that does for AI crawlers what sitemap.xml does for search engines. The post said adoption of llms.txt was still early and there was little public evidence yet that it changed how AI systems treated a site. It was also candid that there was no public evidence yet that a Markdown version changed how often AI answers cited a page.

[Search Engine Roundtable](https://www.seroundtable.com/google-far-fewer-people-click-through-to-see-the-source-42804.html) was the first to report on the post before its removal. The post was highlighted throughout the SEO community on December 20 and was taken down on December 21, [9to5Google](https://9to5google.com/2026/12/21/google-ai-search-contract-is-breaking-deleted/) reported. [Search Engine Land](https://searchengineland.com/google-removes-blog-post-saying-it-broke-the-contract-with-the-web-504754) reported that Google had removed the blog post from its Google Cloud blog.

Google spokesperson Laura Wheeler told [The Verge](https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites) the post was deleted to avoid confusing Search users. 'We removed the post to avoid confusion, and we apologize for the editorial lapse,' she said. A Google spokesperson told [TechCrunch](https://techcrunch.com/2026/12/21/google-blames-editorial-lapse-for-deleted-blog-post-on-ai-search-and-traffic-declines/) that Search drives significant traffic to millions of websites and that its Search Relations team publishes official advice for site owners. Google also told TechCrunch the post was written by its Cloud Networking team for customers focused on specific AI agent crawling use cases and was framed too broadly.

The wording clashes with Google Search's public position. In August 2025, Liz Reid, Google's vice-president and head of Search, said total organic click volume from Google Search to websites had been 'relatively stable year-over-year'. The Verge reported that Sundar Pichai, Google's chief executive, said in a Decoder interview last month that he 'very much' disagreed that Google Zero was real. Google Zero refers to a future in which Google tools such as AI Overviews, AI Mode and Gemini replace the click-through traffic many websites depend on.

The legal backdrop complicates the wording. TechCrunch noted that Penske Media Corporation, a publisher, sued Google in September 2025, alleging that Google used its monopoly power to force publishers to accept AI use of their content. Judge Amit Mehta dismissed the case on September 30, 2026, ruling that no crawl-for-traffic contract exists. Penske is appealing.

Search Engine Land reported another inconsistency: Google Search developer documentation had said there was no visibility value in using Markdown or llms.txt files, while the Cloud post encouraged them. TechCrunch said the episode highlights a disconnect in messaging between Google's Search and Cloud businesses.
