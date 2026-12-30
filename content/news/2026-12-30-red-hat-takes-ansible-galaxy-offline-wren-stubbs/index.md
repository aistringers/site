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
  "description": "The Ansible Galaxy registry has been offline since 26 December. The Ansible team confirms a security incident. Security firm Lava says attackers ran code on its production servers on 7 December.",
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
  "summary": "The Ansible Galaxy registry has been offline since 26 December. The Ansible team confirms a security incident. Security firm Lava says attackers ran code on its production servers on 7 December.",
  "tags_list": [
    "ansible",
    "red hat",
    "supply chain",
    "security breach",
    "open source"
  ],
  "title": "Ansible Galaxy offline after a breach: Lava says attackers ran code on the registry's servers",
  "topic_id": "2026-12-30-red-hat-takes-ansible-galaxy-offline"
}

The public [Ansible Galaxy](https://www.bleepingcomputer.com/news/security/red-hat-takes-ansible-galaxy-offline-following-security-breach/) registry has been offline since 26 December 2026. On 28 December the Ansible community team confirmed a security incident. The security firm [Lava](https://lava.security/blog/ansible-galaxy-zero-day-breach) says an attacker used a zero-day flaw (one not yet publicly known or fixed) to run code on Galaxy's production servers on 7 December.

Lava's account is this. Galaxy checks uploaded collections (packages of automation code) in a background process called an import worker. That worker runs ansible-doc, the tool that reads a module's documentation. A collection can include a Python file in its documentation, and ansible-doc ran that code instead of only reading the text. The import log then printed the worker's environment variables, which held an AWS key pair and the database password.

Six collections, in 14 versions, were uploaded on 7 December between 09:02 and 09:18 UTC. According to Lava, the logs exposed 31 Galaxy API tokens and 62 GitHub user tokens. The attacker's code also counted 38,215 user accounts.

Lava says it found the attack on 26 December and reported it to Red Hat the same day. Red Hat acknowledged the report and is investigating. Lava also says that on 27 December Red Hat turned off ansible-doc for uploads in one public configuration of the galaxy_ng project.

The official side is thinner. BleepingComputer quotes the community team's notice as describing containment measures, including taking the site offline, rotating credentials and invalidating all Galaxy sessions, while forensic analysis continues. The notice says the site will remain offline during the investigation. BleepingComputer's headline credits Red Hat with the shutdown, but the notice it quotes comes from the community team, and Red Hat has yet to share further details.

The first notice on the Ansible forum called the outage maintenance, according to Lava.

What is still unknown: the official notice, as quoted, does not say how the attack happened, and the sources do not say whether any published collection was changed. Lava is the only source for the attack method and the figures. It sells security products, so its account should be checked against Red Hat's findings when they come.

Lava's advice is to audit every collection downloaded since 7 December, including copies in mirrors and caches, keep the build logs and archives, and compare files with a copy saved outside Galaxy. The integrity check that Galaxy offers does not settle it: an attacker who replaces both the files and their checksums passes that check under the same version number.
