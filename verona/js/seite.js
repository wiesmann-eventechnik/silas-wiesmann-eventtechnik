(function () {
  'use strict';
  document.querySelectorAll('[data-year]').forEach(function (s) { s.textContent = String(new Date().getFullYear()); });

  var NAME = 'Pizzeria Verona';
  var TITLE = {
    start: 'Pizza und Pasta in Weseke und Borken',
    karte: 'Speisekarte',
    weseke: 'Restaurant in Weseke',
    borken: 'Pizzeria in Borken',
    lieferung: 'Lieferung und Abholung',
    impressum: 'Impressum und Datenschutz'
  };
  var DESC = {
    start: 'Pizzeria Verona in Borken-Weseke und Borken: Pizza in drei Größen bis 50 cm, Pasta, Salate und Wraps. Im Restaurant essen, abholen oder liefern lassen.',
    karte: 'Speisekarte der Pizzeria Verona: Pizza in drei Größen, Pasta, Wraps, Salate und Desserts. Komplette Karte als PDF.',
    weseke: 'Pizzeria Verona Weseke, Schlückersring 13: Restaurant mit Terrasse, Abholung und Lieferung nach Weseke, Ramsdorf, Südlohn, Burlo und Oeding. Tel. 02862 3724.',
    borken: 'Pizzeria Verona Borken, Burloer Straße 2: Dienstag bis Freitag auch mittags. Lieferung nach Borken, Hoxfeld und Marbeck. Tel. 02861 6899929.',
    lieferung: 'Liefergebiete, Lieferzeiten und Preise der Pizzeria Verona. Mindestbestellwert 25 Euro, ab 35 Euro frei Haus, 5 Prozent Rabatt bei Abholung.',
    impressum: 'Impressum und Datenschutz der Pizzeria Verona, Inhaber Marek Kaminski, Borken-Weseke.'
  };

  var md = document.querySelector('meta[name=description]');
  var pages = Array.prototype.slice.call(document.querySelectorAll('[data-page]'));
  var menu = document.getElementById('menu');
  var burger = document.querySelector('.burger');

  function show() {
    // Nur bekannte Seitennamen zulassen, alles andere fällt auf die Startseite zurück
    var h = location.hash.slice(1);
    var anchor = h === 'datenschutz' ? h : null;
    if (h === 'datenschutz') h = 'impressum';
    if (!Object.prototype.hasOwnProperty.call(TITLE, h)) h = 'start';
    pages.forEach(function (p) { p.hidden = p.getAttribute('data-page') !== h; });
    document.body.setAttribute('data-p', h);
    menu.querySelectorAll('a[data-sec]').forEach(function (a) {
      if (a.getAttribute('data-sec') === h) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = NAME + ' – ' + TITLE[h];
    md.setAttribute('content', DESC[h]);
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    if (anchor) document.getElementById(anchor).scrollIntoView();
    else window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', show);
  show();
  burger.addEventListener('click', function () {
    var o = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(o));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.focus();
    }
  });
})();
