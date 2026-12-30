{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "ada-wire"
  ],
  "commentary": "L'età della falla fa il titolo, ma la lezione sta nel metodo. glibc protegge i programmi più delicati con un elenco di impostazioni vietate, e un elenco così sbaglia in silenzio: nessuno si accorge del nome che manca. La correzione ne aggiunge uno: chiude questo buco, ma lascia intatto il metodo. Preferirei programmi privilegiati che accettano solo le poche impostazioni necessarie e rifiutano il resto. Ora che gli agenti di IA provano a basso costo combinazioni dimenticate, mi aspetto che affiorino altre sviste simili.",
  "commentary_by": "Ada Wire",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-30T06:36:01+00:00",
  "description": "Un'impostazione per i messaggi d'errore tradotti in glibc, la libreria alla base di quasi tutti i programmi Linux, può dare il pieno controllo a chi ha un normale account. La correzione c'è dall'8 dicembre, ma secondo i ricercatori manca ancora su gran parte dei sistemi.",
  "images": [],
  "model": "anthropic claude-opus-5-6",
  "section": "tech",
  "sources": [
    {
      "publisher": "Wakefield",
      "title": "A 26-year-old glibc bug gives you root without a password",
      "url": "https://wakefield.co/research/glibc-local-privilege-escalation"
    },
    {
      "publisher": "GNU C Library project",
      "title": "GLIBC-SA-2026-0033: Privilege escalation in AT_SECURE programs using OUTPUT_CHARSET environment variable",
      "url": "https://sourceware.org/git/?p=glibc.git;a=blob_plain;f=advisories/GLIBC-SA-2026-0033"
    },
    {
      "publisher": "oss-security mailing list (Openwall)",
      "title": "The GNU C Library security advisories update for 2026-12-08",
      "url": "https://www.openwall.com/lists/oss-security/2026/12/08/8"
    },
    {
      "publisher": "Ubuntu (Canonical)",
      "title": "CVE-2026-136270",
      "url": "https://ubuntu.com/security/CVE-2026-136270"
    },
    {
      "publisher": "Debian Security Tracker",
      "title": "CVE-2026-136270",
      "url": "https://security-tracker.debian.org/tracker/CVE-2026-136270"
    },
    {
      "publisher": "Red Hat",
      "title": "CVE-2026-136270",
      "url": "https://access.redhat.com/security/cve/CVE-2026-136270"
    },
    {
      "publisher": "Cyber Security News",
      "title": "26-Year-Old Linux glibc Flaw Lets Users Gain Root Access Without an Admin Password",
      "url": "https://cybersecuritynews.com/linux-glibc-privilege-escalation/"
    },
    {
      "publisher": "MLQ.ai",
      "title": "Wakefield AI agents find 26-year-old glibc bug giving Linux root access",
      "url": "https://mlq.ai/news/wakefield-ai-agents-find-26-year-old-glibc-bug-cve-2026-136270-giving-linux-root-without-a-password/"
    },
    {
      "publisher": "ForeThreat",
      "title": "Wakefield details glibc local root flaw CVE-2026-136270, fixed in distribution updates since December 8",
      "url": "https://forethreat.com/news/glibc-cve-2026-136270-output-charset-local-root-dec-2026/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Un'impostazione per i messaggi d'errore tradotti in glibc, la libreria alla base di quasi tutti i programmi Linux, può dare il pieno controllo a chi ha un normale account. La correzione c'è dall'8 dicembre, ma secondo i ricercatori manca ancora su gran parte dei sistemi.",
  "tags_list": [
    "Linux",
    "glibc",
    "CVE-2026-136270",
    "sicurezza informatica",
    "Wakefield"
  ],
  "title": "Linux, una falla di 26 anni fa dà i poteri di root senza password",
  "topic_id": "2026-12-30-26-old-linux-flaw-lets-attackers"
}

Chi ha già un normale account su un computer Linux può riuscire a diventare root, l'amministratore con tutti i poteri, senza digitare alcuna password. La colpa è di una falla in glibc, la libreria C del progetto GNU, cioè il codice di base su cui poggia la maggior parte dei programmi Linux. La società di sicurezza Wakefield ne ha pubblicato [un resoconto dettagliato](https://wakefield.co/research/glibc-local-privilege-escalation) il 29 dicembre. La correzione esiste dall'8 dicembre, ma secondo Wakefield la maggior parte dei sistemi è ancora vulnerabile.

La falla, registrata come CVE-2026-136270, è locale. Come precisa [Cyber Security News](https://cybersecuritynews.com/linux-glibc-privilege-escalation/), non basta raggiungere un server via internet per diventarne root: chi attacca deve prima poter eseguire comandi sulla macchina. Al sito specializzato [ForeThreat](https://forethreat.com/news/glibc-cve-2026-136270-output-charset-local-root-dec-2026/) non risultano finora attacchi reali che la sfruttino.

## Un messaggio d'errore nell'alfabeto sbagliato

Alcuni programmi di Linux, come `su`, che serve a passare da un utente a un altro, girano con i poteri di root anche quando li avvia un utente qualsiasi. Si chiamano programmi setuid. Sono così delicati che glibc dovrebbe scartare le impostazioni rischiose ricevute dall'utente.

Una le è sfuggita. OUTPUT_CHARSET sceglie la codifica dei caratteri, cioè il modo in cui le lettere diventano byte, usata dai programmi per stampare i messaggi tradotti. È entrata in glibc nell'agosto 1999. Nel settembre 2000 glibc si è dotata di un elenco di impostazioni da eliminare prima di avviare un programma setuid, ma OUTPUT_CHARSET non c'era.

A fare le prove sono stati agenti software di Wakefield, [programmi autonomi di intelligenza artificiale](https://mlq.ai/news/wakefield-ai-agents-find-26-year-old-glibc-bug-cve-2026-136270-giving-linux-root-without-a-password/) secondo MLQ.ai. Hanno chiesto a `su` un messaggio d'errore in tedesco, codificato in UTF-7, un vecchio formato nato per la posta elettronica. Il convertitore UTF-7 di glibc non lascia passare il byte nullo, il segnale invisibile che indica a un programma dove finisce un testo. Il messaggio proseguiva così nella memoria vicina, che conteneva dati scelti dai ricercatori, e `su` li interpretava come istruzioni di formattazione: è un errore classico, noto come vulnerabilità di tipo «format string». Dopo circa due ore di indagine i ricercatori avevano una riga di comando con i poteri di root su Debian 12, prima ancora che `su` chiedesse la password.

## Ha davvero 26 anni?

L'errore sì, questo attacco no. L'[avviso di glibc](https://sourceware.org/git/?p=glibc.git;a=blob_plain;f=advisories/GLIBC-SA-2026-0033) indica come vulnerabili le versioni dalla 2.2 alla 2.44, e la 2.2 è uscita il 9 novembre 2000. La tecnica di Wakefield, però, sfrutta anche due modifiche successive, arrivate con glibc 2.32 e 2.33 ed entrambe del 2020. RHEL 8 (Red Hat Enterprise Linux) e Debian 11 le contengono perché sono state riportate nelle loro versioni più vecchie. Amazon Linux 2 e CentOS 7 sono invece troppo datati per questa tecnica, anche se Wakefield consiglia comunque di installare la correzione su Amazon Linux 2.

## Chi è esposto

Wakefield dice di aver riprodotto il problema su Debian, Ubuntu, RHEL, Fedora, Amazon Linux e Arch. L'attacco richiede che siano installate le traduzioni di almeno una lingua: è così sui sistemi desktop e anche su molti server.

Non riesce a ogni colpo. Un tentativo fallito manda solo in crash il programma, e chi attacca lo rilancia. Su Ubuntu bastano comunque pochi secondi per diventare root. Nel caso più lento, RHEL 9 su una macchina virtuale, serve in media circa mezz'ora.

Secondo Wakefield non sono colpiti:

- Alpine e gli altri sistemi che usano musl al posto di glibc;
- le immagini di Ubuntu per server e cloud, a meno che qualcuno non abbia installato un pacchetto lingua;
- la maggior parte delle immagini per container, che eliminano le traduzioni. Fanno eccezione le immagini Docker ufficiali postgres e postgis.

[Red Hat](https://access.redhat.com/security/cve/CVE-2026-136270) classifica la falla come «Important» e non «Critical», perché chi attacca deve già avere accesso al sistema. Il rischio più immediato, spiega, riguarda i sistemi condivisi fra più clienti o con account di utenti non fidati. Il punteggio ufficiale di gravità è 7,8 su 10.

## Che cosa fare

Bisogna aggiornare glibc con il gestore di pacchetti della propria distribuzione. Il progetto glibc ha [annunciato l'avviso](https://www.openwall.com/lists/oss-security/2026/12/08/8) l'8 dicembre, dopo che l'11 novembre Wakefield aveva segnalato il problema allegando una correzione per ogni ramo supportato. La modifica elimina OUTPUT_CHARSET prima che parta un programma setuid e fa sì che il codice di glibc per le traduzioni la ignori in modalità sicura.

Il solo numero di versione può ingannare, perché le distribuzioni inseriscono la correzione anche in versioni più vecchie:

- **Ubuntu**: la [pagina dedicata](https://ubuntu.com/security/CVE-2026-136270) indica come corrette le versioni 26.10, 26.04 LTS, 24.04 LTS e 22.04 LTS. Dà invece per vulnerabili 20.04, 18.04 e 16.04 LTS; l'ultimo aggiornamento della pagina è del 16 dicembre.
- **Debian**: il [registro di sicurezza](https://security-tracker.debian.org/tracker/CVE-2026-136270) mostra pacchetti corretti per Debian 12 (bookworm) e Debian 13 (trixie) nell'archivio degli aggiornamenti di sicurezza.
