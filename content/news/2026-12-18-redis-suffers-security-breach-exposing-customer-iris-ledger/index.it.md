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
  "description": "Un attacco ai sistemi di test e ai token GitHub di Redis ha sottratto 8,4 MB di backup da 26 database entry-level; l'audit finale esclude manomissioni software e sposta le firme su AWS KMS.",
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
  "summary": "Un attacco ai sistemi di test e ai token GitHub di Redis ha sottratto 8,4 MB di backup da 26 database entry-level; l'audit finale esclude manomissioni software e sposta le firme su AWS KMS.",
  "tags_list": [
    "redis",
    "data-breach",
    "supply-chain",
    "github-actions",
    "ci-cd",
    "backup",
    "aws-kms",
    "linux"
  ],
  "title": "Violazione Redis: esposti i backup di 26 database e ruotate le chiavi di firma pacchetti",
  "topic_id": "2026-12-18-redis-suffers-security-breach-exposing-customer"
}

Redis ha reso nota una violazione della propria infrastruttura di sviluppo e build nella quale un attaccante ha sottratto 8,4 MB di backup da 26 database entry-level di clienti e ha iniettato workflow GitHub Actions per il furto di credenziali in repository interni e pubblici, prima che la verifica finale confermasse l'assenza di manomissioni sul software ufficiale.

