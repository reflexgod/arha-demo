# Chess House look: measured spec for v8

Measured 29 Dec 2026 on the live site with a real browser at 1440 and 390 (18 pages), and on the home page at 1920, 1280,
1100, 991, 900, 768, 600 and 480. Reference shots and raw measurements: `IdeaProjects/arha-v8-review/ref/` (outside the repo).
We write our own HTML and CSS. No code, font, photo, video, logo or text of theirs is used.

## 1. Colours, type, spacing, buttons, icons

| Name | Hex | Used for |
|---|---|---|
| navy | #1E2C44 | header band, visit panel, H1 on home, button hover |
| midnight | #0F1B27 | top strip, dark bands, footer, body text, solid button |
| teal | #6A8E9B | section headings, outline borders, FAQ and "get in touch" bands |
| gold | #C0AD7B | icons, arrows, pills, headings on dark, 2px line under the strip |
| linen | #F4F3F1 | menu row, alternate bands, boxes on white |
| stone | #D9D7CF | stone button, menu row border (2px), hairlines |
| off-white / cream | #FDFDFD / #FCF7F5 | page sections / text on dark, hover of the stone button |
| field line / open dot | #D3CEBF / #AED688 | form borders / "open now" |

Type (size/line height, px):

| Style | 1920 | 1440 | 992-1439 | 768-991 | 480-767 | up to 479 |
|---|---|---|---|---|---|---|
| H1 serif 400 | 96/92.8 | 76.8/73.6 | 67.2/64 | 67.2/64 | 56/52.8 | 52.8/49.6 |
| Section heading Inter 300 | 56/59.2 | 44.8/48 | 40/43.2 | 38.4/41.6 | 35.2/38.4 | 33.6/36.8 |
| Small serif title | 54.4/51.2 | 35.2/32 | 35.2/32 | 40/36.8 | 32/28.8 | 28.8/25.6 |
| Lead Inter 300 | 32/36.8 | 28.8/33.6 | 24/30.4 | 24/30.4 | 19.2/22.4 | 19.2/22.4 |
| Body Inter 300 | 20.8/32 | 17.6/22.4 | 16/22.4 | 16/22.4 | 14.4/19.2 | 14.4/19.2 |
| Button Barlow Condensed 500, 1.5px, caps | 22.4 | 17.6/19.2 | 14.4 | 16/17.6 | 16 | 16 |

Serif: theirs is Benton Modern Display (paid). Ours is Libre Caslon Display, the closest of 12 free serifs set side by side
(same line breaks, 566px against 580px on the test line), with a hairline stroke to match its weight.

- Section padding: 96 (1920), 64, 56/48 (up to 991), 48/40 (up to 767), 40/32 (up to 479). Column gap equals the padding. No max width: sections run edge to edge.
- Rhythm inside a block: 32 after a heading or photo, 24 between a card title, its text and its button, 64 for a large break.
- Buttons: 54.2px high, padding 16/32 (12.8/24 on phones), radius 10, 1.333px border, 14.4px gold arrow 5px after the label (up-right in the header, right elsewhere), gap 32 (16 on phones).
  Outline (teal border) hover: navy fill, white text. Midnight hover: navy. Outline on dark hover: white fill, midnight text. Stone #D9D7CF hover: cream. All .3s.
- Text link: same label type, gold icon before, gold arrow after; hover colour teal, .3s. Footer links hover gold.
- Pill: 2px gold border, radius 500, padding 4/12, Barlow 16/22.4 gold.
- Photos: cards radius 10; treatment page photos radius 20; linen boxes radius 15; no shadows anywhere.

## 2. Section types

