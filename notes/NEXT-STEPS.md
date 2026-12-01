# Arha v5: next steps (read this first)

Updated 1 Dec 2026 (owner's change list, section 00); first written 13 Nov 2026 so a fresh session can continue with no chat history. Branch `v5`.
Preview: https://arha-v5.pages.dev (Cloudflare Pages builds `python tools/build.py` -> `dist/` on every push to `v5`;
noindexed).

## 00000. 1 Dec 2026: owner review fixes + reference-fidelity pass, committed locally on v5, NOT pushed (wait for "ship")
- Review fixes (3b01707): no gold W ornaments or logo tiles; doctor cards show the 107 sign cropped to each doctor's
  name, profile heroes the whole sign (TODO: real portraits); compact map card in the Visit panel; plain uppercase labels;
  blog meta under titles; affiliations hidden; gallery without an orphan; calm Our work page.
- Fidelity pass: Technology = sticky group titles + large 4:3 clinic-photo cards, "Get in touch" form card, photo CTA band,
  "Why it matters" list. Home = "Services we provide" list + photo, dark "New patients" band. Reviews = one featured review
  (site.yaml reviews_spotlight) above the cards. Location = dark "Get ready to smile" split band with a dark static map.
  Case template = Patient + story beside a tall face slider, stacked close-up pair with arrows, black "more" band with
  greyscale thumbs (render with ARHA_CASES_DEMO=1). Understanding = rounded hero band. Pediatric = rounded hero, statement,
  three alternating rows (licensed stock of models, never presented as patients). Treatments = dark navy intro band.
- Side-by-sides: review/polish-dec/fidelity/. Lighthouse home mobile: 96-99 perf across runs (median 97-98, earlier
  build 99 on the same machine), a11y 100, BP 100, CLS 0. SEO 69 = the preview's noindex.

## 0000. 1 Dec 2026: grouped main menu (owner: "very cluttered"), committed locally on v5, NOT pushed
- **6 top-level items** (`main` in content/nav.yaml): About (About the founder, Our doctors, The practice, Gallery) ·
  Explore treatments (All treatments, Pediatric dentistry, Understanding your treatment) · Technology & innovation ·
  Our work · Dental tourism · Getting here & parking. Every page and URL is unchanged; only the grouping moved.
- **Type and bar:**
  - Barlow Condensed 500, 13px, uppercase, .12em tracking (the top-bar label font).
  - Centred, with even gaps of clamp(28px, 2.9vw, 48px): 30px at 1024, 42 at 1440, 48 at 1920.
  - The bar is 48px with a 1px gold hairline on top. Current section: gold text and underline.
- **Dropdowns** (site.js "main menu dropdowns"):
  - Near-black panel that fades and rises 8px over 200ms, with a gold underline on hover/current.
  - Opens on mouse hover, click, Enter/Space, ArrowDown (focuses the first link) and tap.
  - Esc closes and returns focus. Outside click or tabbing away closes it. aria-expanded/aria-controls are set.
  - The sticky bar never slides away while a dropdown is open.
- **Drawer:** the same grouping as expandable sections (About, Explore treatments), then the four single links, then Contact.
- **QA:**
  - Menu fit at 1024/1280/1366/1440/1536/1920 and 1920 @125%: one line, centred, even gaps, nothing clipped, no overflow.
  - Behaviour checks 31/31 (mouse, keyboard, touch, reduced motion, drawer).
  - Home Lighthouse mobile 99/100/100, CLS 0. Shots in review/polish-dec/menu-v2/.

## 000. 1 Dec 2026: polish round (motion, reviews, floating button, map, menu fit, Technology page), committed locally on v5, NOT pushed
Do not push until Viraaj says "ship". Owner items: notes/TO-CONFIRM.md, "Polish round" section. Motion notes: notes/motion.md.
- **Floating button:** the two side tabs and the call bar's "Book a consult" are gone. There is one 56px navy round button
  (calendar icon, gold) at the bottom right (52px on phones, above the docked call bar). It appears after the hero (fade and
  rise) and hides over the footer and while the cookie banner is open. Tapping it opens a small panel with the two consults
  (reasons pre-filled), and the icon turns into an ×. It closes on outside click, Esc, focus leaving or a second tap.
  `aria-expanded` and `aria-controls` are set. Markup: `.fab` in base.html. Script: "floating consult" in site.js.
