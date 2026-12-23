# Brief review in Dashboard

Draft 1, Dec 23 2026. For the Dashboard build.

**What it does.** Dashboard takes a campaign's brief as it stands, checks it against what we know makes creators film better videos, and proposes specific changes. A person accepts, edits or rejects each one. Nothing in the brief changes on its own.

**Why.** Creators film what the brief says, and briefs today are long and miss the things that separate a great video from a decent one (light, background, product shown early, a personal first line, length). Katie fixes this by hand in revisions, after the video is already filmed.

**Where it comes from.** Proposed by Julia in the Dec 17 debrief with Katie: "You put the brief that the brand gave, and then you look if it's understandable and if it has enough. And then we have a little AI that gives recommendations on what could be better, and then we make the final brief." Katie agreed PMD's brief was too long. Everything else in this file is a draft and is marked where it is a guess.

---

## 1. How it works

1. **Pick a campaign** in Dashboard. Works on a draft brief or one that is already live.
2. **Dashboard gathers** the brief, the campaign facts, and what we learned from this brand's past campaigns if there are any (section 3).
3. **Dashboard runs the checks** (section 4) and writes suggestions (section 5).
4. **A person reviews** each suggestion: Accept, Edit, or Reject with a few words on why.
5. **Dashboard shows the revised brief** next to the current one, ready to copy into the admin brief editor. It does not write to the campaign.
6. **Verdicts are saved** and used as examples the next time, so it learns what we accept and reject.

**Who reviews.** Open. Julia's idea on Dec 17 was Des, with Katie as the last check.

**If the brief is already live.** Creators may have filmed. Dashboard marks each suggestion as "safe to change now" (wording, cuts) or "next campaign" (a new ask creators have not seen), and says how many creators have already submitted.

## 2. Start without building anything

Before any Dashboard work: run the prompt in section 7 by hand through the Dashboard bot on the next PMD Beauty and Crocs briefs, and have Katie mark each suggestion useful or not. If fewer than half are useful, fix the prompt before building screens.

## 3. What goes in

**The brief** (field names from the backend, `brand_collabs` brief):

| Field | What it is |
|---|---|
| `about_brand` | Short text about the brand |
| `brand_note` | The note from a named person at the brand |
| `creator_content.content_ideas` | Content ideas, a list |
| `creator_content.talking_points` | Talking points, a list |
| `brand_guidelines.dos` / `.donts` | Do's and don'ts, two lists |
| `caption_post_requirements` | Hashtags, tags, caption rules |
| `post_requirements` | Deliverables per platform |
| `usage_permissions` | Rights lines. Read only: never suggest changes here |

**Campaign facts:** brand, products and what each one does, gifted or paid, platforms, whether drafts are reviewed, how many creators have accepted and submitted.

**What we learned from this brand before** (empty for a first campaign):

- Katie's grades on past drafts (not good, decent, good, great) and her revision requests.
- The brand's answers from the review link: its ratings, its few words per video, and Agree / Not sure / Disagree on each of our suggestions.
- Suggestion cards already agreed for this brand, for example the five Crocs cards and the four PMD cards.

**House rules** that apply to every brief (section 4, group B).

## 4. What it checks

Each check produces zero or more suggestions.

**A. Is the brief easy to act on?**

1. **Length.** Count words and lines per section. Flag a brief a creator cannot read in about a minute. The exact limit is not agreed; starting guess: 250 words in total and 5 lines per list.
2. **One ask per line.** Split lines that hold two asks. Merge lines that say the same thing twice.
3. **Can a creator act on it?** Flag lines that describe a feeling and no action ("keep it authentic") and propose what to do instead.
4. **Contradictions.** For example "be natural" next to a word-for-word script, or a title that says one thing and bullets that say another.
5. **Examples that mislead.** Flag any sample line a creator could copy that would be untrue for them. In the Crocs brief, the sale example led creators to say they bought shoes that were gifted.
6. **Order.** The three things that matter most for this brand come first.

**B. Does it cover what makes a video great?** Add a line only when the brief is missing it.

7. **Light.** The face and the product are bright and easy to see.
8. **Background.** Clear and well lit.
9. **Product early.** The product is shown in use in the first 3 seconds.
10. **A personal reason.** Why this creator likes it, in their own words.
11. **Length of the video.** Under 60 seconds, around 30 is ideal.
12. **A sharp file.** Export in full quality, the original file with no app logo on it.
13. **Brand must-haves** stated by the brand, for example PMD's bare skin.

**C. Is anything risky?** These are flags for a person. Dashboard does not rewrite them.

14. **Disclosure.** The brief asks for the required disclosure, and nothing in it suggests the creator bought a gifted product.
15. **Claims.** Lines that push a creator to make a health or results claim they cannot support.
16. **Lines the brand may not want.** For example a "faceless is fine" line when the brand's best videos all show the creator.

