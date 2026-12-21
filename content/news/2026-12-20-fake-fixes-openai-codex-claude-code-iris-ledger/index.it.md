{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "Adattare risposte malevole a segnalazioni di bug appena aperte—anche in lingue diverse e abbinandole a un riavvio dell'app che rende credibile il finto fix—trasforma il supporto collaborativo su GitHub in un efficace vettore di accesso iniziale. Con la maggior parte degli scanner inizialmente cieca verso syslog[.]sbs e tempi di moderazione disomogenei tra repository, le postazioni degli sviluppatori restano esposte finché i comandi da terminale nei commenti non vengono trattati come codice non attendibile.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-21T06:01:20+00:00",
  "description": "Un'ondata di 50 finti fix pubblicati da 36 account su 45 repository GitHub—tra cui OpenAI Codex, Anthropic Claude Code, Bambu Studio e v2rayN—spinge gli utenti Windows a eseguire un comando PowerShell che scarica un loader tramite syslog[.]sbs.",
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
  "summary": "Un'ondata di 50 finti fix pubblicati da 36 account su 45 repository GitHub—tra cui OpenAI Codex, Anthropic Claude Code, Bambu Studio e v2rayN—spinge gli utenti Windows a eseguire un comando PowerShell che scarica un loader tramite syslog[.]sbs.",
  "tags_list": [
    "github",
    "malware",
    "powershell",
    "openai-codex",
    "claude-code",
    "ingegneria-sociale",
    "supply-chain",
    "sicurezza-informatica"
  ],
  "title": "Finti fix nelle GitHub Issues di OpenAI Codex e Claude Code diffondono malware PowerShell in 45 repo",
  "topic_id": "2026-12-20-fake-fixes-openai-codex-claude-code"
}

Degli aggressori stanno rispondendo alle segnalazioni di bug appena aperte su **GitHub** con finti rimedi su misura progettati per indurre sviluppatori e utenti a eseguire un comando **PowerShell** su una sola riga, distribuendo un loader malevolo offuscato in decine di repository open source e di strumenti IA.

Segnalata per la prima volta il 19 dicembre 2026 da [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/) e ripresa anche da [UnHackMe Cyber Patrol](https://greatis.com/unhackme/help/news/fake-github-fixes-spread-malware-across-45-repositories-researcher-reports.htm), la campagna è stata individuata da un ricercatore rimasto anonimo che ha censito **50 commenti malevoli** pubblicati da **36 account** in **45 repository**. Tra i progetti esaminati da [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/) figurano **OpenAI Codex**, **Anthropic Claude Code**, lo slicer per stampa 3D **Bambu Studio**, l'editor audio **Audacity** e il client proxy **v2rayN**, che conta oltre 123.000 stelle su GitHub.

## Come funziona l'ingegneria sociale su misura

A differenza dello spam generico su GitHub, ogni risposta è costruita intorno allo specifico thread in cui appare. Secondo [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/), i commenti affermano di aver incontrato lo stesso problema, inventano una causa tecnica verosimile riutilizzando stringhe d'errore e numeri di versione della segnalazione originale e assicurano che il rimedio abbia funzionato.

- **Rapidità e corrispondenza multilingua**: le risposte possono arrivare nel giro di pochi minuti; su **v2rayN**, una finta soluzione in inglese faceva riferimento corretto a dettagli tratti da una segnalazione e dai log scritti in cinese ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)). Secondo il ricercatore, il grado di personalizzazione suggerisce che i testi possano essere generati con l'IA, ipotesi però non confermata.
- **Consegna via PowerShell offuscato**: ogni commento chiede di aprire PowerShell e incollare una sola riga basata su `iex` e `irm` con formattazione di stringhe che ricostruisce il dominio **syslog[.]sbs** da frammenti separati—suddivisi in modo diverso da un commento all'altro, probabilmente per eludere i filtri—per poi scaricare ed eseguire il contenuto direttamente in memoria ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)).
- **Catena di infezione schermata**: citando una scheda di ThreatFox, [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/) riferisce che **syslog[.]sbs** risponde solo alle richieste con user agent PowerShell, servendo un loader codificato in base64 e XOR che scarica un archivio ZIP da **135.126.63[.]96**. L'archivio contiene **runtime.exe**, un eseguibile che imita l'utility legittima **Sysinternals WinObj** di Microsoft e viene avviato dal loader. ThreatFox lo classifica come «Unknown Loader» e il payload finale non è stato ancora determinato.
- **Basso rilevamento iniziale**: al momento dell'articolo di [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/), soltanto sette motori di sicurezza su VirusTotal segnalavano il dominio come malevolo, mentre oltre 50—incluso Google Safe Browsing—lo valutavano pulito.

