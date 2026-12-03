# To confirm with the clinic

Everything on the site that is a placeholder, a sample or an unconfirmed fact. Tick items off as the clinic answers. Updated 3 Nov 2026, after v4-polish was merged into v4 and v4 was pushed.
Contact details and hours are changed in one place: `content/site.yaml`, then rebuild with `tools/build.py` (v4 used `tools/pages.py`).

## v7 (3 Dec 2026, branch `v7`, preview only): waiting on the clinic

Everything below is hidden on the public preview. Open any page with `?review=1` to see the yellow tags. Contact
details and hours live in `content/site.yaml`; rebuild with `tools/build.py`.

**Photos and film**
- [ ] **Portrait of Dr. Nikhil V. Jain**: slots `doctor-dr-nikhil-jain-card` (4:3.1, team cards) and
  `doctor-dr-nikhil-jain-portrait` (profile hero). Until then the clinic sign stands in.
- [ ] **Portrait of Dr. Vasant P. Jain** (his father): slots `doctor-dr-vasant-jain-card` and `doctor-dr-vasant-jain-portrait`.
- [ ] **Both doctors at work** for the home "The doctors" section: slots `doctor-dr-nikhil-jain-work` and
  `doctor-dr-vasant-jain-work` (4:3, landscape). Until then a real treatment room / the reception stands in.
- [ ] **Founder intro film**, 60-90 s, landscape, filmed at the clinic (media.yaml `videos: founder-intro`). The slot on
  /doctors/dr-nikhil-v-jain/ shows only in review mode until the film exists.
- [ ] **360° photo of the clinic** (media.yaml `panos: clinic-360`). Until then the home tour shows the real walk-through film.
- [ ] **Parking photo** (slot `parking-photo`) for /getting-here/.
- [ ] **Reception / waiting photos** are used on /first-visit/ (real); send a better reception photo if there is one.

**Facts and offers**
- [ ] **Both consult offers are current**: "Book a free Invisalign consult" and "Book a complimentary consult" (home CTAs,
  right-side floating tabs, phone Book sheet).
- [ ] **Left-side floating WhatsApp + call icons** (desktop): the Word file lists them; the clinic to confirm it wants both.
- [ ] **Comfort extras** for "For a comfortable visit, we offer": headphones, refreshments, sedation etc., only what is true.
- [ ] **Dental affiliations & positions**: memberships, hospital/teaching posts, logos, with proof. Only the confirmed
  credentials (ITI Scholar London, M.D.S., B.D.S., founder) show now.
- [ ] **Instagram handle** (`content/site.yaml instagram`) and, optionally, 6 posts. The home section stays off until then.
- [ ] **Equipment**: the technology hotspots and pages show only what Arha's photos and notes confirm (panoramic X-ray,
  images on screen, chairs and units, treatment light, steriliser, handpiece cleaner, distiller). Two Google reviews
  mention an iTero scan and an in-house CT scan: confirm before either appears.
- [ ] **Visits and time per treatment**: the treatment journey and the implant/bridge/denture comparison hold the number of
  visits as TBC ("set out in your written plan" publicly). Draft lines are in `content/compare.yaml`.
- [ ] **Consultation fee and first-visit length** (/first-visit/).
- [ ] **Prices**: none published. The dental tourism currency switcher (INR/GBP/USD/AED) was not built because there is no
  confirmed price to convert; it is a small addition once the clinic confirms from-prices.
- [ ] **EMI**: not mentioned anywhere. UPI, debit and credit cards are shown: confirm.
- [ ] **Hotels near the clinic** for international patients: OpenStreetMap's list near Peddar Road is incomplete (mostly
  small lodges), so no hotel is named. Send the hotels the clinic is happy to mention.
- [ ] **Where to park** and whether parking is paid.
- [ ] **Home heading (H1)**: option 1 is live (see the owner's change list below for options 2 and 3).
- [ ] **Our work (before & after)**: built but OFF (`content/site.yaml show_our_work: false`) until written patient consent.

**Not done in v7 (time)**
- [ ] Hindi toggle for home, treatments hub and contact: not built. Needs a native-speaker review of the Hindi copy anyway.

**Checked, nothing needed from the clinic**
- Driving directions on /getting-here/ (Kemps Corner, Breach Candy, Marine Drive, airport) were checked against
  OpenStreetMap routes on 3 Dec 2026. Distances only; no drive times, because they depend on traffic.

## Fidelity pass (1 Dec 2026, branch `v5`, committed locally, NOT pushed)
- [ ] **Doctor portraits**: real photos of Dr. Nikhil V. Jain and Dr. Vasant P. Jain. Until then the cards show the clinic
  sign with each doctor's name (slots `standin-*` in content/media.yaml; replace with `doctor-<id>-*`).
- [ ] **Equipment beyond what's photographed** (3D/CBCT X-ray, intraoral scanner, microscope, laser, rotary files, steriliser
  class): one confirmed line + one clinic photo each on /technology-and-innovation/.
- [ ] **Comfort offerings** (headphones, blankets, sedation, refreshments): hidden TBC row on the Technology page.
- [ ] **Featured review**: Varsha J.'s review is shown large on Home and Reviews (site.yaml `reviews_spotlight`); pick another if preferred.
- [ ] **Complimentary consult** now also appears in the Home "New patients" band and the Technology CTA band (see the offers item above).

## Polish round (1 Dec 2026, branch `v5`, committed locally, NOT pushed)

- [ ] **Both consult offers are current**: "Book a free Invisalign consult" and "Book a complimentary consult" (the round
  floating button, and the mid-page band on /technology-and-innovation/). Remove or reword in `templates/base.html` and
  `templates/technology.html` if either has ended.
