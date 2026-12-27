/* =====================================================================
   Maquette – données fictives
   Toutes les données affichées dans la maquette se trouvent dans ce fichier.
   Le nom du produit est défini une seule fois ci-dessous.
   Les textes vus dans les applications téléphone existent en français (fr)
   et en néerlandais (nl).
   ===================================================================== */

const PRODUCT_NAME = "2DHM Mobility";

const DATA = {
  study: "Étude 014",
  centre: {
    name: "Centre de recherche clinique – Liège (exemple)",
    phone: "04 000 12 34",
    // Adresse neutre : c'est celle que voit le chauffeur.
    dropAddress: "Rue de l'Exemple 1, 4000 Liège",
    dropDetail: { fr: "Entrée B, dépose-minute", nl: "Ingang B, kiss & ride" }
  },
  service: { phone: "04 000 56 78" },
  nurse: { name: "Sarah Dumont", role: "Infirmière de recherche" },
  sponsorLabel: "Promoteur de l'étude",
  consentLabel: "Consentement éclairé signé, transmission au transporteur incluse",

  /* Semaine affichée dans le planning. Index 0 = lundi 15/02/2027. */
  days: [
    { label: "Lundi",    short: "Lun.", nl: "ma", date: "15/02/2027", dm: "15/02" },
    { label: "Mardi",    short: "Mar.", nl: "di", date: "16/02/2027", dm: "16/02" },
    { label: "Mercredi", short: "Mer.", nl: "wo", date: "17/02/2027", dm: "17/02" },
    { label: "Jeudi",    short: "Jeu.", nl: "do", date: "18/02/2027", dm: "18/02" },
    { label: "Vendredi", short: "Ven.", nl: "vr", date: "19/02/2027", dm: "19/02" }
  ],
  /* Jours hors de la semaine affichée (index relatif au lundi 15/02). */
  extraDays: {
    "-4": { label: "Jeudi", short: "Jeu.", nl: "do", date: "11/02/2027", dm: "11/02" },
    "-2": { label: "Samedi", short: "Sam.", nl: "za", date: "13/02/2027", dm: "13/02" }
  },

  participants: [
    {
      id: "P-014-001", first: "Luc", last: "Renard",
      address: "Rue de la Station 21, 4800 Verviers", city: "Verviers", phone: "087 00 21 43",
      language: "Français", contact: "app",
      transport: { kind: "car", label: "Voiture personnelle", detail: "62 km aller-retour · forfait 100,00 € (stationnement compris)" },
      visit: { num: "V3", day: 0, time: "09:30", end: "11:30" },
      next: [{ num: "V4", date: "15/03/2027", time: "09:30" }],
      companion: null,
      mobility: { walking: "autonome", wheelchair: "non", help: false, reminders: false },
      consent: "05/01/2027", iban: "4417"
    },
    {
      id: "P-014-002", first: "Sofia", last: "Haddad",
      address: "Rue des Brasseurs 5, 5000 Namur", city: "Namur", phone: "0470 00 33 18",
      language: "Français", contact: "sms",
      transport: { kind: "train", label: "Train", detail: "Coût réel, sur justificatif" },
      visit: { num: "V2", day: 1, time: "09:00", end: "11:00" },
      next: [{ num: "V3", date: "16/03/2027", time: "09:00" }],
      companion: null,
      mobility: { walking: "autonome", wheelchair: "non", help: false, reminders: false },
      consent: "07/01/2027", iban: "0932"
    },
    {
      id: "P-014-003", first: "Monique", last: "Lambert",
      address: "Rue des Tilleuls 8, 4500 Huy", city: "Huy", phone: "085 00 12 34",
      language: "Français", contact: "call",
      transport: { kind: "wheelchair", label: "Véhicule adapté au fauteuil", detail: "Prépayé · aucune avance" },
      visit: { num: "V4", day: 1, time: "10:30", end: "15:30" },
      next: [
        { num: "V4", date: "16/02/2027", time: "10:30 – 15:30" },
        { num: "V5", date: "16/03/2027", time: "10:30" }
      ],
      companion: {
        name: "Claire Lambert", relation: "Fille", phone: "0470 00 56 78",
        note: "Rejoint sa mère au centre en train (Waremme → Liège)."
      },
      mobility: { walking: "aide", wheelchair: "oui", help: true, reminders: true },
      consent: "12/01/2027", iban: "4521"
    },
    {
      id: "P-014-004", first: "Willy", last: "Peeters",
      address: "Maastrichterstraat 40, 3700 Tongeren", city: "Tongeren", phone: "012 00 45 90",
      language: "Néerlandais", contact: "call",
      transport: { kind: "taxi", label: "Taxi avec assistance", detail: "Prépayé · accord en place" },
      visit: { num: "V3", day: 1, time: "14:00", end: "16:00" },
      next: [{ num: "V4", date: "16/03/2027", time: "14:00" }],
      companion: null,
      mobility: { walking: "aide", wheelchair: "non", help: true, reminders: true },
      consent: "08/01/2027", iban: "7730"
    },
    {
      id: "P-014-005", first: "Nadia", last: "Costa",
      address: "Rue du Pont 3, 4920 Aywaille", city: "Aywaille", phone: "0470 00 81 26",
      language: "Français", contact: "sms",
      transport: { kind: "car", label: "Voiture personnelle (habituellement)", detail: "44 km aller-retour · forfait 100,00 € (stationnement compris)" },
      visit: { num: "V2", day: 3, time: "11:00", end: "13:00" },
      next: [
        { num: "V2", date: "18/02/2027", time: "11:00" },
        { num: "V3", date: "18/03/2027", time: "11:00" }
      ],
      companion: null,
      mobility: { walking: "autonome", wheelchair: "non", help: false, reminders: false },
      consent: "14/01/2027", iban: "2264",
      taxiRequest: "Taxi demandé pour cette visite : pas de transport en commun disponible à l'horaire de la visite."
    }
  ],

  /* Le trajet de Monique (personnage principal). */
  ride: {
    driver: "Alban",
    vehicle: { fr: "Ludospace blanc adapté au fauteuil", nl: "Witte rolstoelwagen" },
    plate: "1-ABC-123",
    pickup: "09:15",
    arrival: "10:10",
    returnTime: "15:45",
    returnArrival: "16:40",
    instructions: {
      fr: [
        "Véhicule avec rampe : la passagère reste dans son fauteuil.",
        "Prévoir une aide à la montée.",
        "Sonner à la porte verte, au rez-de-chaussée.",
        "Préfère un appel à un SMS."
      ],
      nl: [
        "Voertuig met oprijplaat: de passagier blijft in haar rolstoel.",
        "Help haar bij het instappen.",
        "Aanbellen aan de groene deur, gelijkvloers.",
        "Liever een telefoontje dan een sms."
      ]
    }
  },
  willyRide: { pickup: "13:00", arrival: "13:40" },

  /* Planning d'Alban (application chauffeur, onglet « Mes trajets »).
     Uniquement ce qui sert au trajet : heure, passager, adresses, besoin pratique.
     main: true = la course de Monique, détaillée dans « Ma course ». */
  driverRides: [
    { day: 1, start: "07:40", end: "08:20", passenger: "Paul Henrard", from: "Seraing", to: "Liège", needs: null },
    { day: 1, start: "09:15", end: "10:10", passenger: "Monique Lambert", from: "Huy", to: "Liège", needs: "wheelchair", main: "aller" },
    { day: 1, start: "15:45", end: "16:40", passenger: "Monique Lambert", from: "Liège", to: "Huy", needs: "wheelchair", main: "retour" },
    { day: 2, start: "08:30", end: "09:15", passenger: "Josiane Dethier", from: "Waremme", to: "Liège", needs: "wheelchair" },
    { day: 2, start: "12:15", end: "13:00", passenger: "Josiane Dethier", from: "Liège", to: "Waremme", needs: "wheelchair" },
    { day: 3, start: "10:00", end: "10:35", passenger: "André Lemaire", from: "Esneux", to: "Liège", needs: "help" },
    { day: 4, start: "09:00", end: "09:50", passenger: "Paul Henrard", from: "Seraing", to: "Liège", needs: null }
  ],

  /* Rappel par SMS, un seul, 3 jours avant le trajet (samedi 13/02 à 18:00).
     Jamais de mention de l'étude, d'une maladie ou d'un traitement. */
  reminder: {
    day: -2, time: "18:00",
    fr: "Bonjour Madame Lambert, petit rappel : Alban passe vous prendre mardi 16/02 à 09:15 devant chez vous. Bonne soirée.",
    nl: "Dag mevrouw Lambert, even een herinnering: Alban haalt u op dinsdag 16/02 om 09:15 op aan uw deur. Nog een fijne avond."
  },

  /* Demande de remboursement de Monique (16/02/2027). */
  claim: {
    receivedDate: "16/02/2027", receivedTime: "15:38",
    validatedDate: "16/02/2027", validatedTime: "16:30",
    paidDate: "18/02/2027", paidTime: "10:00",
    received: "16/02/2027 à 15:38",
    validated: "16/02/2027 à 16:30",
    paid: "18/02/2027 à 10:00",
    lines: [
      { label: "Billet de train de Claire (accompagnante)", sub: "Waremme → Liège-Guillemins, aller-retour, 2e classe", amount: 12.40 },
      { label: "Indemnité repas", sub: "Visite de plus de 4 heures (10:30 – 15:30)", amount: 15.00 }
    ],
    total: 27.40,
    ticket: { title: "Billet de train", route: "Waremme → Liège-Guillemins", type: "Aller-retour · 2e classe", date: "16/02/2027", price: 12.40 },
    transferRef: {
      fr: "2DHM Mobility – remboursement de frais du 16/02/2027",
      nl: "2DHM Mobility – terugbetaling kosten van 16/02/2027"
    },
    rules: [
      "Accompagnant : billet de train en 2e classe remboursé au coût réel, sur justificatif.",
      "Repas : indemnité forfaitaire de 15,00 € pour une visite de plus de 4 heures."
    ]
  },

  /* Demande de Luc (forfait). */
  lucClaim: {
    received: "15/02/2027 à 12:10",
    lines: [
      { label: "Forfait voiture personnelle", sub: "Verviers ↔ Liège, 62 km aller-retour", amount: 100.00 }
    ],
    total: 100.00,
    rules: [
      "Forfait voiture personnelle de 100,00 € par visite, de 0 à 100 km aller-retour (ici 62 km).",
      "Le forfait comprend le stationnement : aucun ticket de parking ne s'y ajoute."
    ]
  },

  /* Historique de Monique. */
  pastClaims: [
    { visitDate: "19/01/2027", label: { fr: "Repas (visite de plus de 4 heures)", nl: "Maaltijd (bezoek van meer dan 4 uur)" }, amount: 15.00, paid: "21/01/2027" }
  ],

  /* Vue promoteur : facture du projet (1 facture = 1 projet = 1 essai).
     Le promoteur ne voit que des numéros de participant, jamais d'identité. */
  billing: {
    asOf: "18/02/2027",
    margin: 0.15,           // marge 2DHM Mobility, ajoutée à tous les postes
    adminFee: 1000.00,      // frais administratifs et logistiques, montant global du projet
    carTiers: [             // forfait voiture personnelle, distance aller-retour
      { from: 0, to: 100, amount: 100.00 },
      { from: 101, to: 200, amount: 200.00 },
      { from: 201, to: 300, amount: 300.00 }
    ],
    /* Avance payée au démarrage, estimée sur la durée du projet,
       puis déduite de la facture finale. */
    estimate: { participants: 5, visitsEach: 8, avgCost: 130.00, paidOn: "08/01/2027" },
    lines: [
      { id: "P-014-001", mode: "Voiture personnelle", basis: "Forfait 0–100 km (62 km aller-retour)", unit: 100.00, visits: 3 },
      { id: "P-014-002", mode: "Train", basis: "Coût réel des billets", amount: 39.20, visits: 2 },
      { id: "P-014-003", mode: "Véhicule adapté au fauteuil", basis: "Coût du transporteur, 160,00 € par visite", unit: 160.00, visits: 2 },
      { id: "P-014-003", mode: "Frais annexes", basis: "Repas (2) et billet de train de l'accompagnant", amount: 42.40, visits: 0 },
      { id: "P-014-004", mode: "Taxi avec assistance", basis: "Coût du transporteur, 105,00 € par visite", unit: 105.00, visits: 3 },
      { id: "P-014-005", mode: "Voiture personnelle", basis: "Forfait 0–100 km (44 km aller-retour)", unit: 100.00, visits: 1 }
    ],
    /* Justificatifs joints à la facture. Les forfaits (voiture, repas) n'en ont pas. */
    annexes: [
      { id: "P-014-002", kind: "ticket", title: "Billet de train", route: "Namur → Liège-Guillemins", type: "Aller-retour · 2e classe", date: "21/01/2027", price: 19.60 },
      { id: "P-014-002", kind: "ticket", title: "Billet de train", route: "Namur → Liège-Guillemins", type: "Aller-retour · 2e classe", date: "16/02/2027", price: 19.60 },
      { id: "P-014-003", kind: "invoice", title: "Facture transporteur", ref: "TR-2027-0112", what: "Course aller-retour, véhicule adapté", date: "19/01/2027", price: 160.00 },
      { id: "P-014-003", kind: "invoice", title: "Facture transporteur", ref: "TR-2027-0187", what: "Course aller-retour, véhicule adapté", date: "16/02/2027", price: 160.00 },
      { id: "P-014-003", kind: "ticket", title: "Billet de train (accompagnant)", route: "Waremme → Liège-Guillemins", type: "Aller-retour · 2e classe", date: "16/02/2027", price: 12.40 },
      { id: "P-014-004", kind: "invoice", title: "Facture taxi", ref: "TX-2027-0031", what: "Course aller-retour, taxi avec assistance", date: "12/01/2027", price: 105.00 },
      { id: "P-014-004", kind: "invoice", title: "Facture taxi", ref: "TX-2027-0058", what: "Course aller-retour, taxi avec assistance", date: "26/01/2027", price: 105.00 },
      { id: "P-014-004", kind: "invoice", title: "Facture taxi", ref: "TX-2027-0102", what: "Course aller-retour, taxi avec assistance", date: "16/02/2027", price: 105.00 }
    ]
  },

  /* Démonstration guidée. t = minutes depuis lundi 15/02/2027 00:00. */
  demo: [
    { t: -5160, label: "Jeu. 11/02 · 10:00", route: "centre/fiche/P-014-003",
      text: "L'infirmière complète la fiche de Monique : besoins de mobilité, contact préféré, consentement signé." },
    { t: -5155, label: "Jeu. 11/02 · 10:05", route: "centre/planning",
      text: "Dans le planning de la semaine du 15 février, le trajet de Monique est réservé : véhicule adapté, prise en charge mardi à 09:15." },
    { t: -1800, label: "Sam. 13/02 · 18:00", route: "participant/messages",
      text: "Trois jours avant, Monique reçoit un SMS de rappel, sans aucune mention de l'étude." },
    { t: 1995, label: "Mar. 16/02 · 09:15", route: "chauffeur/mission",
      text: "Alban ne voit que ce qui sert au trajet : adresse, horaire, aide à la montée. Rien sur l'étude." },
    { t: 2375, label: "Mar. 16/02 · 15:35", route: "participant/frais",
      text: "Après la visite, Monique photographie le billet de train de sa fille Claire, qui l'a accompagnée." },
    { t: 2430, label: "Mar. 16/02 · 16:30", route: "centre/frais",
      text: "Le centre vérifie le ticket, la visite confirmée et la règle appliquée, puis valide la demande." },
    { t: 4925, label: "Jeu. 18/02 · 10:05", route: "promoteur/suivi",
      text: "Le promoteur voit la facture du projet, détaillée par numéro de participant, avec les justificatifs en annexe. Il ne connaît jamais leur identité." }
  ]
};
