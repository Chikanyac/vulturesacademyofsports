WHITEHEAD VULTURES ACADEMY - UPDATED SITE (22 Dec 2026)
========================================================

WHAT CHANGED
- 20 Aug 2026 match: removed live countdown (it showed LIVE NOW forever).
  Now shown as Recent Match on Home + Events. No score added - send result/scorers if you want it.
- Next fixture: shown as To Be Announced with WhatsApp notify button. Send date/opponent/venue to update.
- 29 years -> 30 years (1996-2026) on About, Impact, Team, Sponsor.
- Gallery title: removed "14 Photos Updated May 2026".
- Home page: 111KB -> about 14KB. Removed embedded base64 poster (duplicated on Events, 105KB -> about 12KB).
  Poster now loads from assets/images/event-2026-08-20-poster.jpg, falls back to hero.jpg until uploaded.
- Home "Support Us" button pointed to #contact (broken on Home) -> now sponsor.html.
- Hero image loads eager/high priority; other images lazy.
- Phone links now tel:+263... ; external links rel=noopener.
- Open Graph tags added to every page (og:image is relative - send the live domain to make it absolute).
- Footer year updates automatically.
- Contact form: fields now have name/id, submit opens WhatsApp with the details filled in.
  TEST THIS: if assets/js/main.js already handles #registerForm, tell me and I will remove the duplicate.
- Photo slots added (see below). They stay hidden / initials stay until the named file exists,
  so the site will not show broken images before the picture batch.

UPLOAD
Replace the 9 .html files in the repo root. Keep your existing assets/ folder as is.
Then add new pictures to assets/images/ using the exact names below.

PHOTO BATCH - SEND THESE / USE THESE NAMES
Priority (landscape, at least 1600px wide for hero, 1200px others):
  hero.jpg                      replace - wide squad/action shot, faces not cut off at edges
  home-about.jpg                new - different from about.jpg so Home and About stop repeating
  about.jpg                     replace if you have a better one
  impact.jpg                    new - community/health workshop/tournament (Impact page, currently reuses about.jpg)
  sponsor.jpg                   new - team in kit, sponsor banner if any (Sponsor page)
  contact.jpg                   new - coach with parents/kids registering (Contact page, currently logo)
  event-2026-08-20-poster.jpg   the Generosity match poster as a JPG file

Programs (landscape):
  programs-football.jpg  programs-basketball.jpg  programs-volleyball.jpg  programs-athletics.jpg
  (these appear on both Home and Programs automatically)

Team headshots (square/portrait, at least 800px, plain background if possible):
  team-moses-kadire.jpg  team-robert-njerere.jpg  team-brenda-bobo.jpg
  team-fadzai-masuka.jpg  team-chenai-silizane.jpg  team-devine-sena.jpg
  team-willex-chisvo.jpg  team-munyaradzi-chitambwe.jpg  team-valentine-sibanda.jpg
  team-kuzi-mapfunematsva.jpg  team-tanaka-duri.jpg
  (photo replaces the initials circle automatically)

Gallery:
  Send the originals and I will add them as gallery-13.jpg, gallery-14.jpg, etc. with captions.
  For each batch tell me: date, event/opponent, venue. Names of children only if you have parent permission.
  Confirm you have parent/guardian consent for identifiable minors in new photos.

HOW TO SEND
WhatsApp compresses photos. Send as Document, or zip them, to keep quality.
Do not rename gallery originals - I will rename and caption them.

ALSO SEND / CONFIRM WITH THE PICTURES
1. assets/css/style.css and assets/js/main.js (I did not have these - needed to check menu/lightbox/form behaviour)
2. Where Aug20.mp4 actually lives: assets/images/Aug20.mp4 or images/Aug20.mp4 ?
   Pages now try assets/images/ first, then images/.
3. Live domain name (for og:image, canonical, sitemap)
4. 20 Aug result + scorers, if you want it published
5. Next fixture: date, opponent, venue, kick-off
6. Any 2027 changes: training days/times, ages, fees, kit list, phone numbers