- [ ] **Equipment list for /technology-and-innovation/.** Only these are published (all seen in Arha's own photos): panoramic
  X-ray, the planning desk and screen, treatment chairs, steam steriliser, automatic handpiece cleaner and the distiller.
  Please confirm, and list anything else with a photo of it in the clinic: e.g. a 3D/CBCT scanner, an intraoral scanner,
  rotary endodontics, a microscope, steriliser class, lasers. **Two Google reviews mention an iTero scan and an in-house
  CT scan.** Neither is on the site until the clinic confirms it. Edit `groups` in `content/technology.yaml`.
- [ ] **"For a comfortable visit, we offer:"** The first four lines repeat facts already on the site. The fifth is a
  [[TBC]]: the clinic's own comfort offerings (e.g. headphones, blankets, sedation, refreshments), only what is true.
- [ ] **Review pull quotes.** Each card shows one exact sentence from the review (`pull` in `content/google-reviews.json`; the
  build fails if it is not word for word). "Read more" shows the full text. Change the chosen sentence if the clinic prefers another.
- [ ] **Dental affiliations & positions**: still hidden. Send the memberships and positions, with proof, to show them.

## Owner's change list (1 Dec 2026, branch `v5`, committed locally, NOT pushed)

On v5, contact details and hours live in one place: `content/site.yaml` (`tools/pages.py` was the v4 generator).
Every item below shows a neutral line on the public site and a yellow tag with `?review=1`. Each one also has an
HTML comment `<!-- TODO owner: ... -->` in the page source.

- [ ] **Home heading (H1).** Option 1 is live. Choose one:
  1. "Why patients choose Arha Dental Care on Peddar Road" (live)
  2. "Specialist care on Peddar Road, explained clearly"
  3. "A prosthodontist-led practice, opposite Jaslok Hospital"
  To change it, edit `why.h1` in `content/home.yaml`.
- [ ] **Arha's own 360° photo** (an equirectangular JPEG, 2:1, ideally 6000×3000 or more). This is a one-line swap: set `src:`
  on `clinic-360` under `panos:` in `content/media.yaml`, then run `python tools/v5_media.py panos` and the build.
  Until then the home shows the reception photo with "See the clinic" (which opens /gallery/). The viewer was tested with a CC0
  sample panorama and works: tap to load, drag or swipe, arrow keys, zoom buttons.
- [ ] **Photos of Dr. Nikhil and Dr. Vasant at work** for /our-doctors/, the founder page and the home "Introducing
  Dr. Nikhil" block. The logo placeholder shows until then.
- [ ] **Affiliations and positions**: logos and each doctor's role. Nothing is listed until confirmed
  (`content/reviews-page.yaml`, `affiliations:`).
- [ ] **Equipment list** for /technology-and-innovation/. Only what is visible in the clinic's own photos is listed: the
  panoramic X-ray unit, the treatment chair, the steriliser, the instruments and a planning screen. Please confirm, or
  name anything to add (for example an intraoral scanner or a CBCT). Nothing else is claimed.
- [ ] **Comfort offerings** ("For a comfortable visit, we offer"). The four listed are general practice: explained
  first, local anaesthetic, breaks on request, a quiet waiting area. Confirm or add (for example music, sedation or
  blankets).
- [ ] **Parking**: where patients can park near Doctor House, and whether there is valet. The page currently says "parking on
  Peddar Road can be limited, so a drop-off is easiest. Call us before you set off." Also confirm **which floor** and
  **whether there is a lift**.
- [ ] **Instagram handle.** Put it in `instagram:` in `content/site.yaml`. It then shows in the footer and in the
  Google `sameAs`.
- [ ] **Clinic email.** Until it is set, "Email" in the top bar opens the enquiry form.
- [ ] **Patient cases for /our-work/** need written consent and the clinic's own photos only: a full-face before/after,
  3 close-up pairs and a short story. The page shows a neutral "being prepared" note until the first case is added
  (`content/cases.yaml`). The layout is ready (preview with `ARHA_CASES_DEMO=1`, local only).
- [ ] **The two floating offers**, "free Invisalign consult" and "complimentary consult", are worded as the brief gave
  them. Please confirm both are current offers before the site goes live.

## v8 final pass (6 Nov 2026, details in `notes/POLISH-REVIEW.md`)

- [ ] **A real photo or video of Dr. Nikhil and the team** for the hero and "Who we are" (the hero uses the reception photograph for now).
- [ ] **The virtual-consultation image on book/ is a stock photo:** ask the clinic for a real one.
- [x] **Clinic hours** already on the site (Mon–Sat 9:30 AM–6:30 PM, Sunday closed), so the utility bar shows the live "Open now / Closed" status. The 9:00 vs 9:30 question below still stands.
- [ ] **A real email address:** the header and footer show it automatically once `SITE["email"]` is set.

## v5 polish (6 Nov 2026, branch `v5-polish`, details in `notes/POLISH-REVIEW.md`)

**For Viraaj to decide (not done):**
- [ ] **Photos in colour or a warm tone?** They stay B/W with colour on hover or in view (the current rule).
- [ ] **Replace the skyline hero video with clinic or people footage?** Skyline kept; only lighter cuts were added for phones.
- [x] **Serif display font for headlines.** Approved by Viraaj as Phase 3 and done (Fraunces, self-hosted). Pull quotes are upright, not italic, because serif italics were rejected earlier ("looks AI generated"). Say if the brief meant italic quotes.

**For Viraaj to check (done, easy to change):**
- [ ] **New eyebrow labels above headings.** The brief asked for the labels but gave no words, so they are short and neutral: Why Arha, The practice, Specialist care, The Arha approach, Gallery, What we treat, FAQ, Next step, Your treatment, At a glance, What it is. They state no facts. Sections with no sensible label get the bronze rule alone. Change them in `tools/home_apa.py`, `tools/treatment_pages.py` and `tools/v4_pages.py`.
- [ ] **"GUM" brand on the toothbrush photo** (`stock-kids-brushes`, the children's finder card). The brushes show a "GUM #87" label. This was already there. The card's crop and contrast were changed so it no longer reads as blank, which does not remove the label. Replace the photo before launch if a brand name is unwanted.
- [ ] **Images load two screens ahead, not the brief's "about one".** Measured on slow 4G; the numbers are in `POLISH-REVIEW.md`. Set in `assets/js/site.js`, section 4b.
- [ ] **Header phone number, phone call bar and large phone numbers keep their own style** rather than the new button: they are always-on utilities or the number itself. Call links in page content that read as a call to action are the new button. All of them are still plain `tel:` links, so nothing intercepts a call.
- [ ] **Fallback font on Android.** Fraunces swaps with no layout shift against Georgia (measured on Windows). Android has no Georgia and falls back to Noto Serif, which was not measured. Fraunces is preloaded, so the swap is rarely seen; worth one look on a real phone on slow data.

## Start here: demo-ready (3 Nov 2026 evening, for a new session)

**Branch `v4`**, pushed to origin/v4. Four commits on top of fc33fe6: P0 (1fe239c), P1 (5b4d2b9), P2 (2ee8578) and the
verification fixes (see `git log`). `main` / arha.svayra.com still hold the old demo. **Merge only when Viraaj types "ship"**:
tag main `pre-v4-demo`, merge v4, keep CNAME, push, wait for Pages, verify header, noindex and no "n8n" live.

**Switches in `SITE` (`tools/pages.py`), then run `tools/pages.py`:**
- `riyaEnabled` (False) + `riya_webhook_url` (""): Riya is off because the old webhook answered 404. With it off, no
  launcher, teaser, chat code, webhook or "Riya" text is in the build, and every Riya button falls back to calling the clinic.
  To switch her on, paste the new chat.svayra.com webhook, set True and rebuild. `tools/qa/riya_on.py` tests the on state.
- `showReviews` (False): no review sections, stars or ratings anywhere. The review content is kept in the source.
- `showOurWork` (False): /our-work/ and the sample cases are not built or linked; Gallery takes the nav slot.
  Reason for both: NMC ethical advertising guidelines and the National Dental Commission advisory (Oct 2026) on
  testimonials and before/after publicity.

**QA for this round** (`review/v4/demo-ready/`, git-ignored): `tools/qa/sweep.py` (overflow, console, CLS, JS off,
reduced motion), `one_call.py`, `keyboard.py`, `a11y.py` (axe, open and closed clock), `hours_states.py`,
`hours_overflow.py`, `panels.py`, `journey.py` (emulated iPhone 13 / Pixel 7), `links.py`, `lh.sh` (add `desktop`).
Results are in the commit message of the verification commit and in the report to Viraaj.

**Bug found in verification and fixed:** while the clinic was CLOSED, the footer status ("Closed · Opens tomorrow at
9:30 AM") did not wrap, so at 375–430 px every page was 446 px wide and the menu button sat off-screen. Now
`hours_overflow.py` checks every hours state at 320–768 px (336 checks, 0 problems).

### Neha ma'am / Dr. Nikhil must confirm before go-live

- [ ] **Reception line +91 99755 07714.** It is the only number on the site (header on laptops, call bar on phones,
  mega menu, Emergencies, Book, footer, schema). Is it reception, not a personal mobile? Is it answered for emergencies?
- [ ] **Hours: 9:00 or 9:30?** The site says Monday to Saturday 9:30 AM to 6:30 PM, Sunday closed (the clinic's own
  site and Riya). Google says it opens at 9 AM. Lunch break? Change `hours` in `SITE`.
- [ ] **Whitening (/problems/stained-teeth/, "How whitening works"):** in-clinic gel "usually one sitting, some teeth need
  a second"; take-home trays "a set time each day, usually over two to three weeks"; sensitivity "a day or two". Does
  Arha offer both methods, and are the sittings and timings right?
- [ ] **Kids' dentistry:** what is listed now is check-ups and cleaning, fluoride, sealants, an orthodontic check at
  about 7, braces/aligners, "parents welcome in the room" and "your child can sit on your lap". Is there a paediatric
  specialist? Are fillings, pulpotomy, baby-tooth crowns, space maintainers or mouthguards offered? The page quotes
  Devan, Ramanarayanan & Janakiram (Indian J Public Health 2022: 46.9% pooled ECC prevalence, 71 studies), shown as
  "About 47%". That figure was checked against the paper's abstract on 3 Nov 2026. The hero is still a stock parent and
  child photograph (no face-free picture says "children" as well).
- [ ] **Clinic philosophy line** "A good restoration should never announce itself…": there is no source in the notes,
  so it is no longer attributed to Dr. Nikhil. It now reads as "Our philosophy" on the homepage and "The Arha approach"
  on /founder/. If Dr. Nikhil says it is his, it can be attributed again.
- [ ] **Doctors page** uses only the door-sign facts (B.D.S., M.D.S., ITI Scholar (London), Prosthodontist &
  Implantologist; Dr. Vasant P. Jain, B.D.S., Dental Surgeon) plus plain explanations of each qualification. Is
  "ITI Scholar (London): a scholarship of the International Team for Implantology … held in London" accurate? Portraits?
- [ ] **Emergency availability:** the site promises no out-of-hours answer and no same-day slot. Confirm what to say.
- [ ] **Riya:** her new webhook (chat.svayra.com) and the same hours as `SITE`. She takes appointment requests only; the
  clinic confirms.
- [ ] **Reviews and Our work:** off for compliance. Turn on only if the clinic decides it is allowed.

## Start here (earlier: state on 3 Nov 2026 morning)

**Branches**
- **`v4`** is PUSHED to origin/v4 at **3d35647** (review font, What we treat, alignment, mega menu). Before that, 680f447 was pushed, and the working tree is clean.
  - It includes:
    - the finder redesign (77150be);
    - the finder photos (4d4b13b);
    - the footer status contrast fix (8157054);
    - the v4-polish work: scroll reveals, reading width, one action style, image hover, header shadow, footer.
  - Checks at 680f447:
    - Links: 5,797, 0 broken.
    - Console: 38 pages at 1440 and 390, 0 problems.
    - Lighthouse mobile, homepage, median of 5: Performance 93, Accessibility 100. SEO is 69 because of the deliberate noindex.
- **`main`** (live at arha.svayra.com) is untouched. **Merging v4 into main needs Viraaj's explicit OK**; the client watches the live site.
- **`v4-polish`** is local and at the same commit as v4. It can be deleted.
- **`v4-premium-attempt`** (ad76a92) is a rejected design, kept locally only. Never push or merge it.

**What to read**
- `notes/NEXT-SESSION.md`.
- This file.
- `notes/PREMIUM-GAP.md`: proposals 1–7 are built; 8–10 needed no change.
- `notes/IMAGE-SOURCES.md`.
- `review/v4/polish/README.md`.

**Rules still in force**
- Never invent facts: no prices, years, counts, ratings, guarantees, "painless" or "best".
- Never change review text, names or tags.
- Never touch the chat widget's webhook or behaviour.
- Never show a placeholder on the live site.
- Never change the palette, fonts, logo, hero or overall look.
- Lighthouse mobile Performance must not drop below the baseline, and Accessibility stays at 100.

**QA gotchas**
- Run the accessibility check during clinic hours too. The footer's open status depends on the time of day; the 96 that 8157054 fixed only showed while the clinic was open.
- Background servers get killed under memory pressure, so give each QA script its own server: either `gzserve.py & … ; kill` inside one command, or an in-process server.
- Check Unsplash photo descriptions through the API (`/photos/<id>`), not just the alt text. A "child check-up" photo was really an eye exam, and another photo advertised a different dental clinic.
- `python -I` ignores PYTHONIOENCODING, so use `sys.stdout.reconfigure(encoding="utf-8")` in scripts that print non-ASCII.

## Open on 3 Nov 2026 (finder photos and v4-polish)

- [ ] **Reception number is now LIVE on v4: +91 99755 07714** (Viraaj chose it on 3 Nov; it is the number from the old live site). Still confirm with Dr. Neha that it is reception, not a personal mobile. It shows in the header, the phone bar, the mega menu, Emergencies (as "Call now"), Book, the footer and the schema. See `review/v4/calling/README.md`.
- [ ] **Emergency line, WhatsApp, email:** still placeholders and hidden. Emergencies uses the reception number for now.
- [ ] **Riya on phones:** the launcher now floats 16px above the phone bar (it used to be docked inside it), so it can sit over page text while scrolling. Revisit if Dr. Neha prefers the docked version.

- [ ] **Merge v4 into main.** Waiting for Viraaj's OK.
- [x] **"See how we treat it"** is on the homepage problem squares and their intro. The "What brings you in?" block in `tools/problems.py` still says "See how we fix it" (not asked for).
- [ ] **Lighthouse after c17a3d8:** the median of 3 runs was 88 (floor 87). The earlier back-to-back median was 93, and scores on this machine swing 88–95. Re-measure back to back with 5 runs before main.
- [ ] **Finder photos are Unsplash stock, not Arha's.** All six "What brings you in?" cards and their answer panels use them. Sources and licences are in `notes/IMAGE-SOURCES.md`; credits are in `notes/credits.md`.
  - pain: NKTJCOHzrUM, engin akyurt
  - gap: whxdlnOd6LE, Diana Polekhina
  - crooked: iGf7CfWgjTI, Enis Yavuz
  - stained: eI5yqPjpObU, Candice Picard
  - chipped: 6dvjlBU3pQQ, Adrian Sulyok
  - child: RR9Le91W98w, Mufid Majnun
  - Alternatives are on `review/v4/finder/photo-shortlist.png` (top 3 per card).
  - To swap one, use `tools/stock.py pick`. First delete `src-assets/stock/stock-finder-<name>.jpg`, its exports and its credits row; otherwise the script skips the download.
- [ ] **Black and white or colour?** The finder photos follow the site rule for stock: black and white until hovered, focused or (on phones) scrolled into view, with the whole card triggering colour. If Viraaj wants them always in colour, that is a one-line CSS exception for `.finder__media img`.
- [ ] **Credit for Adrian Sulyok (chipped).** He asks for a credit link; the licence doesn't require one. Add a credit only if Viraaj wants it.
- [ ] **Finder answers.** Dr. Nikhil reviews the wording (same item as in "new content for Dr. Nikhil to check", below).
- [x] **Riya's bubble on phones** (c17a3d8): the carousel arrows sit 68px in from the right and Our work has 72px below the last card. The widget itself is unchanged.
- [ ] **Kids' dentistry has no "Before you decide" section.** The other ten treatment pages have one. Add it only with facts Dr. Nikhil confirms: is there a paediatric specialist, and which treatments are offered? See "Kids' dentistry" above.
- [ ] **Google reviews character check.** Still open (see "v4 fixes 3"). `notes/google-reviews-2nov.txt` is still missing; save it there and run `tools/qa/reviews_check.py` before go-live.

## Contact details (Phase 1, all placeholders on the v2 branch; hidden on the site since v4 keep-look, see below)

- [ ] **Reception phone.** Now `+91 00000 00000`. The live demo (main) still shows +91 99755 07714. Is that reception, WhatsApp, or a personal mobile?
- [ ] **WhatsApp number.** Now `+91 00000 00000`.
- [ ] **Email address.** Now `hello@example.com`.
- [ ] **Emergency number.** Now `+91 00000 00000`. Is it a separate line or the same as reception?
- [ ] **Emergency availability.** Is the emergency line answered outside clinic hours? Are same-day emergency slots kept? The Emergencies page currently promises neither.
- [ ] **Opening hours: Google and the clinic's site disagree.** The site keeps Mon–Sat 9:30 AM – 6:30 PM, Sunday closed (the clinic's own site and Riya's answers). Google's profile shows "opens 9 am" (checked 29 Oct 2026). Which is right? Update the Google profile or `hours` in `SITE`. Lunch break? Riya's n8n workflow must use the same hours.
- [ ] **Riya webhook.** Moving to `https://chat.svayra.com/...`: change `riya_webhook_url` in `SITE`.

## Logo seal (Phase 1)

- [ ] **ESTD 1980.** The demo says "Since 1980" (Dr. Vasant P. Jain's practice). Confirm that 1980 is the clinic's founding year for the seal, or give the year to use. Change `SEAL_YEAR` in `tools/logo.py` and re-run it with the logo PDF.
- [ ] **Ring text.** "PEDDAR ROAD · MUMBAI · SPECIALIST DENTISTRY": the client approves the wording.

## Emergencies page (Phase 1)

- [ ] **First-aid text.** Dr. Nikhil reviews the general first-aid steps (toothache, swelling, bleeding, broken tooth, knocked-out tooth) and the "go to hospital first" list.

## Homepage (Phase 2)

- [x] **Google rating and review count.** Checked on Google on 29 Oct 2026: 5.0 stars from 31 reviews. The homepage shows "5.0 · 31 Google reviews". Update `google_review_count` in `SITE` as reviews come in.
- [ ] **Permission to quote the seven Google review lines** in the carousel (homepage and Our work), each attributed "Google review". Four were added on 29 Oct 2026 (cavity, orthodontics, cap, "smooth experience"); "grate advice" was corrected to "great advice".
- [ ] **Hero technology line.** Now "In-house X-ray · Own sterilisation room · Prosthodontist-led" (`usp_line` in `SITE`), from what the clinic photos show. Swap it once the equipment list is confirmed.
- [ ] **Equipment, Technology band.** Only what is visible in Arha's photos is described, with no brands. Confirm:
  - Is the panoramic unit 3D (CBCT)? Does it take side-view (ceph) X-rays?
  - Which treatment room has the screen beside the chair?
  - What is the steriliser's class (B)?
  - Is the distiller used for the steriliser?
- [ ] **"Common problems" copy.** The ten problems, their two lines each and the treatment chips: Dr. Nikhil reviews them.
- [ ] **Clinic tour video.** Built from the original iPhone walkthrough (`IMG_2303.MOV`, 1 min 24 s, no sound). OK to publish as is?

## Treatments, Technology, Kids (Phase 3)

- [ ] **All treatment copy.** Dr. Nikhil reviews each page: intro, "Is this for you?", how it works, the interactive block's text and the FAQs. It is written in general terms, using only facts from the clinic's own site.
- [ ] **Visits and time on every treatment page.** All show "To be confirmed by Dr. Nikhil".
- [ ] **Full mouth phases.** Diagnose, design, trial smile, final restorations, maintenance: confirm this matches Arha's process, and the visits per phase.
- [ ] **Maxillofacial prosthetics.** All content (who we help: after oral cancer surgery, cleft palate, injury, from birth). Does Arha coordinate with surgeons and cleft teams?
- [ ] **Invisalign provider status.** The name is used only because the clinic's current site offers it. Also check the 20 to 22 hours wear guidance wording.
- [ ] **Crown materials table.** The descriptions of ceramic, zirconia and PFM (look, strength, typical use).
- [ ] **Treatment page photos.** Some reuse stock: implants (crown on model), crowns, gloved hands, sample smiles, patient chair, dentist hands. Maxillofacial and general dentistry use Arha's own rooms.
- [ ] **Smile design.** The sample photo's guide lines (midline, smile line, proportions) are placed by eye and labelled "Sample photograph".
- [ ] **Technology page.** Rotary endodontics is listed (it is on the clinic's site), with a stock photo of endodontic files. Every other item comes from what Arha's photos show.
- [ ] **Kids' dentistry.**
  - Which of these are offered: tooth-coloured fillings, pulpotomy, crowns for baby teeth, space maintainers, habit-breaking appliances, sports mouthguards, dental injuries? Only check-ups, fluoride, sealants, early orthodontic assessment and braces/aligners are listed now.
  - Is there a paediatric specialist (MDS Pedodontics)? None is mentioned.
  - The hero is an Unsplash photo of a parent and child (sample); swap for Arha's own when available.

## Our work, About, The practice, Dental tourism (Phase 4)

- [ ] **Real before/after cases** with written consent (the before photo is what enables the slider). Six sample cases now: `/our-work/` and `/our-work/sample-*/`. Each case page's slider shows "Before photograph · added with consent" on its before side; no "before" is faked.
- [ ] **Video testimonial** (with consent), for the slot on `/our-work/`.
- [ ] **Founder.**
  - Is the founder Dr. Vasant P. Jain, Dr. Nikhil's father? The page assumes so, from the demo's "since 1980" and the door sign.
  - Still to come: the founder's story, portrait, a quote, memberships, the year Dr. Nikhil joined and the year Arha opened on Peddar Road.
- [ ] **Doctors.**
  - Portraits of both doctors.
  - Languages spoken.
  - Dr. Vasant's areas of focus.
  - Qualifications are as on the door sign. Use "ITI-certified" (the clinic's site) or "ITI Scholar (London)" (the door sign)?
- [ ] **The practice.**
  - Arha's own 360° photos: entrance, reception, lounge, treatment room, sterilisation. The viewer is built (Pannellum) but hidden in v3 until they arrive: set `SHOW_360 = True` in `tools/more_pages.py`.
  - OK to show all 12 photos, including the door sign with both names?
- [ ] **Dental tourism.**
  - Trip lengths (sample).
  - Payment options and the written estimate.
  - Remote follow-up by WhatsApp/video.
  - The "short drive" to South Mumbai hotels wording.
- [ ] **Privacy page.** The footer link is still `#`.

## Treatments (from the brief addition)

- [ ] **Final list and grouping.** Specialist care: implants, full mouth rehabilitation, maxillofacial prosthetics. Smile & aesthetics: smile design, cosmetic dentistry, Invisalign, orthodontics. Everyday & family: general dentistry, root canal, crowns & bridges, kids' dentistry.
- [ ] **Complex procedures, not published until the doctor confirms:**
  - bone grafting
  - sinus lift
  - full-arch implants
  - TMJ and bite problems
- [ ] **Invisalign.** Confirm Invisalign provider status; the name is used only because the clinic's current site offers it.
- [ ] **Maxillofacial prosthetics.** All page content (who we help: after oral cancer surgery, cleft palate, facial or jaw injury, from birth) needs the doctor's review.
- [ ] **Kids' dentistry.** Is there a paediatric specialist (MDS Pedodontics)? Which kids' treatments are offered?
- [ ] **Visits and time per treatment.** These are placeholders on every page.

## Still open from the v1 demo (see NEXT-SESSION.md)

- [ ] Real before/after cases with written patient consent.
- [ ] Portraits of Dr. Nikhil V. Jain and Dr. Vasant P. Jain.
- [ ] Credential wording. The door sign says "B.D.S., M.D.S., ITI Scholar (London), Prosthodontist & Implantologist". The clinic's site says "ITI-certified Prosthodontist".
- [ ] "Many of our patients live abroad", and the access line (wheelchair, elevator, parking).
- [ ] Privacy policy text (the footer link is still `#`).
- [ ] Implant timelines, in-house imaging, temporary teeth, bone-grafting options.

## Technology: candidates to confirm before anything is published

Only these go live once the clinic confirms them (list in `tools/technology.py`, `CANDIDATES`). For each, we need the equipment name (and a photo if possible):

- [ ] CBCT / 3D X-ray. Is the panoramic unit 3D-capable?
- [ ] Intraoral scanner
- [ ] RVG digital X-ray
- [ ] Dental microscope
- [ ] Dental laser
- [ ] Digital smile design (software)
- [ ] Guided implant surgery
- [ ] CAD/CAM crowns
- [ ] Rotary endodontics: already on the site (it is on the clinic's own website). A photo would help.
- [ ] Computer-controlled anaesthesia
- [ ] Class B autoclave (the steriliser's class)
- [ ] 3D printer

## Photos and media still needed

- [x] **Stock photos.** These now come from the official Unsplash API (key in the git-ignored `.env`), with download tracking and credits in `notes/credits.md`. All illustrations are gone. Still to swap for Arha's own photos where possible: clinical shots (implant model, crowns, X-ray), kids, and patients.
- [ ] Arha's own 360° photos: entrance, reception, lounge, treatment room, sterilisation.
- [ ] Portraits of both doctors (and of the founder, if different).
- [ ] Consented before/after cases: before, after and full face, taken the same way.

## Launch checklist (not before the client approves)

- [ ] Real phone, WhatsApp, emergency and email in `SITE`; rebuild.
- [ ] Remove `noindex` and the robots.txt `Disallow`. Lighthouse SEO then scores 100; the only SEO failure today is "is-crawlable", which is deliberate.
- [ ] Privacy page.
- [ ] Remove the "Sample" cases or replace them with consented ones.
- [ ] Riya webhook on `chat.svayra.com`, with the same hours as `SITE`.

## v2.1 photography (all stock is a sample until replaced)

- [ ] **Interactive photos.** Every interactive now uses a photograph. These are stock, from Unsplash:
  - implant model with hotspots
  - one / several / full-arch toggle
  - root canal steps
  - full mouth phases
  - aligners, braces
  - crown materials
  - kids' age guide
  - "Common problems"
  Arha's own clinical photos are preferred wherever the clinic can supply them.
- [ ] **Crown materials.** The ceramic, zirconia and PFM photos are generic crowns, not verified examples of each material.
- [ ] **Homepage case pairs.** Each pair is the same sample model's smile and full face. These are not before/after; real consented before/after pairs replace them at launch.

## v4 (final brief, 29 Oct 2026)

- [ ] **Founder.** The brief calls the homepage quote band "Dr. Nikhil's founder quote", so /founder/ now presents Dr. Nikhil V. Jain as the founder of Arha, with the family practice begun by Dr. Vasant P. Jain in 1980. Confirm, and confirm the years Dr. Nikhil joined and Arha opened (shown as "Year to come").
- [ ] **Homepage technology hotspots** (one of Arha's treatment rooms): fully adjustable chair; overhead operating light; a screen beside the chair for X-rays and photographs; handpieces cleaned and oiled by an automatic unit after use. Confirm each line.
- [x] ~~Before/after sliders with a veiled "before"~~: replaced on 29 Oct 2026 by working sample pairs (see "Sample before/after pairs" below).
- [ ] **360° tour.** On /gallery/#tour with the CC0 sample scene, labelled "Sample 360° scene for the demo" (no "coming soon"). Arha's own 360° photographs still needed.
- [ ] **Logo.** The seal behind the wordmark is now 70% of its earlier size and only touches the final A. The client approves.
- [ ] **Process photos on treatment pages.** Each step of "How it works" is paired with one of Arha's rooms or a clinical stock photograph by its title (consultation → lounge, X-rays → X-ray room, planning → planning desk). Arha's own photos of each step would be better.

## v4 feedback round (29 Oct 2026)

- [x] **Google rating and count.** 5.0 from 31 reviews (checked on Google by Viraaj, 29 Oct 2026). `SITE` updated; the homepage shows "5.0 · 31 Google reviews". Seven real review lines are quoted ("grate" corrected to "great").

## Sample before/after pairs (29 Oct 2026): replace every one with a real, consented case before launch

None of these people are Arha's patients. Each pair is labelled "Sample case for demo" wherever it appears (homepage results, Our work, treatment pages, its case page). Built by `tools/pairs.py`; data in `CASES` in `tools/cases_markup.py`.

- [ ] **Case 1, Smile design & veneers (homepage featured slider).** Simulated from ONE stock photograph (`cand/c5.jpg`): the "before" is the same photograph with the teeth masked and tinted (`photos.teeth_mask` + `stain_teeth`).
- [ ] **Case 2, Dental implants.** Two different people: stock "before" with worn, uneven and missing teeth (`before-worn.jpg`) and a stock "after" smile (`cand/c2.jpg`).
- [ ] **Case 3, Full mouth rehabilitation.** Two different people: stock "before" with uneven, discoloured teeth (`before-missing-2.jpg`) and a stock "after" smile (`smile-1.jpg`).
- [ ] **Case 4, Invisalign & aligners.** Two different people: stock intraoral "before" of crowded teeth (`before-crowded.jpg`) and an intraoral "after" of straight teeth (`loupe-teeth.jpg`).
- [ ] **Case 5, Veneers.** Two different people: stock "before" with uneven, chipped front teeth (`before-missing.jpg`) and a stock "after" smile (`cand/c4.jpg`).
- [ ] **Whitening simulation ("Yellow or stained teeth").** One stock photograph (`cand/c1.jpg`) and the same photograph with the teeth whitened in `photos.whiten_teeth`. Labelled "Simulation".
- [ ] **Video testimonial.** The "To come · Video testimonial" slot on /our-work/ was removed (no visual placeholders). Add it back when a consented film exists.
- [ ] **Doctor portraits.** /doctors/ still shows the seal in place of each doctor's portrait: stock can never stand in for Arha's doctors. Portraits needed.

## Problems first (29 Oct 2026, notes/V4-PROBLEMS-FIRST.md)

- [ ] **Ten problem pages (/problems/<slug>/).** Dr. Nikhil reviews every line: "What you may notice", "How we usually fix it", the FAQs, and the interactives' text (`tools/problems.py`). It is general dental information, written in Arha's voice; nothing promises a result, a price, a number of visits or a timing.
- [ ] **Symptom picker (Toothache) and gum self-check (Bleeding gums).** The rules that turn answers into a "likely next step" are in `ix_toothache` and `ix_gums`. Both are labelled "Not a diagnosis"; nothing is stored or sent. Confirm the wording, especially the swelling advice (call today; hospital if the face swells fast, with fever or trouble swallowing or breathing).
- [ ] **Interactive photographs are stock (Unsplash), not Arha's patients:** implant, bridge and denture (missing tooth); a smile under the magnifier (chipped); bonding, veneers and aligners (gaps); two different intraoral photos blended (crooked, labelled "Illustration: two different stock photographs"); the whitening simulation (stained, labelled "Simulation"); a decayed molar (toothache); a gum line (bleeding gums); metal and tooth-coloured fillings; a conventional and an implant-retained denture; five children by age.
- [ ] **Problem heroes** are black and white stock portraits (South Asian faces), never presented as Arha's patients.
- [ ] **General dentistry "Gum care" anchor.** The gum self-check links to /general-dentistry/#gum-care.
- [ ] **Header.** WHAT WE FIX · WHO WE ARE · OUR WORK · BOOK A CONSULTATION; the full-screen menu lists every tab. The client approves.

## No repeated photographs (v4 feedback 5, 29 Oct 2026)

- **Rule, checked by `tools/photo_audit.py`:** every photograph is on a page once and on at most two pages. Files that are the same photograph count as one (`tools/photo_ids.py`; Unsplash returned several photos under more than one search, and those duplicates were deleted).
- **Two deliberate exceptions:** /gallery/ (the clinic's photo album) is not counted; and each sample case's own before/after pair is on the homepage, Our work and its case page, because the homepage pairs link to the case pages that Our work lists.
- **What changed to get there:**
  - closing bands are plain charcoal (no photograph);
  - treatment pages link to their sample cases instead of showing the pairs;
  - "How it works" has one photograph per page; "Technology used" is a text list;
  - each of Arha's own room photographs is on The practice and one other page;
  - the founder hero is the reception, and the 1980 card is the door emblem;
  - new stock: eleven South Asian portraits (black and white), a prosthesis, handpieces and a mirror tray.
- [ ] **Stock portraits in place of Arha's photos:** /book/ hero, the 404 page, the general dentistry, orthodontics and smile homepage-trio portraits. Swap for Arha's own photographs when available.

## v4 fixes 3 (29 Oct 2026): for Neha ma'am and Dr. Nikhil

The technology hotspots and pages describe only what Arha's own photos show, with no brand or model names on the site. Read from the photos (please confirm or correct):

- [ ] **Panoramic X-ray unit** (X-ray room; `dental-implant-equipment-arha-dental-care-mumbai.jpeg` is in fact this room). The control panel label appears to read **Carestream CS 8100 3D**. If it is the 3D model, the clinic has in-house **CBCT (3D) imaging**: may the site say "3D X-ray scans in-house"? Does it also take side-view (ceph) X-rays?
- [ ] **Steriliser** (sterilisation room). The front reads **Fomos Dental**, and the label appears to read **Foster Plus**. Is it a **Class B** autoclave? The site says only "a steam steriliser in a separate room".
- [ ] **Beside it:** a handpiece cleaning and oiling unit labelled **"Lubrication Expert"** (brand not legible) and a **water distiller**. Confirm both, and that the distiller feeds the steriliser.
- [ ] **Software on the treatment-room screen.** The header on the screen in the walkthrough video reads **Invisalign Smile Architect**, showing 3D arches. Confirm:
  - that Arha uses it (and Invisalign's provider status);
  - which intraoral scanner makes the 3D scans (e.g. an iTero), so the crooked-teeth scrubber and the "Digital 3D models of your teeth" hotspot can name it.
  - The site now says "a planning view, not a patient's result" on that photo.
- [ ] **Implant surgical equipment: no photo yet.** The brief lists it as a hotspot, but none of the clinic's photos or the video show the implant motor, the surgical kit or the guides. Please send one photo of the implant kit (and its name, e.g. the implant system used), and it becomes the fourth hotspot.
- [ ] **Clinic stills.** Fifteen frames from the walkthrough video (`tools/stills.py`) now lead many pages (door, reception, rooms, X-ray room, steriliser, screen). Are they all OK to publish?
- [ ] **Google reviews: check against the file.** The site now quotes the nine reviews Viraaj chose on 2 Nov (homepage: Poorvi J., Hetvi S., Google reviewer [emergency], Apurva M.; Our work: all nine), text exactly as he sent it in chat. `notes/google-reviews-2nov.txt` was NOT in notes/ when this was built, so the character-for-character check against it is still to do: save the file there and it is checked before the push. Reviews 6 to 9 are cut off on Google and end with "…"; owner replies are not used.
- [x] **No rating or review count anywhere** (Viraaj, 2 Nov): the homepage heading is now "What patients say on Google"; SITE keeps no rating or count (tools/pages.py).
- [ ] **Note:** the old homepage line "The cap procedure was absolutely painless at Arha Dental Care." was not word for word; the real review (Nikhil M.) reads "My Ceramic cap procedure was absolutely painless at Arha Dental care." It is now quoted in full.
- [ ] **Whitening explanation.** Dr. Nikhil to confirm the methods Arha offers, the usual sittings and the take-home timing on /problems/stained-teeth/.
- [ ] Testimonials not yet compared character-by-character against Google (reviews file missing). Check before go-live.

## v4 keep-look (3 Nov 2026): hidden until a real value arrives

The site never shows a placeholder. While a value in `SITE` (`tools/pages.py`) is still `+91 00000 00000` or `@example.com`, every element that would show it is left out of the built pages (`hide_missing()` in `tools/pages.py`). Put the real value in `SITE`, run `tools/pages.py` and `tools/cases_markup.py`, and it all comes back on its own.

- [ ] **Reception phone.** Hidden now: the header "Call now" and its call panel (with the QR code), "Call" in the phone action bar, every "Call the clinic" / "Call +91 …" link (Book, finder results, Visit Arha, footer, treatment pages), the phone in the schema. While it is missing, the phone action bar shows **Emergency** (to the Emergencies page) and **Book**.
- [ ] **WhatsApp number.** Hidden now: "Book on WhatsApp" on Book, "WhatsApp us a photo" on Emergencies, the doctors' WhatsApp booking links, "Message us on WhatsApp" in Visit Arha, and the visiting-patient planner on Book (it books by WhatsApp only). While it is missing, Book offers "Book with Riya, our receptionist" (opens Riya with the request typed in), and "Ask Riya about this" buttons open Riya without a WhatsApp fallback.
- [ ] **Email address.** Hidden now: every mailto: link and the address in the footer and Visit Arha.
- [ ] **Emergency number.** Hidden now: the big number on Emergencies and its "Call" buttons. While it is missing, Emergencies reads "Dental emergency? What to do now", points to hospital / 112 for the red-flag symptoms, keeps the first aid, and offers "Ask Riya for an appointment". The prose "call us" lines in the first-aid steps stay; they read naturally once the number is back.
- [ ] **Privacy.** The footer "Privacy" link went to `#` (no page). It is left out until the privacy policy text exists.
- [ ] **360° tour.** The gallery's 360° scene was a sample (not Arha). It is hidden (`SHOW_PANO = False` in `tools/v4_pages.py`), and the labels now read "Gallery". Set it back to True once Arha's own 360° photographs are taken, and rename the menu item.
- [ ] **Visit planner timings.** The planner showed sample timings, now removed: implants "Typically 2 visits, about 5–7 days each"; full mouth "Typically 3 visits, about 7–10 days each"; veneers "Typically 2 visits, about 7–10 days in all"; aligners "Typically 1 visit of about 3–5 days, then remote reviews". It now says "Dr. Nikhil confirms the number of visits and days after your virtual consultation." Dr. Nikhil gives real ranges if he wants them shown (`PLANNER` in `assets/js/site.js`).
- [ ] **Access line.** "Wheelchair accessible · Elevator · Parking" was removed from Visit Arha (never confirmed). Does Doctor House have a lift and step-free access? Is there parking, or a nearby car park to suggest? A "Get directions" link (Google Maps) is there instead.

## v4 keep-look (3 Nov 2026): new content for Dr. Nikhil to check

- [ ] **Your first visit (Book).** Five steps: arrive at Doctor House and wait in the patients' lounge; talk with the doctor first; an examination, with an X-ray in the clinic's own X-ray room if needed; the plan explained before anything begins; next steps in your own time. Is that how a first visit runs? How long does a first visit usually take (not shown)?
- [ ] **What to bring.** Recent dental X-rays or reports, a list of medicines, written questions, and for a child or an older parent someone they trust. Anything to add or remove (ID, insurance papers, fasting)?
- [ ] **"What brings you in?" (homepage finder).** Six cards, each with a short plain-English answer (redesigned 3 Nov 2026: pain and swelling are one answer, a gap and a missing tooth are one answer), each from the site's own problem and treatment pages, each ending "General information, not a diagnosis. Dr. Nikhil will confirm at your visit." Dr. Nikhil reviews the wording (`FINDER` in `tools/home_apa.py`).
- [ ] **"Before you decide" (ten treatment pages).** Who it is for (from the page), what it feels like (from the page's own pain FAQ), how many visits ("a personal plan at your consultation", never a number), who treats you (Dr. Nikhil V. Jain, prosthodontist and implantologist, B.D.S., M.D.S., ITI Scholar, London).
- [ ] **Implants wording.** "led by an ITI-certified prosthodontist" was changed to "led by Dr. Nikhil V. Jain, a prosthodontist and ITI Scholar (London)", as on the clinic door. Confirm.
- [ ] **Kids' dentistry: "parents welcome in the room".** Existing line, unchanged. Confirm it is the clinic's practice.
- [ ] **Phone action bar with a real number.** Once the reception number is real the bar shows Call now (with today's status) and Book. Should WhatsApp replace Book in the bar?

## v9 (design upgrade, 6 Nov 2026): placeholders live on the demo, all marked TODO-CONFIRM in code
- WhatsApp number: +91 99755 07714 (reception number reused). `SITE["whatsapp"]` in tools/pages.py.
- Years in dentistry "17" (Meet Dr. Nikhil, tools/home_apa.py meet_doctor).
- Google rating and reviews: placeholder block only ("coming soon"). Real quotes only, verbatim, with permission.
- Implant journey visits/weeks (tools/v9.py IMPLANT_STEPS).
- NRI planner typical visits/days (assets/js/site.js PLANNER.treatments).
- Parking and lift lines on the-practice (tools/pages/_visit.html): "Please ask reception when you book."
- Dr. Nikhil portrait: placeholder card, no stock face. Needs a real photo.
- Stock to replace before go-live: assets/stock/sample-smile-1..6 (simulated whitening pairs, tagged "Sample", credits in assets/stock/CREDITS.md), plus the existing stock-* images (implant hero, aligner case hand, finder panel photos, virtual call on book/).

## Stock people photos (7 Nov 2026, LIVE: main 9ecaa90, commit c45ca34, branch stock-people)
- [ ] 39 Unsplash photos of Indian people (tools/people.json, credits assets/stock/CREDITS.md). Viraaj to glance at each page.
- [ ] Three interactives keep their own photo (people_slots.KEEP): implant model hotspots (dental-implants), planning screen focus ring (crooked-teeth), veneer loupe (chipped-tooth). Replace the interactive or keep?
- [ ] Phone "Why Arha" cards are 4:3 (were 1:1) so the full door sign fits; desktop sign is a 2:1 crop.
- [ ] In-page stock follows the B/W -> colour rule like the clinic photos; page heroes are in colour.
- [ ] Hero eyebrows over photos are paper-white now (tan failed AA over faces), plus a wash behind the text block.
- [ ] Specialist care card (home) sits beside "Dr. Nikhil V. Jain is a prosthodontist..." with a family photo: confirm it doesn't read as his family.

## Stock rebalance (7 Nov 2026, round 2): faces in 4 places only
- Faces: home Specialist care (family-at-home), FMR hero (grandparents-grandchild), Invisalign hero (young-woman-at-table), Kids' dentistry hero (mother-daughter-laughing). Checked site-wide by tools/qa/people_check.py (people_slots.FACES).
- Everything else: lips-and-teeth close-ups (smile-*) and details (detail-*), mostly the site's earlier Unsplash originals regraded with the same grade; 8 new downloads (2 smiles, laptop, dental mirror, toothbrush, linen). 35 people photos and their files removed; assets/stock/CREDITS.md lists the 37 in use.
- book/ virtual consultation: laptop on a table (was a video-call photo with two faces).
- [ ] Captions "At Arha, Peddar Road" on child-teeth/toothache etc. now sit on a linen texture (slot used to be a clinic photo).

## v5 (13 Nov 2026): facts confirmed by Viraaj (source: the current demo, arha.svayra.com); TBCs removed
- [x] Phone/WhatsApp +91 99755 07714 (shown as "99755 07714" in the header, tel:+919975507714).
- [x] Hours Mon–Sat 9:30 AM–6:30 PM, Sunday closed (open/closed widget, header "opens 9:30 AM", schema openingHours).
- [x] Address: 107, Doctor House, 14 Peddar Road (Dr Gopalrao Deshmukh Marg), Opp. Jaslok Hospital, Mumbai 400026.
- [x] Invisalign offered: /invisalign/ (aligners) and children's orthodontics are indexable. No provider tier is claimed.
- [x] Orthodontics: metal braces and clear aligners for children, teens and adults.
- [x] Credentials: Dr. Nikhil V. Jain, B.D.S., M.D.S., Prosthodontist & Implantologist, ITI Scholar (London); Dr. Vasant P. Jain, B.D.S., Dental Surgeon.
- [ ] **Waiting on the clinic: doctor portraits.** Both team cards on /the-practice/ show the Arha logo mark (no stock face).
- [ ] Still TBC: registration numbers, who carries out children's orthodontics, parking/lift, payment methods/EMI,
  same-day emergency policy, sterilisation details, the clinic's own story, year opened.
- Real media now used: the practice gallery (10 photos + the 1 min 24 s walk-through, muted: its soundtrack is room
  noise), the visit block's door photo, and the home implants card (8 s from the same film). No stock video anywhere.
- Adobe Stock is not being bought; every slot is a free Unsplash photo (notes/image-credits.md). stock-to-buy.md deleted.

## Step 4 (13 Nov 2026): blog, doctor profiles, reviews. Needed from the clinic
- [ ] **Doctor portraits** for /doctors/dr-nikhil-v-jain/ and /doctors/dr-vasant-p-jain/ (and the team cards). Until then
      the slot is the Arha mark on stone; no stock faces anywhere near a doctor's name.
- [ ] **Registration numbers** (State Dental Council) for both doctors: shown on the profiles, the team cards and in Person schema (identifier) once filled in site.yaml.
- [ ] **Languages** each doctor speaks (row hidden until confirmed).
- [ ] **Dr. Vasant P. Jain**: which treatments he provides, and a short bio in his own words (his profile shows a general "everyday care" block until then).
- [ ] **Dr. Nikhil V. Jain to read and approve all 7 blog posts.** Each post is signed "Written by Dr. Nikhil V. Jain"; the
      "Medically reviewed by … on <date>" line and the MedicalWebPage reviewedBy schema appear only after his sign-off
      (set `reviewed: YYYY-MM-DD` in each content/blog/*.yaml). Do not launch the blog before this.
- [ ] Post facts: Arha's usual implant timeline; whether bone grafting/sinus lifts are done at Arha; usual number of root
      canal visits; who sees children; whether parents can stay in the room; children's recall interval; whether Arha
      publishes any fees; payment methods / EMI. (All have neutral fallbacks or are hidden on public pages.)

<!-- tbc-list:start -->
## Every [[TBC]] on the site (generated 13 Nov 2026 by tools/tbc_list.py: 141 distinct items)
Hidden on public pages; open a page with ?review=1 to see them in place.

### Shared blocks (on 5+ pages)
- [ ] Medically reviewed by Dr. Nikhil V. Jain on DATE: shows once he has read and approved this article (reviewed: in the post file) (7 pages)
- [ ] floor, lift access and where patients can park (34 pages)
- [ ] same-day emergency policy (34 pages)
- [ ] payment methods, cash, and whether EMI is offered (34 pages)
- [ ] clinic email (5 pages)
- [ ] confirm (6 pages)
- [ ] from-price, or "on consultation" (9 pages)
- [ ] payment methods (11 pages)

### /blog/are-dental-implants-right-for-me/
- [ ] whether bone grafting and sinus lifts are done at Arha

### /blog/dental-implant-aftercare/
- [ ] Arha's recommended review interval after implant treatment

### /blog/dental-implant-cost-in-mumbai/
- [ ] whether Arha publishes any fees
- [ ] payment methods and any EMI option Arha offers

### /blog/dental-implant-timeline/
- [ ] whether bone grafting and sinus lifts are done at Arha
- [ ] Arha's typical timeline, as Dr. Nikhil V. Jain describes it

### /blog/is-root-canal-treatment-painful/
- [ ] Arha's usual number of visits

### /blog/when-should-a-child-first-see-a-dentist/
- [ ] who sees children at Arha
- [ ] Parents are welcome to stay with their child (confirm before this line goes live)
- [ ] Arha's usual recall interval for children

### /contact/
- [ ] wording and contact details, legal review
- [ ] confirm current status and wording, legal review
- [ ] confirm number and wording, legal review

### /doctors/dr-nikhil-v-jain/
- [ ] training, special interests, memberships, in the doctor's own words
- [ ] State Dental Council registration no.
- [ ] languages spoken

### /doctors/dr-vasant-p-jain/
- [ ] short bio in the doctor's own words
- [ ] State Dental Council registration no.
- [ ] languages spoken
- [ ] the treatments Dr. Vasant P. Jain provides

### /emergency-dentist-south-mumbai/
- [ ] same-day emergency appointments, and whether the phone is answered outside opening hours
- [ ] same-day policy
- [ ] what patients should do out of hours
- [ ] same-day emergency appointments

### /for-patients/
- [ ] confirm the first-visit steps, the usual length of a first appointment and anything else to bring
- [ ] whether Arha offers a care or membership plan, what it includes and its monthly fee
- [ ] payment methods accepted, including cash
- [ ] whether payment is taken per stage
- [ ] EMI or instalment options, only if the clinic offers them
- [ ] fee list from the clinic
- [ ] fee

### /
- [ ] parents welcome in the room?
- [ ] sterilisation room and process, as the clinic describes it
- [ ] care plan offer, e.g. a yearly check-up plan
- [ ] registration no.

### /international-patients/
- [ ] video consultation availability and how it's booked
- [ ] large-scan route
- [ ] typical direct flight time to Mumbai
- [ ] payment methods for visitors (international cards, Indian bank accounts or UPI for NRIs)
- [ ] video platform the clinic uses
- [ ] payment methods for visitors
- [ ] typical flight time to Mumbai, usually with a connection
- [ ] typical flight time to Mumbai
- [ ] depends on where you fly from
- [ ] approximate distance and usual travel time by road
- [ ] distances
- [ ] parking and drop-off at Doctor House
- [ ] whether the clinic issues appointment letters
- [ ] Arha's advice on flying after surgery
- [ ] what records the clinic provides
- [ ] sterilisation process and equipment, as the clinic describes it
- [ ] Arha's typical healing time
- [ ] whether video consultations are offered, and how they are booked
- [ ] Arha's usual healing time
- [ ] Arha's remote follow-up
- [ ] confirm lab time
- [ ] typical staging
- [ ] (unspecified)
- [ ] in-clinic or home whitening at Arha
- [ ] how reviews work for patients abroad
- [ ] video consultation availability
- [ ] typical direct flight time to Mumbai (visitors see: "Varies with your route and airline")
- [ ] payment methods for visitors (international cards, Indian bank accounts or UPI for NRIs) (visitors see: "Please ask us when you plan your visit")
- [ ] payment methods for visitors (visitors see: "Please ask us when you plan your visit")
- [ ] typical flight time to Mumbai, usually with a connection (visitors see: "Varies with your route and airline")
- [ ] typical flight time to Mumbai (visitors see: "Varies with your route and airline")
- [ ] depends on where you fly from (visitors see: "Depends on where you fly from")

### /policies/accessibility/
- [ ] lift access to the first floor, step-free entrance, parking or drop-off, and any other access details

### /policies/complaints/
- [ ] policy reviewed by the clinic and its legal adviser
- [ ] time limit the clinic wants to state
- [ ] response times
- [ ] council contact details
- [ ] check whether the National Dental Commission now handles these concerns
- [ ] wording of this section checked by the clinic's legal adviser

### /policies/cookies/
- [ ] Google Analytics goes live at launch

### /policies/privacy/
- [ ] notice reviewed by the clinic's legal adviser
- [ ] confirm providers at launch
- [ ] retention periods for enquiries and clinical records
- [ ] name and contact of the person who handles data requests

### /policies/terms/
- [ ] terms reviewed by the clinic's legal adviser
- [ ] governing law clause

### /referrals/
- [ ] full list of treatments Arha accepts referrals for
- [ ] confirm the reporting the clinic offers referring dentists

### /the-practice/
- [ ] the clinic's own story: how Arha began, what the name means, what matters most to the doctors
- [ ] sterilisation and equipment details
- [ ] unit model, and whether it takes 3D (CBCT) scans
- [ ] steriliser class and the cleaning steps to describe
- [ ] confirm each item
- [ ] registration no.
- [ ] training, special interests, memberships, in the doctor's own words
- [ ] short bio in the doctor's own words
- [ ] name
- [ ] dental hygienist?
- [ ] short bio
- [ ] dental assistant?
- [ ] practice manager / reception?

### /treatments/aligners/
- [ ] typical treatment times at Arha

### /treatments/childrens-orthodontics/
- [ ] who carries out orthodontic treatment, and their qualifications
- [ ] usual review interval
- [ ] typical durations at Arha
- [ ] typical duration

### /treatments/crowns-bridges-full-mouth-rehabilitation/
- [ ] Arha's typical timeline
- [ ] typical timeline

### /treatments/dental-implants/
- [ ] Arha's typical timeline
- [ ] the implant-retained denture options Arha offers
- [ ] confirm with Dr. Nikhil V. Jain
- [ ] whether bone grafting and sinus lifts are done at Arha
- [ ] typical timeline

### /treatments/dentures/
- [ ] which denture types and materials Arha offers
- [ ] Arha's usual number of visits and timeline

### /treatments/gum-care/
- [ ] who provides gum treatment at Arha, and whether complex cases are referred
- [ ] Arha's usual maintenance interval

### /treatments/
- [ ] filling materials Arha uses
- [ ] recommended check-up interval
- [ ] whether surgical extractions are done in-house
- [ ] written estimates as standard

### /treatments/kids-dentistry/
- [ ] who sees children at Arha, and which treatments are offered
- [ ] clinic's recommended check-up interval
- [ ] which of these Arha offers
- [ ] Arha's usual recall interval for children
- [ ] typical length
- [ ] check-up fee, or "on consultation"

### /treatments/missing-teeth/
- [ ] typical timelines
- [ ] from-prices, or "on consultation"

### /treatments/root-canal-treatment/
- [ ] Arha's usual number of visits

### /treatments/smile-design/
- [ ] whether Arha uses digital smile planning or a trial mock-up
- [ ] which of these Arha offers
- [ ] mock-up or digital preview, if offered
- [ ] whether Arha uses digital smile previews or trial mock-ups
- [ ] typical timeline

### /treatments/teeth-whitening/
- [ ] whitening methods Arha offers (in-clinic, take-home or both)
- [ ] Arha's method and number of sittings
- [ ] number of sittings

<!-- tbc-list:end -->

## Map (1 Dec 2026)
- The map pin and schema geo now use the Doctor House building on OpenStreetMap (18.97211, 72.80920, Gopalrao Deshmukh Marg, opposite Jaslok Hospital). The old value (18.9647, 72.8089) was about 800 m south. Please confirm it matches the Google Business Profile pin.