## Verifica diretta dei thread GitHub colpiti

L'esame diretto di due delle segnalazioni pubbliche colpite effettuato il 20 dicembre 2026 mostra che si trattava in entrambi i casi di bug report su Windows aperti il 19 dicembre e documenta l'evoluzione della moderazione dopo la prima pubblicazione di [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/):

| Repository e Issue | Piattaforma e bug segnalato | Esito osservato e stato della moderazione |
| --- | --- | --- |
| [anthropics/claude-code #118635](https://github.com/anthropics/claude-code/issues/118635) | Windows 10 Home (`platform:windows`); indicatori di task e avanzamento assenti in Claude Desktop | L'autore ha risposto di vedere le liste dei task dopo aver eseguito il comando e riavviato Claude ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)). I commenti sono stati nascosti come abuso, `anthropics` ha bloccato il thread ai soli collaboratori e un collaboratore ha avvertito che il comando esegue un programma da un sito sconosciuto che potrebbe essere malware ([GitHub](https://github.com/anthropics/claude-code/issues/118635)). |
| `openai/codex` #69311 | Segnalata da [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/) come colpita da una risposta malevola che punta a `syslog[.]sbs` | Il commento malevolo risultava ancora visibile sulla issue di Codex alla pubblicazione di [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/) il 19 dicembre. |
| [bambulab/BambuStudio #13779](https://github.com/bambulab/BambuStudio/issues/13779) | Windows 11; l'unione di filamenti misti duplicati rompe i riferimenti | L'autore ha avvisato «The response above is malware, no one click it» ([GitHub](https://github.com/bambulab/BambuStudio/issues/13779)); ancora presente il 19 dicembre ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)), il commento malevolo non compare più sopra l'avviso il 20 dicembre ([GitHub](https://github.com/bambulab/BambuStudio/issues/13779)). |

Su [anthropics/claude-code #118635](https://github.com/anthropics/claude-code/issues/118635), l'apparente successo del finto rimedio spiega l'efficacia dell'inganno: il commento malevolo chiedeva di chiudere completamente e riavviare Claude Desktop dopo aver lanciato il comando PowerShell, operazione che potrebbe aver fatto riapparire temporaneamente la lista dei task ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)). Dopo aver bloccato la discussione il 19 dicembre, un collaboratore ha scritto di non aver ancora confermato cosa faccia il programma e ha consigliato di effettuare una scansione del computer e cambiare password importanti e chiavi API da un altro dispositivo ([GitHub](https://github.com/anthropics/claude-code/issues/118635)). Su Audacity, i manutentori hanno rimosso il commento circa un'ora dopo la segnalazione di un collaboratore ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)).

## Contesto più ampio e raccomandazioni

[BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/) cita inoltre un post su Reddit che descrive account bot intenti a proporre comandi PowerShell spacciati per fix GPU su progetti di ricompilazione di videogiochi—dove un utente ha riferito di aver eseguito un comando simile «un paio di settimane fa»—ma la rimozione del testo ha impedito di verificare un collegamento con questa campagna. La tecnica si inserisce comunque in un filone già osservato nel 2024, con malware diffuso tramite commenti GitHub su repository Microsoft, falsi ticket «GitHub Scanner» per distribuire Lumma Stealer e finti utenti collaborativi su Stack Overflow ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/); [UnHackMe Cyber Patrol](https://greatis.com/unhackme/help/news/fake-github-fixes-spread-malware-across-45-repositories-researcher-reports.htm)).

Sia [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/) sia la risposta del collaboratore su [anthropics/claude-code #118635](https://github.com/anthropics/claude-code/issues/118635) raccomandano a chiunque abbia eseguito uno di questi comandi di considerare compromessa la postazione, scansionare il computer e ruotare password, credenziali, chiavi API e token da un dispositivo separato e pulito.
