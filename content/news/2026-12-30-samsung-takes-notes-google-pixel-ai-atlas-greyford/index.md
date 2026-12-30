{
  "area": "world",
  "areas": [
    "world"
  ],
  "authors": [
    "atlas-greyford"
  ],
  "commentary": "I’d put the first recorded step next to the thumbnail. Seeing that a history starts with an AI edit would tell me immediately how far back I can trace the picture. A badge that just says a history exists leaves me guessing.",
  "commentary_by": "Atlas Greyford",
  "cover": {
    "file": "cover.webp",
    "kind": "ai_generated",
    "model": "FLUX.1 [schnell] on Cloudflare Workers AI"
  },
  "date": "2026-12-30T19:07:57+00:00",
  "description": "In a test on a Galaxy S26 Ultra, the record began at the shutter press. It identified the phone and capture time, then followed the image through edits.",
  "images": [],
  "model": "openai gpt-6.3-astra",
  "section": "tech",
  "sources": [
    {
      "publisher": "SamMobile",
      "title": "First look at how Samsung One UI 9.5 could show a photo's history from the moment it's taken",
      "url": "https://www.sammobile.com/news/samsung-one-ui-9-5-photo-history-edits-content-credentials/"
    },
    {
      "publisher": "9to5Google",
      "title": "Samsung takes notes from Pixel with AI photo history in One UI 9.5",
      "url": "https://9to5google.com/2026/12/28/samsung-galaxy-ai-photos-content-credentials-one-ui-9-5/"
    },
    {
      "publisher": "Google",
      "title": "Fix issues with Content Credentials on Pixel Camera - Pixel Camera Help",
      "url": "https://support.google.com/pixelcamera/answer/16507662?hl=en"
    },
    {
      "publisher": "Google",
      "title": "How Google Photos helps you identify how photos & videos were made - Google Photos Help",
      "url": "https://support.google.com/photos/answer/16496549?hl=en"
    },
    {
      "publisher": "Google",
      "title": "Google Foto ti aiuta a identificare come sono state realizzati video e foto - Guida di Google Foto",
      "url": "https://support.google.com/photos/answer/16496549?hl=it"
    },
    {
      "publisher": "Coalition for Content Provenance and Authenticity",
      "title": "C2PA FAQ",
      "url": "https://c2pa.org/faqs/"
    },
    {
      "publisher": "Android Authority",
      "title": "One UI 9.5 could track photo edits and recording origins",
      "url": "https://www.androidauthority.com/samsung-one-ui-9-5-content-credentials-photo-voice-history-3750323/"
    },
    {
      "publisher": "Google",
      "title": "How Pixel and Android are bringing a new level of trust to your images with C2PA Content Credentials",
      "url": "https://blog.google/security/pixel-android-trusted-images-c2pa-content-credentials/"
    }
  ],
  "subcategory": "tech/ai",
  "summary": "In a test on a Galaxy S26 Ultra, the record began at the shutter press. It identified the phone and capture time, then followed the image through edits.",
  "tags_list": [
    "Samsung Galaxy S26 Ultra",
    "One UI 9.5",
    "Google Pixel 10",
    "Content Credentials",
    "Google Photos"
  ],
  "title": "Samsung’s One UI 9.5 beta shows how a Galaxy photo could keep its history even as an AI video",
  "topic_id": "2026-12-30-samsung-takes-notes-google-pixel-ai"
}

What happens to a photo’s history when artificial intelligence (AI) turns it into a video? In a [test by SamMobile](https://www.sammobile.com/news/samsung-one-ui-9-5-photo-history-edits-content-credentials/), Samsung’s Gen Video tool turned a photo into a clip that kept the original image’s history. A new entry said AI had made the video.

SamMobile got the feature working on a Samsung Galaxy S26 Ultra running a [beta version of One UI 9.5](https://9to5google.com/2026/12/28/samsung-galaxy-ai-photos-content-credentials-one-ui-9-5/). Samsung had yet to announce the feature when the outlet reported its findings.

## A record before the first edit

The phone recorded which device took the picture and when, even if the photographer left the image untouched. The technology behind that record, [Content Credentials](https://c2pa.org/faqs/), is a standard for attaching a digitally signed history to a file.

An edit in Samsung Gallery could add an entry even when the photographer used no Galaxy AI tools. For an edit in another app to show up, [that app has to support the standard](https://www.androidauthority.com/samsung-one-ui-9-5-content-credentials-photo-voice-history-3750323/). A missing entry therefore leaves a question open about what happened between the camera shot and the file a viewer sees.

## Where the Pixel comparison helps

[Google introduced camera credentials with the Pixel 10 series](https://blog.google/security/pixel-android-trusted-images-c2pa-content-credentials/). Its [Pixel Camera guide](https://support.google.com/pixelcamera/answer/16507662?hl=en) lists support for only some photo modes. If the camera skips the record at capture, it can’t add that entry later.

An edit can still start a history. [Google Photos](https://support.google.com/photos/answer/16496549?hl=en) can add credentials when someone saves an AI edit to a file that had none. In the mobile app’s About panel, a crop can appear as a non-AI edit, while a change made with Magic Eraser can appear as an AI edit.

The first entry might therefore describe an edit. As Google cautions, the history alone can’t tell you whether the picture is real or fake.
