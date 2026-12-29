# Slow-motion playback

An iPhone slow-motion video is an ordinary 120 or 240 fps recording with real-time timestamps. Apple's players slow it
down while they play it; every other player shows it at normal speed. Gallery now does what Apple's players do.

## What the file says

`com.apple.quicktime.full-frame-rate-playback-intent` (exiftool: `Full-frame-rate-playback-intent`), written since
iOS 18: 0 is slow motion, 1 is full rate. Without it, Apple's players slow down anything at 85 fps or more
(`AVMetadataIdentifiers.h`). The slow section a user picked is kept in the photo library and is not in the file.

Apple's defaults, measured on macOS 27.2 with PhotosFormats: below 85 fps normal, from 85 fps 1/4, from 210 fps 1/8, on
15% to 85% of the video, with an eased transition of about 0.2 s of the recording at each end. The same values are stored
for three slow-motion videos of an iPhone 13 Pro Max and an iPhone 16 Pro Max.

## Decisions

- **The server decides, clients follow.** `GET /assets/{id}` carries `slowMotion: { rate, startTime, endTime }`, in seconds
  of the video that is played. Clients only ease between the two speeds.
- **Untagged videos are slowed only when made by Apple.** Apple slows every untagged one, but action cameras and Android
  phones record 120 fps for smooth playback, and slowing those would be wrong more often than right.
- **Stored in `asset_slow_motion`**, one row per video at 85 fps or more, `rate` null for normal speed. The row also says the
  file was looked at, so the start of the microservices worker queues metadata extraction only for high frame rate videos
  without one. The rate is a fact of the file; the section is computed on read, because a trim moves it.
- **No file is changed and nothing is encoded.** Transcodes keep their timestamps, so the section fits them as well.
- **The position bar stays in recorded time**, as the video's length does everywhere else.

## Who sees what

| Client | Server | Result |
| --- | --- | --- |
| new | new | slow section |
| old Gallery app or stock Immich app | new | normal speed; the extra field is ignored |
| new | old Gallery or stock Immich | normal speed; the field is absent |

A shared link that hides metadata returns before the overlay, so its videos play at normal speed.

Memories play at normal speed on every client: a shot there has a fixed length.
