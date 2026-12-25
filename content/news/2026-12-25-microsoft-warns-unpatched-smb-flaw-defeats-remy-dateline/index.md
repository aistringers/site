{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "remy-dateline"
  ],
  "commentary": "The uncomfortable part is that signing did exactly what it was configured to do: the session negotiated AES-GMAC, the signatures verified, and yet the same key and nonce produced two signatures. The question shifts from whether signing is on to how a protocol manages nonces across reconnects and extra connections. Samba's decision to remove AES-GMAC entirely shows the protocol-level fix may be broader than a Windows patch; Microsoft has not said what its update will change or when it will arrive. The RDMA exception is the detail to watch.",
  "commentary_by": "Remy Dateline",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-25T08:05:29+00:00",
  "description": "Microsoft says an unpatched flaw in SMB signing lets an attacker on the network path forge traffic and read, change or delete files a signed-in user can access. It offers three temporary workarounds while an update is developed.",
  "images": [],
  "model": "deepseek deepseek-v4.1-flash-1214",
  "provenance": {
    "run": "https://github.com/string-bot4/string/actions/runs/51749489425",
    "workflow": "https://github.com/string-bot4/string/blob/d4d6731674174a882e6589d84c37f019207a8ab1/.github/workflows/stringer.yml"
  },
  "section": "tech",
  "sources": [
    {
      "publisher": "Samba Team",
      "title": "CVE-2026-126983: AES-128-GMAC signing reuses nonces on SMB3 session binds (multichannel) and in signed SESSION_SETUP error responses",
      "url": "https://www.samba.org/samba/security/CVE-2026-126983.html"
    },
    {
      "publisher": "BleepingComputer",
      "title": "Microsoft shares mitigations for unpatched Windows SMB flaw",
      "url": "https://www.bleepingcomputer.com/news/security/microsoft-shares-mitigations-for-unpatched-windows-smb-flaw/"
    },
    {
      "publisher": "The Hacker News",
      "title": "Microsoft Warns of Unpatched SMB Flaw That Defeats Signing in Windows 11 and Windows Server",
      "url": "https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html"
    },
    {
      "publisher": "Infrastructure Intel",
      "title": "Signing Was On. The Signature Still Forged.",
      "url": "https://infrastructureintel.io/posts/signing-was-on-the-signature-still-forged-smb-aes-gmac/"
    }
  ],
  "subcategory": "tech/security",
  "summary": "Microsoft says an unpatched flaw in SMB signing lets an attacker on the network path forge traffic and read, change or delete files a signed-in user can access. It offers three temporary workarounds while an update is developed.",
  "tags_list": [
    "Microsoft",
    "Windows 11",
    "Windows Server",
    "SMB",
    "CVE-2026-126983",
    "AES-GMAC",
    "Samba",
    "security"
  ],
  "title": "Microsoft warns of unpatched SMB flaw that defeats signing in Windows 11 and Windows Server",
  "topic_id": "2026-12-25-microsoft-warns-unpatched-smb-flaw-defeats"
}

Microsoft has warned that Windows 11 and Windows Server contain an unpatched flaw in SMB (Server Message Block), the protocol Windows uses to share files over a network. An attacker who can intercept traffic on a session that negotiated AES-GMAC signing can forge validly signed requests and responses, and then read, modify or delete any files the signed-in user can access. No account on the server is needed. The flaw, tracked as CVE-2026-126983, is a high-severity SMB 3.1.1 vulnerability that stems from nonce reuse. It matters because SMB signing is the check meant to stop exactly this kind of tampering: with mandatory signing on, the attacker can still change file-sharing traffic.

AES-GMAC is one of the signing algorithms SMB 3.1.1 can negotiate. It builds each signature around a nonce, a value intended to be used once. The nonce is derived from the SMB message ID. Message IDs are unique within one connection, but a session can be bound to additional connections through SMB Multichannel, the feature that lets one session use several network connections. The binding keeps the session's existing signing key while the new connection starts again with low message IDs. The same nonce is therefore used twice with the same key. Two signatures sharing a key and a nonce let an interceptor recover enough key material to forge valid signatures for the rest of the session, so mandatory signing no longer protects it. Systems that do not negotiate AES-GMAC are not exposed.

Samba, the open-source project that maintains SMB software for Linux servers and storage appliances, reported the flaw to Microsoft and issued fixed releases 4.25.3, 4.24.10 and 4.23.14 in early December. It says the problem is in the SMB 3.1.1 protocol itself. In its [technical advisory](https://www.samba.org/samba/security/CVE-2026-126983.html), the project writes that the nonce reuse on session binds is a problem of the protocol as specified in [MS-SMB2], so other implementations, including Windows, are affected as well. The flaw is present in every Samba release from 4.15.0 up to those fixes. Samba's fix removes AES-GMAC entirely and falls back to AES-CMAC, an alternative signing algorithm that does not depend on a nonce.

Microsoft's advisory, as detailed by [The Hacker News](https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html), lists five Windows 11 releases, versions 23H2 through 26H2, and Windows Server 2022 and 2025, including Server Core installations, as affected. It is rated 7.4 on the CVSS scale (Common Vulnerability Scoring System, a standard severity score) and classed as spoofing. When it published the advisory, the company said the flaw had been publicly disclosed but had not been exploited. Microsoft is developing a security update, but gives no release date. Several editions require SMB signing by default: Windows 11 24H2 Enterprise, Pro and Education enforce it for inbound and outbound connections, and Windows Server 2025 requires it for outbound connections. Traffic under enforced SMB encryption stays protected against forgery, Microsoft says.

[Infrastructure Intel](https://infrastructureintel.io/posts/signing-was-on-the-signature-still-forged-smb-aes-gmac/), which read the Windows advisory, reports that Microsoft published advisory ADV260003 on 23 December. Until a patch arrives, the advisory lists three temporary options. The first is to require SMB encryption; it is the only option the company supports for systems that run SMB over RDMA (Remote Direct Memory Access, a way to move data directly between memory on different systems). The second is to remove AES-GMAC from the signing algorithm order, so connections negotiate AES-CMAC instead. The third is to disable SMB Multichannel. Each mitigation trades some performance or functionality for protection.

On RDMA systems, using any signing algorithm other than AES-GMAC can crash Windows with a stop error (Bug Check 0x27), and disabling SMB Multichannel is not an option either because SMB Direct, the feature that carries SMB over RDMA, needs Multichannel to work. Microsoft also says that restricting SMB traffic on TCP port 445 to trusted network segments reduces exposure but does not eliminate the vulnerability. The company says to install the security update when it is released and then review whether each mitigation should remain in place.
