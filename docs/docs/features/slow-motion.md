# Slow Motion

Slow-motion videos from an iPhone play slowly in Gallery, as they do in Apple's Photos and QuickTime Player: normal speed at the start, slow in the middle, and normal speed again at the end. This works on the web and in the iOS and Android apps. The video file itself is not changed.

## Which videos play slowly

An iPhone records slow motion as an ordinary video with many frames per second, and notes in the file that it is meant to be watched slowly. Gallery reads that note.

| Recorded at                 | Speed of the slow section |
| --------------------------- | ------------------------- |
| 85 to 210 frames per second | 1/4                       |
| 210 or more                 | 1/8                       |

- Videos from iPhones before iOS 18 have no such note. Gallery treats every iPhone video at 85 or more frames per second as slow motion then.
- A high frame rate video from another camera plays at normal speed, unless its file asks for slow motion.
- Videos you already have are read again once after the update, in the metadata extraction queue.

## Good to know

- The slow section runs from 15% to 85% of the video. If you moved it in Apple's Photos, Gallery does not know, because that choice is not in the file.
- To watch the whole video at normal speed on the web, choose Normal in the player's speed menu once the video has slowed down.
- Videos in memories play at normal speed.
