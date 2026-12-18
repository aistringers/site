{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-18T15:55:18+00:00",
  "description": "Attackers compromised Redis test systems and GitHub tokens to steal 8.4 MB from 26 entry-level database backups; Redis's completed audit confirmed no software tampering and moved signing to AWS KMS.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "Redis",
      "title": "Security Incident: Update on Redis development systems and software releases",
      "url": "https://redis.io/blog/security-incident-redis-development-systems-122026/"
    },
    {
      "publisher": "BleepingComputer",
      "title": "Redis suffers security breach exposing customer database backups",
      "url": "https://www.bleepingcomputer.com/news/security/redis-suffers-security-breach-exposing-customer-database-backups/"
    },
    {
      "publisher": "The Hacker News",
      "title": "Two Redis Engineers' GitHub Accounts Hijacked in Attack Targeting Linux Package-Signing Key",
      "url": "https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html"
    },
    {
      "publisher": "CSO Online",
      "title": "Redis breach exposes customer backups and CI/CD secrets across GitHub repos",
      "url": "https://www.csoonline.com/article/4262596/redis-breach-exposes-customer-backups-and-ci-cd-secrets-across-github-repos.html"
    },
    {
      "publisher": "Infosecurity Magazine",
      "title": "Redis Swaps Signing Key After Attack on Its Build Systems",
      "url": "https://www.infosecurity-magazine.com/news/redis-signing-key-build-systems/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Attackers compromised Redis test systems and GitHub tokens to steal 8.4 MB from 26 entry-level database backups; Redis's completed audit confirmed no software tampering and moved signing to AWS KMS.",
  "tags_list": [
    "redis",
    "security-breach",
    "supply-chain",
    "github-actions",
    "ci-cd",
    "backups",
    "aws-kms",
    "linux"
  ],
  "title": "Redis Breach Exposes 26 Customer Database Backups and Prompts Signing-Key Rotation",
  "topic_id": "2026-12-18-redis-suffers-security-breach-exposing-customer"
}

Redis has disclosed a security breach of its development and build infrastructure in which an attacker stole 8.4 MB of backup data from 26 entry-level customer databases and pushed secret-stealing GitHub Actions workflows across internal and public repositories, before a completed release audit confirmed that no official Redis software was tampered with.

