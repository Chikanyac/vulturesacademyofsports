/*
  Whitehead Vultures shared header/footer loader.
  Pages contain:
    <div id="site-header"></div><script src="assets/js/header-footer.js"></script>
    <div id="site-footer"></div><script src="assets/js/header-footer.js"></script>
  The small synchronous load is deliberate: header/footer are in the DOM before
  assets/js/main.js runs, so the mobile menu and lightbox code see the final page.
  Test on Render or a local web server, not by double-clicking an HTML file.
*/
(function () {
  function loadFile(url) {
    try {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', url, false);
      xhr.setRequestHeader('Cache-Control', 'no-cache');
      xhr.send(null);
      if (xhr.status >= 200 && xhr.status < 300 && xhr.responseText) {
        return xhr.responseText;
      }
    } catch (error) {
      return '';
    }
    return '';
  }

  function currentNavPage() {
    var page = window.location.pathname.split('/').pop() || 'index.html';
    if (page === 'impact.html' || page === 'team.html') return 'about.html';
    if (page === 'gallery.html') return 'events.html';
    return page;
  }

  function setActiveNav() {
    var active = currentNavPage();
    document.querySelectorAll('[data-nav]').forEach(function (link) {
      if (link.getAttribute('data-nav') !== active) return;
      link.setAttribute('aria-current', 'page');
      if (active === 'sponsor.html' && link.closest('.nav')) {
        link.style.boxShadow = '0 0 0 2px #111827 inset';
      } else if (active !== 'sponsor.html') {
        link.style.color = '#0a4da6';
        link.style.fontWeight = '800';
      }
    });
  }

  function bindMobileMenu() {
    var button = document.getElementById('menuBtn');
    var nav = document.getElementById('mobileNav');
    if (!button || !nav || button.dataset.headerFooterBound === 'true') return;
    button.dataset.headerFooterBound = 'true';

    function closeMenu() {
      nav.classList.remove('active', 'open', 'show');
      button.classList.remove('active', 'open');
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', 'Open menu');
    }

    button.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      var isOpen = nav.classList.contains('active');
      if (isOpen) {
        closeMenu();
      } else {
        nav.classList.add('active', 'open', 'show');
        button.classList.add('active', 'open');
        button.setAttribute('aria-expanded', 'true');
        button.setAttribute('aria-label', 'Close menu');
      }
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024) closeMenu();
    });
  }

  function setYear() {
    document.querySelectorAll('.js-year').forEach(function (element) {
      element.textContent = new Date().getFullYear();
    });
  }

  var headerSlot = document.getElementById('site-header');
  if (headerSlot && headerSlot.dataset.loaded !== 'true') {
    headerSlot.innerHTML = loadFile('header.html') ||
      '<header class="header"><div class="container"><nav class="nav" aria-label="Main navigation">' +
      '<a href="index.html">Home</a><a href="about.html">About</a><a href="programs.html">Programs</a>' +
      '<a href="events.html">Events &amp; Gallery</a><a href="contact.html">Contact</a>' +
      '<a href="sponsor.html">Support Us</a></nav></div></header>';
    headerSlot.dataset.loaded = 'true';
    setActiveNav();
    bindMobileMenu();
  }

  var footerSlot = document.getElementById('site-footer');
  if (footerSlot && footerSlot.dataset.loaded !== 'true') {
    footerSlot.innerHTML = loadFile('footer.html') ||
      '<footer class="footer"><div class="container"><div class="footer-copy">' +
      '© <span class="js-year"></span> Whitehead Vultures Academy of Sports. ' +
      '<a href="contact.html">Contact</a></div></div></footer>';
    footerSlot.dataset.loaded = 'true';
    setYear();
  }
})();
