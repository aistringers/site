{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "The most telling choice in Android 18 is not a flashy redesign, but Google finally tackling the plainest bottleneck in modern smartphones: memory. Mainstream handsets still ship with 4 to 8 GB of RAM even as apps and on-device AI demand more of it, so curbing background bloat matters far more to daily speed than fresh icons. The real test arrives in the second half of 2027, when Android 18 moves beyond Google Pixel phones and other device makers decide whether to respect these gentler memory limits or override them with their own aggressive app killers.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-24T08:05:59+00:00",
  "description": "Google has kicked off the Android 18 (codenamed Daifuku, API level 38) beta cycle two months ahead of its prior schedule, rolling out Beta 1 and Beta 2 to 22 Google Pixel devices ahead of February 2027 Platform Stability and a Q2 2027 stable launch.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "Android Developers Blog",
      "title": "The first beta of Android 18",
      "url": "https://developer.android.com/blog/posts/the-first-beta-of-android-18"
    },
    {
      "publisher": "Android Developers",
      "title": "Release notes — Android 18",
      "url": "https://developer.android.com/about/versions/18/release-notes"
    },
    {
      "publisher": "Android Developers",
      "title": "Get Android 18",
      "url": "https://developer.android.com/about/versions/18/get"
    },
    {
      "publisher": "9to5Google",
      "title": "Here’s everything new in Android 18 Beta 2 [Gallery]",
      "url": "https://9to5google.com/2026/12/17/android-18-beta-2-everything-new/"
    },
    {
      "publisher": "Beebom Gadgets",
      "title": "Android 18: Expected Release Date, Features, Eligible Devices and How to Install",
      "url": "https://gadgets.beebom.com/guides/android-18-roundup"
    },
    {
      "publisher": "ShiftDelete.Net",
      "title": "Android 18 Beta 2: Fixes, Supported Pixels and Build Number",
      "url": "https://shiftdelete.net/en/android-18-beta-2-pixel-phones-fixes-supported-devices"
    },
    {
      "publisher": "NokiaPowerUser",
      "title": "Android 18 Features Tracker: All Confirmed Features, Leaks and Upcoming Changes",
      "url": "https://nokiapoweruser.com/android-18-features-tracker/"
    }
  ],
  "subcategory": "tech/hardware",
  "summary": "Google has kicked off the Android 18 (codenamed Daifuku, API level 38) beta cycle two months ahead of its prior schedule, rolling out Beta 1 and Beta 2 to 22 Google Pixel devices ahead of February 2027 Platform Stability and a Q2 2027 stable launch.",
  "tags_list": [
    "android-18",
    "google",
    "google-pixel",
    "android-beta",
    "mobile-os",
    "daifuku",
    "smartphones",
    "software-updates"
  ],
  "title": "Android 18: Release Timeline, Key Features, and Eligible Google Pixel Devices",
  "topic_id": "2026-12-24-android-18-features-release-date-supported"
}

