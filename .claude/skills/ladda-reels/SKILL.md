---
name: ladda-reels
description: Make reels, scripts, captions and reel covers for Ladda's Alphonso Mangoes. Use for any content for the mango page.
---
# Ladda's Alphonso Mangoes: reel rules

## Brand (never restyle without being asked)
- Logo: assets/logo.png (ribbon logo with crown). Profile icon: assets/icon.jpg.
- Colours: ribbon red #C4161C, cream #FFFBEE, gold #E8A91F, leaf green #2E5A1E. No new background colours.
- Orders: 80731 20480 / 81239 93206 (confirm with owner before first publish). Kalaburagi, Karnataka. Home delivery.
- Audience: premium customers. Tone: warm, proud, not salesy.

## Studio
Build in /home/user/nikhilladda13/video_edit (the owner's repo; its Paisa Plot / Odds Decoded branding does NOT apply here).
Follow .claude/skills/reels and sound-design, docs/reel-checklist.md (general parts), creator-9-skills.md, hook-guide.txt, story-loop.md.
export BROWSER_EXECUTABLE=/opt/pw-browsers/chromium. Set brand values for Ladda's only, without changing other pages' files.
Voice: ElevenLabs voice Ms9OTvWb99V6DwRHZn6q (owner approved), eleven_v4, the whole script as ONE continuous take with emotion tags (see projects/ladda-raja/vo_onetake.py on branch claude/ladda-reel-1).
Hooks/captions: ig-reel, ig-caption, ig-human. Editing the owner's clips: ffmpeg-skill.

## Every reel, in order
1. 3 hook options + script + on-screen text + shot list to film. Show it and WAIT for approval.
2. Voice, synced captions, scenes, sound, self-check; LOOK at the frames.
3. Cover (1080x1920, title inside the centre 1080x1350), caption, max 5 hashtags, pinned comment.
4. Never post or schedule without a yes.

## Honesty
No unconfirmed claims (naturally ripened, carbide-free, organic, GI tag, prices, delivery time). Ask the owner.
Use the owner's real photos and clips for the mangoes; say so if anything is an illustration.
No music or footage without the right to use it. Read every caption for wrong words before delivery.

## Owner's standing corrections (reel 1, Dec 2026)
- Do NOT use the new crowned ribbon logo in reels or covers. Write the name "Ladda's Alphonso Mangoes" in text instead.
- The season has not started: no ordering or booking lines until the owner says it has. End with "season coming soon, follow".
- Use only the owner's sharpest clips and best photos, full screen. No stock footage, no clips with other sellers' names.
- Never commit the owner's raw photos or videos to the public repository.

## Facts confirmed by the owner (23 Dec 2026)
- 2027 will be the 7th season in business (owner: "this is our seventh year"). Use "7th year", not the old "5 years".
- Fruit comes through dealers who hold residue-free, GI and organic certificates (owner's statement). Before using these claims, ask the owner to confirm they have current copies; say they apply to the dealers' fruit and do not invent certificate numbers.
- Season starts about mid-February. Influencer collabs (tastetrove7, adagi_mani) got 1 lakh+ views; own posts mostly 400-1,800.
- Sales calendar (owner, 23 Dec 2026): season opens mid-February at premium prices; business really starts at Ugadi (buying mangoes for Ugadi is a religious custom) and peaks after, when prices are moderate and middle-class families can afford them. No influencer collaborations before the Ugadi push.
- Correction (owner): season starts in February with loyal premium customers who order from the beginning; the main middle-class crowd starts from Holi or Ugadi. Push mass-audience content and collabs from Holi, not before.
- Current content calendar: references/content-calendar.md. Follow and update it.

## STRICT photo rules for every post (owner repeated these; never break them)
1. Posts use photos from the internet. The owner's own photos and clips are for reels only.
2. No photo appears twice: not twice in one post (no re-crops), not in two posts, not in a post and a reel. Log each used source URL in references/used-photos.md and check it first.
3. Only Alphonso (Hapus) mango photos. No other fruit, not even as decoration. If it cannot be told that a photo is Alphonso, say so or leave it out.
4. Only photos licensed for commercial use; give the required credit in the caption. Never present them as Ladda's own fruit.
5. Carousels are designed and attractive. Check every slide against rules 1-4 before sending.
- Carousel template (owner asked for one format on all slides): use references/carousel-template.js. Same place on every slide for kicker, two-line headline, arched photo frame, subline, brand footer and page dots. Change only the words and photos.
- Content plan 29 Dec 2026 to 28 Feb 2027 (posts, reels, stories, captions) and its generator: references/plan/. Posts Tuesday, reels Friday, stories Mon/Wed/Sat. It replaces references/content-calendar.md.
- Owner (never again): no "cubes or aamras" question or any this-food-or-that-food poll like it, in posts, stories or reels.
- Stories (owner): no plain text cards. Every story needs a photo or a strong graphic, big type, and its own layout; do not repeat one template.
- Design bar (owner): premium, never "roadside". Cut fruit out with rembg isnet-general-use (references/cutout.py), never colour thresholds; zoom in on the edges before sending. No sunbursts or flat yellow strips. One bold headline, deep maroon and gold, space around the fruit (references/poster-template.js). Show one finished piece for approval before making more.
- Read references/brand-note.md before any design.
- Owner's chosen style reference: instagram.com/p/DXuLevaEfif (mangopointindia). One solid brand colour, brand name large at top, a neat product box mock-up below, very little text. Template: references/box-post-template.js. Do not copy their logo or art.
- Studied all four slides of the owner's reference: a story told backwards (before the box a journey, before that a farm, before that the people, then the brand). Full-bleed warm photos, big condensed distressed yellow headline at the bottom, brand at top, one line per slide. Template: references/story-carousel-template.js.
- Owner may ask for their own basket-in-hand photo on a post: that request overrides the internet-photos-only rule for it. Remove the old round logo sticker first. Do not reuse that photo elsewhere.
- Owner's reference reel style (MangoPoint): ~16s, music only, no voice; bold white captions in four beats (FROM THE FARM, TO YOUR DOOR, NO SHORTCUTS NO COMPROMISES, JUST THE FINEST MANGOES), then a plain brand end card. Templates: references/reel-captions-template.js, reel-overlay.sh, reel-music.py.
- Owner prefers video clips; exception: the "From the farm" opening uses tree stills with a slow zoom. End card sits over moving footage.
- Festival greeting animation (first made 1 Jan 2027): references/greeting-animation.js (1080x1350, 7s, mango swapped into the greeting, brand in text, sparkles).
- Owner rejected a green background for greetings: use mango yellow-orange with maroon and red text.
- Owner's current logo for posts: references/owner-logo.jpg (round, red Ladda's). Use it when a logo is wanted, not the crowned one.
- New Year 2027: owner went with the cream-to-yellow background with maroon text (current greeting-animation.js).
- Festival reel (Sankranti/Pongal 2027): references/festival-reel.js and festival-music.py. 23s, animated scenes in cream style, owner's logo at the end.
- Festival reels: owner wanted better than flat vector drawings. Use real festival photos (CC BY, credit in caption) plus the owner's own mango video; no 'Season February se' line on festival end cards. Template: references/festival-reel-photo.js.
- Owner's key rule for festival content: the mango must be PART of the festival, not a separate slide. Used: mango rising as the Sankranti sun, mango as the kite, Pongal pot overflowing with mangoes, mango toran. Template: references/festival-reel-mango.js.
- Owner rejected mango-as-sun/mango-kite/mangoes-in-pot as senseless. Keep festival imagery realistic: a paper kite printed with the Ladda's logo; Pongal photo unchanged with a real mango basket beside it. Template: references/festival-reel-kite.js.
- Owner rejected drawn kites and pasted cut-outs ("make it look real"). For festival and mood reels: generate one photoreal scene per moment (Canva generate-image, brand printed on the real object), animate with Canva create-video (engine h3max, production guide "generic", pictures as role scene), then add titles and the logo end card with ffmpeg (references/festival-real-titles.js). Do this first; do not composite cut-outs or draw objects. Decide the concept yourself, do not just assemble what was asked. Label such reels as AI-generated.
- Brand must be the owner's EXACT logo file, never a generated look-alike: track the badge in generated video and overlay the real logo (references/track-owner-logo.py). Festival greeting goes at the TOP of the frame (extend sky if needed, references/extend-sky-for-title.py).
- Ugadi + Gudi Padwa reel made (Jan 2027) with a real gudhi photo (spurekar, CC BY 2.0) and owner's u4/u1 clips; titles template references/ugadi-reel-titles.js. Don't reuse those shots elsewhere.
- Standing rule for ALL festival reels this year: Indian people and Indian settings only, no foreign people or stock; families and children, warm and personal, professional design; make it when asked. Real CC BY / CC0 photos work when AI generation is unavailable (Flickr search with license 4,9,10). Never word titles so that stock people appear to be the owner's family or customers. Ugadi+Gudi Padwa reel: gudhi (spurekar, CC BY), rangoli child (Alosh Bennett, CC BY), family (Swaminathan, CC0).
- Festival greeting cards: owner likes the rich illustrated style (toran, kalash, lamps, banana leaf, big script lettering, Kannada line) with REAL mango photos cut out and placed in it, not drawn mangoes (references/ugadi-greeting-card.js). Do not use blurred photo extensions or arch photo frames; owner rejected both.
- Mango cut-outs must read clearly as mango: use a real basket of mangoes with stems (e.g. Ramnath Bhat, CC BY, on black, easy to cut out), not two plain ovals. When the owner likes a card design, also put it into the reel as a slide.
- Republic Day / Independence Day (references/national-day-reel.js): 10s animated reel with children saluting, India Gate for 26 Jan, flag on top of the Red Fort for 15 Aug (never on a ground pole there). No mango basket in national day designs (the logo is enough). Owner wants plenty of motion graphics.
- Do NOT add Kannada (or any regional language line) unless the owner asks for it.
- Basava Jayanti + Akshaya Tritiya: one merged reel (Kannada part, then Hindi part). references/basava-akshaya-reel.js. Basavanna shown with a real photo of his bust (Mark Wordy, CC BY), never a drawing; Akshaya Tritiya: velvet jewel box of Alphonsos ("asli sona"), mango photo Ramnath Bhat "Still Life-2" CC BY.
- Every festival reel needs its own look: new fonts, new layout, new music and a mango photo not used before.
- Correction (owner): Basavanna must be the familiar golden-crown portrait with vibhuti; the side-profile London bust was rejected. Mangoes must be bright and premium; brown, spotty or straw shots read as "rotten".
- Before any reel: also apply the remotion-motion-graphics and reels-editor skills. Instagram safe area (no text above y=150 or below y=1500), a hook visible in the first 15 frames, slow zoom on every photo, vignette and light grain, sound effects on transitions.
- For festival posters and covers, apply the canvas-design skill. Show a still preview and get a yes before rendering any reel.
- House style for festival videos (owner: check the finalised videos first): mango-leaf toran on top, warm cream-gold scene, big title, festival symbol with lamps and marigold, ripe mango basket, then logo end card with both names and the order line. Reject experiments with dark themes, boxes, scales and posters. references/basava-akshaya-approved-style.js
- Owner liked (Basava Jayanti + Akshaya Tritiya): full-screen real photo of the equestrian Basavanna statue against sky; Akshaya Tritiya with the owner's own aamras pouring shot in a gold-edged frame on deep maroon. Aamras must be smooth and glossy, never chunky or topped with mint and nuts. references/basava-akshaya-final.js
- Before designing any festival piece, look up current references first, without waiting to be asked. Akshaya Tritiya: terracotta or silver aamras bowl with spoon and saffron, whole mangoes and leaves, parchment and gold.
- To animate a reference image the owner shares: trace the object by hand (smooth the outline), put the moving part (spoon) on its own layer, fill behind it, then animate. references/trace-cutout-and-layer.py
- Holi: family oriented (not only kids), real Indian families with gulal, children eating mango; Modak + Baloo 2 fonts; gulal burst transitions. Keep any photographer credit visible and credit them in the caption. references/holi-reel.js
- Owner wants moving video, not only photos. Colour powder explosions: Mixkit vertical clips (51816, 51817, 51820, 51822), keyed off black and overlaid on scene changes. references/powder-overlay.py
- Festival reels (owner rejected card or album layouts for Holi): full screen, cuts on a dhol beat at 128 bpm, big slam-in words, split-screen video, colour blast and white flash on scene changes, mango moment, then end card. references/festival-beat-cut-reel.js, dhol-beat.py