| Section | Desktop | Phone |
|---|---|---|
| Top strip | 70px midnight, padding 24/64, one link left, date, time, dot and status right, 2px gold line | centred, two rows, padding 16/32 |
| Logo band | navy, padding 40/64, logo 312x100; right column: contact row (gap 32), 32px, two buttons | logo 218x70, gold menu icon 43x38, padding 32 |
| Menu row | linen, 72px, Inter 500 17.6, gap 48, centred, 2px stone border | hidden from 991px |
| Hero (home) | two halves; photo 720x675 touching the left edge, centred on the text; text padding 64 | photo 390x350, then text |
| Linen statement | monogram 131x127 and dashed gold line; 64; two columns, teal heading left, serif and body right | monogram 33x32, one column |
| Midnight band | centred, 70% wide: gold heading, cream lead, outline button | full width |
| Cards | two columns, gap 64, photo 624x350 or 624x400 (this is what offsets them), serif title, body, outline button | one column, photo 326x250 |
| Photo and text band | linen; teal heading row; photo 720x600 on the left edge; lead, body, teal lead, text link | heading, photo 350 high, text |
| Visit | left half navy, sticky while the right scrolls, serif title, pills, links gap 32; gold pattern shows below; right half accordion | stacked |
| Accordion row | 32/0 padding, teal lead title, plus sign, 1px line, 16 gap | 8/24 padding |
| Map | full width, 460 high, grey | the same |
| Footer | midnight, padding 48; logo 336x108; contacts gap 16; stone button; three link columns gap 96; back to top bottom right; 90px pattern strip | one column, strip 84 |
| Hero with text card (treatments, fees) | full-width photo 700 to 930 high, off-white card 600 wide (padding 48) over it, H1, body, two buttons | photo, then card |
| Centred title band | linen, H1 centred, lead below | the same |
| Boxes (treatments) | linen, radius 15, padding 48, gap 32, small label and line, serif title, body, button | padding 24 |
| Two-column body (treatment) | white accordion box 828 wide, sidebar 389 wide: facts box, photo card, form | stacked |
| Reviews | linen, monogram, centred heading, quote, name in teal lead, gold pill | the same |
| Teal band | #6A8E9B, cream text, FAQ or contact details with white pills | the same |
| Team | two columns, photo 583x600 radius 20, serif name, gold pill, small print, body, button | one column |
| Forms | label Barlow caps, field 50px, radius 5, 1.333px #D3CEBF, 67 between fields | the same |

## 3. Page types, sections in order (each ends: reviews, visit, map, footer)

- Home: hero, linen statement, midnight band, cards, photo and text band, visit, map, footer.
- Treatments list: centred title band, category buttons, then per category: heading, wide photo (1296x600), boxes; teal FAQ band.
- Treatment page: hero with text card, linen intro, two-column body with accordion, facts, photo card and form.
- The practice: split hero (stone card left, photo right), story with an arched photo, text in two columns, team grid.
- For patients: hero with text card, navy two-column band, fee table with a photo-card sidebar, equipment accordion.
- Blog: centred title band, pill filter on the left, two-column posts (photo 494x500). Article: photo band 500 high, H1, gold serif summary, body.
- Contact: photo 616x552 left, H1 right, form, teal contact band, feedback band, stone band with white boxes.
- Referrals: centred title, linen form. Emergency: midnight title, full-width photo 550 high, linen body, navy call band. Policies: plain H1 and text.

## 4. Menus, animation, hover

- The header is not sticky; it scrolls away. No scroll-in animations and no image hover anywhere.
- Desktop menu has no dropdowns. v5's two groups need them, so ours open as a linen panel, .3s fade.
- Phone menu: full-screen midnight, gold cross, Inter 500 19.2 links with faint lines, gold chevrons on groups.
- Accordion: opens in about .7s while the plus turns 135 degrees. Colour changes: .3s ease.
- The gold diamond pattern is one fixed layer behind the page. It shows only where a section leaves a gap (under the visit panel, below the footer).

## 5. Map: Arha v5 to the layouts above

| v5 | Layout in v8 |
|---|---|
| Header links | "Arrange a call back" in the strip; Call, WhatsApp and address in the gold-icon row; the two buttons below; menu row |
| Home hero | Hero (home) |
| Home, why patients choose Arha | Linen statement, then its three tiles as cards |
| Home, Dr. Nikhil | Photo and text band |
| Home, common problems | Midnight band, then cards |
| Home, reviews | Reviews, with v5's carousel and cards |
| "Visit our Peddar Road dental practice" block | Visit |
| Footer | Map and footer |
| /treatments/ and the finder | Treatments list |
| All treatment pages, /childrens-dentistry/ | Treatment page (journey and comparison as boxes) |
| /emergency-dentist-south-mumbai/ | Emergency |
| /the-practice/, /gallery/, /technology-and-innovation/ | The practice |
| /our-doctors/ and doctor pages | Team; split hero and story |
| /for-patients/, /understanding-your-treatment/ | For patients |
| /international-patients/ | For patients, with the planner in boxes |
| /getting-here/, the four area pages, /contact/ | Contact |
| /blog/ and articles, /our-work/ and cases, /reviews/ | Blog and article |
| /referrals/, /policies/, 404 | Referrals, policies |
