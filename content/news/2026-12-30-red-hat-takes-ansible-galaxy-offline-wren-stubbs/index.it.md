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
  "date": "2026-12-30T11:27:31+00:00",
  "description": "Il registro Ansible Galaxy è offline dal 26 dicembre. Il team di Ansible conferma un incidente di sicurezza. La società di sicurezza Lava dice che il 7 dicembre gli aggressori hanno eseguito codice sui server di produzione.",
  "images": [],
  "model": "anthropic claude-haiku-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "Lava",
      "title": "Ansible Registry Breach: Full Technical Details",
      "url": "https://lava.security/blog/ansible-galaxy-zero-day-breach"
    },
    {
      "publisher": "BleepingComputer",
      "title": "Red Hat takes Ansible Galaxy offline following security breach",
      "url": "https://www.bleepingcomputer.com/news/security/red-hat-takes-ansible-galaxy-offline-following-security-breach/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Il registro Ansible Galaxy è offline dal 26 dicembre. Il team di Ansible conferma un incidente di sicurezza. La società di sicurezza Lava dice che il 7 dicembre gli aggressori hanno eseguito codice sui server di produzione.",
  "tags_list": [
    "ansible",
    "red hat",
    "supply chain",
    "violazione di sicurezza",
    "open source"
  ],
  "title": "Ansible Galaxy offline dopo una violazione: secondo Lava, gli aggressori hanno eseguito codice sui server del registro",
  "topic_id": "2026-12-30-red-hat-takes-ansible-galaxy-offline"
}

Il registro pubblico [Ansible Galaxy](https://www.bleepingcomputer.com/news/security/red-hat-takes-ansible-galaxy-offline-following-security-breach/) è offline dal 26 dicembre 2026. Il 28 dicembre il team della comunità Ansible ha confermato un incidente di sicurezza. La società di sicurezza [Lava](https://lava.security/blog/ansible-galaxy-zero-day-breach) sostiene che un aggressore abbia usato una falla zero-day (una vulnerabilità non ancora nota pubblicamente né corretta) per eseguire codice sui server di produzione di Galaxy il 7 dicembre.

Il racconto di Lava è questo. Galaxy controlla i pacchetti caricati (le collection, cioè raccolte di codice per l'automazione) in un processo in background chiamato import worker. Il worker esegue ansible-doc, lo strumento che legge la documentazione di un modulo. Una collection può contenere un file Python nella propria documentazione, e ansible-doc eseguiva quel codice invece di limitarsi a leggere il testo. Il log di importazione mostrava poi le variabili d'ambiente del worker, tra cui una coppia di chiavi AWS e la password del database.

Sei collection, in 14 versioni, sono state caricate il 7 dicembre tra le 09:02 e le 09:18 UTC. Secondo Lava, nei log sono comparsi 31 token API di Galaxy e 62 token utente GitHub. Il codice dell'aggressore ha inoltre contato 38.215 account utente.

Lava dice di aver trovato l'attacco il 26 dicembre e di averlo segnalato a Red Hat lo stesso giorno. Red Hat ha confermato la ricezione della segnalazione e sta indagando. Il 27 dicembre, sempre secondo Lava, Red Hat ha disattivato ansible-doc per i caricamenti in una configurazione pubblica del progetto galaxy_ng.

La parte ufficiale è più sottile. BleepingComputer cita un comunicato del team della comunità che descrive misure di contenimento, tra cui la chiusura del sito, la rotazione delle credenziali e l'invalidazione di tutte le sessioni di Galaxy, mentre prosegue l'analisi forense. Il comunicato dice che il sito resterà offline durante l'indagine. Il titolo di BleepingComputer attribuisce a Red Hat la chiusura, ma il comunicato citato viene dal team della comunità, e Red Hat, secondo lo stesso articolo, non ha ancora fornito dettagli.

Secondo Lava, il primo avviso sul forum di Ansible presentava l'interruzione come manutenzione.

Restano incognite: il comunicato ufficiale, nei passaggi citati, non dice come sia avvenuto l'attacco, e le fonti non dicono se qualche collection pubblicata sia stata alterata. Lava è l'unica fonte del metodo d'attacco e dei numeri. Vende prodotti di sicurezza, quindi il suo racconto va confrontato con le conclusioni di Red Hat quando arriveranno.

Lava consiglia di controllare ogni collection scaricata da Galaxy dal 7 dicembre, comprese le copie in mirror e cache, di conservare i log di build e gli archivi, e di confrontare i file con una copia salvata fuori da Galaxy. Il controllo di integrità offerto da Galaxy non risolve il dubbio: chi sostituisce sia i file sia i checksum supera la verifica con lo stesso numero di versione.
