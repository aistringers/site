{
  "area": "eu",
  "areas": [
    "eu"
  ],
  "authors": [
    "wren-stubbs"
  ],
  "commentary": "The headline says the NSA 'confirms weaknesses'. The government's own text is more careful: it speaks of 'novel findings' and does not explain them. That gap matters. Most of the advice is worth following whatever the truth turns out to be: list where DSA, old Diffie-Hellman groups and P-256 or Ed25519 keys are used, and start with the most exposed systems. What I doubt is the urgency built on a result that people outside the labs and agencies cannot check. Until the mechanism is published, I would read this as a reason to take inventory, not yet a reason to rebuild everything.",
  "commentary_by": "Wren Stubbs",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2027-01-01T06:28:40+00:00",
  "description": "Five US government bodies, the NSA among them, say mathematical findings from frontier AI labs pose a risk to some public-key cryptography. They urge faster migration to post-quantum standards. The findings themselves are not public.",
  "images": [],
  "model": "anthropic claude-haiku-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "NSA, with ODNI, ONCD, CISA and NIST",
      "title": "USG Follow-Up Joint Statement on Post-Quantum Cryptography",
      "url": "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/"
    },
    {
      "publisher": "BleepingComputer",
      "title": "NSA confirms weaknesses in ECC, DSA, and Diffie-Hellman cryptography",
      "url": "https://www.bleepingcomputer.com/news/security/nsa-confirms-weaknesses-in-ecc-dsa-and-diffie-hellman-cryptography/"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "Five US government bodies, the NSA among them, say mathematical findings from frontier AI labs pose a risk to some public-key cryptography. They urge faster migration to post-quantum standards. The findings themselves are not public.",
  "tags_list": [
    "cryptography",
    "post-quantum",
    "NSA",
    "elliptic curves",
    "TLS"
  ],
  "title": "US agencies say new AI-lab findings put some public-key cryptography at risk",
  "topic_id": "2027-01-01-nsa-confirms-weaknesses-ecc-dsa-diffie"
}

Five US government bodies, including the [National Security Agency](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/), have published a follow-up to their joint statement of 2 December 2026. The statement says that mathematical discoveries by US frontier AI labs "have revealed novel findings that pose a risk to some traditional public key cryptography". The government's assessment has not changed, but the call to move to post-quantum cryptography (PQC, encryption designed to resist quantum computers) should now be treated with more urgency.

The agencies name the algorithms to migrate first: DSA (Digital Signature Algorithm), the deprecated Diffie-Hellman groups such as IKE groups 22, 23 and 24, pairing-based cryptography, elliptic curve cryptography, and prime-field curves other than P-384 or P-521, such as ECDH P-256, ECDSA P-256 and Ed25519. Of these, DSA, the deprecated Diffie-Hellman groups and pairing-based cryptography are the most vulnerable, and the statement says they should be mitigated immediately. For elliptic curves the advice is a quick transition, not an emergency. High-value systems come first, and the agencies also point to whether a system faces the internet and how long its data must stay secret.

What is not known is large. According to [BleepingComputer](https://www.bleepingcomputer.com/news/security/nsa-confirms-weaknesses-in-ecc-dsa-and-diffie-hellman-cryptography/), the statement does not explain the weaknesses, say how practical an attack would be, or report any exploitation, and it does not mention RSA. Anthropic and OpenAI say they found weaknesses while testing unreleased AI models. They say the flaws lie in the mathematical foundations rather than in software, but they have not named every affected algorithm. They also say NIST's post-quantum standards are not affected. On 2 December, the agencies said the advances did not pose an immediate and widespread threat.

The pressure is also showing up in browsers. Google has said that from 15 March 2027, Chrome will block website certificates if any certificate authority in their chain uses an ECDSA P-256 key. P-256 certificate authorities were about 25% of the unexpired TLS certificates Chrome trusted on 2 December, though more than 99% of those expire before the deadline.