- **Top bar:** WhatsApp chat removed (Call us now, Arrange a call back, Email, Clinic tour (360°), Open now).
- **Labels:** "Explore treatments" (menu, drawer, breadcrumbs) and "Pediatric dentistry" (menu, H1, nav label). URLs unchanged.
- **Menu fit:** all 10 items on one line, evenly spread, 1200-1920+ (15px, 16px from 1600). It wraps to two lines at 992-1199,
  with no clipping or horizontal scroll at any width, including 1920 at 125% zoom. The underline draws in from the left.
  On desktop the menu bar is sticky: it gets a shadow, slides away when scrolling down and comes back when scrolling up.
  On phones the navy header does the same.
- **Google reviews** (home + /reviews/): uppercase letter-spaced heading, then 5.0 ★ | 33 Google reviews with a small G.
  Cards are 3 across, 2 on tablet, and a swipe row on phones. Each card has an exact pull quote, first name + initial,
  stars and "Google review". "Read more" opens a dialog with the full text. On desktop the home row drifts one card
  every 6 s (paused on hover/focus, off with reduced motion). The page ends with an outlined "Read all reviews on Google".
  The /reviews/ page shows every review as a grid. Removed: the W mark, the one-at-a-time view and prev/PAUSE/next.
- **Location:** the address leads, with a 16:10 map card beside it (max 420px). The map is a local SVG preview (Peddar
  Road, Haji Ali, Kemps Corner, Jaslok Hospital, the Arha pin), and "Show map" loads Google only on tap. Inner pages have a
  slim 220px strip in the same style. All H2s are now navy (the blue-grey looked washed out).
- **Technology & innovation:** rebuilt as a calm hero (crumbs, tagline, Call + Book), an intro statement, then three groups
  (Diagnosis & planning / Treatment / Comfort, cleanliness & care). Each item is an H3, one line and a clinic photo,
  alternating left and right. After the first group comes a dark CTA band. Then the comfort list, five "Why it matters to
  you" blocks and a closing CTA band. Only equipment seen in Arha's photos.
- **Understanding your treatment:** one accordion per treatment (the first one open). The chips jump to a treatment and open it.
- **Pediatric dentistry:** the home-care tips are calm rows beside a sticky heading (previously a 3 + 2 card grid).
- **Our work case pages:** a before/after drag slider (mouse, touch, arrow keys; the range input is labelled) whenever
  both photos exist. Without JS, the two photos sit side by side. Fixed: the slider had 0 width inside the `.ba` grid.
- **Motion:** reveals are 20px / 0.75s ease-out, staggered 90ms (max 450ms), once only. Images settle from a 1.06 zoom.
  Photo tiles lift and zoom 1.05 on hover. Button arrows ease. The first block's text eases in on load (visible from the
  first frame). Everything is off with prefers-reduced-motion.
- **Fixes:** the for-patients overlay cards now align at 1024 (two-line heading/text slots at 992-1279). The label font
  (Barlow Condensed) is preloaded, which removed the home page layout shift (CLS 0.019 -> 0).
- **QA (1 Dec):**
  - shots.py at 1440/1024/768/390: no overflow, and the card-row audit is clean.
  - Interaction checks: 46 of 47 pass. They cover the floating panel (mouse, keyboard, touch), sticky menu/header,
    reviews (3 in view, swipe, Read more, drift, hover pause), map, reduced motion, and CLS < 0.01 on 4 pages at both widths.
  - The one failure is the old slider harness, which binds its own listener. A separate test running the real site.js
    on the slider passes drag (mouse at 1440, touch at 390) and arrow keys.
  - Menu fit: OK at 1024/1200/1265/1280/1366/1440/1536/1905/1920 and at 1536 x 125%.
  - Lighthouse mobile home, before -> after: 99/92/100 -> 99/100/100. SEO 69 is the noindex, as intended.
  - Call-back form: Turnstile does not complete under automation, so the form still needs a manual test.
  - Screenshots: review/polish-dec/compare/.

## 00. 1 Dec 2026: owner's change list (header, home, new pages), committed locally on v5, NOT pushed
Do not push, merge or deploy until Viraaj says "ship". Open owner items: notes/TO-CONFIRM.md, top section.
- **Header:** wordmark only (`tools/logo.py --header-only` writes `static/brand/logo-header-{light,dark}.svg`: the
  DENTAL CARE line is left-aligned under ARHA, then nudged up 6px in CSS). The top bar has Call us now, Arrange a call back
  (a `<dialog id="callback">` form, kind `callback`, sent to the same Apps Script endpoint), WhatsApp chat, Email and Clinic
  tour (360°), plus the open/closed status at 1280 and wider. The right side holds the short address and Book Appointment + WhatsApp us.
  The menu is a near-black bar with 10 items (`nav.main` in content/nav.yaml). Labels wrap onto two lines at 992-1279,
  and phones get the drawer.
