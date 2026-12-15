/* Shared data for the three builds. Every value here is real unless marked.
   Sources: Benable Dashboards bot in #benny-shared (Dec 11 2026, 5:12 to 5:40 PM ET),
   file lengths read from the draft files, and my reading of 5 stills per draft
   (fields: place, text, shots, issues, pluses). Sound was not checked. */
window.CQ = {
  asOf: 'Dec 11, 2026, 5:40 PM ET',
  S3: 'https://benable.s3.amazonaws.com/brand_collabs/preview_posts/',
  REVIEW: 'https://dashboard.benable.com/d/sms-system-v1/review?d=',
  brand: { id: 'pmd', name: 'PMD Beauty', campaign: 'PMD Beauty Skincare Devices' },
  counts: { promised: 50, draftsIn: 30, draftCreators: 29, approved: 22, sentBack: 4, waiting: 4, graded: 12, approvedUngraded: 10, toSubmit: 21, live: 30, liveCreators: 18 },
  gradeOrder: ['great', 'good', 'decent', 'bad'],
  gradeLabel: { great: 'Great', good: 'Good', decent: 'Decent', bad: 'Bad' },
  gradeScore: { great: 4, good: 3, decent: 2, bad: 1 },
  ungraded: ['amanda levister', 'Jennifer Rinaldi', 'Nikki Giron', 'Lulu Lavender', 'Ladaysia Sturgis', 'Laura Furr', 'Mystiqua Trinette', 'Inna Ruban', 'Lyrique Lee', 'Samantha Sherwood'],
  drafts: [
    { id: 'summer', name: 'Summer Morris', grade: 'great', dur: 31, product: 'Lifting band', draft: 435, path: '1093/1341865/afefdab965e62bc3ee28',
      place: 'Bright room, daylight', text: 'On screen the whole way', shots: 5, file: '4K original',
      issues: [], pluses: ['short', 'text', 'product', 'cuts', 'light'],
      call: 'Likely the clip Tony called "a great one" at 5:29 PM: "it\'s 30 seconds. It\'s made for UGC. It\'s fast cuts."' },
    { id: 'candela', name: 'Candela Rivadeneyra', grade: 'good', dur: 56, product: 'Personal Microderm', draft: 489, path: '1075/855351/a0dae8f48ab6afaac42b',
      place: 'Plain wall, even light', text: 'None in the stills', shots: 4, file: 'Original',
      issues: [], pluses: ['product'], gap: ['text', 'short'] },
    { id: 'lindsay', name: 'Lindsay Rodak', grade: 'good', dur: 38, product: 'Lifting band', draft: 481, path: '1076/294470/d291f7f3910f3aefe5d2',
      place: 'Bedroom, warm light', text: 'None in the stills', shots: 4, file: 'Original',
      issues: [], pluses: ['product', 'short'], gap: ['text'] },
    { id: 'chrisk', name: 'Chrisk_39', grade: 'good', dur: 50, product: 'LED light therapy mask', draft: 450, path: '1134/1048904/18f652d629335cc2015c',
      place: 'Plain room', text: 'Title at the start only', shots: 3, file: 'Original',
      issues: [], pluses: ['product'], gap: ['text', 'cuts', 'short'] },
    { id: 'taylor', name: 'Taylor King', grade: 'good', dur: 36, product: 'Lifting band', draft: 447, path: '1161/545190/9bd91891ebefe23e1a4c',
      place: 'Bright room, then a kitchen scene', text: 'None in the stills', shots: 5, file: 'Original',
      issues: [], pluses: ['cuts', 'light', 'short'], gap: ['text'] },
    { id: 'ezera', name: 'Ezera Rodriguez', grade: 'good', dur: 23, product: 'Lifting band', draft: 442, path: '1165/928187/bc632405805f637ddcba',
      place: 'Plain wall, even light', text: 'Hook line in the first second', shots: 4, file: 'Original',
      issues: [], pluses: ['short', 'text', 'product'], gap: ['cuts'] },
    { id: 'tricia', name: 'Tricia Freitas', handle: '@tricia_tries_makeup', grade: 'decent', dur: 29, product: 'PMD Clean', draft: 487, path: '1109/434254/a516073303a7d96075d8',
      place: 'Bathroom (door and towels behind)', text: 'Captions the whole way', shots: 3, file: 'TikTok logo on the file',
      issues: ['bathroom', 'file'], pluses: ['short', 'text'], live: 'TikTok, Dec 11, 4:31 PM' },
    { id: 'abby', name: 'Abby Cruz', grade: 'decent', dur: 195, product: 'Personal Microderm', draft: 486, path: '1158/1360781/cb54e70e6ce4613780fa',
      place: 'Two rooms, window behind her in the second', text: 'None in the stills', shots: 2, file: 'Original',
      issues: ['long'], pluses: [],
      call: 'Likely the clip where Tony said "no one\'s gonna watch a 3-minute video" (5:26 PM). It is the only draft near that length.' },
    { id: 'tiffanie', name: 'Tiffanie R Podzemny', handle: '@tiffpodzy', grade: 'decent', dur: 49, product: 'Personal Microderm', draft: 479, path: '1153/1095684/76184f1300aca85b3dc2',
      place: 'Bathroom (tub and counter behind)', text: 'None in the stills', shots: 4, file: 'Original',
      issues: ['bathroom'], pluses: ['product'], live: 'Instagram, Dec 11, 4:27 PM' },
    { id: 'lisa', name: 'Lisa Roth', handle: '@yaya_roth', grade: 'decent', dur: 42, product: 'Personal Microderm', draft: 454, path: '1091/476383/ebcc0b4fd5dbb49d2c2b',
      place: 'Bathroom (shower curtain), dim', text: 'Her handle as a sticker', shots: 3, file: 'Instagram sticker and end card baked in, 720p',
      issues: ['bathroom', 'file'], pluses: [] },
    { id: 'chidimma', name: 'Chidimma Rita', handle: '@chidimma.rita', grade: 'decent', dur: 66, product: 'LED light therapy mask', draft: 453, path: '1151/600342/db00bb7b474adc570e34',
      place: 'Plain wall, soft but flat light', text: 'Title at the start only', shots: 1, file: 'Same file uploaded twice (TikTok and Reel)',
      issues: ['long'], pluses: [], live: 'TikTok, Dec 11, 4:50 PM',
      call: 'Likely the LED mask clip where Tony wondered whether "a really good Instagram editor" could turn it into a better video (5:30 PM).' },
    { id: 'dreyes', name: 'Dreyes', grade: 'decent', dur: 120, product: 'Personal Microderm', draft: 434, path: '1077/655827/91256b9b4b0f8421a6ba',
      place: 'Bathroom (shower curtain)', text: 'Cannot tell', shots: 0, file: 'Screen recording of the editing app (1180 x 2556)',
      issues: ['bathroom', 'long', 'file'], pluses: [],
      call: 'Likely the first clip Tony played (5:24 PM): "unfinished... the audio seems echoey... more raw footage". Julia names her right after.' }
  ],
  /* The three checks that separate every Decent from every Good or Great. */
  checks: {
    bathroom: { label: 'Filmed in a bathroom', short: 'Bathroom' },
    long: { label: 'Longer than 60 seconds', short: 'Over 60s' },
    file: { label: 'File problem (app logo, screen recording, low resolution)', short: 'File problem' }
  },
  /* What the brand taps after rating: 8 neutral categories, used for every rating.
     Each one points at one thing we can change. */
  aspects: [
    { id: 'creator', label: 'The creator', tells: 'Is this the kind of person they want speaking for the brand', lever: 'Who we invite' },
    { id: 'says', label: 'What they say', tells: 'Are the talking points and claims right', lever: 'Talking points in the brief' },
    { id: 'product', label: 'How the product is shown', tells: 'Is the product clear, in use, shown the way they like', lever: 'Shot list in the brief' },
    { id: 'opening', label: 'The opening', tells: 'Do the first 3 seconds earn the rest', lever: 'Hook ideas in the brief' },
    { id: 'look', label: 'Light and setting', tells: 'Bright or dim, tidy or busy', lever: 'Where-to-film rule in the brief' },
    { id: 'sound', label: 'Sound', tells: 'Clear voice, or echo and noise', lever: 'Brief rule, then the edit' },
    { id: 'length', label: 'Length', tells: 'About right, or too long', lever: 'Length rule in the brief' },
    { id: 'edit', label: 'Cuts, text and music', tells: 'A finished video, or raw footage', lever: 'The editing pilot' }
  ],
  /* The finer reasons Katie's team taps when grading. Each sits under one brand category (aspect). */
  flagsDown: [
    { id: 'light', team: 'Dim or harsh light', aspect: 'look' },
    { id: 'sound', team: 'Echo or noisy sound', aspect: 'sound' },
    { id: 'long', team: 'Too long', aspect: 'length' },
    { id: 'slow', team: 'Slow start, no hook', aspect: 'opening' },
    { id: 'setting', team: 'Bathroom or busy background', aspect: 'look' },
    { id: 'raw', team: 'One long take, feels unedited', aspect: 'edit' },
    { id: 'product', team: 'Product not shown clearly', aspect: 'product' },
    { id: 'file', team: 'File problem (logo, screen recording)', aspect: '' },
    { id: 'fit', team: 'Not the right creator for the brand', aspect: 'creator' },
    { id: 'brief', team: 'Off brief or wrong claim', aspect: 'says' }
  ],
  flagsUp: [
    { id: 'hook', team: 'Strong first 3 seconds', aspect: 'opening' },
    { id: 'light', team: 'Bright, natural light', aspect: 'look' },
    { id: 'sound', team: 'Clear sound', aspect: 'sound' },
    { id: 'cuts', team: 'Fast cuts, good pace', aspect: 'edit' },
    { id: 'text', team: 'Text on screen', aspect: 'edit' },
    { id: 'product', team: 'Product shown in use', aspect: 'product' },
    { id: 'creator', team: 'Right creator, on brand', aspect: 'creator' },
    { id: 'real', team: 'Feels real, not scripted', aspect: 'says' }
  ],
  /* Brand review link: order and notes. Julia, Dec 14: rate 10, a mix of good and bad.
     Good and Decent alternate (5 Good, 4 Decent), the Great one closes the ten. Abby's 3:15 is the extra. */
  review: {
    min: 10,
    order: ['lindsay', 'tiffanie', 'ezera', 'chidimma', 'taylor', 'tricia', 'candela', 'lisa', 'chrisk', 'summer', 'abby'],
    left_out: ['dreyes'],
    notes: [
      { id: 'window', title: 'Film by a window, not in the bathroom', why: 'Daylight gave the clearest videos. Bathrooms were the darkest, busiest backgrounds.' },
      { id: 'length', title: 'Keep it under 60 seconds, aim for 30', why: 'The strongest videos so far run 23 to 56 seconds.' },
      { id: 'hook', title: 'Open on the product, with a line of text on screen', why: 'People decide in the first 3 seconds whether to keep watching.' },
      { id: 'file', title: 'Send the original video file', why: 'No app logos and no screen recordings, so you can reuse every video.' },
      { id: 'cast', title: 'Invite more creators like your favorites', why: 'Your ratings here tell us whose style to look for next.' }
    ]
  }
};
