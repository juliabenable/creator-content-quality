/* Review link version 3. Written after the Dec 15 2026 call (Julia, Katie, Tony joined 2:41 to 2:46 PM ET).
   Source: the Granola recording "Improving Content Quality - quick review for PMD" (not_pz8a1q33n2kh81).
   copy:  every line the brand reads in version 3, in one place. Copywriter pass applied Dec 15 (contractions, "Creator fee", no "this week").
          Locked: "Rate this video" (Julia), the four words, and Tony's two questions.
          First screen redone Dec 16 2026 after Julia: "Clean that up copy wise" and "You shouldn't say that: We mixed
          stronger and weaker videos on purpose". Nothing the brand reads may say or hint that the ten are a mix.
          Same day, Julia on the copywriter's title "Rate 10 of your first PMD Beauty videos": it "really doesn't mean
          anything to them. I don't see the value. Why would I do it? The big bold thing should say 'why.'" and "I want to
          focus on feedback and how feedback helps improve the next campaign". So h1 is the why and the line under it is
          the ask. Six versions went to her in chat. Julia, Dec 16: "Use version 2", which is this h1 with this
          line under it. Decided.
   notes: what PMD sees after the 10 videos, one card at a time, with Disagree / Not sure / Agree.
          title + brief are the line as a creator would read it in the brief (Julia, Dec 15: "make the cards of
          recommendation like what we would say to the creator briefs"). The app's own brief rows are a short
          title and one line of detail, so these are too. why is the reason we would give the creator, and it is on
          the card (Julia, Dec 16, on the bathroom count: "This why is not something we want to say to creators").
          seen is what we saw in the ten. It is for the hub only: the brand never reads it.
          status, who and said are for the hub.
   bookUrl: where "Pick a time" goes. Katie's 30-minute Calendly, the one she gives brands (Julia, Dec 16: "find
          Katie's calendar", "calendly link"). Her 15-minute link is the one she texts to creators.
   later: raised on the call, not agreed as a brief line. The hub lists them. The brand does not see them.
   Quotes are from the recording's transcript, so the wording is speech, not writing. */
