WHITEHEAD VULTURES - HEADER, FOOTER AND SECTION LINES (22 Dec 2026)
====================================================================

WHAT CHANGED
1. Separate shared header and footer files
   - header.html: logo, desktop menu, hamburger and mobile menu
   - footer.html: brand, copyright, footer quick links, contact line, NextGrid credit
   - Edit those two files once and every main page updates.

2. Loader
   - assets/js/header-footer.js loads header.html and footer.html into each page.
   - It sets the active menu item automatically.
     Impact and Team highlight About. Gallery highlights Events & Gallery.
   - It controls the mobile hamburger menu and footer year.
   - It loads before assets/js/main.js, so existing page scripts still see
     the completed header and footer.

3. Section separation lines
   - assets/css/sections.css is loaded after assets/css/style.css.
   - Major sections get a light divider line with a short blue-to-red accent.
   - Internal blocks also get separation: fixtures, latest result, gallery,
     training method, impact process, faith section, schedule, sponsor impact
     list and call-to-action blocks.
   - Section labels get small lines on both sides.
   - Change colours or spacing in assets/css/sections.css to adjust site-wide.

FILES TO UPLOAD
- index.html, about.html, programs.html, impact.html, team.html,
  events.html, sponsor.html, contact.html, gallery.html
- header.html
- footer.html
- assets/js/header-footer.js
- assets/css/sections.css
- sitemap.xml and robots.txt are included again from the quick wins pack.
- Tournament and replacement images are included again under assets/images.

IMPORTANT
- Keep header.html and footer.html in the site root, next to index.html.
- Keep the loader at assets/js/header-footer.js.
- Keep the divider stylesheet at assets/css/sections.css.
- Do not delete existing assets/css/style.css, assets/js/main.js or older
  assets/images files. They are not replaced by this zip.
- Test after Render redeploy or through a local web server. Opening an HTML
  file by double-clicking may block header.html/footer.html loading in the
  browser, so the fallback menu may show instead.

AFTER UPLOAD, CHECK
- Desktop menu and active page highlight on Home, About, Programs,
  Events & Gallery, Contact and Support Us
- Mobile hamburger opens, closes, and closes after tapping a link
- Footer quick links on every page
- Divider lines between Home sections and inside Events & Gallery
- Gallery lightbox and Contact WhatsApp form still work
