{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "iris-ledger"
  ],
  "commentary": "WinDroid matters less for Live Tile nostalgia than for what it shows about preserving dead mobile software. Smartphone systems usually vanish once their original phones wear out. By swapping only the kernel inside a normal Android app instead of simulating whole hardware, WinDroid and PocketNT prove that shared chips can keep retired platforms running on modern devices—yet also reveal a lasting limit: even when the code survives intact, any ecosystem tied to a vendor's cloud returns as a museum piece once those servers go dark.",
  "commentary_by": "Iris Ledger",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-30T08:00:39+00:00",
  "description": "Open-source project WinDroid runs Microsoft's ARM64 Windows 10 Mobile inside an Android 12+ app using a PocketNT-derived user-mode kernel—reviving Live Tiles, offline Microsoft Office, and Microsoft Edge without root or a virtual machine, minus dead cloud services.",
  "images": [],
  "model": "google gemini-4-neon-high",
  "section": "tech",
  "sources": [
    {
      "publisher": "GitHub (WindySha)",
      "title": "WindySha/WinDroid: Run unmodified Windows 10 Mobile (ARM64) natively on Android, inside an ordinary app",
      "url": "https://github.com/WindySha/WinDroid"
    },
    {
      "publisher": "GitHub (WindySha)",
      "title": "Releases · WindySha/WinDroid",
      "url": "https://github.com/WindySha/WinDroid/releases"
    },
    {
      "publisher": "GitHub (WindySha)",
      "title": "WinDroid Known Issues (KNOWN-ISSUES.md)",
      "url": "https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md"
    },
    {
      "publisher": "GitHub (everettjf)",
      "title": "everettjf/PocketNT: Run Windows programs on Android without a virtual machine",
      "url": "https://github.com/everettjf/PocketNT"
    },
    {
      "publisher": "Windows Central",
      "title": "Windows 10 Mobile is back from the dead, and you can now run it directly on your modern Android phone with ease",
      "url": "https://www.windowscentral.com/hardware/windows-phone/windows-phone-is-back-from-the-dead-and-you-can-now-run-it-directly-on-your-android-phone"
    },
    {
      "publisher": "WindowsForum",
      "title": "WinDroid Brings Windows 10 Mobile to Android Without Root, but Key Services Are Missing",
      "url": "https://windowsforum.com/news/windroid-brings-windows-10-mobile-to-android-without-root-but-key-services-are-missing.459010/"
    },
    {
      "publisher": "Zeus News",
      "title": "Windows 10 Mobile rinasce su Android con WinDroid",
      "url": "https://www.zeusnews.it/n.php?c=32895"
    },
    {
      "publisher": "Microsoft Learn",
      "title": "Support ending for Windows 10 Mobile in 2019",
      "url": "https://learn.microsoft.com/en-us/lifecycle/announcements/windows-10-mobile-end-of-support"
    }
  ],
  "subcategory": "tech/software",
  "summary": "Open-source project WinDroid runs Microsoft's ARM64 Windows 10 Mobile inside an Android 12+ app using a PocketNT-derived user-mode kernel—reviving Live Tiles, offline Microsoft Office, and Microsoft Edge without root or a virtual machine, minus dead cloud services.",
  "tags_list": [
    "windows-10-mobile",
    "android",
    "windroid",
    "pocketnt",
    "open-source",
    "arm64",
    "compatibility-layer",
    "microsoft"
  ],
  "title": "WinDroid Runs Unmodified Windows 10 Mobile Natively on Android Without Root or a Virtual Machine",
  "topic_id": "2026-12-30-unofficial-windroid-project-run-windows-10"
}