window.CQ3 = {
  call: 'Dec 15, 2026',
  bookUrl: 'https://calendly.com/katie-scalzo/30min',
  copy: {
    start: {
      h1: 'Your feedback makes your next campaign better',
      lede: 'Rate {n} of your first {brand}\u00a0videos and tell us why in a few words.',   /* \u00a0 is a no-break space: it keeps "PMD Beauty videos" on one line */
      lede2: '',
      cta: 'Start',
      fine: 'About {mins} minutes.',
      fine2: 'Your answers go to our team, not to the creators.'
    },
    rate: { q: 'Rate this video', sent: 'You sent', paid: 'You paid' /* Tony's words, Dec 16, replacing "Received" and "Creator fee" */, next: 'Next', last: 'Next', change: 'Change', half: 'Halfway. {left} to go.' },
    why: { great: 'What made this one really great?', other: 'What could have been better?', placeholder: 'A few words is plenty' },
    bridge: {
      h1: 'One more step: our suggestions for your next brief',   /* Julia's wording, Dec 16 */
      lede: 'Review and add your own.',   /* Julia's wording, Dec 16 */
      cta: 'See our suggestions',
      fine: 'About 1 minute.',
      back: 'Back to the videos'
    },
    notes: { label: 'For your next creator brief', why: 'Why', no: 'Disagree', unsure: 'Not sure', agree: 'Agree' },
    add: { label: 'One last thing', h1: 'Any other instructions you\'d like to add?' /* Julia's wording, Dec 16 */, placeholder: 'Something every creator should know next time', cta: 'Send to Benable' },
    sent: {
      kicker: 'Sent. Thank you.',
      h1: 'Next: let\'s get on a call to\u00a0plan your next campaign',   /* Julia's wording, Dec 16 (first "and set up", then "to plan"). It replaced a line about Katie's team reading every answer: "that's not good - remove and focus on" this. */
      cta: 'Pick a time'
    }
  },
  /* The ten videos of version 3 and their order. Picked by the Benable Dashboards bot on Dec 15 2026 from the PMD drafts
     Katie had graded by then, and passed on by Julia ("here is the suggestion from dashboard"). Built around pairs:
     the same device at different grades. Alternating, ending on Great. Versions 1 and 2 keep the Dec 14 ten. */
  order: ['candela', 'tiffanie', 'chrisk', 'chidimma', 'ezera', 'dreyes', 'ellie', 'tricia', 'jessica', 'summer'],
  picked: { by: 'the Benable Dashboards bot', when: 'Dec 15, 2026', graded: { great: 2, good: 10, decent: 9 } },
  /* Two drafts the earlier pages do not have. File paths from Benny (Dec 15), length read from the files. */
  drafts: [
    { id: 'jessica', name: 'Jessica', grade: 'great', dur: 19, product: 'Lifting band', draft: 491, path: '1138/916109/1e7e8c938beca6864bf5',
      place: 'Bright room', text: '', shots: 0, file: 'Original, 1080 x 1920', issues: [], pluses: [] },
    { id: 'ellie', name: 'Ellie Brumley', grade: 'good', dur: 34, product: 'PMD Clean', draft: 531, path: '1084/777156/25e82ad30366c0baf5f9',
      place: 'Plain wall', text: '', shots: 0, file: 'Original, 4K', issues: [], pluses: [] }
  ],
  /* What the bot said about each pick. Its words. I checked only what stills can show. */
  why10: {
    candela: 'Opens on the result ("look at all the dead skin it got off my face"), plain wall, even light.',
    tiffanie: 'Bathroom, but the product is clear. Pairs with Candela.',
    chrisk: 'A talking-to-camera story about routines and consistency.',
    chidimma: 'Over 60 seconds, flat light. Pairs with Chrisk.',
    ezera: 'Short, with a text hook in the first second, but opens on the product instead of a personal line.',
    dreyes: 'Filmed in a bathroom, over 60 seconds, and the file is a screen recording of her editing app. It\'s the strongest test of whether PMD minds those things as much as we do.',
    ellie: 'Graded since Dec 11, and the only Good PMD Clean video.',
    tricia: 'Short, with captions, but filmed in a bathroom and the file has a TikTok logo. Pairs with Ellie.',
    jessica: 'A different kind of Great: a short voiceover hook ("Any beauty treatment that lets me multitask has my attention"), hands-free, music.',
    summer: 'The benchmark: text on screen the whole way, product shown in the first second, fast cuts, 4K original file.'
  },
  mix: [
    'Every PMD device appears at more than one grade: Microderm (Good, Decent, Decent), LED mask (Good vs Decent), PMD Clean (Good vs Decent), Lifting band (Great, Great, Good).',
    'Each of the three Decent rules is tested: bathroom (Dreyes, Tiffanie, Tricia), over 60 seconds (Dreyes, Chidimma) and file problems (Dreyes, Tricia).',
    'Tricia is the useful outlier. She\'s short and has text on screen like the Great ones, so if PMD rates her well, our "bathroom and logo" rules matter less to them than we think.'
  ],
  notes: [
    { id: 'light', title: 'Film in natural light',
      brief: 'Face a window so the light is on your face, not behind you. No daylight? Use a ring light.',
      why: 'Good light makes the biggest difference to how your video looks.',
      seen: 'Daylight on the face made the biggest difference in the videos we watched.',
      status: 'agreed', who: 'Julia and Katie, Dec 15',
      said: [
        ['Julia, 3:14 PM', 'first would be like film in natural light.'],
        ['Katie, 3:05 PM', 'maybe the thing is natural light.'],
        ['Katie, 2:39 PM', 'if you\'re in a bathroom or like you\'re, or somewhere where your lighting isn\'t good, like add a ring light'],
        ['Katie, 2:58 PM', 'she needs to like flip it and be in front of the window, not have the window behind her.']
      ] },
    { id: 'standout', title: 'Keep your background clear and bright',
      brief: 'Tidy up what\'s behind you and make sure it\'s well lit.',
      why: 'A dark or busy room pulls the focus away from you and the product.',
      seen: 'In a few videos the creator gets lost in a dark or busy room.',
      status: 'agreed', who: 'Julia and Katie, Dec 15. Title reworded Dec 16: Julia found "Stand out from your background" contradictory to the points under it.',
      said: [
        ['Julia, 3:14 PM', 'make sure that the background isn\'t too dark compared to your face, but make sure your face does detach nicely.'],
        ['Katie, 2:51 PM', 'have like a clear background, make sure your background\'s not too dark.']
      ] },
    { id: 'room', title: 'Skip the bathroom and dark rooms when you can',
      brief: 'Film in the brightest room you have, during the day if possible. If the bathroom is the only option, add a ring light.',
      why: 'Bathroom lighting usually isn\'t the best, and a dark room makes the video look dim.',
      seen: '{bath} of the {n} in the link were filmed in a bathroom, and several looked filmed at night.',
      status: 'agreed', who: 'Julia and Katie, Dec 15. Tony on Dec 11: "Probably a good idea."',
      said: [
        ['Katie, 3:05 PM', 'like we find bathroom lighting not to be the best.'],
        ['Julia, 3:14 PM', 'as much as possible avoid, uh, filming in your bathrooms.'],
        ['Katie, 3:14 PM', 'That or a dark room. \'Cause a lot of them look like they\'re filming at night after like their regular job.'],
        ['Katie, 2:38 PM', 'I have some bathroom videos that are great, right?']
      ] },
    { id: 'length', title: 'Keep it under 60 seconds',
      brief: 'Around 30 seconds is ideal.',
      why: 'Short videos keep people watching.',
      seen: 'Of the {n} in the link, the ones Katie graded Good or Great run {lo} to {hi} seconds.',
      status: 'agreed', who: 'Tony, Dec 11. Not discussed again on Dec 15.',
      said: [
        ['Tony, Dec 11, 5:45 PM', 'limit videos to a minute to avoid longer length videos'],
        ['Tony, Dec 11, 5:29 PM', 'it\'s 30 seconds. It\'s made for UGC. It\'s fast cuts. Like, that\'s what we should go for.']
      ] }
  ],
  later: [
    { title: 'Upload the original file, so the post is as sharp as the draft', status: 'open', who: 'Katie raised it, Julia liked it. The cause is not known yet: Katie said to ask Olivia.',
      said: [['Katie, 2:50 PM', 'the video I approve, then the one that goes live is like just like a notch or 2 down from like the quality that we had in Portal.'], ['Julia, 2:52 PM', 'Yeah, that\'s a really good one.']] },
    { title: 'A hook line that worked', status: 'open', who: 'Julia asked, no answer yet.',
      said: [['Julia, 3:15 PM', 'is there anything from the transcript that we think worked particularly well?']] },
    { title: 'Cut the slips, and use a few different shots', status: 'proposed', who: 'Katie and Julia, in passing.',
      said: [['Katie, 3:31 PM', 'edit that out of the video.'], ['Julia, 3:31 PM', 'some cuts and different shots, right? It\'s very dynamic.']] },
    { title: 'Do not over-edit', status: 'proposed', who: 'Katie, on a Crocs video with a transition on every shot.',
      said: [['Katie, 2:52 PM', 'It\'s just like too many elements.']] },
    { title: 'A video example next to each line of the brief', status: 'proposed', who: 'Katie.',
      said: [['Katie, 3:16 PM', 'I think we almost, if possible, include a video example of each one.']] }
  ]
};