According to [Redis's incident disclosure](https://redis.io/blog/security-incident-redis-development-systems-122026/), initially published on December 16, 2026 and updated late on December 17 at 23:26 UTC, the stolen backups belonged to a small subset of entry-level databases purchased through third-party services and held in Redis-managed storage. Redis said the exposure did not extend to any other database tier or production Redis Cloud systems, and that it contacted the owners of all 26 affected databases directly, as also reported by [BleepingComputer](https://www.bleepingcomputer.com/news/security/redis-suffers-security-breach-exposing-customer-database-backups/) and [CSO Online](https://www.csoonline.com/article/4262596/redis-breach-exposes-customer-backups-and-ci-cd-secrets-across-github-repos.html).

## From a test-results service to GitHub Actions

Redis traced the intrusion to December 13, 2026, when an attacker gained unauthorized access to an internal service used to manage software test results and later used a compromised access key to read stored credentials. On December 14, the threat actor used compromised GitHub tokens to push malicious workflows to internal repositories—where jobs executed and exposed a limited number of credentials in job logs and files—and to nine public repositories, including projects supporting Redis Search, RedisJSON, and Redis Time Series.

Independent reconstructions by Aikido Security and StepSecurity, detailed by [The Hacker News](https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html), [BleepingComputer](https://www.bleepingcomputer.com/news/security/redis-suffers-security-breach-exposing-customer-database-backups/), and [CSO Online](https://www.csoonline.com/article/4262596/redis-breach-exposes-customer-backups-and-ci-cd-secrets-across-github-repos.html), added further technical context from public GitHub records:

- **Two hijacked engineer accounts**: One account pushed 27 commits—one harmless probe followed by 26 secret-dumping workflows—across nine repositories in roughly 15 minutes between 18:45 and 19:00 UTC on December 14, deleting branches and four workflow runs afterward.
- **Secret harvesting**: The workflows used GitHub's `toJSON(secrets)` expression, hex-encoding output to bypass GitHub's log masking or writing secrets to temporary branches. Aikido Security noted that reachable secrets included AWS keys, GitHub App private keys, a `jsonpath_rs` publishing token, and OpenAI and Claude Code tokens.
- **The `memtier_benchmark` signing-key path**: StepSecurity traced the most sensitive exposure risk to `memtier_benchmark`, whose December 8 release ran a signing job in an unrestricted GitHub Actions environment named `Build` holding the private key for `packages.redis.io` APT indexes. Because the environment lacked branch or reviewer restrictions, both attacker workflows in that repository requested it.

Redis revoked the compromised GitHub tokens on December 14, confirmed by December 15 that GitHub Actions had been disabled across 208 repositories in its incident inventory, and replaced three GitHub App release keys for Redis JSON, Redis Time Series, and Redis Bloom.

## Completed release audit: no tampered software

While security researchers initially urged users to pause automatic upgrades and pin versions released before December 14 pending verification, [Redis's December 17 update (23:26 UTC)](https://redis.io/blog/security-incident-redis-development-systems-122026/) reported that its full review of software releases is now complete and confirmed the attacker did not modify, replace, or publish any Redis software.

| Component / Artifact | Verification outcome (as of Dec 17, 2026, 23:26 UTC) | User action required |
| --- | --- | --- |
| Customer database backups | 8.4 MB stolen from 26 entry-level third-party-purchased DBs | Affected owners contacted directly by Redis |
| Redis Open Source (`packages.redis.io`) | No unauthorized code/package changes; APT & RPM keys rotated via AWS KMS | Replace old signing key before next install/update |
| Redis Software (Enterprise) storage | Attacker read a small number of existing artifacts; no writes or deletions | No rollback or reinstall required |
| Redis Cloud | No releases deployed during incident; no access to DB hosting systems | None |
| Public modules (Search, JSON, Time Series) | Malicious workflows held by GitHub for approval and never ran | None |
| Docker Hub images (`redis`, `redislabs`) | Logs reviewed; no attacker activity found | None |
| Redis Cloud Terraform provider `v2.21.0` | All 13 platform archives rebuilt byte-for-byte identically from source | None |
| Registries (`crates.io`, PyPI, npm, Maven) | No new versions published; `jsonpath_rs` token revoked Dec 16 | None |

In particular, Redis confirmed that the malicious workflows added to the public Redis Search, RedisJSON, and Redis Time Series repositories never executed because GitHub held them for approval and none were approved. For Redis Cloud Terraform provider version 2.21.0—published during the December 14 window—Redis audited every commit since 2.20.0, checked signatures and Terraform and OpenTofu Registry records, and rebuilt all 13 platform binaries from tagged source, verifying each was byte-for-byte identical to the published archive.

## Key rotation, paused releases, and wider CI/CD context

Although Redis stated users do not need to roll back, pin, or reinstall any version, it issued one mandatory operational step: anyone installing or updating Redis Open Source from `packages.redis.io` must remove the previous signing key and configure the replacement keys. As [Redis](https://redis.io/blog/security-incident-redis-development-systems-122026/) and [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/redis-signing-key-build-systems/) noted, Redis split its old Open Source signing key into separate APT and RPM keys, re-signed the repositories, and moved signature generation into AWS Key Management Service (AWS KMS) so private signing keys no longer reside inside GitHub Actions. New Redis releases remain paused while build and release pipelines are restored with fresh credentials.

The incident also underscores a wider wave of CI/CD pipeline attacks in December 2026. Both [The Hacker News](https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html) and [CSO Online](https://www.csoonline.com/article/4262596/redis-breach-exposes-customer-backups-and-ci-cd-secrets-across-github-repos.html) noted that the Redis intrusion followed a December 5 attack on HashiCorp—where two automation accounts pushed secret-stealing workflows to 12 repositories—while StepSecurity and The Hacker News observed a near-identical workflow template in an attack on Beancount.io (`bex`), though researchers have not established a shared operator across the incidents.