## 5. What comes out

A short summary, then a list of suggestions, most useful first, at most 8.

```json
{
  "campaign_id": 123,
  "summary": {
    "words_now": 412,
    "words_after": 236,
    "top_three": ["Cut the talking points from 9 to 4", "Add a line on light", "Remove the sample caption that says 'I bought'"]
  },
  "suggestions": [
    {
      "id": "s1",
      "kind": "add",                       // add | rewrite | cut | merge | reorder | flag
      "field": "brand_guidelines.dos",
      "current": null,
      "proposed": {
        "title": "Get the lighting right",
        "detail": "The best videos are bright, and your face is easy to see. Daylight works best. A ring light helps too.",
        "why_for_creator": "Good light makes the biggest difference to how your video looks."
      },
      "reason_for_us": "4 of the 6 Decent drafts in campaign 123 were filmed in a bathroom or a dark room.",
      "evidence": [{"type": "draft_grade", "ref": "campaign 123, Katie's grades"}],
      "check": 7,
      "when": "now",                       // now | next_campaign
      "confidence": "high"                 // high | medium | low
    }
  ],
  "flags": [
    {"check": 14, "field": "creator_content.talking_points", "current": "…", "note": "This sample line says the creator bought the product. It was gifted."}
  ]
}
```

**Rules for every suggestion**

- It quotes the current line exactly, or says there is none.
- `reason_for_us` names real evidence (a grade count, a brand answer, a house rule number). If there is none, confidence is low and it says "no evidence from this brand yet".
- `reason_for_us` is never shown to creators or to the brand. Only `proposed` is.
- Numbers show how they were counted ("4 of 6").

## 6. How the proposed lines must read

These come from Julia's and Katie's rulings on the PMD and Crocs cards, Dec 15 to 23.

- **Shape:** a short title and one line of detail, written to the creator as "you", like the brief rows in the app.
- **Say the principle, not a literal rule.** Katie: creators take rules literally. "Keep your background clear and bright", not "film by a window, not the bathroom".
- **Say what to do, not what to avoid**, where possible. "Show yourself wearing them", not "take the tags off".
- **No comparisons that need decoding.** Not "a background that isn't darker than your face".
- **The why is a reason for the creator**, in one sentence. Never evidence about other creators' videos.
- **Plain words, the way Julia or Katie would say it out loud.** No sales tone, no long dashes.
- **Never name or describe a real creator** as the weak example.

Lines already approved, to reuse as they are: "Get the lighting right", "Keep it under 60 seconds" / "Around 30 seconds is ideal.", "Tell us WHY you love them", "Show yourself wearing the Crocs clogs".

## 7. The prompt (draft)

```
You review creator briefs for Benable. A brand gifts or pays creators to film a short video, and the brief is the only instruction the creator reads before filming.

You get: the brief as JSON, the campaign facts, what we learned from this brand's past campaigns (may be empty), and our past accepted and rejected suggestions.

Your job: propose at most 8 changes that would most improve the videos creators film. Fewer is better. If the brief is already good, say so and propose nothing.

Work in this order:
1. Read the brief as a creator who has 60 seconds. Note what you would skip and what you would misread.
2. Run checks 1 to 16 below. [paste section 4]
3. For each problem, write one suggestion in the output format. [paste section 5]
4. Write every proposed line by the voice rules. [paste section 6]
5. Rank by how much the change would improve the videos, using the evidence you were given. Cut everything past 8.

Hard rules:
- Never change usage_permissions, deliverables, payment or deadlines. If one looks wrong, raise a flag.
- Never invent evidence. If you have none, say "no evidence from this brand yet" and set confidence to low.
- Never add a line the brief already covers in other words.
- Checks 14 to 16 are flags only. Do not rewrite those lines.
- Prefer cutting to adding. The revised brief must not be longer than the current one unless the brief was missing a must-have.
- Output the JSON only.
```

## 8. How we know it works

Compare campaigns whose brief went through the review with the ones before it, per brand:

- Share of drafts Katie grades good or great.
- Share of drafts that need a revision.
- Brief length before and after.
- Share of suggestions accepted as they are, edited, and rejected. If fewer than half are accepted or edited, the prompt needs work.

## 9. Open

- Who reviews: Des, Katie, or both.
- Does the brand see the suggestions before the brief changes, or only the new brief?
- The length limit in check 1 is a guess.
- Whether Dashboard should write accepted changes into the campaign later, once we trust it. In this draft it never does.
- Where graded drafts and review-link answers live for Dashboard to read. The review-link answers are not stored on our side yet.
- A first campaign has no evidence, so only groups A and C and the house rules apply. Is that useful enough?
