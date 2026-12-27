/* Maquette – logique d'affichage. Aucune donnée n'est enregistrée : tout est en mémoire. */
(function () {
  'use strict';

  const D = DATA;
  const $app = document.getElementById('app');
  const $bar = document.getElementById('demobar');
  const $toast = document.getElementById('toast');

  /* ------------------------------------------------------------------ */
  /* Outils                                                               */
  /* ------------------------------------------------------------------ */
  const T = (d, h, m) => d * 1440 + h * 60 + (m || 0);
  const pad = (n) => String(n).padStart(2, '0');
  const NBSP = '\u00A0';

  function eur(n) {
    const parts = Math.abs(n).toFixed(2).split('.');
    const int = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
    return (n < 0 ? '-' : '') + int + ',' + parts[1] + NBSP + '€';
  }
  function hm(t) { const m = ((t % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
  function dayOf(t) { return Math.floor(t / 1440); }
  function dayInfo(d) { return D.days[d] || D.extraDays[d]; }
  function fmtClock(t) { const d = dayInfo(dayOf(t)); return d.label + ' ' + d.date + ' · ' + hm(t); }
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function P(id) { return D.participants.find((p) => p.id === id); }
  const MON = P('P-014-003');

  /* Icônes SVG en ligne (trait simple) */
  const IC = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6.5 8-6.5s8 2.5 8 6.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.6c2.4.6 4 2.5 4 5.4"/>',
    receipt: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    car: '<path d="M5 11l1.6-4.4A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.6L19 11"/><path d="M3 17v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4h-2.5M5.5 17H3"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/><path d="M10 17h4"/>',
    wheelchair: '<circle cx="11" cy="4" r="1.8"/><path d="M11 7.5v6h5.5l2.5 5"/><path d="M11 10.5h5"/><path d="M8 11a5.5 5.5 0 1 0 7.6 6.6"/>',
    taxi: '<path d="M9 3h6l1 2"/><path d="M5 11l1.6-4.4A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.6L19 11"/><path d="M3 17v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4h-2.5M5.5 17H3"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/><path d="M10 17h4"/>',
    train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14M9 21l1.5-4M15 21l-1.5-4"/><path d="M9 13.5h.01M15 13.5h.01"/>',
    phone: '<path d="M21 16.5v3a2 2 0 0 1-2.2 2A19.5 19.5 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.5 10.8a16 16 0 0 0 4.7 4.7l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    sms: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',
    app: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    check: '<path d="M4.5 12.5l5 5L20 7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    alert: '<path d="M12 3.5l9.5 17h-19z"/><path d="M12 10v4.5M12 17.5h.01"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    pin: '<path d="M12 22s7-6.4 7-12a7 7 0 0 0-14 0c0 5.6 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    bell: '<path d="M6 9a6 6 0 0 1 12 0c0 6 3 8 3 8H3s3-2 3-8"/><path d="M10 21h4"/>',
    meal: '<path d="M6 2v7a2 2 0 0 0 4 0V2M8 11v11"/><path d="M17 22V2c-2.2 1.2-3.5 4-3.5 8h3.5"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    file: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
    thermo: '<path d="M10 14V4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0z"/><path d="M12 9v6"/>',
    text: '<path d="M3 19l5-13 5 13M5 15h6"/><path d="M14.5 19l3.5-8 3.5 8M15.6 16.5h4.8"/>',
    building: '<path d="M4 21V5l8-3 8 3v16"/><path d="M9 21v-4h6v4M8 8h2M14 8h2M8 12h2M14 12h2"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-5M12 16V8M16 16v-3"/>',
    euro: '<path d="M17 6.5A6.5 6.5 0 1 0 17 17.5"/><path d="M4 10h9M4 14h9"/>',
    play: '<path d="M7 4.5l12.5 7.5L7 19.5z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    send: '<path d="M21 3L3 10.5l7 3 3 7z"/><path d="M10 13.5L21 3"/>',
    bank: '<path d="M3 9l9-5 9 5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',
    route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7"/>',
    qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3z"/>',
    door: '<path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18"/><path d="M15 12h.01"/>',
    hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M11 10.5V4a1.5 1.5 0 0 1 3 0v6.5"/><path d="M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5a6.5 6.5 0 0 1-5.1-2.5L2.6 15a1.5 1.5 0 0 1 2.3-2L8 16"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    walk: '<circle cx="13" cy="4" r="1.8"/><path d="M10 21l2.5-6.5L15 17v4M9 12l2-4.5 3 1.5 2 3.5M11 7.5L8 9.5 7 13"/>',
    lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.5 5.6 3.5 9s-1 6.4-3.5 9c-2.5-2.6-3.5-5.6-3.5-9s1-6.4 3.5-9z"/>',
    dot: '<circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[name] || '') + '</svg>';
  }
  const CHIP_ICON = { ok: 'check', wait: 'clock', info: 'info', neutral: 'dot', err: 'x' };
  function chip(kind, text, ic) { return '<span class="chip ' + kind + '">' + icon(ic || CHIP_ICON[kind]) + esc(text) + '</span>'; }
  function modeIcon(kind) { return { car: 'car', train: 'train', wheelchair: 'wheelchair', taxi: 'taxi' }[kind] || 'route'; }

  /* ------------------------------------------------------------------ */
  /* État (en mémoire uniquement)                                         */
  /* ------------------------------------------------------------------ */
  const S = {
    route: 'accueil', param: null,
    demo: null,
    bigText: false,
    annex: 0,             // justificatif affiché dans la facture promoteur
    lang: 'fr',           // langue des applications téléphone : fr | nl
    claim: null,          // surcharge du statut de la demande de Monique
    luc: 'attente',       // attente | valide | refuse
    nadia: 'attente',     // attente | approuve | refuse
    fraisSel: null,
    refusing: false,
    addStep: 1, photo: false, signed: null,
    driverDone: 0,
    calling: null,
    planningTab: 'visites',
    mob: null             // copie modifiable des besoins de mobilité
  };
  function resetInteractive() {
    S.claim = null; S.luc = 'attente'; S.nadia = 'attente';
    S.fraisSel = null; S.refusing = false;
    S.addStep = 1; S.photo = false; S.signed = null;
    S.driverDone = 0; S.calling = null; S.mob = null; S.annex = 0;
  }

  function now() {
    if (S.demo !== null) return D.demo[S.demo].t;
    if (S.route === 'promoteur/suivi') return T(3, 10, 5);
    return S.route === 'centre/frais' ? T(1, 16, 30) : T(1, 9, 0);
  }

  /* Statut de la demande de Monique en fonction de l'heure affichée */
  function claimStatus() {
    if (S.claim) return S.claim;
    const t = now();
    if (t <= T(1, 15, 35)) return null;
    if (t <= T(1, 16, 30)) return 'envoye';
    if (t < T(3, 10, 0)) return 'valide';
    return 'verse';
  }
  /* Étape du trajet de Monique : 0 confirmé, 1 en route, 2 à bord, 3 au centre, 4 retour, 5 terminé */
  function rideStage(t) {
    if (t < T(1, 9, 0)) return 0;
    if (t < T(1, 9, 15)) return 1;
    if (t < T(1, 10, 10)) return 2;
    if (t < T(1, 15, 45)) return 3;
    if (t < T(1, 16, 40)) return 4;
    return 5;
  }

  /* ------------------------------------------------------------------ */
  /* Navigation                                                           */
  /* ------------------------------------------------------------------ */
  let CHECKING = false;
  function go(route) {
    if (CHECKING) { setRoute(route); draw(); return; }
    location.hash = '#/' + route;
  }
  function setRoute(route) {
    const parts = route.split('/');
    if (parts[0] === 'accueil' || parts[0] === '') { S.route = 'accueil'; S.param = null; return; }
    S.route = parts[0] + '/' + (parts[1] || '');
    S.param = parts[2] || null;
  }
  function onHash() {
    const h = (location.hash || '#/accueil').replace(/^#\/?/, '');
    const m = h.match(/^demo\/(\d+)/);
    if (m) {
      const i = Math.min(Math.max(+m[1], 1), D.demo.length) - 1;
      startStep(i);
      history.replaceState(null, '', '#/' + D.demo[i].route);
      setRoute(D.demo[i].route);
      draw();
      return;
    }
    if (h === 'check') { runCheck(); return; }
    if (h.startsWith('view/')) {
      const parts = h.slice(5).split('~');
      S.demo = null; resetInteractive(); setRoute(parts[0]); draw();
      parts.slice(1).forEach((a) => {
        const [name, arg] = a.split(':');
        if (name === 'scroll') { const sc = document.querySelector('.ph-content') || document.scrollingElement; sc.scrollTop = +arg; if (!document.querySelector('.ph-content')) window.scrollTo(0, +arg); return; }
        const el = [...$app.querySelectorAll('[data-action="' + name + '"]')].find((x) => !arg || Object.values(x.dataset).includes(arg));
        if (el) el.click();
      });
      return;
    }
    setRoute(h || 'accueil');
    S.calling = null;
    draw();
  }
  function startStep(i) {
    S.demo = i;
    resetInteractive();
    if (D.demo[i].route === 'centre/frais') S.fraisSel = 'P-014-003';
  }
  function demoGo(i) {
    if (i < 0 || i >= D.demo.length) return;
    startStep(i);
    if (CHECKING) { setRoute(D.demo[i].route); draw(); return; }
    const target = '#/' + D.demo[i].route;
    if (location.hash === target) { setRoute(D.demo[i].route); draw(); }
    else location.hash = target;
  }
  function closeDemo() { S.demo = null; resetInteractive(); draw(); }

  let toastTimer = null;
  function toast(msg) {
    $toast.innerHTML = icon('info') + '<span>' + esc(msg) + '</span>';
    $toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { $toast.hidden = true; }, 2600);
  }
  const NA = 'Non disponible dans la maquette';

  /* ------------------------------------------------------------------ */
  /* Coquilles communes                                                   */
  /* ------------------------------------------------------------------ */
  const SPACES = {
    centre: { label: "Centre d'investigation", icon: 'building' },
    participant: { label: 'Participant', icon: 'user' },
    chauffeur: { label: 'Chauffeur', icon: 'car' },
    promoteur: { label: 'Promoteur', icon: 'chart' }
  };
  const TAG = '<span class="maquette-tag">Maquette – données fictives</span>';

  function topbar(space) {
    return '<header class="topbar">' +
      '<span class="brand">' + esc(PRODUCT_NAME) + '</span>' +
      (space ? '<span class="brand-space">' + esc(SPACES[space].label) + '</span>' : '') +
      '<span class="spacer"></span>' +
      '<span class="clock">' + icon('clock') + '<span class="tabnum">' + esc(fmtClock(now())) + '</span></span>' +
      TAG +
      '<button class="btn-home" data-go="accueil">' + icon('home') + 'Accueil de la maquette</button>' +
      '</header>';
  }

  function centreShell(active, content) {
    const pending = pendingClaims().length;
    const items = [
      ['tableau', 'Tableau de bord', 'home', 'centre/tableau'],
      ['planning', 'Planning', 'calendar', 'centre/planning'],
      ['participants', 'Participants', 'users', 'centre/participants'],
      ['frais', 'Frais à valider', 'receipt', 'centre/frais', pending]
    ];
    return topbar('centre') +
      '<div class="shell"><nav class="sidenav" aria-label="Navigation du centre">' +
      '<div class="ctx"><strong>' + esc(D.study) + '</strong><span>' + esc(D.centre.name) + '</span></div>' +
      items.map((it) => '<button class="navitem' + (active === it[0] ? ' active' : '') + '" data-go="' + it[3] + '">' + icon(it[2]) + esc(it[1]) +
        (it[4] ? '<span class="count">' + it[4] + '</span>' : '') + '</button>').join('') +
      '<div class="user"><strong>' + esc(D.nurse.name) + '</strong><span>' + esc(D.nurse.role) + '</span></div>' +
      '</nav><main class="main">' + content + '</main></div>';
  }

  function phonePage(space, screen, tabs, noLang) {
    const t = now();
    return topbar(space) +
      '<div class="phone-page">' +
      '<div class="phone" role="region" aria-label="Écran du téléphone"><div class="notch"></div>' +
      '<div class="phone-screen' + (S.bigText && space === 'participant' ? ' big' : '') + '">' +
      '<div class="statusbar"><span class="tabnum">' + hm(t) + '</span><span class="sb-icons">' +
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="2" y="15" width="3.5" height="6" rx="1"/><rect x="7.5" y="11" width="3.5" height="10" rx="1"/><rect x="13" y="7" width="3.5" height="14" rx="1"/><rect x="18.5" y="3" width="3.5" height="18" rx="1"/></svg>' +
      '<svg viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="6" width="21" height="12" rx="3"/><rect x="5" y="9" width="13" height="6" rx="1" fill="currentColor" stroke="none"/><path d="M25.5 10v4"/></svg>' +
      '</span></div>' +
      (noLang ? '' : '<div class="ph-lang" role="group" aria-label="Langue / Taal">' + ['fr', 'nl'].map((l) => '<button data-action="lang" data-lang="' + l + '" aria-pressed="' + (S.lang === l) + '"' + (S.lang === l ? ' class="on"' : '') + '>' + l.toUpperCase() + '</button>').join('') + '</div>') +
      '<div class="ph-content">' + screen + '</div>' +
      (tabs || '') +
      (S.calling ? callSheet() : '') +
      '</div></div></div>';
  }
  function callSheet() {
    return '<div class="call-sheet" role="dialog" aria-label="' + L('Appel', 'Oproep') + '"><div class="c-ico">' + icon('phone') + '</div>' +
      '<div class="c-name">' + esc(S.calling.name) + '</div><div class="c-sub">' + esc(S.calling.num) + '</div>' +
      '<div class="c-sub">' + L('Appel en cours…', 'Bellen…') + '</div>' +
      '<button class="hang" data-action="hangup">' + icon('x') + L('Raccrocher', 'Ophangen') + '</button></div>';
  }

  /* ------------------------------------------------------------------ */
  /* 0. Accueil de la maquette                                            */
  /* ------------------------------------------------------------------ */
  function renderHome() {
    const entries = [
      ['centre', 'centre/tableau', "Centre d'investigation", 'Planifier visites, trajets et frais au même endroit. Valider les demandes.', 'Ordinateur'],
      ['participant', 'participant/accueil', 'Participant', 'Voir son prochain trajet, appeler, envoyer un ticket et suivre ses remboursements.', 'Téléphone'],
      ['chauffeur', 'chauffeur/mission', 'Chauffeur', 'Recevoir une mission avec uniquement ce qui sert au trajet.', 'Téléphone'],
      ['promoteur', 'promoteur/suivi', 'Promoteur', "Voir la facture du projet, sans accès à l'identité des participants.", 'Ordinateur']
    ];
    return '<div class="home">' +
      '<div class="home-head"><span class="brand">' + esc(PRODUCT_NAME) + '</span>' + TAG + '</div>' +
      '<div class="home-cta"><button class="btn btn-demo" data-action="demo-start">' + icon('play') + 'Lancer la démonstration</button>' +
      '<span class="muted">' + D.demo.length + ' étapes · environ 3 minutes</span></div>' +
      '<div class="entries">' + entries.map((e) =>
        '<button class="entry space-' + e[0] + '" data-go="' + e[1] + '">' +
        '<span class="entry-icon">' + icon(SPACES[e[0]].icon) + '</span>' +
        '<h2>' + esc(e[2]) + '</h2><p>' + esc(e[3]) + '</p>' +
        '<span class="entry-meta">' + icon(e[4] === 'Téléphone' ? 'app' : 'building') + esc(e[4]) + icon('chev') + '</span></button>').join('') +
      '</div>' +
      '</div>';
  }

  /* ------------------------------------------------------------------ */
  /* Centre : statuts                                                     */
  /* ------------------------------------------------------------------ */
  function rideChip(p, t, compact) {
    switch (p.id) {
      case 'P-014-001': return chip('neutral', compact ? 'Autonome' : 'Trajet autonome · forfait');
      case 'P-014-002': return chip('neutral', compact ? 'Autonome' : 'Trajet autonome · train');
      case 'P-014-003': {
        const st = rideStage(t);
        return [
          chip('ok', compact ? 'Confirmé · ' + D.ride.pickup : 'Trajet confirmé · prise en charge ' + D.ride.pickup),
          chip('info', compact ? 'Chauffeur en route' : 'Chauffeur en route · prise en charge ' + D.ride.pickup, 'car'),
          chip('info', compact ? 'Passagère à bord' : 'Passagère à bord · arrivée ' + D.ride.arrival, 'car'),
          chip('ok', compact ? 'Arrivée ' + D.ride.arrival : 'Arrivée au centre à ' + D.ride.arrival),
          chip('info', compact ? 'Retour en cours' : 'Retour en cours · départ ' + D.ride.returnTime, 'car'),
          chip('ok', 'Retour terminé')
        ][st];
      }
      case 'P-014-004': return t < T(1, 13, 0) ? chip('ok', compact ? 'Confirmé · ' + D.willyRide.pickup : 'Trajet confirmé · prise en charge ' + D.willyRide.pickup) : chip('info', 'Trajet en cours', 'car');
      case 'P-014-005':
        if (S.nadia === 'approuve') return chip('ok', compact ? 'Taxi approuvé' : 'Taxi approuvé · réservation en cours');
        if (S.nadia === 'refuse') return chip('neutral', compact ? 'Taxi refusé' : 'Taxi refusé · voiture personnelle');
        return chip('wait', compact ? 'À approuver' : "Taxi en attente d'approbation", 'alert');
    }
    return '';
  }
  function rideDetail(p, t) {
    if (p.id === 'P-014-001') return 'Forfait 100,00 €, stationnement compris';
    if (p.id === 'P-014-002') return 'Billet remboursé sur justificatif';
    if (p.id === 'P-014-003') return ['Prise en charge ' + D.ride.pickup + ' à Huy', 'Prise en charge ' + D.ride.pickup + ' à Huy', 'Arrivée prévue ' + D.ride.arrival, 'Retour à ' + D.ride.returnTime, 'Arrivée prévue ' + D.ride.returnArrival, ''][rideStage(t)];
    if (p.id === 'P-014-004') return 'Prise en charge ' + D.willyRide.pickup + ' · chauffeur néerlandophone';
    return '';
  }
  function transportLine(p) {
    if (p.id === 'P-014-005') return 'Taxi demandé (habituellement voiture personnelle)';
    return p.transport.label;
  }
  function lucExists() { return now() >= T(0, 12, 10); }
  function pendingClaims() {
    const list = [];
    if (claimStatus() === 'envoye') list.push('P-014-003');
    if (S.luc === 'attente' && lucExists()) list.push('P-014-001');
    return list;
  }

  /* ------------------------------------------------------------------ */
  /* 1. Tableau de bord                                                   */
  /* ------------------------------------------------------------------ */
  function renderDashboard() {
    const t = now();
    const today = dayOf(t);
    const visits = D.participants.filter((p) => p.visit.day === today).sort((a, b) => a.visit.time.localeCompare(b.visit.time));
    const organised = visits.filter((p) => p.transport.kind === 'wheelchair' || p.transport.kind === 'taxi').length;
    const pend = pendingClaims();
    const nadia = P('P-014-005');
    const todoCount = (S.nadia === 'attente' ? 1 : 0) + (pend.length ? 1 : 0);

    let todos = '';
    if (S.nadia === 'attente') {
      todos += '<div class="todo"><div class="todo-title"><span class="tico">' + icon('taxi') + '</span>Taxi à approuver</div>' +
        '<p><strong style="color:var(--text)">' + esc(nadia.first + ' ' + nadia.last) + '</strong> · ' + nadia.id + ' · ' + nadia.visit.num + ', ' + D.days[nadia.visit.day].label.toLowerCase() + ' ' + D.days[nadia.visit.day].date + ' à ' + nadia.visit.time + '</p>' +
        '<p>' + esc(nadia.taxiRequest) + ' Habituellement : voiture personnelle, forfait 100,00 €.</p>' +
        '<p>Hors accord prévu : le taxi ne sera réservé qu\'après votre approbation.</p>' +
        '<div class="actions"><button class="btn btn-primary btn-sm" data-action="nadia-ok">' + icon('check') + 'Approuver le taxi</button>' +
        '<button class="btn btn-sm" data-action="nadia-no">Refuser</button>' +
        '<button class="btn btn-sm" data-go="centre/fiche/P-014-005">Voir la fiche</button></div></div>';
    } else {
      todos += '<div class="todo"><div class="todo-title"><span class="tico" style="background:var(--ok-bg);color:var(--ok)">' + icon('check') + '</span>Taxi de ' + esc(nadia.first + ' ' + nadia.last) + '</div>' +
        '<p>' + (S.nadia === 'approuve' ? 'Approuvé. Le transporteur reçoit la demande de réservation.' : 'Refusé. La participante est prévenue par SMS.') + '</p></div>';
    }
    if (pend.length) {
      const names = pend.map((id) => { const p = P(id); return p.first + ' ' + p.last; }).join(', ');
      todos += '<div class="todo"><div class="todo-title"><span class="tico">' + icon('receipt') + '</span>' + pend.length + (pend.length > 1 ? ' demandes de frais à valider' : ' demande de frais à valider') + '</div>' +
        '<p>' + esc(names) + '</p>' +
        '<div class="actions"><button class="btn btn-sm" data-go="centre/frais">Ouvrir les frais à valider' + icon('chev') + '</button></div></div>';
    } else {
      todos += '<div class="todo"><div class="todo-title"><span class="tico" style="background:var(--ok-bg);color:var(--ok)">' + icon('check') + '</span>Aucun frais à valider</div></div>';
    }

    const rows = visits.map((p) =>
      '<tr class="clickable" data-go="centre/fiche/' + p.id + '">' +
      '<td class="tabnum"><strong>' + p.visit.time + '</strong></td>' +
      '<td class="who"><strong>' + esc(p.first + ' ' + p.last) + '</strong><span>' + p.id + '</span></td>' +
      '<td>' + p.visit.num + '</td>' +
      '<td><span class="mode">' + icon(modeIcon(p.transport.kind)) + esc(transportLine(p)) + '</span></td>' +
      '<td>' + rideChip(p, t, true) + '<div class="muted" style="font-size:13px;margin-top:4px">' + esc(rideDetail(p, t)) + '</div></td></tr>').join('');

    return centreShell('tableau',
      '<div class="page-head"><div><h1>Bonjour ' + esc(D.nurse.name.split(' ')[0]) + '</h1><div class="sub">' + esc(dayInfo(today).label + ' ' + dayInfo(today).date) + ' · ' + esc(D.study) + '</div></div>' +
      '<button class="btn" data-na="1">' + icon('calendar') + 'Planifier une visite</button></div>' +
      '<div class="kpis">' +
      kpi('calendar', "Visites aujourd'hui", visits.length, '') +
      kpi('car', 'Trajets organisés', organised, 'Sans avance pour les participants') +
      kpi('alert', 'À traiter', todoCount, '') +
      kpi('receipt', 'Frais à valider', pend.length, '') +
      '</div>' +
      '<div class="grid-2">' +
      '<section class="card"><div class="card-head"><h2>' + icon('calendar') + "Visites d'aujourd'hui</h2>" +
      '<button class="btn-link" data-go="centre/planning">Voir la semaine</button></div>' +
      '<table class="tbl"><thead><tr><th>Heure</th><th>Participant</th><th>Visite</th><th>Transport</th><th>Statut du trajet</th></tr></thead><tbody>' + rows + '</tbody></table></section>' +
      '<section class="card"><div class="card-head"><h2>' + icon('alert') + 'À traiter</h2></div>' + todos + '</section>' +
      '</div>');
  }
  function kpi(ic, label, value, hint) {
    return '<div class="card kpi"><div class="label">' + icon(ic) + esc(label) + '</div><div class="value">' + value + '</div>' + (hint ? '<div class="hint">' + esc(hint) + '</div>' : '') + '</div>';
  }

  /* ------------------------------------------------------------------ */
  /* 2. Planning                                                          */
  /* ------------------------------------------------------------------ */
  function renderPlanning(tab) {
    const t = now();
    const today = dayOf(t);
    const tabs = '';

    let body;
    if (tab === 'visites') {
      body = '<div class="week">' + D.days.map((d, i) => {
        const vs = D.participants.filter((p) => p.visit.day === i).sort((a, b) => a.visit.time.localeCompare(b.visit.time));
        return '<div class="day' + (i === today ? ' today' : '') + '"><div class="day-head"><strong>' + d.label + ' ' + d.dm + '</strong>' +
          (i === today ? '<span class="today-tag">Aujourd\'hui</span>' : '') + '</div><div class="day-body">' +
          (vs.length ? vs.map((p) =>
            '<button class="visit' + (p.id === 'P-014-003' && S.demo !== null ? ' hl' : '') + '" data-go="centre/fiche/' + p.id + '">' +
            '<span class="v-top"><span class="v-time">' + p.visit.time + '</span><span class="v-num">' + p.visit.num + '</span></span>' +
            '<span><span class="v-name">' + esc(p.first + ' ' + p.last) + '</span><br><span class="v-id">' + p.id + '</span></span>' +
            '<span class="v-mode">' + icon(modeIcon(p.id === 'P-014-005' ? 'taxi' : p.transport.kind)) + '<span>' + esc(transportLine(p)) + '</span></span>' +
            rideChip(p, t, true) + '</button>').join('') : '<div class="day-empty">Aucune visite</div>') +
          '</div></div>';
      }).join('') + '</div>' +
        '<div class="legend"><span>' + icon('car') + 'Voiture personnelle</span><span>' + icon('train') + 'Train</span><span>' + icon('wheelchair') + 'Véhicule adapté au fauteuil</span><span>' + icon('taxi') + 'Taxi</span></div>';
    }

    return centreShell('planning',
      '<div class="page-head"><div><h1>Planning</h1><div class="sub">Semaine du lundi 15 au vendredi 19 février 2027</div></div>' +
      '<div style="display:flex;gap:8px"><button class="btn btn-sm" data-na="1">' + icon('left') + 'Semaine précédente</button><button class="btn btn-sm" data-na="1">Semaine suivante' + icon('right') + '</button></div></div>' +
      tabs + body);
  }

  /* ------------------------------------------------------------------ */
  /* Liste des participants                                               */
  /* ------------------------------------------------------------------ */
  function renderParticipants() {
    const rows = D.participants.map((p) =>
      '<tr class="clickable" data-go="centre/fiche/' + p.id + '"><td class="who"><strong>' + esc(p.first + ' ' + p.last) + '</strong><span>' + p.id + '</span></td>' +
      '<td>' + esc(p.city) + '</td><td>' + esc(p.language) + '</td>' +
      '<td><span class="mode">' + icon(modeIcon(p.transport.kind)) + esc(p.transport.label) + '</span></td>' +
      '<td>' + p.visit.num + ' · ' + D.days[p.visit.day].label.toLowerCase() + ' ' + D.days[p.visit.day].dm + ' à ' + p.visit.time + '</td>' +
      '<td>' + chip('ok', 'Signé') + '</td></tr>').join('');
    return centreShell('participants',
      '<div class="page-head"><div><h1>Participants</h1><div class="sub">' + esc(D.study) + ' · 5 participants inscrits au service</div></div>' +
      '<button class="btn" data-na="1">' + icon('user') + 'Ajouter un participant</button></div>' +
      '<section class="card"><table class="tbl"><thead><tr><th>Participant</th><th>Commune</th><th>Langue</th><th>Transport habituel</th><th>Visite cette semaine</th><th>' + esc(D.consentLabel) + '</th></tr></thead><tbody>' + rows + '</tbody></table></section>');
  }

  /* ------------------------------------------------------------------ */
  /* 3. Fiche participant                                                 */
  /* ------------------------------------------------------------------ */
  const CONTACT = { call: 'Appel téléphonique', sms: 'SMS', app: 'Application' };
  function renderFiche(id) {
    const p = P(id) || MON;
    if (!S.mob || S.mob.id !== p.id) S.mob = Object.assign({ id: p.id, contact: p.contact }, p.mobility);
    const m = S.mob;
    const opt = (key, val, label) => '<button class="opt' + (m[key] === val ? ' on' : '') + '" data-action="mob" data-k="' + key + '" data-v="' + val + '" aria-pressed="' + (m[key] === val) + '"><span class="dot">' + (m[key] === val ? icon('check') : '') + '</span>' + esc(label) + '</button>';
    const yn = (key) => opt(key, true, 'Oui') + opt(key, false, 'Non');

    const nextRows = p.next.map((v) => '<div class="field-row"><span class="k">' + v.num + '</span><span>' + esc(v.date) + ' · ' + esc(v.time) + '</span></div>').join('');
    const companion = p.companion
      ? '<div class="field-row"><span class="k">Nom</span><span>' + esc(p.companion.name) + ' (' + esc(p.companion.relation.toLowerCase()) + ')</span></div>' +
        '<div class="field-row"><span class="k">Téléphone</span><span>' + esc(p.companion.phone) + '</span></div>' +
        '<div class="field-row"><span class="k">Trajet</span><span>' + esc(p.companion.note) + '</span></div>'
      : '<div class="field-row"><span class="k">Accompagnant</span><span class="muted">Aucun</span></div>';


    return centreShell('participants',
      '<div class="page-head"><div class="pid-head"><span class="avatar">' + p.first[0] + p.last[0] + '</span><div><h1>' + esc(p.first + ' ' + p.last) + '</h1>' +
      '<div class="sub">' + p.id + ' · ' + esc(D.study) + ' · Langue préférée : ' + esc(p.language.toLowerCase()) + '</div></div></div>' +
      '<div style="display:flex;gap:8px"><button class="btn" data-go="centre/participants">' + icon('left') + 'Participants</button><button class="btn" data-na="1">' + icon('pen') + 'Modifier les coordonnées</button></div></div>' +

      '<div class="consent" style="margin-bottom:24px">' + icon('shield') + '<div><strong>' + esc(D.consentLabel) + '</strong><span>Signé le ' + esc(p.consent) + '. Le trajet peut être réservé.</span></div>' +
      '<button class="btn btn-primary" data-na="1">' + icon('car') + 'Réserver un trajet</button></div>' +

      '<div class="grid-2e"><div class="stack">' +
      '<section class="card"><div class="card-head"><h2>' + icon('user') + 'Coordonnées</h2></div><div class="card-pad" style="padding-top:6px;padding-bottom:6px">' +
      '<div class="field-row"><span class="k">Adresse</span><span>' + esc(p.address) + '</span></div>' +
      '<div class="field-row"><span class="k">Téléphone</span><span>' + esc(p.phone) + '</span></div>' +
      '<div class="field-row"><span class="k">Langue préférée</span><span>' + esc(p.language) + '</span></div>' +
      '<div class="field-row"><span class="k">Contact préféré</span><span>' + esc(CONTACT[m.contact]) + '</span></div></div></section>' +
      '<section class="card"><div class="card-head"><h2>' + icon('users') + 'Personne accompagnante</h2></div><div class="card-pad" style="padding-top:6px;padding-bottom:6px">' + companion + '</div></section>' +
      '<section class="card"><div class="card-head"><h2>' + icon('calendar') + 'Prochaines visites</h2></div><div class="card-pad" style="padding-top:6px;padding-bottom:6px">' + nextRows + '</div></section>' +
      '<section class="card"><div class="card-head"><h2>' + icon('bank') + 'Remboursements</h2></div><div class="card-pad stack-sm">' +
      '<div class="field-row" style="padding-top:0"><span class="k">Mode</span><span>Virement bancaire</span></div>' +
      '<div class="field-row"><span class="k">Compte</span><span>BE•• •••• •••• ' + esc(p.iban) + '</span></div>' +
      '<div class="notice neutral">' + icon('info') + '<span>Si la personne refuse la plateforme, le centre peut la rembourser directement.</span></div></div></section>' +
      '</div>' +

      '<div class="stack"><section class="card"><div class="card-head"><h2>' + icon('wheelchair') + 'Besoins de mobilité</h2><span class="muted" style="font-size:14px">Rempli par l\'infirmière</span></div><div class="card-pad" style="padding-top:4px">' +
      '<div class="form-q"><div class="q">Marche</div><div class="opts">' + opt('walking', 'autonome', 'Autonome') + opt('walking', 'aide', 'Avec une aide') + opt('walking', 'non', 'Ne marche pas') + '</div></div>' +
      '<div class="form-q"><div class="q">Fauteuil roulant</div><div class="opts">' + opt('wheelchair', 'oui', 'Oui, reste dans le fauteuil') + opt('wheelchair', 'pliable', 'Oui, pliable') + opt('wheelchair', 'non', 'Non') + '</div></div>' +
      '<div class="form-q"><div class="q">Aide pour monter dans le véhicule</div><div class="opts">' + yn('help') + '</div></div>' +
      '<div class="form-q"><div class="q">Rappels simples (phrases courtes, appel vocal)</div><div class="opts">' + yn('reminders') + '</div></div>' +
      '<div class="form-q"><div class="q">Contact préféré</div><div class="opts">' + opt('contact', 'call', 'Appel') + opt('contact', 'sms', 'SMS') + opt('contact', 'app', 'Application') + '</div></div>' +
      '<div style="display:flex;align-items:center;gap:12px;margin-top:14px"><button class="btn btn-primary" data-action="save-mob">' + icon('check') + 'Enregistrer</button>' +
      '<span class="form-meta" style="margin:0">Aucune information médicale : seuls les besoins pratiques sont notés.</span></div>' +
      '</div></section></div></div>');
  }

  /* ------------------------------------------------------------------ */
  /* 4. Frais à valider                                                   */
  /* ------------------------------------------------------------------ */
  function claimsList() {
    const list = [];
    const cs = claimStatus();
    if (cs && cs !== null) list.push({ id: 'P-014-003', status: cs === 'envoye' ? 'attente' : (cs === 'refuse' ? 'refuse' : 'valide'), data: D.claim, visit: MON.visit, label: 'Billet de train (accompagnante) + repas' });
    if (lucExists()) list.push({ id: 'P-014-001', status: S.luc, data: D.lucClaim, visit: P('P-014-001').visit, label: 'Forfait voiture personnelle' });
    return list;
  }
  function claimChip(st) {
    if (st === 'attente') return chip('wait', 'À valider');
    if (st === 'valide') return chip('ok', 'Validé · virement programmé');
    return chip('err', 'Refusé');
  }
  function renderFrais() {
    const list = claimsList();
    if (!list.length) return centreShell('frais', '<div class="page-head"><div><h1>Frais à valider</h1><div class="sub">Aucune demande</div></div></div><div class="notice ok">' + icon('check') + '<span>Aucune demande de remboursement pour le moment.</span></div>');
    if (!S.fraisSel || !list.find((c) => c.id === S.fraisSel)) S.fraisSel = list[0].id;
    const sel = list.find((c) => c.id === S.fraisSel);
    const p = P(sel.id);
    const pend = list.filter((c) => c.status === 'attente');
    const done = list.filter((c) => c.status !== 'attente');

    const card = (c) => {
      const q = P(c.id);
      return '<button class="req' + (c.id === S.fraisSel ? ' sel' : '') + '" data-action="frais-sel" data-id="' + c.id + '">' +
        '<span class="r-top"><span class="who"><strong>' + esc(q.first + ' ' + q.last) + '</strong><span>' + q.id + '</span></span><span class="r-amount">' + eur(c.data.total) + '</span></span>' +
        '<span class="r-sub">' + esc(c.label) + '</span>' +
        '<span class="r-sub">' + c.visit.num + ' du ' + D.days[c.visit.day].date + ' · reçue le ' + esc(c.data.received) + '</span>' +
        claimChip(c.status) + '</button>';
    };

    const isMon = sel.id === 'P-014-003';
    const doc = isMon
      ? ticketHTML() + '<div class="doc-caption">Photo envoyée par la participante le ' + esc(D.claim.received) + '</div>'
      : '<div class="no-doc">' + icon('file') + '<strong>Pas de justificatif requis</strong><span>Forfait kilométrique prévu par la convention de l\'étude : 62 km aller-retour.</span><span>Stationnement compris dans le forfait.</span></div>';
    const v = sel.visit;
    const visitTxt = v.num + ' · ' + D.days[v.day].label.toLowerCase() + ' ' + D.days[v.day].date + ', ' + v.time + ' – ' + v.end;

    const lines = sel.data.lines.map((l) => '<tr><td>' + esc(l.label) + '<span class="sub">' + esc(l.sub) + '</span></td><td class="num">' + eur(l.amount) + '</td></tr>').join('') +
      '<tr class="total"><td>Total à rembourser</td><td class="num">' + eur(sel.data.total) + '</td></tr>';

    let actions;
    if (sel.status === 'attente' && S.refusing) {
      actions = '<div class="refuse-box"><strong>Motif du refus</strong><div class="opts">' +
        ['Justificatif illisible', 'Frais non prévu par la convention', 'Visite non effectuée'].map((r, i) => '<span class="opt' + (i === 0 ? ' on' : '') + '"><span class="dot">' + (i === 0 ? icon('check') : '') + '</span>' + r + '</span>').join('') + '</div>' +
        '<div style="display:flex;gap:10px"><button class="btn btn-danger" data-action="refuse-confirm">Confirmer le refus</button><button class="btn" data-action="refuse-cancel">Annuler</button></div></div>';
    } else if (sel.status === 'attente') {
      actions = '<div class="detail-actions"><button class="btn btn-primary" data-action="valider">' + icon('check') + 'Valider</button>' +
        '<button class="btn btn-danger" data-action="refuser">' + icon('x') + 'Refuser</button>' +
        '<span class="note">Après validation : virement dans les 48 heures suivant la réception.</span></div>';
    } else if (sel.status === 'valide') {
      actions = '<div class="detail-actions"><span class="chip ok">' + icon('check') + 'Validé le ' + (isMon ? esc(D.claim.validated) : '16/02/2027 à 16:30') + '</span><span class="note">Virement programmé · communication : « ' + esc(isMon ? D.claim.transferRef.fr : '2DHM Mobility – remboursement de frais du 15/02/2027') + ' »</span></div>';
    } else {
      actions = '<div class="detail-actions">' + chip('err', 'Refusé') + '<span class="note">La personne est prévenue selon son contact préféré.</span></div>';
    }

    return centreShell('frais',
      '<div class="page-head"><div><h1>Frais à valider</h1><div class="sub">' + pend.length + ' demande' + (pend.length > 1 ? 's' : '') + ' en attente</div></div></div>' +
      '<div class="frais"><div class="stack-sm">' +
      (pend.length ? '<div class="section-label">En attente</div>' + pend.map(card).join('') : '<div class="notice ok">' + icon('check') + '<span>Toutes les demandes sont traitées.</span></div>') +
      (done.length ? '<div class="section-label" style="margin-top:12px">Traitées</div>' + done.map(card).join('') : '') +
      '</div>' +
      '<section class="card"><div class="card-head"><h2>' + icon('receipt') + esc(p.first + ' ' + p.last) + ' · ' + p.id + '</h2>' + claimChip(sel.status) + '</div>' +
      actions + '<div class="detail-grid"><div><div class="section-label">Justificatif</div>' + doc + '</div>' +
      '<div class="stack-sm" style="gap:18px">' +
      '<div><div class="section-label">Détail</div><table class="lines">' + lines + '</table></div>' +
      '<div><div class="section-label">Visite correspondante</div><div class="check-row">' + icon('check') + '<span><strong>' + esc(visitTxt) + '</strong><br>Visite confirmée par le centre</span></div></div>' +
      '<div><div class="section-label">Règle appliquée</div>' + sel.data.rules.map((r) => '<div class="check-row">' + icon('check') + '<span>' + esc(r) + '</span></div>').join('') + '</div>' +
      '<div><div class="section-label">Signature</div><div class="check-row">' + icon('check') + '<span>Demande signée avec itsme le ' + esc(sel.data.received) + '</span></div></div>' +
      '</div></div></section></div>');
  }
  function ticketHTML(k) {
    k = k || D.claim.ticket;
    return '<div class="ticket" aria-label="Billet de train photographié"><div class="t-title">' + esc(k.title) + '</div>' +
      '<div class="t-row"><span>Trajet</span></div><div class="t-row"><strong>' + esc(k.route) + '</strong></div>' +
      '<div class="t-row"><span>' + esc(k.type) + '</span></div>' +
      '<div class="t-row"><span>Date de voyage</span><span>' + esc(k.date) + '</span></div>' +
      '<div class="t-row t-price"><span>Prix</span><span>' + eur(k.price) + '</span></div><div class="t-bars"></div></div>';
  }

  /* ------------------------------------------------------------------ */
  /* Participant (téléphone) – textes en français et en néerlandais       */
  /* ------------------------------------------------------------------ */
  function L(fr, nl) { return S.lang === 'nl' ? nl : fr; }
  function T2(v) { return v && typeof v === 'object' ? v[S.lang] : v; }
  const LIEGE = () => L('Liège', 'Luik');

  function partTabs(active) {
    const tabs = [['accueil', L('Accueil', 'Start'), 'home'], ['trajet', L('Mon trajet', 'Mijn rit'), 'car'], ['remboursements', L('Mes frais', 'Mijn kosten'), 'euro']];
    return '<nav class="ph-tabs">' + tabs.map((x) => '<button class="ph-tab' + (active === x[0] ? ' active' : '') + '" data-go="participant/' + x[0] + '">' + icon(x[2]) + esc(x[1]) + '</button>').join('') + '</nav>';
  }
  function nextRide() {
    const t = now(); const st = rideStage(t);
    const today = L('Aujourd\'hui, mardi 16 février', 'Vandaag, dinsdag 16 februari');
    const dayTxt = dayOf(t) < 0 ? L('Mardi 16 février', 'Dinsdag 16 februari') : (dayOf(t) === 0 ? L('Demain, mardi 16 février', 'Morgen, dinsdag 16 februari') : today);
    const dr = D.ride.driver;
    if (st <= 1) return { title: L('Votre prochain trajet', 'Uw volgende rit'), day: dayTxt, big: D.ride.pickup, what: L('On vient vous chercher chez vous', 'We halen u thuis op'), who: L(dr + ' sera votre chauffeur.', dr + ' is uw chauffeur.') };
    if (st === 2) return { title: L('Vous êtes en route', 'U bent onderweg'), day: today, big: D.ride.arrival, what: L('Arrivée prévue à Liège', 'Verwachte aankomst in Luik'), who: L('Avec ', 'Met ') + dr + '.' };
    if (st === 3) return { title: L('Votre retour', 'Uw terugrit'), day: today, big: D.ride.returnTime, what: L('Départ du centre', 'Vertrek aan het centrum'), who: L(dr + ' vous ramène chez vous.', dr + ' brengt u naar huis.') };
    if (st === 4) return { title: L('Sur le chemin du retour', 'Op weg naar huis'), day: today, big: D.ride.returnArrival, what: L('Arrivée prévue chez vous', 'Verwachte aankomst thuis'), who: L('Avec ', 'Met ') + dr + '.' };
    return { title: L('Votre prochain trajet', 'Uw volgende rit'), day: L('Mardi 16 mars', 'Dinsdag 16 maart'), big: D.ride.pickup, what: L('On vient vous chercher chez vous', 'We halen u thuis op'), who: L('Vous recevrez un rappel par SMS trois jours avant.', 'U krijgt drie dagen vooraf een herinnering per sms.') };
  }
  function renderPartHome() {
    const r = nextRide();
    const screen =
      '<div><div class="ph-hello">' + L('Bonjour Madame Lambert', 'Dag mevrouw Lambert') + '</div></div>' +
      '<div class="ph-card accent"><div class="ph-label">' + esc(r.title) + '</div><div class="ph-strong">' + esc(r.day) + '</div>' +
      '<div class="ph-big">' + r.big + '</div><div>' + esc(r.what) + '</div><div class="muted">' + esc(r.who) + '</div>' +
      '<button class="ph-btn quiet" data-go="participant/trajet">' + L('Voir mon trajet', 'Mijn rit bekijken') + icon('chev') + '</button></div>' +
      '<button class="ph-btn primary call" data-action="call" data-who="service">' + icon('phone') + L('Appeler', 'Bellen') + '</button>' +
      '<button class="ph-btn" data-go="participant/remboursements">' + icon('euro') + L('Mes frais et remboursements', 'Mijn kosten en terugbetalingen') + '</button>' +
      '<button class="ph-switch" data-action="bigtext" role="switch" aria-checked="' + S.bigText + '"><span class="lbl">' + icon('text') + L('Texte agrandi', 'Grotere tekst') + '</span>' +
      '<span class="state">' + (S.bigText ? L('Oui', 'Aan') : L('Non', 'Uit')) + '<span class="toggle' + (S.bigText ? ' on' : '') + '"></span></span></button>';
    return phonePage('participant', screen, partTabs('accueil'));
  }

  function mapSVG(st) {
    // Positions de la voiture selon l'étape
    const pos = [[34, 128], [40, 132], [78, 150], [262, 52], [170, 120], [78, 150]][st];
    return '<svg viewBox="0 0 340 200" role="img" aria-label="' + L('Plan simplifié du trajet de Huy à Liège', 'Vereenvoudigde kaart van de rit van Hoei naar Luik') + '">' +
      '<rect width="340" height="200" fill="#EEF1EA"/>' +
      '<path d="M0 185 C60 170 90 175 130 150 S210 95 250 80 S310 40 340 30" fill="none" stroke="#CFE0EE" stroke-width="16" stroke-linecap="round"/>' +
      '<path d="M20 40 L120 60 L160 20 M200 190 L230 120 L320 110 M0 110 L90 100" fill="none" stroke="#fff" stroke-width="5"/>' +
      '<path d="M78 150 C120 140 140 128 170 120 S230 80 262 52" fill="none" stroke="#7030A0" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round"/>' +
      '<g><circle cx="78" cy="150" r="9" fill="#fff" stroke="#7030A0" stroke-width="3"/><text x="78" y="180" text-anchor="middle" font-size="15" font-weight="700" fill="#1E2226">' + L('Huy', 'Hoei') + '</text></g>' +
      '<g><path d="M262 30 c-8 0-14 6-14 13 0 10 14 22 14 22 s14-12 14-22c0-7-6-13-14-13z" fill="#7030A0"/><circle cx="262" cy="43" r="5" fill="#fff"/><text x="306" y="52" text-anchor="middle" font-size="15" font-weight="700" fill="#1E2226">' + LIEGE() + '</text></g>' +
      '<g transform="translate(' + (pos[0] - 15) + ' ' + (pos[1] - 15) + ')"><rect width="30" height="30" rx="8" fill="#1E2226"/>' +
      '<path d="M8 15.5l1.4-3.6a1.6 1.6 0 0 1 1.5-1h8.2a1.6 1.6 0 0 1 1.5 1l1.4 3.6v4.5H8z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><circle cx="11.5" cy="20" r="1.6" fill="#fff"/><circle cx="18.5" cy="20" r="1.6" fill="#fff"/></g>' +
      '</svg>';
  }
  function renderPartTrajet() {
    const t = now(); const st = rideStage(t);
    const r = D.ride;
    const steps = [
      [L('Trajet réservé', 'Rit geboekt'), L('Vous n\'avez rien à payer', 'U hoeft niets te betalen')],
      [L('Chauffeur en route', 'Chauffeur onderweg'), L(r.driver + ' arrive vers ' + r.pickup, r.driver + ' is er rond ' + r.pickup)],
      [L('Prise en charge', 'Ophalen'), L('À ' + r.pickup + ', devant chez vous', 'Om ' + r.pickup + ', aan uw deur')],
      [L('Arrivée à Liège', 'Aankomst in Luik'), L('Vers ' + r.arrival + ', rendez-vous à 10:30', 'Rond ' + r.arrival + ', afspraak om 10:30')],
      [L('Retour', 'Terugrit'), L('Départ à ' + r.returnTime + ', à la maison vers ' + r.returnArrival, 'Vertrek om ' + r.returnTime + ', thuis rond ' + r.returnArrival)]
    ];
    const cur = [1, 1, 3, 4, 4, 5][st];
    const doneUpTo = [0, 0, 2, 3, 3, 5][st];
    const stepsHTML = '<ol class="ph-steps">' + steps.map((s, i) => {
      const cls = i < doneUpTo || (i === 0) ? 'done' : (i === cur ? 'cur' : '');
      const state = cls === 'done' ? L('Fait', 'Klaar') : (cls === 'cur' ? L('Maintenant', 'Nu') : L('À venir', 'Straks'));
      return '<li class="' + cls + '"><span class="s-dot">' + (cls === 'done' ? icon('check') : '') + '</span><span class="s-txt"><strong>' + esc(s[0]) + '</strong><span class="s-state">' + state + '</span> · ' + esc(s[1]) + '</span></li>';
    }).join('') + '</ol>';

    const screen =
      '<div class="ph-title">' + L('Mon trajet', 'Mijn rit') + '</div>' +
      '<div class="ph-card accent"><div class="ph-strong">' + (dayOf(t) < 0 ? L('Mardi 16/02', 'Dinsdag 16/02') : (dayOf(t) === 0 ? L('Demain, mardi 16/02', 'Morgen, dinsdag 16/02') : L('Aujourd\'hui, mardi 16/02', 'Vandaag, dinsdag 16/02'))) + '</div>' +
      '<div class="ph-label">' + L('Prise en charge', 'Ophalen') + '</div><div class="ph-big">' + r.pickup + '</div>' +
      '<div class="ph-row">' + icon('pin') + '<span>' + esc(MON.address) + '</span></div></div>' +
      '<div class="ph-card"><div class="driver-row"><span class="avatar">' + r.driver[0] + '</span><div><div class="ph-strong">' + esc(r.driver) + '</div><div class="muted">' + L('Votre chauffeur', 'Uw chauffeur') + '</div></div></div>' +
      '<div class="ph-row">' + icon('car') + '<span>' + esc(T2(r.vehicle)) + '</span></div>' +
      '<div class="ph-row">' + icon('info') + '<span>' + L('Plaque ', 'Nummerplaat ') + esc(r.plate) + '</span></div></div>' +
      '<div class="ph-map">' + mapSVG(st) + '</div>' +
      '<div class="ph-section">' + L('Étapes', 'Verloop') + '</div>' + stepsHTML +
      '<button class="ph-btn primary" data-action="call" data-who="service">' + icon('phone') + L('Appeler', 'Bellen') + '</button>';
    return phonePage('participant', screen, partTabs('trajet'));
  }

  function renderPartFrais() {
    let screen = '<div class="ph-title">' + L('Envoyer un ticket', 'Ticket insturen') + '</div>';
    if (S.addStep < 4) screen += '<div class="ph-stepper">' + L('Étape ' + S.addStep + ' sur 3', 'Stap ' + S.addStep + ' van 3') + '</div>';
    if (S.addStep === 1) {
      screen += '<div>' + L('Posez le ticket à plat et prenez-le en photo.', 'Leg het ticket plat en neem er een foto van.') + '</div>' +
        '<div class="cam' + (S.photo ? ' taken' : '') + '"><span class="corner c1"></span><span class="corner c2"></span><span class="corner c3"></span><span class="corner c4"></span>' + ticketHTML() + '</div>' +
        (S.photo
          ? '<div class="status-line ok">' + icon('check') + L('Photo prise', 'Foto genomen') + '</div><button class="ph-btn primary" data-action="add-next">' + L('Continuer', 'Verder') + icon('right') + '</button><button class="ph-btn quiet" data-action="retake">' + icon('camera') + L('Reprendre la photo', 'Opnieuw') + '</button>'
          : '<button class="ph-btn primary" data-action="photo">' + icon('camera') + L('Prendre la photo', 'Foto nemen') + '</button>');
    } else if (S.addStep === 2) {
      screen += '<div>' + L('On a tout rempli à partir de la photo. Vérifiez que c\'est juste.', 'We hebben alles ingevuld op basis van de foto. Kijk even na of het klopt.') + '</div>' +
        '<div class="ph-card"><div class="ph-kv"><span class="k">Ticket</span><span class="v">' + L('Billet de train de Claire', 'Treinticket van Claire') + '</span></div>' +
        '<div class="ph-kv"><span class="k">' + L('Trajet', 'Traject') + '</span><span class="v">' + L('Waremme → Liège, aller-retour', 'Borgworm → Luik, heen en terug') + '</span></div>' +
        '<div class="ph-kv"><span class="k">' + L('Date', 'Datum') + '</span><span class="v">16/02/2027</span></div>' +
        '<div class="ph-kv"><span class="k">' + L('Montant', 'Bedrag') + '</span><span class="v">' + eur(12.40) + '</span></div></div>' +
        '<div class="ph-card"><div class="ph-row">' + icon('meal') + '<strong>' + L('Repas ajouté', 'Maaltijd toegevoegd') + '</strong></div><div>' +
        L('Votre visite a duré plus de 4 heures, le repas est donc remboursé : ', 'Uw bezoek duurde langer dan 4 uur, dus de maaltijd wordt terugbetaald: ') + eur(15) + '.</div></div>' +
        '<div class="ph-total"><span>' + L('Total', 'Totaal') + '</span><span>' + eur(D.claim.total) + '</span></div>' +
        '<button class="ph-btn primary" data-action="add-next">' + icon('check') + L('C\'est bon', 'Dat klopt') + '</button>' +
        '<button class="ph-btn quiet" data-na="1">' + L('Modifier', 'Aanpassen') + '</button>';
    } else if (S.addStep === 3) {
      screen += '<div>' + L('Il reste à signer votre demande.', 'U hoeft uw aanvraag alleen nog te ondertekenen.') + '</div>' +
        '<div class="ph-card accent"><div class="ph-label">' + L('Vous demandez', 'U vraagt') + '</div><div class="ph-big">' + eur(D.claim.total) + '</div>' +
        '<div>' + L('Versé sur votre compte se terminant par ', 'Op uw rekening die eindigt op ') + esc(MON.iban) + '.</div></div>' +
        '<button class="ph-btn primary" data-action="sign" data-how="itsme">' + icon('pen') + L('Signer avec itsme', 'Ondertekenen met itsme') + '</button>' +
        '<button class="ph-btn" data-action="sign" data-how="centre">' + icon('users') + L('Signer avec l\'aide du centre', 'Ondertekenen met hulp van het centrum') + '</button>' +
        '<div class="muted">' + L('Pas d\'itsme ? Quelqu\'un du centre valide la demande avec vous.', 'Geen itsme? Iemand van het centrum bevestigt de aanvraag samen met u.') + '</div>';
    } else {
      screen += '<div class="ph-done"><span class="big-ico">' + icon('check') + '</span><div class="ph-title">' + L('Demande envoyée', 'Aanvraag verstuurd') + '</div>' +
        '<div class="amount">' + eur(D.claim.total) + '</div>' +
        '<div>' + L('Le centre la vérifie, puis l\'argent arrive sur votre compte sous 48 heures.', 'Het centrum kijkt ze na. Binnen 48 uur staat het geld op uw rekening.') + '</div>' +
        '<div class="muted">' + (S.signed === 'centre' ? L('Signée avec l\'aide du centre.', 'Ondertekend met hulp van het centrum.') : L('Signée avec itsme.', 'Ondertekend met itsme.')) + '</div></div>' +
        '<button class="ph-btn primary" data-go="participant/remboursements">' + L('Voir mes remboursements', 'Mijn terugbetalingen bekijken') + '</button>';
    }
    return phonePage('participant', screen, partTabs('remboursements'));
  }

  function renderPartRemb() {
    const cs = claimStatus();
    const c = D.claim;
    const on = (d, h) => L('le ' + d + ' à ' + h, 'op ' + d + ' om ' + h);
    let cur = '';
    if (cs && cs !== 'refuse') {
      const idx = { envoye: 0, valide: 1, verse: 2 }[cs];
      const labels = [L('Envoyée', 'Verstuurd'), L('Validée', 'Goedgekeurd'), L('Versée', 'Uitbetaald')];
      const when = [on(c.receivedDate, c.receivedTime), on(c.validatedDate, c.validatedTime), on(c.paidDate, c.paidTime)];
      const kind = ['info', 'ok', 'ok'][idx];
      cur = '<div class="ph-card accent"><div class="ph-label">' + L('Visite du 16/02/2027', 'Bezoek van 16/02/2027') + '</div><div>' + L('Billet de train de Claire et repas', 'Treinticket van Claire en maaltijd') + '</div>' +
        '<div class="amount">' + eur(c.total) + '</div>' +
        '<div class="status-line ' + kind + '">' + icon(idx ? 'check' : 'send') + labels[idx] + '</div>' +
        '<ol class="track">' + labels.map((l, i) => '<li class="' + (i < idx ? 'done' : (i === idx ? 'cur done' : '')) + '">' + icon(i <= idx ? 'check' : 'clock') + '<span>' + l + (i <= idx ? ' ' + when[i] : ' · ' + L('à venir', 'straks')) + '</span></li>').join('') + '</ol>' +
        (idx === 2 ? '<div>' + L('Versé sur votre compte se terminant par ', 'Gestort op uw rekening die eindigt op ') + esc(MON.iban) + '.</div><div class="ph-ref"><div class="muted">' + L('Communication du virement', 'Mededeling van de overschrijving') + '</div><div class="ph-strong">' + esc(T2(c.transferRef)) + '</div></div>' : '') +
        (idx < 2 ? '<div class="muted">' + L('L\'argent arrive sur votre compte sous 48 heures.', 'Binnen 48 uur staat het geld op uw rekening.') + '</div>' : '') +
        '</div>';
    } else if (cs === 'refuse') {
      cur = '<div class="ph-card"><div class="ph-label">' + L('Visite du 16/02/2027', 'Bezoek van 16/02/2027') + '</div><div class="amount">' + eur(c.total) + '</div><div class="status-line">' + icon('x') + L('Refusée', 'Geweigerd') + '</div><div>' + L('Le centre va vous appeler pour vous expliquer pourquoi.', 'Het centrum belt u om uit te leggen waarom.') + '</div></div>';
    }
    const past = D.pastClaims.map((p) => '<div class="ph-card"><div class="ph-label">' + L('Visite du ', 'Bezoek van ') + p.visitDate + '</div><div>' + esc(T2(p.label)) + '</div><div class="amount">' + eur(p.amount) + '</div>' +
      '<div class="status-line ok">' + icon('check') + L('Versé le ', 'Uitbetaald op ') + p.paid + '</div></div>').join('');
    const screen = '<div class="ph-title">' + L('Mes remboursements', 'Mijn terugbetalingen') + '</div>' +
      '<button class="ph-btn primary" data-action="add-start">' + icon('camera') + L('Envoyer un ticket', 'Ticket insturen') + '</button>' +
      (cur ? '<div class="ph-section">' + L('En cours', 'Lopend') + '</div>' + cur : '') +
      '<div class="ph-section">' + L('Déjà versés', 'Al uitbetaald') + '</div>' + past;
    return phonePage('participant', screen, partTabs('remboursements'));
  }

  /* Messagerie du téléphone (SMS reçus) */
  function renderMessages() {
    const t = now();
    const rm = D.reminder;
    const msgs = [{ t: T(rm.day, +rm.time.slice(0, 2), +rm.time.slice(3)), text: T2(rm) }].filter((m) => m.t <= t);
    const dayLbl = (d) => (S.lang === 'nl' ? dayInfo(d).nl : dayInfo(d).short) + ' ' + dayInfo(d).dm;
    const when = (mt) => (dayOf(mt) === dayOf(t) ? L('Aujourd\'hui', 'Vandaag') : dayLbl(dayOf(mt))) + ' · ' + hm(mt);
    const screen = '<div class="sms-head"><span class="sms-back">' + icon('left') + '</span><span class="sms-avatar">2D</span>' +
      '<div class="sms-name">' + esc(PRODUCT_NAME) + '</div><div class="sms-sub">SMS</div></div>' +
      '<div class="sms-thread">' + msgs.map((m) => '<div class="sms-time">' + esc(when(m.t)) + '</div><div class="sms-bubble">' + esc(m.text) + '</div>').join('') + '</div>' +
      '<div class="sms-input" data-na="1"><span>' + L('Message', 'Bericht') + '</span>' + icon('send') + '</div>';
    return phonePage('participant', screen, '', true).replace('class="ph-content"', 'class="ph-content sms"');
  }

  /* ------------------------------------------------------------------ */
  /* 9. Chauffeur                                                         */
  /* ------------------------------------------------------------------ */
  function qrSVG() {
    const n = 25; let seed = 14; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    let r = '';
    const finder = (x, y) => '<rect x="' + x + '" y="' + y + '" width="7" height="7" fill="#1E2226"/><rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="5" height="5" fill="#fff"/><rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="3" height="3" fill="#1E2226"/>';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const inF = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
      if (!inF && rnd() > 0.52) r += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
    }
    return '<svg viewBox="-1 -1 27 27" role="img" aria-label="' + L('Code QR de suivi du trajet (illustration)', 'QR-code om de rit te volgen (illustratie)') + '"><rect x="-1" y="-1" width="27" height="27" fill="#fff"/><g fill="#1E2226">' + r + '</g>' + finder(0, 0) + finder(n - 7, 0) + finder(0, n - 7) + '</svg>';
  }
  function renderDriver() {
    const r = D.ride;
    const steps = [L('Je suis arrivé', 'Ik ben er'), L('Passagère à bord', 'Passagier aan boord'), L('Passagère déposée', 'Passagier afgezet')];
    const stepsHTML = '<div class="drv-steps">' + steps.map((s, i) => {
      if (i < S.driverDone) return '<div class="drv-step done">' + icon('check') + s + '<span class="t">' + L('Fait', 'Klaar') + '</span></div>';
      if (i === S.driverDone) return '<button class="drv-step next" data-action="drv-step">' + icon(i === 2 ? 'flag' : (i === 1 ? 'users' : 'pin')) + s + '</button>';
      return '<div class="drv-step later">' + icon('clock') + s + '</div>';
    }).join('') + '</div>' + (S.driverDone === 3 ? '<div class="status-line ok">' + icon('check') + L('Aller terminé. Retour à ' + r.returnTime + '.', 'Heenrit klaar. Terugrit om ' + r.returnTime + '.') + '</div>' : '');

    const screen = '<div><div class="ph-hello">' + L('Bonjour ', 'Dag ') + esc(r.driver) + '</div><div class="ph-title">' + L('Ma course', 'Mijn rit') + '</div></div>' +
      '<div class="ph-card accent"><div class="ph-strong">' + L('Mardi 16/02/2027 · aller', 'Dinsdag 16/02/2027 · heenrit') + '</div><div class="ph-label">' + L('Prise en charge', 'Ophalen') + '</div><div class="ph-big">' + r.pickup + '</div>' +
      '<div class="ph-row">' + icon('pin') + '<span>' + esc(MON.address) + '</span></div>' +
      '<div class="ph-row">' + icon('user') + '<span><strong>' + esc(MON.first + ' ' + MON.last) + '</strong></span></div></div>' +
      '<div class="ph-section">' + L('Étapes', 'Verloop') + '</div>' + stepsHTML +
      '<button class="ph-btn" data-action="call" data-who="passenger">' + icon('phone') + L('Appeler la passagère', 'Passagier bellen') + '</button>' +
      '<div class="ph-section">' + L('À savoir', 'Goed om te weten') + '</div>' +
      '<div class="ph-card">' + T2(r.instructions).map((x, i) => '<div class="ph-row" style="align-items:flex-start">' + icon(['wheelchair', 'hand', 'door', 'phone'][i]) + '<span>' + esc(x) + '</span></div>').join('') + '</div>' +
      '<div class="ph-card"><div class="ph-label">' + L('Dépose vers ', 'Afzetten rond ') + r.arrival + '</div><div class="ph-row" style="align-items:flex-start">' + icon('flag') + '<span>' + esc(D.centre.dropAddress) + '<br>' + esc(T2(D.centre.dropDetail)) + '</span></div>' +
      '<div class="ph-label">' + L('Retour : départ à ' + r.returnTime + ', même adresse', 'Terugrit: vertrek om ' + r.returnTime + ', zelfde adres') + '</div></div>' +
      '<div class="qr">' + qrSVG() + '<div><div class="ph-strong">' + L('Suivi du trajet', 'Rit volgen') + '</div><div class="muted">' + L('La passagère le scanne en montant.', 'De passagier scant hem bij het instappen.') + '</div></div></div>';
    return phonePage('chauffeur', screen, drvTabs('mission'));
  }

  function drvTabs(active) {
    const tabs = [['mission', L('Ma course', 'Mijn rit'), 'car'], ['trajets', L('Mes trajets', 'Mijn ritten'), 'calendar']];
    return '<nav class="ph-tabs two">' + tabs.map((x) => '<button class="ph-tab' + (active === x[0] ? ' active' : '') + '" data-go="chauffeur/' + x[0] + '">' + icon(x[2]) + esc(x[1]) + '</button>').join('') + '</nav>';
  }

  /* Liste des prochains trajets du chauffeur */
  function renderDriverRides() {
    const t = now(); const today = dayOf(t);
    const DAYS_NL = { ma: 'Maandag', di: 'Dinsdag', wo: 'Woensdag', do: 'Donderdag', vr: 'Vrijdag' };
    const dayName = (d) => (d === today ? L('Aujourd\'hui', 'Vandaag') + ' · ' : (d === today + 1 ? L('Demain', 'Morgen') + ' · ' : '')) +
      (S.lang === 'nl' ? DAYS_NL[D.days[d].nl] : D.days[d].label) + ' ' + D.days[d].dm;
    const mins = (hhmm) => +hhmm.slice(0, 2) * 60 + +hhmm.slice(3);
    const state = (r) => {
      const s = T(r.day, 0, mins(r.start)), e = T(r.day, 0, mins(r.end));
      if (r.main === 'aller' && S.driverDone === 3) return 'done';
      if (t >= e) return 'done';
      if (t >= s - 15 || (r.main === 'aller' && S.driverDone > 0)) return 'cur';
      return 'next';
    };
    const TOWNS_NL = { 'Liège': 'Luik', 'Huy': 'Hoei', 'Waremme': 'Borgworm' };
    const town = (x) => (S.lang === 'nl' && TOWNS_NL[x]) || x;
    const rides = D.driverRides.filter((r) => r.day >= today);
    const left = rides.filter((r) => state(r) !== 'done').length;
    let html = '<div><div class="ph-hello">' + L('Bonjour ', 'Dag ') + esc(D.ride.driver) + '</div><div class="ph-title">' + L('Mes trajets', 'Mijn ritten') + '</div></div>' +
      '<div class="muted">' + L('Encore ' + left + ' trajets cette semaine.', 'Nog ' + left + ' ritten deze week.') + '</div>';
    let lastDay = -1;
    rides.forEach((r) => {
      if (r.day !== lastDay) { html += '<div class="ph-section">' + esc(dayName(r.day)) + '</div>'; lastDay = r.day; }
      const st = state(r);
      const need = r.needs === 'wheelchair' ? '<div class="ph-row">' + icon('wheelchair') + '<span>' + L('Fauteuil roulant', 'Rolstoel') + '</span></div>'
        : (r.needs === 'help' ? '<div class="ph-row">' + icon('hand') + '<span>' + L('Aide à la montée', 'Hulp bij instappen') + '</span></div>' : '');
      const badge = st === 'done' ? '<span class="ride-badge done">' + icon('check') + L('Terminé', 'Klaar') + '</span>'
        : (st === 'cur' ? '<span class="ride-badge cur">' + L('En cours', 'Bezig') + '</span>' : '');
      const attrs = r.main ? 'data-go="chauffeur/mission"' : 'data-na="1"';
      html += '<button class="ride-item ' + st + '" ' + attrs + '>' +
        '<span class="ride-time">' + r.start + '</span>' +
        '<span class="ride-body"><span class="ph-strong">' + esc(r.passenger) + '</span>' +
        '<span class="ride-route">' + esc(town(r.from)) + ' → ' + esc(town(r.to)) + '</span>' + need + badge + '</span>' +
        icon('chev') + '</button>';
    });
    return phonePage('chauffeur', html, drvTabs('trajets'));
  }

  /* ------------------------------------------------------------------ */
  /* 10. Promoteur : facture du projet                                    */
  /* ------------------------------------------------------------------ */
  function billingTotals() {
    const b = D.billing;
    const rows = b.lines.map((l) => {
      const amount = l.unit ? l.unit * l.visits : l.amount;
      const margin = Math.round(amount * b.margin * 100) / 100;
      return Object.assign({}, l, { amount: amount, margin: margin, total: amount + margin });
    });
    const sum = (k) => Math.round(rows.reduce((a, r) => a + r[k], 0) * 100) / 100;
    const e = b.estimate;
    const estBase = e.participants * e.visitsEach * e.avgCost;
    const estMargin = Math.round(estBase * b.margin * 100) / 100;
    const advance = estBase + estMargin + b.adminFee;
    const project = Math.round((sum('total') + b.adminFee) * 100) / 100;
    return {
      rows: rows, visits: rows.reduce((a, r) => a + r.visits, 0),
      amount: sum('amount'), margin: sum('margin'), total: sum('total'),
      project: project, estBase: estBase, estMargin: estMargin, advance: advance,
      rest: Math.round((advance - project) * 100) / 100
    };
  }
  function receiptHTML(a) {
    if (a.kind === 'ticket') return ticketHTML(a);
    return '<div class="ticket" aria-label="' + esc(a.title) + '"><div class="t-title">' + esc(a.title) + '</div>' +
      '<div class="t-row"><span>N°</span><span>' + esc(a.ref) + '</span></div>' +
      '<div class="t-row"><span>Réf. client</span><span>' + esc(a.id) + '</span></div>' +
      '<div class="t-row"><strong>' + esc(a.what) + '</strong></div>' +
      '<div class="t-row"><span>Date</span><span>' + esc(a.date) + '</span></div>' +
      '<div class="t-row t-price"><span>Montant</span><span>' + eur(a.price) + '</span></div></div>';
  }
  function renderSponsor() {
    const b = D.billing; const x = billingTotals();
    const pctM = Math.round(b.margin * 100);
    const used = Math.round(x.project / x.advance * 100);
    const rows = x.rows.map((r) => '<tr><td><strong>' + r.id + '</strong></td><td>' + esc(r.mode) + '</td><td class="muted">' + esc(r.basis) + '</td>' +
      '<td class="num">' + (r.visits || '–') + '</td><td class="num">' + eur(r.amount) + '</td><td class="num">' + eur(r.margin) + '</td><td class="num"><strong>' + eur(r.total) + '</strong></td></tr>').join('');
    const foot = (label, val, cls) => '<tr class="' + (cls || '') + '"><td colspan="6">' + label + '</td><td class="num">' + val + '</td></tr>';
    const invoice = '<section class="card" style="margin-bottom:24px"><div class="card-head"><h2>' + icon('users') + 'Détail par participant</h2>' +
      '<span class="muted" style="font-size:14px">Facture finale à la clôture de l\'étude</span></div>' +
      '<table class="tbl invoice"><thead><tr><th>N° participant</th><th>Poste</th><th>Base de calcul</th><th class="num">Visites</th><th class="num">Montant</th><th class="num">Marge ' + pctM + ' %</th><th class="num">Total</th></tr></thead>' +
      '<tbody>' + rows + '</tbody><tfoot>' +
      '<tr><td colspan="3">Sous-total des frais</td><td class="num">' + x.visits + '</td><td class="num">' + eur(x.amount) + '</td><td class="num">' + eur(x.margin) + '</td><td class="num">' + eur(x.total) + '</td></tr>' +
      foot('Frais administratifs et logistiques (forfait projet)', eur(b.adminFee), 'sub') +
      foot('Total du projet au ' + b.asOf, eur(x.project), 'grand') +
      foot('Avance versée le ' + b.estimate.paidOn, '−' + eur(x.advance), 'sub') +
      foot('Reste sur l\'avance', eur(x.rest), 'grand') +
      '</tfoot></table></section>';

    const e = b.estimate;
    const estimate = '<section class="card"><div class="card-head"><h2>' + icon('bank') + 'Avance : estimation de départ</h2>' + chip('ok', 'Payée') + '</div><div class="card-pad">' +
      '<table class="tbl est"><tbody>' +
      '<tr><td>' + e.participants + ' participants × ' + e.visitsEach + ' visites prévues × ' + eur(e.avgCost) + ' en moyenne</td><td class="num">' + eur(x.estBase) + '</td></tr>' +
      '<tr><td>Marge ' + pctM + ' %</td><td class="num">' + eur(x.estMargin) + '</td></tr>' +
      '<tr><td>Frais administratifs et logistiques</td><td class="num">' + eur(b.adminFee) + '</td></tr>' +
      '</tbody><tfoot><tr><td>Avance demandée au démarrage</td><td class="num">' + eur(x.advance) + '</td></tr></tfoot></table>' +
      '<p class="muted" style="font-size:14px;margin:14px 0 0">Payée le ' + e.paidOn + '. Elle est déduite de la facture finale : la différence est facturée ou remboursée à la clôture.</p></div></section>';

    const tiers = b.carTiers.map((t) => '<div class="check-row">' + icon('car') + '<span>Voiture personnelle, ' + t.from + ' à ' + t.to + ' km aller-retour : <strong>' + eur(t.amount) + '</strong> par visite</span></div>').join('');
    const scale = '<section class="card"><div class="card-head"><h2>' + icon('file') + 'Barème appliqué</h2></div><div class="card-pad">' + tiers +
      '<div class="check-row">' + icon('train') + '<span>Train, véhicule adapté, taxi, repas, accompagnant : coût réel</span></div>' +
      '<div class="check-row">' + icon('chart') + '<span>Marge de ' + pctM + ' % ajoutée à chaque poste</span></div>' +
      '<div class="check-row">' + icon('bank') + '<span>Frais administratifs et logistiques : ' + eur(b.adminFee) + ' pour le projet</span></div></div></section>';

    const sel = Math.min(S.annex, b.annexes.length - 1);
    let last = '';
    const list = b.annexes.map((a, i) => {
      const head = a.id !== last ? '<div class="section-label" style="margin-top:' + (last ? '14px' : '0') + '">' + a.id + '</div>' : '';
      last = a.id;
      return head + '<button class="annex-row' + (i === sel ? ' active' : '') + '" data-action="annex" data-i="' + i + '">' + icon(a.kind === 'ticket' ? 'train' : 'file') +
        '<span class="a-txt"><strong>' + esc(a.title) + '</strong><span>' + esc(a.date) + '</span></span><span class="num">' + eur(a.price) + '</span></button>';
    }).join('');
    const annexes = '<section class="card" style="margin-top:24px"><div class="card-head"><h2>' + icon('receipt') + 'Annexes : justificatifs</h2>' +
      '<span class="muted" style="font-size:14px">Les forfaits voiture et repas n\'ont pas de justificatif</span></div>' +
      '<div class="annex-grid"><div class="annex-list">' + list + '</div><div class="annex-view">' + receiptHTML(b.annexes[sel]) +
      '<div class="doc-caption">Annexe ' + (sel + 1) + ' sur ' + b.annexes.length + ' · ' + b.annexes[sel].id + '</div></div></div></section>';

    return topbar('promoteur') + '<main class="main" style="max-width:1320px;margin:0 auto">' +
      '<div class="page-head"><div><h1>Facture du projet</h1><div class="sub">' + esc(D.study) + ' · ' + esc(D.sponsorLabel) + ' · situation au ' + b.asOf + '</div></div>' +
      '<div style="display:flex;gap:8px;align-items:center"><button class="btn" data-na="1">' + icon('file') + 'Exporter la facture</button></div></div>' +
      '<div class="kpis">' + kpi('bank', 'Avance versée', eur(x.advance), 'Le ' + e.paidOn + ', au démarrage') + kpi('file', 'Total du projet à ce jour', eur(x.project), 'Frais, marge et frais administratifs') +
      kpi('chart', 'Reste sur l\'avance', eur(x.rest), used + ' % de l\'avance utilisée') + kpi('calendar', 'Visites réalisées', x.visits, e.participants + ' participants') + '</div>' +
      invoice + '<div class="grid-2e">' + estimate + scale + '</div>' + annexes + '</main>';
  }

  /* ------------------------------------------------------------------ */
  /* Rendu principal                                                      */
  /* ------------------------------------------------------------------ */
  function screenHTML() {
    switch (S.route) {
      case 'centre/tableau': return renderDashboard();
      case 'centre/planning': return renderPlanning('visites');
      case 'centre/participants': return renderParticipants();
      case 'centre/fiche': return renderFiche(S.param || 'P-014-003');
      case 'centre/frais': return renderFrais();
      case 'participant/accueil': return renderPartHome();
      case 'participant/trajet': return renderPartTrajet();
      case 'participant/frais': return renderPartFrais();
      case 'participant/remboursements': return renderPartRemb();
      case 'participant/messages': return renderMessages();
      case 'chauffeur/mission': return renderDriver();
      case 'chauffeur/trajets': return renderDriverRides();
      case 'promoteur/suivi': return renderSponsor();
      default: S.route = 'accueil'; return renderHome();
    }
  }
  function draw() {
    const space = S.route === 'accueil' ? null : S.route.split('/')[0];
    document.body.className = (space ? 'space-' + space : '') + (space === 'participant' || space === 'chauffeur' ? ' is-phone-page' : '');
    $app.innerHTML = screenHTML();
    drawBar();
    if (!CHECKING) window.scrollTo(0, 0);
  }
  function drawBar() {
    if (S.demo === null) { $bar.hidden = true; document.body.style.setProperty('--demo-h', '0px'); return; }
    const st = D.demo[S.demo];
    $bar.hidden = false;
    $bar.innerHTML = '<span class="d-step">Étape ' + (S.demo + 1) + ' / ' + D.demo.length + '</span>' +
      '<span class="d-dots" aria-hidden="true">' + D.demo.map((x, i) => '<i class="' + (i === S.demo ? 'on' : '') + '"></i>').join('') + '</span>' +
      '<span class="d-time">' + icon('clock') + esc(st.label) + '</span>' +
      '<span class="d-text">' + esc(st.text) + '</span>' +
      '<span class="d-nav"><button data-action="demo-prev"' + (S.demo === 0 ? ' disabled' : '') + '>' + icon('left') + 'Précédent</button>' +
      '<button class="d-next" data-action="demo-next"' + (S.demo === D.demo.length - 1 ? ' disabled' : '') + '>Suivant' + icon('right') + '</button>' +
      '<button class="d-close" data-action="demo-close" aria-label="Fermer la démonstration" title="Fermer la démonstration">' + icon('x') + '</button></span>';
    document.body.style.setProperty('--demo-h', $bar.offsetHeight + 'px');
  }

  /* ------------------------------------------------------------------ */
  /* Interactions                                                         */
  /* ------------------------------------------------------------------ */
  function handleAction(a, el) {
    switch (a) {
      case 'demo-start': demoGo(0); return;
      case 'demo-next': demoGo(S.demo + 1); return;
      case 'demo-prev': demoGo(S.demo - 1); return;
      case 'demo-close': closeDemo(); return;
      case 'nadia-ok': S.nadia = 'approuve'; toast('Taxi approuvé. La demande de réservation part chez le transporteur.'); break;
      case 'nadia-no': S.nadia = 'refuse'; toast('Taxi refusé. Nadia Costa sera prévenue par SMS.'); break;
      case 'mob': {
        const k = el.dataset.k; let v = el.dataset.v;
        if (v === 'true') v = true; else if (v === 'false') v = false;
        S.mob[k] = v; break;
      }
      case 'save-mob': toast('Besoins de mobilité enregistrés (simulation).'); return;
      case 'frais-sel': S.fraisSel = el.dataset.id; S.refusing = false; break;
      case 'valider':
        if (S.fraisSel === 'P-014-003') S.claim = 'valide'; else S.luc = 'valide';
        toast('Demande validée. Virement dans les 48 heures.'); break;
      case 'refuser': S.refusing = true; break;
      case 'refuse-cancel': S.refusing = false; break;
      case 'refuse-confirm':
        if (S.fraisSel === 'P-014-003') S.claim = 'refuse'; else S.luc = 'refuse';
        S.refusing = false; toast('Demande refusée. La personne est prévenue.'); break;
      case 'bigtext': S.bigText = !S.bigText; break;
      case 'lang': S.lang = el.dataset.lang; break;
      case 'annex': S.annex = +el.dataset.i; break;
      case 'call':
        S.calling = el.dataset.who === 'passenger' ? { name: MON.first + ' ' + MON.last, num: MON.phone } : { name: PRODUCT_NAME, num: D.service.phone };
        break;
      case 'hangup': S.calling = null; break;
      case 'photo': S.photo = true; break;
      case 'retake': S.photo = false; break;
      case 'add-next': S.addStep++; break;
      case 'add-start': S.addStep = 1; S.photo = false; S.signed = null; go('participant/frais'); return;
      case 'sign': S.signed = el.dataset.how; S.addStep = 4; S.claim = 'envoye'; break;
      case 'drv-step': S.driverDone = Math.min(3, S.driverDone + 1); break;
    }
    const sc = document.querySelector('.ph-content');
    const keep = sc ? sc.scrollTop : 0;
    const keepWin = window.scrollY;
    draw();
    const sc2 = document.querySelector('.ph-content');
    if (sc2 && a !== 'add-next' && a !== 'sign') sc2.scrollTop = keep;
    if (!CHECKING) window.scrollTo(0, keepWin);
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action],[data-go],[data-na]');
    if (!el) return;
    if (el.dataset.na) { toast(NA); return; }
    if (el.dataset.go) {
      if (el.dataset.go === 'participant/frais' && S.route !== 'participant/frais') { S.addStep = 1; S.photo = false; S.signed = null; }
      go(el.dataset.go); return;
    }
    handleAction(el.dataset.action, el);
  });
  document.addEventListener('keydown', (e) => {
    if (S.demo === null || CHECKING) return;
    if (e.key === 'ArrowRight') demoGo(S.demo + 1);
    else if (e.key === 'ArrowLeft') demoGo(S.demo - 1);
    else if (e.key === 'Escape') closeDemo();
  });
  window.addEventListener('hashchange', onHash);
  window.addEventListener('resize', () => { if (S.demo !== null) document.body.style.setProperty('--demo-h', $bar.offsetHeight + 'px'); });

  /* ------------------------------------------------------------------ */
  /* Vérification automatique : ouvrir index.html#/check                  */
  /* ------------------------------------------------------------------ */
  function runCheck() {
    CHECKING = true;
    const errors = [];
    window.addEventListener('error', (ev) => errors.push(String(ev.message)));
    const issues = [];
    let screens = 0;
    const names = ['Luc', 'Renard', 'Sofia', 'Haddad', 'Monique', 'Lambert', 'Willy', 'Peeters', 'Nadia', 'Costa', 'Claire', 'Alban', 'Rue ', 'IBAN', 'BE••'];
    const towns = ['Huy', 'Verviers', 'Namur', 'Tongeren', 'Aywaille', 'Waremme'];
    // Mots interdits, en français et en néerlandais
    const driverBan = [/[ée]tude|studie/i, /P-014/, /€/, /frais|kosten/i, /rembours|terugbet/i, /clini|klini/i, /recherche|onderzoek/i, /visite|bezoek/i, /traitement|behandel/i, /diagnos/i, /m[ée]dic|medisch/i, /Claire/, /\bV4\b/];
    const globalBan = [/naissance|geboorte/i, /registre national|rijksregister/i, /r[ée]compense|beloning/i, /\bgain\b/i, /bonus/i, /\bprime\b|premie/i, /ambulance/i, /sir[èe]ne/i, /undefined/, /NaN/, /\[object/];
    const reminderBan = [/[ée]tude|studie/i, /essai|proef/i, /clini|klini/i, /traitement|behandel/i, /maladie|ziekte/i, /m[ée]dic|medisch/i];
    // Mots qui trahissent l'autre langue dans les applications téléphone
    const notFr = /\b(uw|rit|het|een|terugbetaling\w*|bellen)\b/i;
    const notNl = /\b(votre|vous|trajet|frais|appeler|le|la)\b/i;

    [D.reminder, D.claim.transferRef].forEach((o) => ['fr', 'nl'].forEach((l) => reminderBan.forEach((re) => { if (re.test(o[l])) issues.push(['Rappels/virement', 'mot interdit ' + re + ' dans « ' + o[l] + ' »']); })));

    function inspect(label) {
      screens++;
      const space = S.route.split('/')[0];
      const txt = $app.innerText;
      if (!$app.querySelector('.maquette-tag')) issues.push([label, 'étiquette « Maquette » absente']);
      if ($app.querySelector('.phone .maquette-tag')) issues.push([label, 'étiquette « Maquette » dans le téléphone']);
      globalBan.forEach((re) => { if (re.test(txt)) issues.push([label, 'texte interdit ' + re]); });
      if (space === 'promoteur') {
        names.forEach((w) => { if (txt.includes(w)) issues.push([label, 'le promoteur voit « ' + w + ' »']); });
        // Les gares sur les billets en annexe sont admises, pas les communes ailleurs
        const c = $app.cloneNode(true); c.querySelectorAll('.ticket').forEach((n) => n.remove());
        towns.forEach((w) => { if (c.textContent.includes(w)) issues.push([label, 'le promoteur voit la commune « ' + w + ' »']); });
      }
      const ph = $app.querySelector('.phone');
      if (ph) {
        const clone = ph.cloneNode(true); clone.querySelectorAll('.ticket').forEach((x) => x.remove());
        const phoneTxt = ph.innerText;
        const langTxt = clone.textContent;
        if (space === 'chauffeur') driverBan.forEach((re) => { if (re.test(phoneTxt)) issues.push([label, 'le chauffeur voit ' + re]); });
        const bad = (S.lang === 'nl' ? notNl : notFr).exec(langTxt);
        if (bad) issues.push([label, 'mot dans la mauvaise langue (' + S.lang + ') : « ' + bad[0] + ' »']);
      }
      if (document.documentElement.scrollWidth > window.innerWidth + 1) issues.push([label, 'débordement horizontal de la page (' + document.documentElement.scrollWidth + ' > ' + window.innerWidth + ')']);
      $app.querySelectorAll('*').forEach((el) => {
        const cs = getComputedStyle(el);
        if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0 && (cs.overflowX === 'hidden' || cs.overflowX === 'auto' || cs.overflowX === 'clip' || cs.overflowX === 'scroll')) {
          issues.push([label, 'texte coupé/débordant dans <' + el.tagName.toLowerCase() + ' class="' + el.className + '"> (' + el.scrollWidth + ' > ' + el.clientWidth + ')']);
        }
      });
      $app.querySelectorAll('.chip, .btn, .ph-btn, .opt, .visit, .tbl, .r-amount').forEach((el) => {
        const box = el.parentElement.closest('.card, .day, .req, .ph-card, .phone-screen, .visit, .todo, .main');
        if (!box) return;
        const a = el.getBoundingClientRect(), b = box.getBoundingClientRect();
        if (a.width && (a.right > b.right + 1 || a.left < b.left - 1)) issues.push([label, 'dépasse son cadre : ' + el.tagName.toLowerCase() + '.' + el.className + ' « ' + el.textContent.trim().slice(0, 30) + ' »']);
      });
      // Débordement d'un enfant hors de son parent dans le téléphone
      const scr = $app.querySelector('.ph-content');
      if (scr) {
        const box = scr.getBoundingClientRect();
        scr.querySelectorAll('*').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (!el.closest('svg') && r.width && (r.right > box.right + 1 || r.left < box.left - 1)) issues.push([label, 'élément hors écran du téléphone : ' + el.tagName.toLowerCase() + '.' + el.className]);
          if (el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) {
            const fs = parseFloat(getComputedStyle(el).fontSize);
            if (fs < 18 && !el.closest('.ticket') && !el.closest('svg')) issues.push([label, 'texte < 18 px (' + fs + ' px) : « ' + el.textContent.trim().slice(0, 40) + ' »']);
          }
        });
      }
    }

    const routes = ['accueil', 'centre/tableau', 'centre/planning', 'centre/participants']
      .concat(D.participants.map((p) => 'centre/fiche/' + p.id))
      .concat(['centre/frais', 'participant/accueil', 'participant/trajet', 'participant/frais', 'participant/remboursements', 'participant/messages', 'chauffeur/mission', 'chauffeur/trajets', 'promoteur/suivi']);
    const scenarios = [];
    routes.forEach((r) => scenarios.push({ label: r, setup: () => { S.demo = null; resetInteractive(); S.lang = 'fr'; S.bigText = false; setRoute(r); } }));
    routes.filter((r) => r.startsWith('participant')).forEach((r) => scenarios.push({ label: r + ' (texte agrandi)', setup: () => { S.demo = null; resetInteractive(); S.lang = 'fr'; S.bigText = true; setRoute(r); } }));
    routes.filter((r) => r.startsWith('participant') || r.startsWith('chauffeur')).forEach((r) => {
      scenarios.push({ label: r + ' (NL)', setup: () => { S.demo = null; resetInteractive(); S.lang = 'nl'; S.bigText = false; setRoute(r); } });
      scenarios.push({ label: r + ' (NL, texte agrandi)', setup: () => { S.demo = null; resetInteractive(); S.lang = 'nl'; S.bigText = true; setRoute(r); } });
    });
    D.demo.forEach((st, i) => scenarios.push({ label: 'Démo ' + (i + 1), setup: () => { S.lang = 'fr'; S.bigText = false; startStep(i); setRoute(st.route); } }));

    const run = (label, fn) => { try { fn(); } catch (e) { errors.push(label + ' : ' + e.message); } };
    scenarios.forEach((sc) => {
      run(sc.label, () => { sc.setup(); draw(); inspect(sc.label); });
      // Cliquer chaque bouton d'action (et enchaîner jusqu'à 4 clics successifs)
      let n = 0;
      run(sc.label, () => { sc.setup(); draw(); n = $app.querySelectorAll('[data-action]').length; });
      for (let i = 0; i < n; i++) {
        run(sc.label + ' click ' + i, () => {
          sc.setup(); draw();
          const b = $app.querySelectorAll('[data-action]')[i];
          const name = b.dataset.action;
          b.click();
          inspect(sc.label + ' → ' + name);
          for (let k = 0; k < 3; k++) {
            const nxt = $app.querySelector('[data-action="add-next"],[data-action="photo"],[data-action="sign"],[data-action="drv-step"],[data-action="valider"]');
            if (!nxt) break;
            nxt.click(); inspect(sc.label + ' → ' + name + ' → ' + nxt.dataset.action);
          }
        });
      }
    });

    // Cohérence des montants
    const bx = billingTotals(), bl = D.billing;
    const near = (v, w) => Math.abs(v - w) < 0.001;
    const annexSum = (id, kind) => bl.annexes.filter((a) => a.id === id && a.kind === kind).reduce((s2, a) => s2 + a.price, 0);
    const checks = [
      ['Frais : 300 + 39,20 + 320 + 42,40 + 315 + 100 = 1 116,60 €', near(bx.amount, 1116.6)],
      ['Marge 15 % = 167,49 €', near(bx.margin, 167.49)],
      ['Total du projet = 1 284,09 + 1 000,00 = 2 284,09 €', near(bx.project, 2284.09)],
      ['Avance = 5 × 8 × 130 + 15 % + 1 000 = 6 980,00 €', near(bx.advance, 6980)],
      ['Reste sur l\'avance = 4 695,91 €', near(bx.rest, 4695.91)],
      ['Visites facturées = 11', bx.visits === 11],
      ['Annexes = lignes (train P-014-002, transporteur P-014-003, taxi P-014-004)', near(annexSum('P-014-002', 'ticket'), 39.2) && near(annexSum('P-014-003', 'invoice'), 320) && near(annexSum('P-014-004', 'invoice'), 315)],
      ['Forfait voiture de Luc = tranche 0–100 km = 100,00 €', D.lucClaim.total === bl.carTiers[0].amount],
      ['Demande de Monique = 12,40 + 15,00 = 27,40 €', Math.abs(D.claim.lines.reduce((a, l) => a + l.amount, 0) - D.claim.total) < 0.001 && D.claim.total === 27.40],
      ['Format monétaire 2 000,00 €', eur(2000) === '2\u00A0000,00\u00A0€']
    ];

    S.demo = null; CHECKING = false;
    document.body.className = '';
    $bar.hidden = true;
    $app.innerHTML = '<div class="report"><h1>Vérification de la maquette</h1>' +
      '<p>Fenêtre : ' + window.innerWidth + ' × ' + window.innerHeight + ' · écrans/états inspectés : ' + screens + '</p>' +
      '<p class="' + (errors.length ? 'bad' : 'good') + '">Erreurs JavaScript : ' + errors.length + '</p>' + errors.map((e) => '<div class="bad">' + esc(e) + '</div>').join('') +
      '<p class="' + (issues.length ? 'bad' : 'good') + '">Problèmes détectés : ' + issues.length + '</p>' +
      (issues.length ? '<table><tr><th>Écran</th><th>Problème</th></tr>' + issues.slice(0, 80).map((x) => '<tr><td>' + esc(x[0]) + '</td><td>' + esc(x[1]) + '</td></tr>').join('') + '</table>' : '') +
      '<table><tr><th>Contrôle des montants</th><th>Résultat</th></tr>' + checks.map((c) => '<tr><td>' + esc(c[0]) + '</td><td class="' + (c[1] ? 'good">OK' : 'bad">ÉCHEC') + '</td></tr>').join('') + '</table></div>';
    document.title = 'CHECK ' + (errors.length + issues.length + checks.filter((c) => !c[1]).length);
  }

  onHash();
})();