- **Floating consults:** vertical tabs on the right edge at 768 and wider, low down so they clear the menu. They hide over the
  footer and while the cookie banner is open. On phones there is one "Book a consult" button docked in the call bar,
  which opens the two choices. Each links to `/contact/?treatment=..&reason=invisalign|complimentary#book`, and `site.js`
  pre-fills the message.
- **Home:** five sections only (`templates/home.html`, `content/home.yaml`): the 360° box and why-Arha H1, Introducing Dr.
  Nikhil, six problem tiles (stock close-ups, credited), Google reviews, and the location (`_location.html`, click-to-load
  map, Dentist JSON-LD with sameAs). The 360° viewer is Pannellum 2.5.6 in static/vendor and loads only on tap.
- **New pages** (`owner_pages()` in tools/build.py): /our-doctors/, /technology-and-innovation/, /gallery/, /reviews/,
  /understanding-your-treatment/, /getting-here/, /our-work/ (+ /our-work/<slug>/ per consented case). Children's
  dentistry moved to /childrens-dentistry/ (301 from both old URLs). About the founder = /doctors/dr-nikhil-v-jain/.
  /treatments/ is now an intro band + 3 grouped link lists (`treatment_groups` in nav.yaml).
- **Design rules applied:** no eyebrow labels (removed from the treatment, emergency, for-patients, international and blog
  templates) and no 01/02 step counters (now a short gold rule). Doctor names are letter-spaced name plates.
- **Build:** vendor files are hashed before site.js (site.js references them). All maps are click-to-load.
- **QA (1 Dec):** no overflow on any page at 1440/1024/768/390. Card-row audit clean apart from the pre-existing
  /for-patients/ overlay cards at 1024. The interaction checks pass: call-back dialog (open, validation, Esc,
  drawer), maps, the floats (visible, hide over the footer, no overlap), reason pre-fill, 10 menu items fit at 1024/1440,
  360° viewer (lazy, drag, keys). Lighthouse mobile home: 99/100/100/69 (SEO = noindex only), same as before.
  Turnstile reports error 110200 on 127.0.0.1 only (domain not allowed); recheck the call-back form on arha-v5.pages.dev after the push.
- Screenshots: review/owner-dec/before, review/owner-dec/after.

## 0. 16 Nov 2026: owner fixes (alignment, images, polish), pushed to v5
- **Cards:** every card grid has one 4:3 media box (object-fit: cover); home cards, blog cards and "more from the blog" use
  CSS subgrid, so headings, body text and buttons start on the same line across a row (flex fallback without subgrid).
  The home film is re-cut at 4:3. Related-treatment and team cards push their button to the bottom.
- **Blog listing:** topic chips in one centred row above an even 3/2/1-column grid; quiet meta line (small sans,
  category + minutes), sentence-case chips, small outlined "Read more" button. The same meta line is on the posts.
- **Images:** all Western studio stock is gone. Stock is now Indian patients and families (Unsplash only) in one warm grade
  (stock_grade in tools/v5_media.py); real clinic photos on the root-canal home card and the general-dentistry hub.
  Full list with source URLs and licences: notes/IMAGE-SOURCES.md (the v4 list is in IMAGE-SOURCES-v4-archive.md).
  New Unsplash originals are src-assets/stock/v5/in-*.jpg; the people library is src-assets/stock/people/ (provenance
  in `git show c45ca34:tools/people.json`).
- **QA:** a card-row alignment audit (media heights, heading tops, button tops per row) is clean on all 30 pages at
  1440/1280/768/390, with no horizontal overflow.

## 0b. 17 Nov 2026: owner follow-up (cache, image fixes, doctor-photo slots)
- **Cache:** the build content-hashes every file in `dist/static/` (`name.<sha256[:8]>.ext`) and rewrites every reference
  (`hash_assets()` in tools/build.py); `_headers` serves `/static/*` as `immutable`, 1 year. A changed photo gets a new
  URL, so nobody sees an old cached copy. Source files in `static/` keep plain names. A reference to a missing file fails the build.
