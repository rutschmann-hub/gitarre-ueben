// Gemeinsame Navigation im Seitenkopf. Das <script> steht direkt im Header und setzt die
// Links an seine eigene Stelle – so erscheinen sie ohne Flackern. Links werden relativ zum
// Ort dieser Datei gebildet, damit sie aus dem Hauptordner und aus ueben/ stimmen.
// Neue Seite: hier eintragen und im Header data-aktiv="<key>" setzen.
(() => {
  const SEITEN = [
    { key: 'sequenzen',   href: 'ueben/sequenzen.html', icon: '📋', label: 'Sequenzen' },
    { key: 'akkorde',     href: 'ueben/akkorde.html',   icon: '🤘', label: 'Akkorde' },
    { key: 'skalen',      href: 'ueben/skalen.html',    icon: '🎵', label: 'Skalen' },
    { key: 'bandit',      href: 'akkord-bandit.html',   icon: '🎲', label: 'Bandit' },
    { key: 'fortschritt', href: 'fortschritt.html',     icon: '✅', label: 'Fortschritt' },
    { key: 'protokoll',   href: 'protokoll.html',       icon: '📝', label: 'Protokoll' },
  ];
  const skript = document.currentScript;
  const basis = new URL('../', skript.src);
  const aktiv = skript.dataset.aktiv;

  const link = (href, klasse, inhalt, istAktiv) => {
    const a = document.createElement('a');
    a.href = new URL(href, basis).href;
    a.className = klasse;
    a.innerHTML = inhalt;
    if (istAktiv) a.setAttribute('aria-current', 'page');
    return a;
  };

  const marke = link('index.html', 'site-brand', 'Gitarrenübungen', aktiv === 'index');
  marke.title = 'Übersicht';
  const nav = document.createElement('nav');
  nav.className = 'site-nav';
  nav.setAttribute('aria-label', 'Seiten');
  for (const s of SEITEN) {
    nav.append(link(s.href, 'site-nav-link',
      `<span class="site-nav-icon" aria-hidden="true">${s.icon}</span>${s.label}`, s.key === aktiv));
  }
  skript.before(marke, nav);
  // die aktive Seite auch auf schmalen Bildschirmen sichtbar halten
  // (nur die Leiste scrollen, nicht die Seite – daher kein scrollIntoView)
  const a = nav.querySelector('[aria-current]');
  if (a) nav.scrollLeft = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
})();