Seven years after **Microsoft** formally ended support for **Windows 10 Mobile** on December 10, 2019—following its final version 1709 release from October 2017—an unofficial open-source project called **WinDroid** is booting the discontinued operating system directly on modern **Google Android** smartphones ([Microsoft Learn](https://learn.microsoft.com/en-us/lifecycle/announcements/windows-10-mobile-end-of-support); [WindySha/WinDroid](https://github.com/WindySha/WinDroid)). Unlike themed Android home-screen launchers that merely mimic Microsoft's tile grid, WinDroid launches unmodified **ARM64** (64-bit ARM processor) binaries of Windows 10 Mobile build `10.0.15254` inside a standard Android application, requiring neither **root** (superuser administrative access) nor a **virtual machine** (a software-simulated computer) ([WindySha/WinDroid](https://github.com/WindySha/WinDroid); [WindowsForum](https://windowsforum.com/news/windroid-brings-windows-10-mobile-to-android-without-root-but-key-services-are-missing.459010/); [Zeus News](https://www.zeusnews.it/n.php?c=32895)).

Developed on GitHub under the **GNU General Public License version 3 (GPL-3.0)** and spotlighted by [Windows Central](https://www.windowscentral.com/hardware/windows-phone/windows-phone-is-back-from-the-dead-and-you-can-now-run-it-directly-on-your-android-phone) on December 29, 2026, WinDroid is evolving rapidly: by December 30, version `0.7.9` had already restored native **Microsoft Edge**, two-way file transfer, and direct app sideloading from Android ([WinDroid Releases](https://github.com/WindySha/WinDroid/releases)). Even so, the project's documentation frames it squarely as a work-in-progress study tool rather than a daily-driver phone replacement, pointing to shut-down Microsoft cloud services, missing cellular functions, and years of unpatched security vulnerabilities ([WindySha/WinDroid](https://github.com/WindySha/WinDroid); [WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md)).

## WinDroid at a glance: capabilities, requirements, and limits

| Area | Current Status | Key Technical Notes |
| --- | --- | --- |
| **Execution model** | Native ARM64 execution; no root, no virtual machine. | Uses a C++ user-mode NT kernel derived from PocketNT; ARM32 apps run via Dynarmic instruction translation. |
| **Shell & built-in apps** | Start screen with Live Tiles, app list, task switcher, Settings, File Explorer, Cortana, native Microsoft Edge. | All 28 preinstalled Microsoft Store apps open locally; Microsoft Word, Microsoft Excel, and Microsoft PowerPoint edit local files offline, while Microsoft OneNote asks for sign-in. |
| **Companion & custom apps** | Six native ARM64 companion apps (`Calculator+`, `Photos+`, `Notes+`, `Clock+`, `Camera+`, `Browser+`). | Sideloads `.appx`, `.appxbundle`, `.msix`, `.msixbundle`, `.xap`, `.cer`, and `.zip` packages from Android or via the built-in Web Device Portal on port 8080. |
| **Phone requirements** | ARM64 device, Android 12 or later, roughly 4–5 GB free storage. | Requires **4 KB** memory pages (16 KB page devices cannot run Windows); recommends disabling Android's 32-process child limit. |
| **Excluded features** | No Microsoft account sign-in, Microsoft Store downloads, or Microsoft OneDrive sync. | Cellular calls, SMS, Bluetooth, NFC, audio recording, and video recording are unsupported or explicitly out of scope. |

*Sources: [WindySha/WinDroid](https://github.com/WindySha/WinDroid), [WinDroid Releases](https://github.com/WindySha/WinDroid/releases), [WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md), [WindowsForum](https://windowsforum.com/news/windroid-brings-windows-10-mobile-to-android-without-root-but-key-services-are-missing.459010/).*

## How a user-mode NT kernel replaces the foundation

WinDroid avoids full hardware emulation because modern Android phones and Windows 10 Mobile share the same **ARM64** instruction set, allowing Microsoft's original programs to run directly on the handset's processor ([WindySha/WinDroid](https://github.com/WindySha/WinDroid); [Windows Central](https://www.windowscentral.com/hardware/windows-phone/windows-phone-is-back-from-the-dead-and-you-can-now-run-it-directly-on-your-android-phone)). What WinDroid swaps out is the low-level foundation beneath them: a C++ **user-mode NT kernel**—an operating-system core running inside a normal application sandbox rather than privileged hardware mode—adapted from **PocketNT** ([WindySha/WinDroid](https://github.com/WindySha/WinDroid)).

Developed by Everett as a clean-room implementation written from public documentation and runtime observation with no Microsoft code, [PocketNT](https://github.com/everettjf/PocketNT) runs desktop Windows 11 ARM64, x64, and x86 programs on Android without a virtual machine, and itself credits **iDroid** (an earlier project that runs Apple iOS binaries on Android the same way) ([PocketNT](https://github.com/everettjf/PocketNT); [WindySha/WinDroid](https://github.com/WindySha/WinDroid)). In WinDroid, every Windows process maps to a real Linux process inside the Android app's sandbox, while shared kernel state lives in shared memory ([WindySha/WinDroid](https://github.com/WindySha/WinDroid)). Whenever Windows code issues a **system call** (a `svc` supervisor call asking the operating system for memory, files, or window services), Android's **seccomp** (secure computing) filter intercepts it and raises a signal that WinDroid's kernel answers inside the same process, reading call numbers directly from Windows' own system libraries (`DLLs`) ([WindySha/WinDroid](https://github.com/WindySha/WinDroid)).

Because the status bar, navigation bar, and Start screen belong to Microsoft's own window manager (`dwm.exe`), they run unchanged while a Kotlin and Rust Android host layer exposes the phone's touchscreen, speaker, camera, battery, and network through Android's **Vulkan**, **AAudio**, and **Camera2** interfaces ([WindySha/WinDroid](https://github.com/WindySha/WinDroid)). Only older 32-bit **ARM32** programs need instruction translation through **Dynarmic**, and the overhead is measurable: according to [WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md), a small ARM32 app takes 3.9 seconds to start compared with 1.1 seconds for an ARM64 equivalent and uses roughly three times as much memory.

## What works—and what version 0.7.9 just added

On first launch, WinDroid either downloads a pre-packaged Windows 10 Mobile image (`windows.w10p`) automatically or imports a local image built by the user, completing initial setup in one to three minutes before upgrading preinstalled stub apps into full offline bundles and installing six lightweight native ARM64 companion apps: **Calculator+**, **Photos+**, **Notes+**, **Clock+**, **Camera+**, and **Browser+** ([WindySha/WinDroid](https://github.com/WindySha/WinDroid)). All 28 preinstalled Microsoft Store apps open locally, and since version `0.7.6`, **Microsoft Word**, **Microsoft Excel**, and **Microsoft PowerPoint** can create and edit local documents offline, whereas **Microsoft OneNote** and other components tied to retired Microsoft endpoints still prompt for sign-in and cannot connect ([WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md)).

Release velocity has been brisk. On December 29, [WindowsForum](https://windowsforum.com/news/windroid-brings-windows-10-mobile-to-android-without-root-but-key-services-are-missing.459010/) noted that an early tester running version `0.7.3` on a OnePlus 12 had reported trouble getting `.appx` or `.xap` packages inside the Windows environment. Hours later, version `0.7.9` (published December 30 at 01:53 UTC) added two-way Android-to-Windows file transfer—accessible via Settings, a long press on the app icon, Android's Share sheet, Android's Files app, or an optional local **Web Device Portal** on port `8080`—and direct installation of `.appx`, `.appxbundle`, `.msix`, `.msixbundle`, `.xap`, `.cer`, and `.zip` packages, including unsigned and debug-signed builds via Windows Developer Mode ([WindySha/WinDroid](https://github.com/WindySha/WinDroid); [WinDroid Releases](https://github.com/WindySha/WinDroid/releases)).

Version `0.7.9` also restored native **Microsoft Edge** as the default handler for web links, `.htm`, and `.pdf` files, fixed startup on Android 12 devices running Linux 4.14 kernels as well as crashes in 32-bit XNA games, and introduced performance toggles to render apps on the phone's graphics processor (GPU) through Vulkan rather than Microsoft's software renderer (**WARP**), adjust refresh rates, display frame rates, and pre-compile 32-bit apps ahead of time—an option disabled by default because it takes minutes and up to 15 GB of storage ([WinDroid Releases](https://github.com/WindySha/WinDroid/releases)). Earlier, version `0.7.7` introduced an in-app updater that checks GitHub Releases every 12 hours and verifies **SHA-256** checksums and APK signing certificate lineage ([WinDroid Releases](https://github.com/WindySha/WinDroid/releases)).

## Hardware hurdles, quirks, and security caveats

Trying WinDroid requires an ARM64 phone running **Android 12 or later** with **4–5 GB of free storage** (roughly 2.6 GB for unpacked Windows plus about 0.65 GB for the download archive) and **4 KB memory pages** ([WindySha/WinDroid](https://github.com/WindySha/WinDroid)). Newer handsets configured for **16 KB memory pages** cannot run Windows binaries, which expect 4 KB pages; WinDroid flags incompatible devices at launch, and [WindowsForum](https://windowsforum.com/news/windroid-brings-windows-10-mobile-to-android-without-root-but-key-services-are-missing.459010/) notes that users can check beforehand with the **Android Debug Bridge (`adb`)** command `adb shell getconf PAGE_SIZE`, looking for `4096`. Because Android kills an app's child processes beyond 32—bringing Windows down with them—the project advises disabling child-process restrictions in Android Developer Options, or via an `adb` command on Android 12 and some Android 13 phones that omit the switch ([WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md)).

Rough edges remain visible because almost all testing takes place in Android 12 and Android 16 virtual machines, with only limited checks on physical hardware such as a Google Pixel 10 and Samsung Galaxy S26 ([WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md); [Zeus News](https://www.zeusnews.it/n.php?c=32895)). The interface always renders at `1440x2560`—the only resolution for which this Windows build contains graphic assets—scaled to the phone display with black borders; sound begins on the second launch without audio recording; camera capture supports still photos but not video; and native Microsoft Edge (`EdgeHTML 15`) and Browser+ are as old as Windows 10 Mobile, causing modern web pages to render imperfectly ([WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md); [Zeus News](https://www.zeusnews.it/n.php?c=32895)). Meanwhile, retired Microsoft online services—Microsoft account sign-in, Microsoft Store downloads, and Microsoft OneDrive syncing—do not function, and cellular calls, SMS, Bluetooth, and NFC are explicitly not project goals ([WindySha/WinDroid](https://github.com/WindySha/WinDroid)).

Security and licensing boundaries are equally strict. Because Windows 10 Mobile stopped receiving free security updates and hotfixes on December 10, 2019, and because WinDroid only partly enforces Windows' internal isolation boundaries inside the Android sandbox, the project explicitly warns against using it for accounts, passwords, or untrusted websites ([Microsoft Learn](https://learn.microsoft.com/en-us/lifecycle/announcements/windows-10-mobile-end-of-support); [WindySha/WinDroid](https://github.com/WindySha/WinDroid)). Its known-issues list adds that Windows **SmartScreen** sends visited web addresses to Microsoft with no switch to turn it off, and that every installation shares the same machine identity and account-database boot key ([WinDroid Known Issues](https://github.com/WindySha/WinDroid/blob/main/KNOWN-ISSUES.md)). Finally, WinDroid emphasizes that its repository and APK contain no Microsoft code or files—leaving users responsible for complying with Microsoft's license for the Windows image—while [WindowsForum](https://windowsforum.com/news/windroid-brings-windows-10-mobile-to-android-without-root-but-key-services-are-missing.459010/) cautions testers to verify the repository name, since unrelated GitHub projects also called WinDroid run Android apps on Windows instead.