- **Images:** 11 slots replaced and 7 re-framed (headroom, faces fully in frame at 1440/768/390). The list is in
  notes/IMAGE-SOURCES.md, generated by `tools/image_sources.py`. Rerun it after any image change; it fails on a stock photo
  with no credit or one file used twice. `media.yaml` takes `pos` (CSS object-position).
- **QA tools kept in the repo:** `tools/qa/crops.py BASE OUT` (every photo as rendered at 1440/768/390 as contact sheets),
  `tools/qa/shots.py` (full-page shots + card-row audit), `tools/qa/ba.py` (before/after element shots).
- **v5_media.py** now drops manifest entries for slots deleted from media.yaml.

### 17 Nov, later: editorial image pass (owner: "stock still doesn't feel premium")
- Style reference studied (a UK practice site; never name or link it in the repo): soft daylight, cream/greige
  backgrounds, low saturation, lifted shadows, lots of interiors and close details. Its people photos are mostly posed
  beauty stock, which the owner ruled out, so Arha keeps the treatment and uses candid moments instead.
- Order of choice per slot: Arha's own photo (3 side cards now show real interiors: X-ray unit, reception, treatment
  room; the cta-emergency slot also has the consultation room but no page renders it yet) -> interior or detail stock (chair under a lamp, hands with an aligner case, instruments by a
  window, window light on a treatment couch, bathroom morning light) -> candid Indian people mid-moment.
- One grade for all stock (`stock_grade`, 17 Nov): half-strength grey-world white balance, saturation -20%, warm shift,
  soft contrast, lifted blacks, gamma 0.9 lift. Real clinic photos are not graded.
- Rules held: no person twice (the generator fails on a reused file; people checked by eye), every head in frame at
  1440/768/390 (`tools/qa/crops.py` sheets + hero shots), portrait sources never in 1440x770 heroes (they crop to a band
  across the head). Unsplash only this round (Pexels/Pixabay allowed by the brief, not needed).
- Rejected on review: a grandfather whose head touches the source's top edge, a studio-grey backdrop, a crying toddler,
  crystals mistaken for an aligner, a non-Indian subject. Downloaded but unused files stay in src-assets (git-ignored).
