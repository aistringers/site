{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "wren-stubbs"
  ],
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-30T10:12:25+00:00",
  "description": "Ikotas Labs dice che un difetto del kernel Linux nella gestione dei frammenti IPv6 permette di raggiungere una porta che il firewall del server blocca. Red Hat parla di instabilità o di negazione del servizio. Esistono correzioni upstream.",
  "images": [],
  "model": "anthropic claude-haiku-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "Ikotas Labs",
      "title": "Ikotas Labs Discovers BunkerBuster, an IPv6 Firewall Bypass in the Linux Kernel",
      "url": "https://ikotaslabs.com/en/news/2026-12-28"
    },
    {
      "publisher": "Linux kernel CVE team (linux-cve-announce mailing list)",
      "title": "CVE-2026-157642: netfilter: nf_conntrack_reasm: do not set transport header to fragment header",
      "url": "https://lore.kernel.org/all/2026122204-CVE-2026-157642-a4aa@gregkh/"
    },
    {
      "publisher": "Red Hat",
      "title": "CVE-2026-157642 - Red Hat Customer Portal",
      "url": "https://access.redhat.com/security/cve/cve-2026-157642"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Ikotas Labs dice che un difetto del kernel Linux nella gestione dei frammenti IPv6 permette di raggiungere una porta che il firewall del server blocca. Red Hat parla di instabilità o di negazione del servizio. Esistono correzioni upstream.",
  "tags_list": [
    "linux",
    "kernel",
    "ipv6",
    "firewall",
    "vulnerabilità"
  ],
  "title": "BunkerBuster: un difetto IPv6 del kernel Linux potrebbe far raggiungere servizi bloccati dal firewall",
  "topic_id": "2026-12-30-bunkerbuster-linux-kernel-flaw-lets-attackers"
}

Il 28 dicembre 2026 [Ikotas Labs](https://ikotaslabs.com/en/news/2026-12-28) ha pubblicato i dettagli di un difetto del kernel Linux che chiama BunkerBuster, censito come CVE-2026-157642. La società lo ha trovato nello stack IPv6 del kernel e sostiene che un attaccante remoto possa raggiungere un servizio che il firewall del server blocca.

Il difetto riguarda il modo in cui il kernel ricompone i pacchetti IPv6 frammentati che contengono header di estensione (campi aggiuntivi dell'intestazione, messi prima di quello principale). Secondo Ikotas, il kernel può registrare la posizione sbagliata dell'header di trasporto, cioè la parte del pacchetto che contiene la porta di destinazione. Il firewall confronta quindi il pacchetto con una regola che consente il traffico, mentre lo stack TCP (la parte del kernel che gestisce le connessioni TCP) legge dallo stesso pacchetto la porta di destinazione reale.

Ikotas dice di averlo riprodotto su Ubuntu e Arch Linux. Nella dimostrazione un client esterno ha raggiunto una porta SSH che le regole del server bloccavano in modo esplicito: OpenSSH ha restituito il suo banner di versione mentre la regola di blocco era ancora attiva. Restava in vigore l'autenticazione con password del servizio, e la società l'ha usata per eseguire un comando sul server.

Il registro del kernel descrive lo stesso percorso di codice senza parlare di firewall. Dice che `nf_ct_frag6_reasm()` riportava l'header di trasporto sull'header di frammentazione quando prima c'era un header di estensione IPv6.

La scheda CVE di [Red Hat](https://access.redhat.com/security/cve/cve-2026-157642) descrive l'impatto in modo diverso: instabilità o negazione del servizio (denial of service), senza alcun aggiramento del firewall. Il suo punteggio CVSS v3.1 preliminare è 7.6.

Secondo Ikotas e il registro del kernel, le versioni upstream corrette sono 6.6.166, 6.12.123, 6.18.69, 7.3.10 e 7.4. Il registro indica che il difetto risale al kernel 3.13. Le distribuzioni possono riportare la correzione su versioni precedenti, quindi l'aggiornamento da installare dipende dall'avviso della propria distribuzione.

L'unico rimedio provvisorio indicato da Red Hat è disattivare l'IPv6 dove non serve, con l'avvertenza che così si interrompono le applicazioni e i servizi che ne dipendono.

Restano incognite: le fonti non dicono quanti server usino un kernel vulnerabile, né se l'aggiramento funzioni su tutte le distribuzioni. Ikotas ne ha provate due. Le fonti, inoltre, non concordano sull'impatto.
