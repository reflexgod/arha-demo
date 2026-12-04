# Photo placeholders (round 5, 4 Dec 2026)

Every slot below showed a real clinic photo before round 5 and now shows licensed stock, because the clinic photos
we had were soft phone or video-frame grabs. **Replace with a real photo when the clinic shoot happens**: set the
slot's `src` in `content/media.yaml` to the new file, set `kind: real`, write an alt text that names the room, then
run `python -I tools/v5_media.py images <slot> <slot>-m` and rebuild. Stock is never captioned or described as Arha's
clinic, team or patients; the site-wide line in the footer says photos of people are licensed stock of models.

Real clinic photos are kept only on pages about the place (home hero + 360, The Practice, Gallery, Getting here,
Contact and the visit-the-clinic block), and only the sharp originals (`src-assets/*.jpeg`, `*-01.jpg`, exterior).

| Slot | Page(s) | Current stock file | Photographer / source | When the shoot happens |
|---|---|---|---|---|
| `a-home-founder` | / | `r5/work-fmr.jpg` | Ozkan Guner, https://unsplash.com/photos/a-model-of-a-tooth-with-a-toothbrush-in-it-1nJzcrGGktY | replace with real photo |
| `why-explained` | / | `people/mother-daughter-laughing.jpg` | Vivek Kumar, https://unsplash.com/photos/woman-and-child-laughing-on-sofa-a-_1PPjnbUg | replace with real photo |
| `a-h-nikhil` | /doctors/dr-nikhil-v-jain/ | `r5/work-fmr.jpg` | Ozkan Guner, https://unsplash.com/photos/a-model-of-a-tooth-with-a-toothbrush-in-it-1nJzcrGGktY | replace with real photo |
| `standin-dr-vasant-jain-card` | /doctors/dr-nikhil-v-jain/, /our-doctors/, /the-practice/ | `teeth-shades.jpg` | engin akyurt, https://unsplash.com/photos/four-sets-of-artificial-teeth-in-black-cases-X0aedXQOvwk | replace with real photo |
| `a-h-vasant` | /doctors/dr-vasant-p-jain/ | `r5/marble.jpg` | Akbar Nemati, https://unsplash.com/photos/a-close-up-of-a-white-marble-surface-2yp6ICVr2VM | replace with real photo |
| `standin-dr-nikhil-jain-card` | /doctors/dr-vasant-p-jain/, /our-doctors/, /the-practice/ | `crowns-soft.jpg` | Ozkan Guner, https://unsplash.com/photos/a-pile-of-potatoes-LfbjQ7lF_QA | replace with real photo |
| `fp-smile` | /for-patients/ | `euro/p-35696289.jpg` | bishenova, https://www.pexels.com/photo/35696289/ | replace with real photo |
| `hero-for-patients` | /for-patients/ | `studio/p-8155030.jpg` | Cedric Fauntleroy, https://www.pexels.com/photo/8155030/ | replace with real photo |
| `cta-implants` | /for-patients/, /treatments/dental-implants/ | `people/grandparents-grandchild.jpg` | rajat sarki, https://unsplash.com/photos/man-in-blue-dress-shirt-and-woman-in-yellow-and-green-sari-dress-77ooeCGz8J4 | replace with real photo |
| `intl-clinic` | /international-patients/ | `restorations-set.jpg` | Ozkan Guner, https://unsplash.com/photos/a-model-of-a-tooth-with-a-missing-tooth-u5Sw-xxk26o | replace with real photo |
| `a-h-doctors` | /our-doctors/ | `r5/vasant-hero.jpg` | Anna Evans, https://unsplash.com/photos/a-notebook-with-a-pen-and-pencils-next-to-it-CGaQ5V1ynX0 | replace with real photo |
| `a-h-work` | /our-work/ | `r5/work-hero.jpg` | Tahlia Doyle, https://unsplash.com/photos/person-holding-silver-and-black-hand-tool-Mr9m0tGdTIE | replace with real photo |
| `work-fmr` | /our-work/ | `r5/work-fmr2.jpg` | Ozkan Guner, https://unsplash.com/photos/a-group-of-white-objects-OltN2Eq7kDI | replace with real photo |
| `work-implants` | /our-work/ | `r5/work-implant.jpg` | Adrian Sulyok, https://unsplash.com/photos/dentist-crafting-a-dental-prosthesis-with-tools-6dvjlBU3pQQ | replace with real photo |
| `work-smile` | /our-work/ | `r5/work-smile.jpg` | Ozkan Guner, https://unsplash.com/photos/a-close-up-of-a-toothbrush-hwaxKO9W1s4 | replace with real photo |
| `a-h-ref` | /referrals/ | `r5/instruments.jpg` | Ozkan Guner, https://unsplash.com/photos/a-group-of-dental-tools-sitting-on-top-of-a-table-t3Z9mIBv-kY | replace with real photo |
| `a-tech-hero` | /technology-and-innovation/ | `r5/tx-intro.jpg` | Sarah Dorweiler, https://unsplash.com/photos/green-plant-beside-white-wall-j_ICZ_TtTF0 | replace with real photo |
| `tx-band` | /technology-and-innovation/ | `r5/nikhil-hero.jpg` | Rombo, https://unsplash.com/photos/a-person-holding-a-remote-control-in-their-hand-Np-_YDhYa_8 | replace with real photo |
| `tx-band2` | /technology-and-innovation/ | `editorial/veneers-fabric.jpg` | Ozkan Guner, https://unsplash.com/photos/a-close-up-of-a-white-pill-FN1RmdsIy4M | replace with real photo |
| `tx-consult` | /technology-and-innovation/ | `r5/tx-consult.jpg` | Markus Spiske, https://unsplash.com/photos/blue-book-beside-white-pen-RiSAjGsa0vg | replace with real photo |
| `tx-daylight` | /technology-and-innovation/ | `r5/tx-daylight.jpg` | Victoria Strukovskaya, https://unsplash.com/photos/the-shadow-of-a-plant-on-a-wall-Q2v1cElixMw | replace with real photo |
| `tx-door` | /technology-and-innovation/ | `editorial/marine-drive-sunset.jpg` | Sushant Hembrom, https://unsplash.com/photos/the-sun-is-setting-over-the-city-skyline-07tEjjVQ_a8 | replace with real photo |
| `tx-feature` | /technology-and-innovation/ | `r5/tx-feature.jpg` | Kadir Celep, https://unsplash.com/photos/closed-window-A8aJwJ49rVM | replace with real photo |
| `tx-find` | /technology-and-innovation/ | `editorial/south-bombay-aerial.jpg` | Ameya Khandekar, https://unsplash.com/photos/a-view-of-a-city-with-tall-buildings-b539ebDym90 | replace with real photo |
| `tx-glass` | /technology-and-innovation/ | `r5/tx-glass.jpg` | Katie Harp, https://unsplash.com/photos/grey-metallic-shimmering-texture-vdEXeB_hSCw | replace with real photo |
| `tx-instruments` | /technology-and-innovation/ | `scalers.jpg` | Caroline LM, https://unsplash.com/photos/orange-and-black-audio-jack-hxXO3xKQHSg | replace with real photo |
| `tx-intro` | /technology-and-innovation/ | `r5/tech-hero.jpg` | Agata Create, https://unsplash.com/photos/the-shadow-of-a-palm-tree-on-the-ground-kGXST_-n36w | replace with real photo |
| `tx-lounge` | /technology-and-innovation/ | `r5/tx-lounge.jpg` | Katja Ano, https://unsplash.com/photos/shadow-of-a-monstera-leaf-on-a-wall-hqBHulDHFpo | replace with real photo |
| `tx-planning` | /technology-and-innovation/ | `people/detail-laptop.jpg` | Clay Banks, https://unsplash.com/photos/a-laptop-computer-sitting-on-top-of-a-wooden-table-ZWfOEaNfelY | replace with real photo |
| `tx-screen` | /technology-and-innovation/ | `v6/molar-macro.jpg` | Ozkan Guner, https://unsplash.com/photos/a-close-up-of-some-food-UFu-ZRUdNds | replace with real photo |
| `tx-sterile-room` | /technology-and-innovation/ | `r5/tx-sterile.jpg` | Bernard Hermant, https://unsplash.com/photos/a-white-wall-with-water-drops-on-it-AKHh5Vie5AU | replace with real photo |
| `tx-steriliser` | /technology-and-innovation/ | `r5/tx-steriliser.jpg` | Lucas Doddema, https://unsplash.com/photos/water-drop-in-grayscale-photography-TGuk1nuXVRE | replace with real photo |
| `tx-touch` | /technology-and-innovation/ | `euro/p-5335401.jpg` | Moe Magners, https://www.pexels.com/photo/5335401/ | replace with real photo |
| `tx-unit` | /technology-and-innovation/ | `mirror-probe.jpg` | Ozkan Guner, https://unsplash.com/photos/a-pair-of-dental-instruments-sitting-on-top-of-a-bed-R8MoN4FV5q0 | replace with real photo |
| `tx-xray` | /technology-and-innovation/ | `people/detail-mirror.jpg` | Katarzyna Zygnerska, https://unsplash.com/photos/dental-mirror-in-clinical-office-rubu_NvklJE | replace with real photo |
| `a-grp-general` | /treatments/ | `people/family-at-home.jpg` | Subash Than, https://unsplash.com/photos/a-family-posing-for-a-picture-yCAP8lEBjPw | replace with real photo |
| `cta-crowns` | /treatments/crowns-and-bridges/ | `euro/p-8317653.jpg` | Mikhail Nilov, https://www.pexels.com/photo/8317653/ | replace with real photo |
| `cta-fmr` | /treatments/full-mouth-rehabilitation/ | `euro/p-5335290.jpg` | Moe Magners, https://www.pexels.com/photo/5335290/ | replace with real photo |
| `cta-maxfac` | /treatments/maxillofacial-prosthetics/ | `euro/p-6625720.jpg` | Alex Green, https://www.pexels.com/photo/6625720/ | replace with real photo |
| `a-rel-emergency-dentistry` | /treatments/root-canal-treatment/ | `euro/p-35696285.jpg` | bishenova, https://www.pexels.com/photo/35696285/ | replace with real photo |
| `cta-rct` | /treatments/root-canal-treatment/ | `people/young-woman-at-table.jpg` | Arnab De, https://unsplash.com/photos/a-smiling-woman-sitting-at-a-table-with-a-laptop-s7PbPYb5w7k | replace with real photo |