Secondo il [bollettino ufficiale di Redis](https://redis.io/blog/security-incident-redis-development-systems-122026/), pubblicato il 16 dicembre 2026 e aggiornato il 17 dicembre alle 23:26 UTC, i backup sottratti riguardavano un ristretto gruppo di database di fascia base acquistati tramite servizi di terze parti e custoditi in storage gestito da Redis. L'azienda ha precisato che l'esposizione non ha coinvolto nessun altro livello di servizio né i database di produzione su Redis Cloud, e che tutti i proprietari dei 26 database interessati sono stati contattati direttamente, come riportato anche da [BleepingComputer](https://www.bleepingcomputer.com/news/security/redis-suffers-security-breach-exposing-customer-database-backups/) e [CSO Online](https://www.csoonline.com/article/4262596/redis-breach-exposes-customer-backups-and-ci-cd-secrets-across-github-repos.html).

## Dal servizio di gestione dei test fino a GitHub Actions

Redis fa risalire l'intrusione al 13 dicembre 2026, quando l'attaccante ha ottenuto accesso non autorizzato a un servizio interno usato per gestire i risultati dei test software, sfruttando poi una chiave di accesso compromessa per leggere credenziali archiviate. Il 14 dicembre l'intruso ha utilizzato token GitHub compromessi per aggiungere workflow malevoli nei repository interni—dove i job sono stati eseguiti esponendo un numero limitato di credenziali nei log e in file—e in nove repository pubblici, tra cui progetti legati a Redis Search, RedisJSON e Redis Time Series.

Le ricostruzioni indipendenti di Aikido Security e StepSecurity, riferite da [The Hacker News](https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html), [BleepingComputer](https://www.bleepingcomputer.com/news/security/redis-suffers-security-breach-exposing-customer-database-backups/) e [CSO Online](https://www.csoonline.com/article/4262596/redis-breach-exposes-customer-backups-and-ci-cd-secrets-across-github-repos.html), aggiungono dettagli emersi dai registri pubblici di GitHub:

- **Due account di ingegneri compromessi**: un account ha inviato 27 commit—una prima sonda innocua e 26 workflow per l'estrazione di segreti—su nove repository in circa 15 minuti, tra le 18:45 e le 19:00 UTC del 14 dicembre, rimuovendo poi i branch e quattro esecuzioni di workflow.
- **Raccolta dei segreti**: i workflow usavano l'espressione GitHub `toJSON(secrets)`, codificando in esadecimale l'output per aggirare il mascheramento automatico dei log di GitHub o scrivendolo su branch temporanei. Aikido Security ha indicato tra i segreti potenzialmente raggiungibili chiavi AWS, chiavi private di GitHub App, un token di pubblicazione per `jsonpath_rs` e token per OpenAI e Claude Code.
- **Il percorso della chiave di firma via `memtier_benchmark`**: StepSecurity ha ricondotto il rischio più delicato a `memtier_benchmark`, il cui rilascio dell'8 dicembre eseguiva un job di firma in un ambiente GitHub Actions chiamato `Build` privo di restrizioni su branch o approvazioni e dotato della chiave privata APT per gli indici di `packages.redis.io`, ambiente richiesto da entrambi i workflow malevoli in quel repository.

Redis ha revocato i token GitHub compromessi il 14 dicembre, confermato entro il 15 dicembre la disattivazione di GitHub Actions su 208 repository nell'inventario dell'incidente e sostituito tre chiavi GitHub App di rilascio per Redis JSON, Redis Time Series e Redis Bloom.

## Verifica dei rilasci completata: nessuna manomissione del software

Mentre in un primo momento le società di sicurezza avevano invitato a sospendere gli aggiornamenti automatici e fissare versioni precedenti al 14 dicembre, nell'[aggiornamento del 17 dicembre (23:26 UTC)](https://redis.io/blog/security-incident-redis-development-systems-122026/) Redis ha annunciato la conclusione dell'audit sui rilasci, confermando che l'attaccante non ha modificato, sostituito né pubblicato alcun software Redis.

| Componente / Artefatto | Esito verifica (al 17 dicembre 2026, 23:26 UTC) | Azione richiesta agli utenti |
| --- | --- | --- |
| Backup database clienti | 8,4 MB sottratti da 26 DB entry-level via terze parti | Proprietari già contattati direttamente da Redis |
| Redis Open Source (`packages.redis.io`) | Nessuna modifica a codice o pacchetti; chiavi APT/RPM ruotate su AWS KMS | Sostituire la vecchia chiave di firma prima del prossimo update |
| Storage Redis Software (Enterprise) | Lettura di pochi artefatti esistenti; nessuna scrittura o cancellazione | Nessun rollback o reinstallazione necessaria |
| Redis Cloud | Nessun rilascio durante l'incidente; nessun accesso ai sistemi dei DB | Nessuna |
| Moduli pubblici (Search, JSON, Time Series) | Workflow malevoli bloccati da GitHub in attesa di approvazione, mai eseguiti | Nessuna |
| Immagini Docker Hub (`redis`, `redislabs`) | Log verificati; nessuna attività dell'attaccante | Nessuna |
| Provider Terraform Redis Cloud `v2.21.0` | Tutti i 13 archivi ricompilati dal sorgente identici byte per byte | Nessuna |
| Registry (`crates.io`, PyPI, npm, Maven) | Nessuna nuova versione pubblicata; token `jsonpath_rs` revocato il 16 dic | Nessuna |

In particolare, Redis ha chiarito che i workflow inseriti nei repository pubblici di Redis Search, RedisJSON e Redis Time Series non sono mai stati eseguiti perché GitHub li ha trattenuti per approvazione e nessuno li ha approvati. Per il provider Terraform di Redis Cloud `v2.21.0`—pubblicato proprio il 14 dicembre—Redis ha esaminato ogni commit dalla `2.20.0`, verificato firme e registri Terraform e OpenTofu e ricompilato da sorgente tutti i 13 binari multipiattaforma, riscontrando corrispondenza identica byte per byte.

## Rotazione delle chiavi, rilasci in pausa e contesto CI/CD

Pur precisando che non occorre eseguire rollback, pinning o reinstallazioni, Redis indica un'unica operazione necessaria: chi installa o aggiorna Redis Open Source da `packages.redis.io` deve rimuovere la vecchia chiave di firma e configurare le nuove chiavi. Come riferiscono [Redis](https://redis.io/blog/security-incident-redis-development-systems-122026/) e [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/redis-signing-key-build-systems/), l'azienda ha separato la vecchia chiave in chiavi distinte per APT e RPM, rifirmato i repository e spostato la generazione delle firme in AWS Key Management Service (AWS KMS) per mantenere le chiavi private fuori da GitHub Actions. I nuovi rilasci restano in pausa fino al ripristino delle pipeline con credenziali rinnovate.

L'episodio si colloca in una serie più ampia di attacchi alle pipeline CI/CD nel dicembre 2026: sia [The Hacker News](https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html) sia [CSO Online](https://www.csoonline.com/article/4262596/redis-breach-exposes-customer-backups-and-ci-cd-secrets-across-github-repos.html) ricordano l'attacco del 5 dicembre a HashiCorp—in cui due account di automazione hanno inviato workflow per il furto di segreti su 12 repository—mentre StepSecurity e The Hacker News hanno rilevato un template quasi identico in un attacco contro Beancount.io (`bex`), senza tuttavia elementi sufficienti per attribuire gli episodi allo stesso attore.
