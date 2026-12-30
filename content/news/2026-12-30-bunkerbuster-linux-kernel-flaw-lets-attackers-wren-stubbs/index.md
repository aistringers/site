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
  "description": "Ikotas Labs says a Linux kernel bug in IPv6 fragment handling lets outside traffic reach a port the host firewall blocks. Red Hat describes the impact as instability or denial of service. Upstream fixes exist.",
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
  "summary": "Ikotas Labs says a Linux kernel bug in IPv6 fragment handling lets outside traffic reach a port the host firewall blocks. Red Hat describes the impact as instability or denial of service. Upstream fixes exist.",
  "tags_list": [
    "linux",
    "kernel",
    "ipv6",
    "firewall",
    "vulnerability"
  ],
  "title": "BunkerBuster: an IPv6 bug in the Linux kernel may let outsiders reach firewall-blocked services",
  "topic_id": "2026-12-30-bunkerbuster-linux-kernel-flaw-lets-attackers"
}

On 28 December 2026, [Ikotas Labs](https://ikotaslabs.com/en/news/2026-12-28) published details of a Linux kernel bug it calls BunkerBuster, tracked as CVE-2026-157642. The company found it in the kernel's IPv6 stack and says a remote attacker can reach a service that the host firewall blocks.

The bug is in how the kernel reassembles fragmented IPv6 packets that carry extension headers (extra header fields placed before the main one). According to Ikotas, the kernel can record the wrong position of the transport header, the part of the packet that holds the destination port. The firewall then matches the packet against a rule that allows traffic, while the server's TCP stack (the kernel code that handles TCP connections) reads the real destination port from the same packet.

Ikotas says it reproduced this on Ubuntu and Arch Linux. In its demonstration, an external client reached an SSH port that the server's rules explicitly dropped: OpenSSH returned its version banner while the blocking rule was still in place. The service's own password login still applied, and the company used it to run a command on the server.

The kernel's own record describes the same code path without mentioning firewalls. It says that `nf_ct_frag6_reasm()` reset the transport header to the fragment header when an IPv6 extension header came first.

[Red Hat's CVE page](https://access.redhat.com/security/cve/cve-2026-157642) describes the impact differently: instability or denial of service, with no firewall bypass mentioned. Its preliminary CVSS v3.1 base score is 7.6.

According to Ikotas and the kernel record, the fixed upstream kernels are 6.6.166, 6.12.123, 6.18.69, 7.3.10 and 7.4. The kernel record says the bug dates back to Linux 3.13. Distributions may backport the fix to older kernels, so the update to install depends on your distribution's advisory.

Red Hat's only interim step is to turn off IPv6 where it is not needed, and it warns that this breaks applications and services that depend on it.

What is still unknown: the sources do not show how many servers run an affected kernel, or whether the bypass works on every distribution. Ikotas tested two. The sources also disagree on the impact.
