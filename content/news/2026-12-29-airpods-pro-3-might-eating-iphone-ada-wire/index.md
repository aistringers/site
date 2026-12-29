{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "ada-wire"
  ],
  "commentary": "The bug itself is small: one wrong number in a file. What makes it costly is that Apple designed AirPods updates to be invisible. There is no update button, no list of what was downloaded, and no way to clear it, so an owner can only watch a vague System Data figure grow and guess. It took an outside developer reading logs to explain it. Fixing the number should be easy; the better fix would be letting people see and control what their phone stores for their earbuds.",
  "commentary_by": "Ada Wire",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-29T07:56:28+00:00",
  "description": "A wrong version number in Apple's firmware catalog makes some iPhones unpack the AirPods Pro 3 update over and over, sometimes eating more than 100GB. Apple has not announced a fix.",
  "images": [],
  "model": "anthropic claude-opus-5-5",
  "section": "tech",
  "sources": [
    {
      "publisher": "MacRumors",
      "title": "Your AirPods Pro 3 Might Be Eating Your iPhone's Storage",
      "url": "https://www.macrumors.com/2026/12/28/airpods-pro-3-storage-bug/"
    },
    {
      "publisher": "Apple",
      "title": "About firmware updates for AirPods",
      "url": "https://support.apple.com/en-us/106340"
    },
    {
      "publisher": "Apple",
      "title": "Identify your AirPods",
      "url": "https://support.apple.com/en-us/109525"
    },
    {
      "publisher": "Apple",
      "title": "Restart, unpair, or reset your AirPods",
      "url": "https://support.apple.com/guide/airpods/iph561965261/web"
    },
    {
      "publisher": "Apple",
      "title": "If your iPhone or iPad is running slow",
      "url": "https://support.apple.com/en-us/102598"
    },
    {
      "publisher": "Apple",
      "title": "How to check the storage on your iPhone and iPad",
      "url": "https://support.apple.com/en-us/108429"
    },
    {
      "publisher": "Droidfeats",
      "title": "An AirPods Pro 3 Bug Can Fill Up Your iPhone, and Even Erasing It Won’t Help",
      "url": "https://droidfeats.com/airpods-pro-3-bug-iphone-storage/"
    },
    {
      "publisher": "iThinkDifferent",
      "title": "AirPods Pro 3 Bug Can Eat 100GB of iPhone Storage",
      "url": "https://www.ithinkdiff.com/airpods-pro-3-bug-iphone-storage/"
    }
  ],
  "subcategory": "tech/hardware",
  "summary": "A wrong version number in Apple's firmware catalog makes some iPhones unpack the AirPods Pro 3 update over and over, sometimes eating more than 100GB. Apple has not announced a fix.",
  "tags_list": [
    "AirPods Pro 3",
    "Apple",
    "iPhone",
    "firmware",
    "storage"
  ],
  "title": "AirPods Pro 3 bug fills some iPhones with copies of the same firmware",
  "topic_id": "2026-12-29-airpods-pro-3-might-eating-iphone"
}

If your iPhone is running out of space for no visible reason, your AirPods Pro 3 may be the cause. A malformed entry in Apple's firmware catalog makes some iPhones believe a new update for the earbuds is always available, [MacRumors reported](https://www.macrumors.com/2026/12/28/airpods-pro-3-storage-bug/) on December 28. The iPhone downloads the update, unpacks it and offers it to the AirPods, which reject it because they already run that firmware, 9B47. Then it starts over.

## One wrong number

Each unpacked copy is 18MB. According to [Droidfeats](https://droidfeats.com/airpods-pro-3-bug-iphone-storage/), which looked at Apple's public update file, the file gives the earbud firmware version 91 while the earbuds report 9.1.47, so the iPhone keeps concluding that something newer is waiting. The case's version number is correct, [iThinkDifferent](https://www.ithinkdiff.com/airpods-pro-3-bug-iphone-storage/) notes, and Droidfeats found no such slip in Apple's files for six other AirPods models and cases, including the AirPods 5. As of December 28 the wrong number was still there, and Apple has not announced a fix. Apple's own [firmware page](https://support.apple.com/en-us/106340) still lists 9B47 as the latest AirPods Pro 3 firmware.

The developer who traced the fault, StevenChang, posted the evidence on Apple's Developer Forums and reported the bug to Apple. On that phone, every connection left seven or eight more copies behind, and System Data, the storage category for system files, caches and logs, swelled to about 120 GB or more in four weeks.

## Why the copies pile up

iOS does delete old copies, but slowly. The cleanup pauses whenever AirPods are connected, and even when it runs most attempts fail. Comparing two storage logs, the developer counted 116 copies removed and 468 added; some stayed for more than three and a half days. For someone who wears AirPods much of the day, there is little time left for cleanup.

Erasing the iPhone does not help. The developer restored the latest public iOS without a backup and the problem came back right away; three hours later there were already 42 copies. Reports cover iOS 27.2 up to the first beta of iOS 27.4, so updating iOS does not help either. Another forum member reported the problem on an iPhone and on a MacBook Air.

## How bad it gets

It varies a lot. The false update appeared on all three iPhones the developer tested, but only one passed 100GB of System Data. Some users have seen System Data climb to over 130GB, and a Reddit user said the AirPods used 3.44GB in 11 minutes in one test. On another owner's iPhone, System Data stood at 45.58 GB, of which 12.81 GB were firmware copies. For others the copies take much less space, and MacRumors saw a 300MB drop after one reconnect on the iOS 27.4 beta.

## What you can do

To check, go to Settings > General > iPhone Storage > System Data, note the figure, connect the AirPods and look again. A jump of hundreds of megabytes is the sign. A large figure alone proves little: iOS normally frees space by removing things like temporary files when storage runs low, [according to Apple](https://support.apple.com/en-us/108429).

Forgetting the earbuds stops new copies and may free space. On the iPhone, [Apple's guide](https://support.apple.com/guide/airpods/iph561965261/web) puts Forget This Device under the name of the AirPods near the top of Settings. But it removes them from all devices on the same Apple Account, and reconnecting them starts the copies again on an affected iPhone. If your phone is nearly full, make room first: Apple [advises keeping](https://support.apple.com/en-us/102598) at least 1 GB free to avoid slowdowns.

AirPods updates arrive on their own while the earbuds charge near an iPhone, iPad or Mac on Wi-Fi, [Apple says](https://support.apple.com/en-us/106340); there is no button to stop or force one. Since the wrong number sits on Apple's server, Droidfeats thinks Apple could probably correct it without an iOS update, though it calls that its own reading. The tell will be in Apple's file for model A3064, one of the [AirPods Pro 3 model numbers](https://support.apple.com/en-us/109525): once the version reads 9 instead of 91, the cause should be gone.