- Style board for the owner: review/editorial-17nov/style-board-side-by-side.jpg (local only: it contains the
  reference site's photos, so it is never published or committed).
- Implants hero (17 Nov, night): a new single-subject photo replaced the two-friends photo, whose friend's head was cut
  at 768. The source is flipped so the woman sits left. Zoom is 1.25, the maximum before the 1920 file drops out, and the
  crop is anchored left so the soft-focus shelf at 62%+ of the source stays out of the 768x500 tablet box and sits behind
  the text card at 1440.

### `cta-emergency` (real consultation-room photo) is built but not shown: recommendation
- Not placed, because no page has room for it without a design change. The emergency page is single-column on purpose
  (hero, full-bleed operatory photo, one centred accordion card, then the dark "We're here when you need us" call band).
  The side card belongs to the two-column treatment layout (`.tbody__grid`). The for-patients "Popular treatments" row is a
  fixed 3-up grid, so a 4th card would leave an orphan.
- Recommended, if the owner wants it: turn the emergency call band (`.ecta`) into a split band, with the photo on the left
  (4:5 at 1440, stacked above the text at 768/390) and the existing heading, text and two buttons on the right. That is
  one template block plus about 10 lines of CSS. The slot already exists (`cta-emergency` in content/media.yaml, the
  planning-room photo, ratio 3:5; change it to [4, 5] at the same time).
- Until then the slot is harmless: it builds two small image sets that no page references.
- The photo itself IS on the site now: the for-patients "Changing your smile?" card uses it (`fp-smile`, 4:5).

### 17 Nov, night: full-site visual QA (30 pages x 1440/768/390)
- Fixed: for-patients cards no longer repeat the kids and smile-design side-card photos (`fp-kids` = toothbrush detail,
  `fp-smile` = the real consultation room); treatment side card centred at 768 (it sat left at 480px under full-width
  blocks); `tools/image_sources.py` keeps one section per round (re-runs used to stack copies) and lists new slots.
- Checked and left as is: trip-planner Next bar, the map band and one blank side card were full-page-capture artifacts
  (sticky bar, lazy Google embed, decode timing), fine in a real viewport. The emergency H1 is italic on purpose
  (`.ehero h1`). Long "Related treatments" pills wrap to two lines at 390 (cosmetic). Country chips scroll sideways at
  390 by design. The missing-teeth hero hides a third person behind the text card at 1440, with no visible face cut.
- Still repeated by design: a blog/treatment page's image also appears on cards that link to it (blog listing, "More
  from the blog", related cards on posts, doctor articles). If the owner reads "no person twice" strictly, give each
  link card its own detail image.

### Doctor photos: how to swap them in (one file)
The placeholders (gold logo on stone) stay until the photos arrive. To swap in a doctor's photo, add up to two lines to
`content/media.yaml` (`images:` list), then run `.venv/Scripts/python -I tools/v5_media.py images <slot names>` and build:

```yaml
  - {name: doctor-dr-nikhil-jain-card, kind: real, src: src-assets/doctors/nikhil-landscape.jpg, ratio: [400, 310], widths: [480, 800], focus: [0.5, 0.3], alt: "Dr. Nikhil V. Jain"}
  - {name: doctor-dr-nikhil-jain-portrait, kind: real, src: src-assets/doctors/nikhil-portrait.jpg, ratio: [720, 740], widths: [480, 800, 1440], focus: [0.5, 0.35], pos: "50% 25%", alt: "Dr. Nikhil V. Jain"}
```

- `-card` = the team cards (home, the practice, "Also at Arha" on the other doctor's profile). `-portrait` = the
  profile-page hero. Either one can be added alone; anything missing keeps its placeholder.
- Slot names come from the doctor's `id` in content/site.yaml: `dr-nikhil-jain`, `dr-vasant-jain`.
- Taking the line out again (and rerunning v5_media.py) brings the placeholder back.
- Tested 17 Nov with a stand-in photo in all four places at 1440 and 390; the stand-in was removed.

**What to ask the clinic for (per doctor, same session):**
- Two shots: one **portrait** (4:5 or 3:4) and one **landscape** (3:2 or 4:3). The boxes they fill are the profile hero
  (about 1:1 on desktop, 16:9 on phones) and the team card (4:3.1).
- At least **2400 px on the short side**. Straight from the camera or phone (JPEG or HEIC), with no filters, beauty mode or
  portrait blur added.
- Head and shoulders to mid-chest, a hand's width of space above the head, and the doctor centred, so the 16:9 phone crop
  still keeps the whole head.
- Plain light background or the reception marble, with soft natural window light (no flash). Clinic coat or what they
  wear with patients.
- Both doctors shot in the same place and light, so the cards match.

## 1. Current state (done)
- **Pages (35):** home, the practice (gallery + walk-through), treatments hub + 12 treatment pages, emergency page,
  for-patients, contact, referrals, International & NRI hub (noindex, not linked yet), blog index + 7 posts,
  2 doctor profiles (/doctors/dr-nikhil-v-jain/, /doctors/dr-vasant-p-jain/), 5 policies, 404.
- **Step 4 (13 Nov):**
  - Blog engine: author byline, reading time, FAQ accordion + FAQPage, related treatments, booking CTA band.
  - Four seed posts from the keyword map, 1,037–1,120 words each: implant timeline, root canal pain, a child's first
    visit, implant cost (no prices).
  - Doctor profile pages: ProfilePage + full Person schema, logo placeholder portrait.
  - Reviews band ON (13 Nov, Viraaj approved), homepage only: 8 featured Google reviews word for word from
    content/google-reviews.json, header "5.0 on Google · 33 reviews", Read more toggle, no review schema.
  - Parity checklist finished (notes/parity-checklist.md).
  - JSON-LD validator: `tools/qa/jsonld_check.py`.
- **"Medically reviewed by" line:** each post has `reviewed: ""`. The line and the MedicalWebPage reviewedBy schema only
  appear once Dr. Nikhil V. Jain has read the post and the date is filled in. Do not launch the blog before that.
- **Stock-photo rule on posts and profiles:** blog heroes on posts signed by Dr. Nikhil are people-free, and the
  treatment cards on doctor pages are text-only, so no stock dentist ever sits next to a doctor's name.
- **Forms backend live** (7df4825): Google Apps Script web app (`tools/forms/arha-forms.gs`). Turnstile site key is in
  site.yaml; the secret is only in Apps Script properties. GA4 `G-J6TW5GWFYL` loads only after cookie consent.
  The Sheet and Drive folders are on Svayra's Google account for now.
- **Real media:** clinic photos, the 1:24 walk-through and the 8 s home clip (IMG_2303). Stock is free Unsplash/Pexels
  only (notes/image-credits.md, no duplicates).
- **TBC hiding:**
  - Write `[[TBC: note || fallback]]`. Public pages show only the fallback.
  - `?review=1` shows the tags; `ARHA_REVIEW=1` builds with them visible everywhere.
  - `tools/tbc_list.py` writes the list into notes/TO-CONFIRM.md.
  - The build now fails if a raw [[TBC]] slips through without the `| tbc` filter.
- **QA at Step 4:**
  - no horizontal overflow on any of the 35 pages at 1920/1440/1024/768/390/360;
  - JSON-LD OK on all pages;
  - Lighthouse mobile (median of 3, local gzip server): home 96, root-canal post 93, Dr. Nikhil profile 97. Accessibility,
    best practices: 100. SEO 69 only because of the preview noindex (is-crawlable). LCP 1.8–2.3 s, CLS ≤0.004.

## 2. Next
1. Viraaj reviews the Step 4 screenshots.
2. Clinic sign-off on the posts. Then set `reviewed:` on each post.
3. Doctor portraits replace the placeholders: see "Doctor photos" in section 0b (one media.yaml line per slot).
4. Later posts from notes/keyword-map.md ("Next posts"): 2–4 a week after launch.

## 3. Manual items for Viraaj
- **Test the 4 forms** on the preview with "TEST – ignore" data, and check each adds a row in the Sheet:
  - enquiry (any treatment page);
  - booking (/contact/);
  - referral with a small PDF (/referrals/);
  - X-ray upload (/international-patients/).

  Turnstile shows automated browsers a checkbox, so this needs a person.
- **Clinic items** (notes/TO-CONFIRM.md, Step 4 section + generated list):
  - doctor portraits, registration numbers, languages;
  - Dr. Vasant's treatments and bio;
  - Dr. Nikhil's sign-off on all 7 posts;
  - parking/lift, payment methods/EMI, same-day emergency policy;

## 4. Launch checklist (only after "ship")
- GoDaddy: delegate access for the domain. Never touch MX/email records.
- Move the Sheet, the 2 Drive folders (referrals, X-rays) and the GA4 property to the clinic's own Google account.
  Update the Apps Script properties (SHEET_ID, folder IDs, NOTIFY_TO) and redeploy the script as a new version.
- Add the production hostname to the Turnstile widget.
- Redirects: `content/redirects.txt` (from `notes/redirect-map.csv`). Check every old URL.
- Remove noindex: `preview: false` in `content/site.yaml`, rebuild, check robots.txt and the sitemap.
- Custom domain on Cloudflare Pages. Merge to `main` only when Viraaj writes "ship".

## 5. Standing rules
- Never name or link the reference site anywhere (site, code, comments, commits, README, these notes).
- No invented reviews, results, ratings, awards, years, prices or credentials, and no "best/painless/guaranteed"
  claims. Unknown facts get `[[TBC: …]]`. No before/after, no NHS, no facial aesthetics. DCI Code of Ethics applies.
- Stock people are never presented as Arha patients, doctors or staff. That means no captions or alt text implying it,
  and no stock dentist next to a doctor's name. Real clinic photos and both doctors stay real.
- Never show "n8n" publicly. No API keys in the repo: the Unsplash key stays in the git-ignored `.env`, and the
  Turnstile secret stays only in Apps Script properties.
- Push only with `git push origin v5`. No merge to `main`, no production push and no DNS change until "ship".

## Commands
- Build: `.venv/Scripts/python -I tools/build.py`. It checks titles ≤60, descriptions ≤155, one H1, alt text, dead
  links, banned words and raw TBCs.
- JSON-LD: `.venv/Scripts/python -I tools/qa/jsonld_check.py <schemaorg-current-https.jsonld>` (download the vocabulary
  from schema.org first).
- Images/video: `.venv/Scripts/python -I tools/v5_media.py images|videos [names]`
- Stock: `.venv/Scripts/python -I tools/v5_stock.py search|pick …` (Unsplash, 50 calls/hour)
- TBC list: `.venv/Scripts/python -I tools/tbc_list.py`
- Mobile QA: `.venv/Scripts/python -I tools/qa_mobile.py 390` (and 360)
- Lighthouse: serve dist with `tools/qa/gzserve.py 8090 dist`, then `sh tools/qa/lh.sh <out> http://localhost:8090/ 3`
- Git Bash: prefix commands that pass URL paths like `/blog/` with `MSYS_NO_PATHCONV=1`.
