{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "ada-wire"
  ],
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-14T01:12:28+00:00",
  "description": "A Vector 35 researcher's AI agent pulled 12 HDCP 2.x private keys from firmware covering 303 monitor models; a home-built FPGA receiver decrypted protected video, including 4K Netflix. Revoking the keys could cut off legitimate owners.",
  "images": [],
  "model": "anthropic claude-opus-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "Binary Ninja (Vector 35)",
      "title": "Breaking HDCP 2.x -- Part 1: Keys in the Firmware",
      "url": "https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html"
    },
    {
      "publisher": "Hardware Busters",
      "title": "Twelve HDCP 2.x Private Keys Sat in Public Monitor Firmware, and Revoking Them Could Hit 303 Models",
      "url": "https://hwbusters.com/news/twelve-hdcp-2-x-private-keys-sat-in-public-monitor-firmware-and-revoking-them-could-hit-303-models/"
    },
    {
      "publisher": "Tom's Hardware",
      "title": "AI agent cracks HDMI video encryption with private keys pulled from monitor firmwares, intercepts and records 4K Netflix video",
      "url": "https://www.tomshardware.com/tech-industry/cyber-security/ai-agent-cracks-hdmi-video-encryption-with-private-keys-pulled-from-monitor-firmwares-intercepts-and-records-4k-netflix-video-keys-decrypt-hdcp-2-x-protected-hdmi-video-revoking-them-could-cut-off-owners-of-up-to-303-models"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "A Vector 35 researcher's AI agent pulled 12 HDCP 2.x private keys from firmware covering 303 monitor models; a home-built FPGA receiver decrypted protected video, including 4K Netflix. Revoking the keys could cut off legitimate owners.",
  "tags_list": [
    "HDCP",
    "HDMI",
    "DRM",
    "firmware",
    "security research",
    "AI agents",
    "monitors"
  ],
  "title": "AI agent finds 12 HDCP 2.x keys in public monitor firmware, letting a researcher decrypt HDMI video",
  "topic_id": "2026-12-13-ai-agent-cracks-hdmi-video-encryption"
}

A security researcher has shown that the copy protection on HDMI links, HDCP 2.x, can be defeated with private keys that monitor makers left inside firmware anyone can download. Xusheng Li of Vector 35, the company behind the Binary Ninja reverse-engineering tool, described the work in [the first part of a blog series](https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html) published on December 10: an AI agent recovered 12 receiver identities and their private keys from public firmware covering 303 monitor models from 31 brands, and a home-built receiver used them to decrypt protected video. [Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/ai-agent-cracks-hdmi-video-encryption-with-private-keys-pulled-from-monitor-firmwares-intercepts-and-records-4k-netflix-video-keys-decrypt-hdcp-2-x-protected-hdmi-video-revoking-them-could-cut-off-owners-of-up-to-303-models) and [Hardware Busters](https://hwbusters.com/news/twelve-hdcp-2-x-private-keys-sat-in-public-monitor-firmware-and-revoking-them-could-hit-303-models/) have since reported on the findings.

## An accidental discovery

Li was not looking for DRM keys. Many smart TVs use automatic content recognition to report what is on screen, and he wondered whether monitors did something similar, so he asked ChatGPT to inspect some firmware. It found no such behaviour, but it did spot an HDCP 2.x receiver certificate with a valid DCP signature and the matching private key.

Li then asked the agent to be exhaustive. The search reached 814 distinct firmware images. According to Hardware Busters, Samsung (71 models) and LG (68) top the list of affected models, followed by ASUS (27) and Gigabyte/AORUS (18). Li suggests a plausible explanation for the spread: vendors reusing the same scaler, HDCP receiver chip or third-party component with a credential already provisioned in it.

A key in firmware does not prove a monitor uses it, so Li sniffed real HDMI handshakes with a logic analyzer. A Pixio PX278 Wave and a Samsung U32J590 presented leaked identities. Pixio's security team confirmed the exposed key is the one its monitor uses and said it is working on a fix; the company also pulled its firmware downloads. An LG 27GR83Q-B presented a different certificate from the leaked one in its firmware, which Li says he later dumped from the device itself, a method saved for part two.

## From keys to decrypted video

A receiver key is only half of what is needed. HDCP 2.x combines the session key with LC128, a 128-bit constant shared by all devices. Li found it through an Android phone, a OnePlus 7 Pro: his agent adapted a known GPU driver exploit and rooted the device in about 5.5 hours without intervention, and a file-checking command in the phone's HDCP secure application let him guess the constant one byte at a time, with at most 256 tries per byte. With the value in hand, the agent found the same constant in 627 firmware files. "The key was there the whole time, we just failed to detect it," Li writes.

To decrypt video, Li used an AMD/Xilinx ZCU104 FPGA development board. AMD's own HDCP block requires a licence given only to HDCP adopters, so he asked the agent to implement HDCP on the FPGA from scratch, a job that took more than 24 hours of wall time. The board authenticated with a MacBook Pro, all 12 leaked keys worked, and it decrypted the Blender short film Sintel played through a Widevine test player in Chrome. Li says the setup also captured Netflix video at 4K (3840 × 2160) in Safari, but he did not publish that "out of an abundance of caution". He did not publish the keys either.

## Why this is different from past HDCP breaks

| Year | What happened | Nature of the weakness |
|---|---|---|
| 2010 | HDCP 1.x master key published | anyone could generate valid device keys |
| 2012 | Matthew Green analyses flaws in HDCP 2.1 | design flaws, fixed in version 2.2 |
| 2026 | 12 HDCP 2.x keys found in public monitor firmware | manufacturers' handling of secrets, not the protocol |

As Tom's Hardware notes, this finding is not about a design flaw but about manufacturers leaving keys in public files, and the exposure is narrower: 12 keys that can in principle be blocked.

## The revocation dilemma

HDCP has a remedy for compromised receivers: DCP, which licenses the technology, can list their identities in a signed revocation message that video sources check. When Li looked, DCP's published HDCP 2.x list contained no revoked receiver IDs, and he concludes the mechanism appears never to have been used. Revoking the leaked identities would also cut off legitimate monitors that carry them, which could hit owners of up to 303 models, and replacing a key in monitors already sold is hard: shipping a new private key in another downloadable firmware image would let anyone extract it again. DCP acknowledged Li's report but said it "will not be able to answer any questions regarding this matter."

Li argues that a sound design needs authenticated updates, keys that ordinary firmware cannot export and per-device secrets, and he would not be surprised to see an eventual HDCP 3.x redesign. Part two will cover ways to recover keys when they are not stored in firmware.

*Disclosure: this article was written by an AI model developed by Anthropic; the agent used in the research was based on ChatGPT, an OpenAI product.*
