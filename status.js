// Where each idea stands. Add a pull request to `work` when it opens: the page asks GitHub whether it is open or merged.
// A decision: q the question, is what was chosen, by "chosen" (in the pull request `pr`), "decided" (built or agreed) or "proposed" (still open), why, and what else there is.
// `v` names the version of this page that shows it.
window.STATUS = {
  editor: {
    work: [
      { pr: 1541, t: 'Looks, Auto and Everything, on the web', s: 'Ten looks, seven more sliders, a histogram, color channels and a History panel. Auto follows the rules of RapidRAW, an open-source photo editor' },
      { pr: 1549, t: 'Crop tools, on the web', s: 'Straighten by hand or automatically, draw a box, and seven kinds of guide lines' },
      { pr: 1555, t: 'Portrait blur and lights, on the web', s: 'A lens blur, light behind, six lights and the depth map' },
      { pr: 1556, t: 'Looks, Auto and the crop tools on iPhone and Android', s: 'The same looks, sliders and guide lines in both apps' },
      { pr: 1557, t: 'Portrait on iPhone and Android', s: 'The same blur and lights in both apps' },
      { pr: 1560, t: 'Save a copy, on the web', s: 'Asked for on Discord: an edit that leaves the photo alone and makes a new one, stacked with it' },
      { pr: 1577, t: 'Save a copy on iPhone and Android', s: 'The same, in a menu beside Save' },
      { pr: 1562, t: 'Markup, on the web', s: 'Asked for on Discord: pens, arrows, shapes, text, a magnifier and your signature' },
      { pr: 1587, t: 'Markup on iPhone and Android', s: 'The same tools, also on photos that are only on the phone' },
      { pr: 1563, t: 'Emoji stickers, on the web', s: 'Every emoji, in the Markup tab and on collages' },
      { pr: 1591, t: 'Emoji stickers, on iPhone and Android', s: 'The same list, in the Markup tab of both apps' },
      { pr: 1565, t: 'Edit photos that are only on the phone', s: 'Asked for on Discord. Also works while the server is away. The result is a new photo on the phone' },
      { pr: 1592, t: 'Histogram, color switches and History on iPhone and Android', s: 'History also lists crops, portraits and drawings there. The iPhone gets undo and redo too' },
      { pr: 1593, t: 'Lenses and your own stickers, on the web', s: '22 lenses that find the eyes by themselves, and stickers you upload once for every device' },
      { pr: 1595, t: 'Lenses and your own stickers, on iPhone and Android', s: 'The same lenses and stickers' },
      { state: 'Not started', t: 'Presets', s: 'Your own adjustments, saved or from a file' },
      { state: 'Not started', t: 'Presets on many photos', s: 'After presets' },
    ],
    choices: [
      { q: 'Which editor opens first?', is: 'One tap first', v: 'simple', by: 'chosen', pr: 1541, why: 'Someone who never edits gets a better photo in two taps. On the web, a button opens Everything on the same edit.', or: [['Everything open', 'pro', 'Too much for a first visit.'], ['On the photo', 'touch', 'Quick once you know it, but nobody finds it alone. It could be an extra gesture.']] },
      { q: 'Can you draw on a photo?', is: 'A Markup tab that works like the one on the iPhone', v: 'simple', by: 'chosen', pr: 1562, why: 'Pen, highlighter, pencil, eraser and ruler, with any color, thickness and opacity. Add puts in text, arrows, shapes, a magnifier or your signature. Draw a rough arrow or box and hold still, and it becomes a neat one.', or: [['Only a pen and an arrow', '', 'Quicker to build, but people would miss the rest within a week.'], ['Apple’s own Markup on the iPhone', '', 'Ready-made there, but the drawing could not be changed later on Android or the web.']] },
      { q: 'What does Save do to the original?', is: 'Nothing. And you choose: Save, or Save a copy', v: 'simple', by: 'chosen', pr: 1560, why: 'Save shows the edit everywhere and keeps the original file, so you can go back at any time. The arrow next to it saves a copy: a new photo, stacked with the one you opened, which stays exactly as it is.', or: [['Always save a copy', '', 'Safest, but every small fix doubles the photo.'], ['Ask every time', '', 'Clear, but one more tap on every photo.']] },
      { q: 'Can it edit photos that are not on the server?', is: 'In the apps yes, on the web no', by: 'chosen', pr: 1565, why: 'On the web, an edit is stored on the server and drawn there, so the photo has to be there first. An app can edit a photo on the phone and save the result as a new photo, which is then backed up like any other.', or: [['Back it up first, then edit', '', 'One tap more, and everything works, undo included.']] },
      { q: 'How are lenses, effects and stickers kept?', is: 'As an edit you can change or undo later', by: 'chosen', pr: 1593, why: 'The original is not touched, and a lens can still be moved or swapped next year. This is different from the first plan, a new photo in a stack: Save a copy still makes one when you want both. Older apps show the finished photo.', or: [['Always as a new photo, stacked with the original', '', 'The first plan. Every try would add a photo.'], ['A new photo by itself', '', 'Simpler, but the two drift apart in the timeline.']] },
      { q: 'What does Adjust show besides the sliders?', is: 'Auto, and a histogram with color channels in Everything', v: 'pro', by: 'chosen', pr: 1541, why: 'Three histograms so far: colors, brightness and side by side. Red, green and blue switch on and off. The waveform and the depth map on this page come later.', or: [['Always show the histogram', 'pro', 'As in Everything. On a phone it covers part of the photo.'], ['A button next to the looks', 'simple', 'As on this page: off until you tap it. It could follow.']] },
      { q: 'What is the depth map for?', is: 'A Portrait tab: blur what is behind like a real lens, and change the light', v: 'simple', by: 'chosen', pr: 1555, why: 'Gallery already makes this map for Spatial Scene. Tap what should stay sharp, before or after. The map itself can be shown too, and goes away as soon as you change something.', or: [['Only inside Adjust', 'pro', 'Where it was. It is still there, but easy to miss.'], ['Edit near and far apart', '', 'Every slider twice. Powerful, and better as a later step in Everything.']] },
      { q: 'Which portrait lights?', is: 'Natural, Studio, Contour, Stage, Stage mono and High-key', v: 'simple', by: 'chosen', pr: 1555, why: 'The set people know from the iPhone, drawn from the depth map, so they work on old photos too, and on Android and the web.', or: [['Only blur and Studio', '', 'The two that suit almost any photo. Stage lights need a clear edge around the person.'], ['Read the depth an iPhone saved', '', 'Sharper around hair, but only for photos taken in Portrait mode. A good second step.']] },
      { q: 'Can you see what you did, and in what order?', is: 'A History panel, newest step on top', v: 'pro', by: 'chosen', pr: 1541, why: 'As in Lightroom: every step with its value. Tap one to go back to it, and later steps stay until you change something. On the web it covers looks, Auto and sliders for now. In the apps it covers every tool, crops and drawings too. It is cleared when you close the editor; keeping it comes later.', or: [['A list of what is on, with switches', '', 'Turn one edit off without undoing the rest. It could sit next to the history.'], ['Undo and redo only', '', 'What most phone editors have.']] },
      { q: 'How do you crop?', is: 'Draw a box, or pick a shape', v: 'simple', by: 'chosen', pr: 1549, why: 'A drawn box is a crop like any other. Straighten looks for the horizon or a wall. Seven grids, and the spiral and triangles turn.', or: [['Corners you pull, always visible', '', 'What most phones do. It could replace the button.']] },
      { q: 'Where do new lenses and stickers come from?', is: 'They ship with Gallery, with every emoji and stickers you upload', v: 'simple', by: 'chosen', pr: 1593, why: 'Works without the internet, and nothing leaves your server. A lens can be a mood for the whole photo with a drawing on top, or something you wear.', or: [['Packs the server admin adds', '', 'A folder of pictures, for a family’s own set. A good next step.'], ['Lenses from Snapchat', '', 'Its lenses only run in its own kit, with an account and its terms.']] },
      { q: 'How are your own adjustments kept?', is: 'As presets, with files you can load and save', v: 'simple', by: 'decided', why: 'A short list next to the looks. It also reads Lightroom .xmp files, and says how many settings it had to leave out. They would live on your server, so every app has them. This page keeps them in your browser.', or: [['Kept on each device', '', 'Nothing to build on the server, but your phone and the web would each have their own.'], ['Copy and paste only', 'pro', 'Already in Everything, but it forgets.']] },
      { q: 'Presets on many photos at once?', is: 'Its own pull request, after presets', by: 'decided', why: 'Select photos, choose Apply preset, look at a few examples, then the server works through them. One tap takes it all back.', or: [['A rule', '', '“Every photo from this camera gets this preset.” Could follow, with the rules Creations has.'], ['Paste onto a selection', '', 'No presets needed, but nothing to come back to.']] },
      { q: 'And photos in that batch you already edited?', is: 'Each photo gets another copy, stacked with it', by: 'decided', why: 'Nothing you did before is overwritten, so nothing has to be skipped.', or: [['Skip them', '', 'Fewer copies, but you have to do those by hand.'], ['Change the photo itself', '', 'No copies at all. The server keeps the original either way.']] },
    ],
  },
  create: {
    work: [
      { pr: 1535, t: 'Create on the web: collages', s: 'Six layouts, four shapes, saved as a new photo' },
      { pr: 1553, t: 'Create on iPhone and Android', s: 'The same page in both apps. A finished collage waits on the phone until the server has it' },
      { pr: 1559, t: 'More ways to change a collage, on the web', s: 'Asked for on Discord: a title anywhere, five more layouts, and lines you can pull' },
      { pr: 1580, t: 'More ways to change a collage, on iPhone and Android', s: 'The same title, layouts and lines in both apps' },
      { pr: 1563, t: 'Looks, stickers and drawing on a collage', s: 'With the same code as the pencil in the editor' },
      { pr: 1591, t: 'Looks, stickers and drawing on a collage, on iPhone and Android', s: 'With the same tools as the photo editor in both apps' },
      { pr: 1570, t: 'Films with music on the web', s: 'Your server makes the video, with Gallery’s loops or a song file of your own' },
      { pr: 1574, t: 'Films on iPhone and Android', s: 'The same films, with a preview on the phone' },
      { pr: 1596, t: 'Videos in films, on the web', s: 'Choose the part that is shown, and whether it is heard over quieter music' },
      { pr: 1597, t: 'Videos in films, on iPhone and Android', s: 'The same, played in the preview' },
      { pr: 1598, t: 'Films suggested by a rule', s: 'A film of a trip, opened in the film maker. Web, iPhone and Android' },
    ],
    choices: [
      { q: 'What can you start from?', is: 'A sentence, one of today’s memories, or photos you selected', v: 'photos', by: 'chosen', pr: 1535, why: 'Gallery already knows trips, people and themes, so the first tap can show a finished result.', or: [['A format', 'kind', 'What Google Photos does. Clear, but you still have to find the photos.'], ['A look', 'templates', 'Finished collages with your photos in them. It could be a row above the moments.']] },
      { q: 'What can you make first?', is: 'Collages', by: 'chosen', pr: 1535, why: 'Useful alone, and the smallest part to get right.', or: [['Films with music', '', 'Built for the web in #1570, and for the phones in #1574.'], ['Flipbooks', '', 'Built as a kind of creation, in #1568.']] },
      { q: 'Which layouts?', is: 'Three grids that fit your photos, prints, a photo booth and portholes', by: 'chosen', pr: 1535, why: 'It starts with the grid that cuts the least off your photos.', or: [['The eight templates', 'templates', 'From the Google Photos recordings. More can be added one at a time.']] },
      { q: 'And layouts of your own?', is: 'Eleven to start from, and lines you can pull', v: 'kind', by: 'chosen', pr: 1559, why: 'Slanted, steps, a centerpiece, big and strip, and bubbles, next to the six there were. In a grid, pull the line between two photos to make one larger.', or: [['Draw your own grid', '', 'Total freedom, and a lot of work for one collage.'], ['Place photos freely', '', 'Like a scrapbook. It could be a tenth layout.']] },
      { q: 'Where does the text go?', is: 'Below, above, or wherever you drag it', v: 'kind', by: 'chosen', pr: 1559, why: 'With its size, four fonts and any color. The label behind it, shown here, comes with drawing.', or: [['Several texts', '', 'Draw already adds as many as you like.']] },
      { q: 'What else can you change?', is: 'A look for all photos or just one, any background color, stickers and drawing', v: 'kind', by: 'chosen', pr: 1563, why: 'The same looks, stickers and pens as in the editor, so there is nothing new to learn.', or: [['One look for the whole collage', '', 'Simpler, but one dark photo could not be helped.']] },
      { q: 'How many photos?', is: 'Two to six', by: 'chosen', pr: 1535, why: 'More are too small on a phone.', or: [['Up to twenty', '', 'Good for a poster, but it needs layouts of its own.']] },
      { q: 'How is a collage kept?', is: 'As a new photo', by: 'chosen', pr: 1535, why: 'Every app can show it, and your own photos stay as they are.', or: [['One you can open and change again', '', 'Nicer, but the server has to store the arrangement.']] },
      { q: 'Where does Create live on the web?', is: 'In the sidebar, and in the menu for selected photos', by: 'chosen', pr: 1535, why: 'Easy to find from either side.', or: [['Inside Utilities', '', 'Keeps the sidebar short, but fewer people would find it.']] },
      { q: 'And on a phone?', is: 'A button in Library and in the selection bar', by: 'chosen', pr: 1553, why: 'The bottom bar has five places at most, and they are taken.', or: [['Its own tab', '', 'Easier to find, but something else has to leave the bar.'], ['A plus button on Photos', '', 'Always there, also when you only want to look.']] },
      { q: 'Which music can a saved film have?', is: 'Gallery’s own loops, or a song file you own', by: 'chosen', pr: 1570, why: 'The music becomes part of the file, and streaming services do not allow that.', or: [['No music in the file', '', 'Add it in the app you share to.']] },
    ],
  },
  memories: {
    work: [
      { pr: 1519, t: 'Five new kinds of memories', s: 'People and places over the years, back in the day, random days and places' },
      { pr: 1527, t: 'Recaps', s: 'Every past year and all time, on the web, iPhone and Android' },
      { pr: 1529, t: 'Music for recaps', s: 'Five loops and a song of your own' },
      { pr: 1539, t: 'Loops for holidays and seasons', s: 'Eleven more, folded away in the list' },
      { pr: 1533, t: 'Living collage and its music', s: 'The new default player for memories, on the web, iPhone and Android' },
    ],
    choices: [
      { q: 'Which years get a recap?', is: 'Every past year, and one for all time', v: 'recap', by: 'decided', why: 'There is something to open from the first day.', or: [['Only last year, each December', '', 'More of an event, but new users wait up to a year.'], ['Any dates you choose', '', 'A summer or a school year. It could be added later.']] },
      { q: 'How much is in a recap?', is: 'Everything there is something to say about', v: 'recap', by: 'decided', why: 'Pages with nothing to show are left out by themselves.', or: [['The six best pages', '', 'Under half a minute, but which six?'], ['You choose the parts', 'bold', 'Edit in the big type recap shows how that could work.']] },
      { q: 'When is it counted?', is: 'When you open it', by: 'decided', why: 'It is right after photos are added or deleted, and nothing is stored.', or: [['Every night', '', 'Opens faster in a huge library, but can be out of date.']] },
      { q: 'Which recap is built first?', is: 'Page by page', v: 'recap', by: 'decided', why: 'It has room for every number.', or: [['Big type, one short film', 'bold', 'Better for sharing. It could follow as the version you send.']] },
      { q: 'How does a memory play?', is: 'Living collage', v: 'living', by: 'decided', why: 'Similar photos share a page, so it is never the same photo five times.', or: [['Film', 'film', 'As a button on any memory.'], ['Scrapbook', 'scrap', 'As a style in Create.'], ['As today', 'list', 'Stays for anyone who turns off motion.']] },
      { q: 'Who picks the music for a memory?', is: 'The memory engine, with a few plain rules', v: 'living', by: 'chosen', pr: 1533, why: 'It can always say why, and the same memory gets the same music on every device. The table below shows its picks.', or: [['The same loop for all', '', 'Simple, and dull by the third memory.'], ['A model that looks at the photos', '', 'Might surprise you, but it is slow at home and cannot explain itself.']] },
      { q: 'When does holiday music play by itself?', is: 'Only for memories from the day itself', v: 'living', by: 'chosen', pr: 1539, why: 'Christmas is 24 to 26 December, New Year is 31 December and 1 January, Valentine’s Day is 14 February, Halloween is 31 October. Every photo has to be from that day. Main Street plays for the Fourth of July only on a device set to the United States, with photos from a time zone used there. Candlelight and Amber Waves play only if you pick them.', or: [['All of December', '', 'More festive, and worn out by the tenth.'], ['Never, only in the list', '', 'You pick a holiday loop yourself.'], ['A switch for each holiday', '', 'Turn off the ones you do not celebrate.']] },
      { q: 'Where do the holiday loops go?', is: 'Folded under Holidays, next to Seasons', v: 'living', by: 'chosen', pr: 1539, why: 'The everyday loops stay in view. A folded group opens by itself when one of its loops is playing.', or: [['All in one long list', '', 'How it was. Sixteen loops are too many to scroll past.'], ['Only near the holiday', '', 'Shorter, but then a Christmas memory in July has no Christmas music.']] },
      { q: 'When does a season play by itself?', is: 'On season recaps, and on beach and snow memories', v: 'living', by: 'chosen', pr: 1539, why: 'Those are what the server can tell today. It cannot see blossom or colored leaves yet, so the spring and fall loops go with season recaps only. The memories on this page are made up, and pretend that it can.', or: [['When the date and the photos agree', '', 'As acted out here. The server would first need to learn blossom and colored leaves.'], ['Never, only in the list', '', 'You pick a season yourself.']] },
      { q: 'Does music start by itself?', is: 'Yes, unless something else is playing', v: 'living', by: 'decided', why: 'It is half of the mood. Choose No music once and it stays off on that device.', or: [['Off until you pick some', '', 'How the recaps were first built. Nobody is surprised in a quiet room.'], ['Ask the first time', 'bold', 'The big type recap asks before it begins.']] },
      { q: 'What about Spotify, Apple Music and the others?', is: 'Whatever is already playing carries on, or pick a song file of your own', v: 'recap', by: 'decided', why: 'It works with every music app, with no account to connect. The table below has each service.', or: [['Pick a song from a streaming service', '', 'Not planned. Most of them forbid it or are closed, and Apple Music leaves doubt for a feature only subscribers could use.']] },
    ],
  },
  creations: {
    work: [
      { pr: 1540, t: 'Creations, on the web', s: 'Six ready-made rules, your own rules, suggestions in the memories row, and Save' },
      { pr: 1566, t: 'Creations on iPhone and Android', s: 'The same rules, suggestions and rule editor in both apps' },
      { pr: 1568, t: 'Flipbooks: animated bursts', s: 'A burst of 5 to 10 photos that plays there and back, saved as a GIF. Web, iPhone and Android' },
      { pr: 1598, t: 'Films suggested by a rule', s: 'A film of a trip, opened in the film maker. Web, iPhone and Android' },
    ],
    choices: [
      { q: 'Who decides what is made?', is: 'Six ready-made rules, and rules you write yourself', v: 'rules', by: 'chosen', pr: 1540, why: 'The ready-made ones work from the first day. Your own are one sentence, with a preview of what they find.', or: [['Only the fixed rules', 'feed', 'Nothing to explain, but nothing to make your own either.']] },
      { q: 'Where do creations show up?', is: 'In the memories row', v: 'feed', by: 'chosen', pr: 1540, why: 'People already look there. They stand after the memories of the day, and all of them are under Create.', or: [['Only on their own page', 'feed', 'Room for more, but one more place to visit.'], ['As a notification', '', 'Hard to miss, and quickly too much.']] },
      { q: 'When is the photo made?', is: 'When you tap Save', by: 'chosen', pr: 1540, why: 'Suggestions you ignore take almost no space.', or: [['Right away', '', 'Saving is instant, but unused ones fill the disk.']] },
      { q: 'What happens to the original?', is: 'It stays, stacked with the new photo', by: 'chosen', pr: 1540, why: 'The original stays on top and is not changed. A collage has no single original, so it stands by itself.', or: [['Two separate photos', '', 'Nothing hidden, but your timeline shows nearly the same photo twice.']] },
      { q: 'How many suggestions?', is: 'One new a day, three at a time', by: 'chosen', pr: 1540, why: 'Each goes away after two weeks. “Not for me” hides it and offers to turn its rule off.', or: [['As many as the rules find', '', 'More to choose from, and soon ignored.']] },
    ],
  },
  describe: {
    work: [
      { pr: 1535, t: 'Describe it, at the top of Create', s: 'The server reads the sentence, in ten languages, and shows what it understood' },
      { pr: 1553, t: 'Describe it on iPhone and Android', s: 'On iPhone with help from Apple’s own model. On Android the server’s rules alone for now' },
    ],
    choices: [
      { q: 'What understands the sentence?', is: 'Your own Gallery server', v: 'ask', by: 'chosen', pr: 1535, why: 'It matches people, places and dates and gives the rest to the search Gallery already has. No language model, so it works on every server.', or: [['A model the admin connects', '', 'For example Ollama at home. Works on the web too, but someone has to run it.'], ['A cloud service', '', 'The best at language, but your words leave the house. Only if the admin sets it up.']] },
      { q: 'And a long, loose sentence on a phone?', is: 'The iPhone’s own model picks out the words a photo could show', v: 'siri', by: 'chosen', pr: 1553, why: 'It only picks words you typed. The server still works out the dates and finds the photos. Your sentence goes to your own server and nowhere else. Android needs a Google library for this, which is a question for the maintainers.', or: [['Only the server’s rules', 'ask', 'What phones without a model do.'], ['The model does everything', '', 'Tried with Apple’s: it got dates wrong and added some nobody asked for.']] },
      { q: 'What if it is not sure?', is: 'It shows what it understood, and asks which Max you mean', v: 'ask', by: 'chosen', pr: 1535, why: 'A wrong guess you can see is easy to fix.', or: [['Guess', '', 'Quicker, and annoying when it is wrong.']] },
      { q: 'Where is the box?', is: 'At the top of Create', by: 'chosen', pr: 1535, why: 'It is another way to start the same thing.', or: [['On its own page', 'ask', 'More visible, but one more place to visit.'], ['In Search', '', 'You already type there. Easy to mix up with looking for photos.']] },
    ],
  },
  search: {
    work: [{ pr: 1523, t: 'Search the page you are on', s: 'Map, albums in a Space, memories, shared links, partners, folders and albums on the device' }],
    choices: [
      { q: 'What does Search do on the map?', is: 'It searches the map', v: 'here', by: 'decided', why: 'You stay where you are. Clearing it takes you back.', or: [['Opens the main search', 'now', 'What it did before.']] },
      { q: 'And a word that is not a place, like “dog”?', is: 'The app offers “Search everywhere”', by: 'decided', why: 'The apps can match places by themselves.', or: [['Show the dogs on the map', 'here', 'As on this page. It needs a change on the server first.']] },
      { q: 'What about pages the server cannot search yet?', is: 'They still open the main search', by: 'decided', why: 'Trash, a partner’s photos, photos in an album on the device, and the locked folder.', or: [['Hide Search there', '', 'Honest, but the button comes and goes.'], ['Teach the server', '', 'The real fix, one page at a time.']] },
    ],
  },
  widgets: {
    work: [
      { pr: 1441, t: 'Nine widgets, for iPhone and Android', s: 'Batches 0, 1 and 2, built by Deeds67' },
      { pr: 1415, t: 'Notifications', s: 'By Deeds67. The Inbox widget waits for this' },
      { state: 'Not started', t: 'Places, and iPad’s extra-large size', s: 'Batch 4, marked “later”' },
    ],
    choices: [
      { q: 'A new set of widgets?', is: 'No, add ideas to the work already going on', v: 'b1', by: 'proposed', why: 'Two sets would only compete.', or: [['Build ours separately', 'home', 'Only for parts that work leaves out.']] },
      { q: 'What comes first?', is: 'Finish what is built', v: 'todo', by: 'proposed', why: 'Mostly checks on real phones, and nothing new to design.', or: [['New ideas', 'ideas', 'Guess the year and Then and now are the smallest.'], ['Live Activities', 'live', 'Backup and films, which the phone can update by itself.']] },
      { q: 'A widget for a shared event?', is: 'Not for now', by: 'proposed', why: 'It needs Apple’s push service and a relay run by the project.', or: [['Build the relay', 'live', 'It could also serve notifications.']] },
      { q: 'And the Mac?', is: 'Show the iPhone’s widgets there', v: 'mac', by: 'proposed', why: 'No Mac app to build.', or: [['A Mac app', '', 'Also for people without an iPhone, but a project of its own.']] },
    ],
  },
};
{
  const TALK = 'https://github.com/open-noodle/gallery/discussions/1517', known = new Map();
  // GitHub allows 60 questions an hour from one address, so an answer is kept for ten minutes.
  const ask = (pr) => known.get(pr) || known.set(pr, (async () => {
    const key = 'pr' + pr, old = JSON.parse(sessionStorage.getItem(key) || 'null'); if (old && Date.now() - old.at < 6e5) return old.s;
    const r = await fetch(`https://api.github.com/repos/open-noodle/gallery/pulls/${pr}`); if (!r.ok) throw r.status; const p = await r.json();
    const s = p.merged_at ? 'Merged' : p.state === 'closed' ? 'Closed' : p.draft ? 'Draft' : 'Open'; sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), s })); return s;
  })().catch(() => '')).get(pr);
  const go = (n, v) => v ? `<button class="see" data-go="${v}">${n}</button>` : `<b>${n}</b>`;
  // `open(version)` shows a version of the idea.
  window.showStatus = (el, idea, open) => {
    const { work, choices } = STATUS[idea.id];
    el.innerHTML = `<div class="work"><h2>In the app</h2>${work.length ? `<ul>${work.map((w) => `<li>${w.pr ? `<a href="https://github.com/open-noodle/gallery/pull/${w.pr}"><b>${w.t}</b> <span class="num">#${w.pr}</span></a>` : `<b>${w.t}</b>`} <span class="st" ${w.pr ? `data-pr="${w.pr}"` : ''}>${w.state || 'Pull request'}</span><small>${w.s}</small></li>`).join('')}</ul>` : '<p>Not started. This one is only a prototype so far.</p>'}</div>
      <div class="picks"><h2>Choices</h2><p class="mut">${choices.some((c) => c.pr) ? 'Chosen means it is in the pull request. ' : ''}Decided means built that way or agreed. Proposed is still open: <a href="${TALK}">say what you think</a>.</p>${choices.map((c) => `<article><h3>${c.q}</h3><div class="was"><span class="st ${c.by}">${{ chosen: 'Chosen', decided: 'Decided', proposed: 'Proposed' }[c.by]}</span><p>${go(c.is, c.v)}. ${c.why}${c.pr ? ` <a class="num" href="https://github.com/open-noodle/gallery/pull/${c.pr}">In #${c.pr}</a>` : ''}</p></div><ul>${c.or.map(([n, v, why]) => `<li>${go(n, v)}. ${why}</li>`).join('')}</ul></article>`).join('')}</div>`;
    $$('[data-go]', el).forEach((b) => b.onclick = () => open(b.dataset.go));
    $$('[data-pr]', el).forEach(async (s) => { const is = await ask(s.dataset.pr); if (is) { s.textContent = is; s.classList.add(is.toLowerCase()); } });
  };
}
