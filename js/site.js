// Old links such as tightlinedslam.com/#results now live on their own pages
(function () {
  var moved = {"mission": "mission.html", "fishing": "fishing.html", "rules": "rules.html", "blockparty": "block-party.html", "raffle": "block-party.html", "sponsors": "sponsors.html", "results": "results.html", "register": "register.html"};
  var hash = location.hash.slice(1);
  if (document.getElementById('page-home') && moved[hash]) { location.replace(moved[hash]); return; }

  var nav = document.getElementById('main-nav');
  var menu = document.getElementById('mob-menu');
  var ham = document.getElementById('ham');
  function solid() { nav.classList.toggle('solid', window.scrollY > 40); }
  function setMenu(open) {
    menu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    ham.setAttribute('aria-expanded', String(open));
  }
  ham.setAttribute('role', 'button');
  ham.setAttribute('aria-label', 'Open menu');
  ham.setAttribute('aria-expanded', 'false');
  ham.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  document.getElementById('mob-close').addEventListener('click', function () { setMenu(false); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 768) setMenu(false); });
  window.addEventListener('scroll', solid);
  solid();
  document.querySelectorAll('#nav-links a[aria-current]').forEach(function (a) { a.classList.add('active'); });

  // Results: the year buttons open that year and bring it into view
  document.querySelectorAll('.ytab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.ytab').forEach(function (t) { t.classList.toggle('active', t === tab); });
      var year = tab.dataset.year;
      if (document.getElementById('body-' + year).style.display === 'none') toggleYear(year);
      var top = document.getElementById('yr-' + year).getBoundingClientRect().top + window.scrollY - 150;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();

function toggleYear(year) {
  var body = document.getElementById('body-' + year);
  if (!body) return;
  var open = body.style.display !== 'none';
  body.style.display = open ? 'none' : 'block';
  document.getElementById('arr-' + year).textContent = open ? '▼' : '▲';
  body.previousElementSibling.setAttribute('aria-expanded', String(!open));
}