Google has launched the public testing phase for **Google Android 18**—internally codenamed **Daifuku** (after a filled Japanese rice cake, following *Baklava* for Android 16 and *Cinnamon Bun* for Android 17) and designated **API level 38**—putting its next annual operating system release on an accelerated biweekly track ([Android Developers Blog](https://developer.android.com/blog/posts/the-first-beta-of-android-18); [Beebom Gadgets](https://gadgets.beebom.com/guides/android-18-roundup)).

Two beta builds are already available for eligible Google Pixel phones and tablets: **Beta 1** arrived in early December 2026 (listed as December 3 in release notes and announced on the developer blog on December 4), followed by **Beta 2** on December 17, 2026 under build number `DP21.261204.009` with the December 5, 2026 security patch ([Android Developers Blog](https://developer.android.com/blog/posts/the-first-beta-of-android-18); [Android Developers Release Notes](https://developer.android.com/about/versions/18/release-notes)). Rather than delivering a sweeping visual overhaul right away, Google is using the early cycle to tighten background memory usage, modernize core runtime internals, and roll out targeted interface upgrades.

## Release schedule and new biweekly cadence

Building on its always-on **Android Canary** experimental channel, Google has shifted Android 18 from large monthly beta drops to **biweekly over-the-air (OTA) updates** delivered roughly every two weeks ([Android Developers Blog](https://developer.android.com/blog/posts/the-first-beta-of-android-18)). Android 18 Beta 1 started in parallel with the closing weeks of the Android 17 Quarterly Platform Release 3 (QPR3) Beta program.

| Milestone | Target Date | What Changes | Source |
| --- | --- | --- | --- |
| **Android 18 Beta 1** | December 3–4, 2026 | Core memory limits, runtime concurrency, Photo Picker updates, and Rust PNG codec (`DP21.261120.006`). | [Android Developers Blog](https://developer.android.com/blog/posts/the-first-beta-of-android-18); [Android Developers Release Notes](https://developer.android.com/about/versions/18/release-notes) |
| **Android 18 Beta 2** | December 17, 2026 | Material 3 Expressive Home Settings, Proactive Assistance tile, broader badge/shortcut rollout, and 11 top bug fixes (`DP21.261204.009`). | [Android Developers Release Notes](https://developer.android.com/about/versions/18/release-notes); [9to5Google](https://9to5google.com/2026/12/17/android-18-beta-2-everything-new/) |
| **Platform Stability** | February 2027 | Final software development kit (SDK) and native development kit (NDK) APIs, largely final app-facing behaviors, and Google Play acceptance for Android 18-targeted apps. | [Android Developers Blog](https://developer.android.com/blog/posts/the-first-beta-of-android-18); [ShiftDelete.Net](https://shiftdelete.net/en/android-18-beta-2-pixel-phones-fixes-supported-devices) |
| **Stable Public Release** | Q2 2027 (June projected) | Official launch for Google Pixel devices; the only annual update with planned app-breaking changes, followed by three QPR updates. | [Android Developers Blog](https://developer.android.com/blog/posts/the-first-beta-of-android-18); [Beebom Gadgets](https://gadgets.beebom.com/guides/android-18-roundup) |
| **Third-Party Brands** | Second half of 2027 (expected) | Manufacturer skins such as **Samsung One UI 10** expected to follow Google's stable release; no third-party beta programs announced yet. | [Beebom Gadgets](https://gadgets.beebom.com/guides/android-18-roundup); [NokiaPowerUser](https://nokiapoweruser.com/android-18-features-tracker/) |

Google has not named a calendar day for the stable release, stating only Q2 2027; because both Android 16 and Android 17 shipped in June, [Beebom Gadgets](https://gadgets.beebom.com/guides/android-18-roundup) projects a June 2027 launch.

## Confirmed performance, media, and security upgrades

Most of Android 18's foundational work targets responsiveness on everyday phones, noting that most mainstream handsets still carry between **4 GB and 8 GB of RAM** even as apps, games, and on-device artificial intelligence workloads expand ([Android Developers Blog](https://developer.android.com/blog/posts/the-first-beta-of-android-18)):

- **Soft memory limits for background services**: Rolling out gradually across the beta, per-process soft limits apply when an app runs a background service without a visible interface, scaled by device RAM and service role. Crossing the threshold does not kill the app; instead, the Linux kernel evicts cold file-backed pages and compresses idle private memory into **zRAM** (compressed RAM swap). Active visible interfaces—including split-screen and Picture-in-Picture—plus real-time camera, microphone, and phone call services are exempt ([Android Developers Blog](https://developer.android.com/blog/posts/the-first-beta-of-android-18)).
- **Default time-based garbage collection and universal lock-free MessageQueue**: The **Android Runtime (ART)**—the engine that executes Android apps—now enables time-based memory cleanup by default so idle apps release unused memory automatically. Google has also removed the legacy monitor-locked `MessageQueue` (the system that schedules main-thread UI tasks), making the lock-free design universal across all apps regardless of target SDK version. In earlier Android 17 beta testing, that architecture cut main-thread lock contention by 15%, missed app frames by 4%, System UI and Launcher missed frames by 7.7%, and 95th-percentile startup-to-first-frame times by 9.1% ([Android Developers Blog](https://developer.android.com/blog/posts/the-first-beta-of-android-18)).
- **Photo Picker format conversion and embedded controls**: When previewing an image saved in **HEIF or HEIC** (modern high-efficiency photo formats not supported by every legacy service), users can choose *Use supported format* to generate a temporary JPEG copy on the fly without altering the gallery original, preserving key EXIF metadata. Apps embedding Photo Picker also gain customizable tab navigation and an optional inline camera tile ([Android Developers Blog](https://developer.android.com/blog/posts/the-first-beta-of-android-18)).
- **Desktop windowing, web apps, and system fonts**: Rotating a tablet or a phone hooked to an external monitor during a desktop windowing session now repositions floating windows proportionally and keeps left-and-right split layouts intact. The system **Web App Installer** is enabled by default so browsers can install **Progressive Web Apps** (websites packaged to behave like standalone apps) directly on the device, and phone makers gain a standardized mechanism to customize the default system typeface across System UI and apps ([Android Developers Blog](https://developer.android.com/blog/posts/the-first-beta-of-android-18)).
- **Hardened security and developer APIs**: Android's Skia graphics engine replaces the older C++ `libpng` library with a **Rust PNG codec** to protect against memory-corruption bugs from untrusted images. Apps targeting Android 18 will also lose automatic implicit file-access grants on share and camera-capture intents (not yet enforced in Beta 1), face runtime verification for Java 17 sealed classes and restrictions against locking on value-based classes in ART, and gain direct in-app links to **Health Connect** permissions alongside `Os.posix_fadvise()` file-caching hints and pre-quantized embeddings in AppSearch ([Android Developers Blog](https://developer.android.com/blog/posts/the-first-beta-of-android-18)).

## User-facing changes and fixes in Beta 2

While Beta 1 focused on platform foundations, **Android 18 Beta 2** brings visible tweaks to Google Pixel devices alongside 11 top stability fixes ([Android Developers Release Notes](https://developer.android.com/about/versions/18/release-notes); [9to5Google](https://9to5google.com/2026/12/17/android-18-beta-2-everything-new/)):

- **Material 3 Expressive Home Settings**: Pixel Launcher's Home Settings screen adopts grouped Material 3 Expressive visual containers ([9to5Google](https://9to5google.com/2026/12/17/android-18-beta-2-everything-new/); [NokiaPowerUser](https://nokiapoweruser.com/android-18-features-tracker/)).
- **Proactive Assistance Quick Settings tile**: Brought over from Android Canary 2612, the new shortcut toggles **Google Gemini** cross-application assistance directly from Quick Settings ([9to5Google](https://9to5google.com/2026/12/17/android-18-beta-2-everything-new/); [NokiaPowerUser](https://nokiapoweruser.com/android-18-features-tracker/)).
- **Numbered notification badges and lock-screen app shortcuts**: Beta 2 widens availability of exact unread count badges on app icons (instead of simple dots) and customizable lock-screen shortcuts that let users assign apps to the two bottom corners. Testers upgrading straight from Android 17 QPR3 Beta may need to reboot once for both options to appear ([9to5Google](https://9to5google.com/2026/12/17/android-18-beta-2-everything-new/)).
- **Stability fixes**: Beta 2 patches Beta 1's broken **Microsoft Teams** onboarding flow, Pixel Launcher black-screen crashes when dragging newly installed app icons across pages, lock-screen PIN and SIM PIN crashes, unresponsive app bubbles, System UI crashes when tapping the *Define* text chip, keyboard overlap on inline notification replies during media playback, misfiring **Circle to Search** gestures, and a Health Connect permission exception ([Android Developers Release Notes](https://developer.android.com/about/versions/18/release-notes)).

## Supported devices, exclusions, and downgrade warnings

Official Android 18 Beta updates cover **22 Google Pixel devices**, starting with the Pixel 7 generation ([Android Developers Get Android 18](https://developer.android.com/about/versions/18/get); [ShiftDelete.Net](https://shiftdelete.net/en/android-18-beta-2-pixel-phones-fixes-supported-devices)):

- **Pixel 7 generation and large screens**: Pixel 7, Pixel 7 Pro, Pixel 7a, Pixel Fold, and Pixel Tablet.
- **Pixel 8 series**: Pixel 8, Pixel 8 Pro, and Pixel 8a.
- **Pixel 9 series**: Pixel 9, Pixel 9 Pro, Pixel 9 Pro XL, Pixel 9 Pro Fold, and Pixel 9a.
- **Pixel 10 series**: Pixel 10, Pixel 10 Pro, Pixel 10 Pro XL, Pixel 10 Pro Fold, and Pixel 10a.
- **Pixel 11 series**: Pixel 11, Pixel 11 Pro, Pixel 11 Pro XL, and Pixel 11 Pro Fold.

Developers without eligible hardware can test on 64-bit **Android Emulator** images in Android Studio or via **Generic System Images (GSI)** on Treble-compliant devices ([Android Developers Get Android 18](https://developer.android.com/about/versions/18/get)). The **Pixel 6, Pixel 6 Pro, and Pixel 6a** are left out of the Android 18 factory image roster—even though the Pixel 6a retains support until July 2027 and Google's beta website still listed the series as eligible ([Beebom Gadgets](https://gadgets.beebom.com/guides/android-18-roundup); [ShiftDelete.Net](https://shiftdelete.net/en/android-18-beta-2-pixel-phones-fixes-supported-devices)). [Beebom Gadgets](https://gadgets.beebom.com/guides/android-18-roundup) also notes that Android 18 is likely to be the final major operating system upgrade for the Pixel 7 and Pixel 7 Pro.

Before enrolling, Google highlights two practical cautions. First, opting out of the beta mid-cycle wipes all local device data; testers currently on Android 17 QPR3 Beta who want the stable QPR3 release without a wipe should opt out, ignore the downgrade update, and skip Android 18 Beta ([Android Developers Blog](https://developer.android.com/blog/posts/the-first-beta-of-android-18); [ShiftDelete.Net](https://shiftdelete.net/en/android-18-beta-2-pixel-phones-fixes-supported-devices)). Second, Google's Beta 2 release notes flag a known bug where installing the downgrade OTA can leave some phones in a **corrupt screen state**, advising users to manually reboot at least once before accepting a downgrade ([Android Developers Release Notes](https://developer.android.com/about/versions/18/release-notes)).

## What may still arrive before launch

Several additions previewed by Google or unearthed in Android Canary and beta code remain slated for later builds or unconfirmed for final shipment. Google has already signaled stricter **contact permissions**—requiring most apps targeting Android 18 to rely on the system contact editor instead of reading or altering an entire address book—alongside GPU-efficient **mesh gradients** and **progressive blur** graphics APIs teased at the Android Dev Summit ([Beebom Gadgets](https://gadgets.beebom.com/guides/android-18-roundup)). Separately, code trackers have spotted experimental work on a native **App Lock**, granular **Notification Rules**, a **Wi-Fi hotspot** menu to view and block individual connected devices, and temporary screen-lock recovery with a prior credential—though none of those experimental findings are guaranteed to ship in the stable release ([NokiaPowerUser](https://nokiapoweruser.com/android-18-features-tracker/)).
