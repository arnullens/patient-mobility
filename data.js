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

  participants: [
    {
      id: "P-014-001", first: "Luc", last: "Renard",
      address: "Rue de la Station 21, 4800 Verviers", city: "Verviers", phone: "087 00 21 43",
      language: "Français", contact: "app",
      transport: { kind: "car", label: "Voiture personnelle", detail: "62 km aller-retour · forfait 40,00 € (stationnement compris)" },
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
      transport: { kind: "car", label: "Voiture personnelle (habituellement)", detail: "44 km aller-retour · forfait 30,00 € (stationnement compris)" },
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

  /* Rappels par SMS : jamais de mention de l'étude, d'une maladie ou d'un traitement. */
  reminders: {
    veille: {
      fr: "Bonjour Madame Lambert, petit rappel : Alban passe vous prendre demain (mardi 16/02) à 09:15 devant chez vous. Bonne soirée.",
      nl: "Dag mevrouw Lambert, even een herinnering: Alban haalt u morgen (dinsdag 16/02) om 09:15 op aan uw deur. Nog een fijne avond."
    },
    quinze: {
      fr: "Bonjour, votre chauffeur Alban arrive dans 15 minutes.",
      nl: "Dag, uw chauffeur Alban is er over 15 minuten."
    }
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
      { label: "Forfait voiture personnelle", sub: "Verviers ↔ Liège, 62 km aller-retour", amount: 40.00 }
    ],
    total: 40.00,
    rules: [
      "Forfait de 40,00 € par visite pour 62 km aller-retour.",
      "Le forfait comprend le stationnement : aucun ticket de parking ne s'y ajoute."
    ]
  },

  /* Historique de Monique. */
  pastClaims: [
    { visitDate: "19/01/2027", label: { fr: "Repas (visite de plus de 4 heures)", nl: "Maaltijd (bezoek van meer dan 4 uur)" }, amount: 15.00, paid: "21/01/2027" }
  ],

  /* Vue promoteur : janvier 2027, hors frais du prestataire. */
  sponsor: {
    month: "Janvier 2027",
    rows: [
      { id: "P-014-001", visits: 2, transport: 0.00,   reimb: 80.00 },
      { id: "P-014-002", visits: 1, transport: 0.00,   reimb: 24.80 },
      { id: "P-014-003", visits: 1, transport: 160.00, reimb: 15.00 },
      { id: "P-014-004", visits: 2, transport: 210.00, reimb: 30.00 },
      { id: "P-014-005", visits: 1, transport: 0.00,   reimb: 45.00 }
    ],
    fund: { initial: 2000.00, balance: 1435.20, date: "31/01/2027", threshold: 50 },
    invoice: { label: "Facture de janvier 2027", status: "En contrôle par la CRO" }
  },

  /* Démonstration guidée. t = minutes depuis lundi 15/02/2027 00:00. */
  demo: [
    { t: 600,  label: "Lun. 15/02 · 10:00", route: "centre/fiche/P-014-003",
      text: "L'infirmière complète la fiche de Monique : besoins de mobilité, contact préféré, consentement signé." },
    { t: 605,  label: "Lun. 15/02 · 10:05", route: "centre/planning",
      text: "Dans le planning de la semaine, le trajet de Monique est confirmé : véhicule adapté, prise en charge à 09:15." },
    { t: 1080, label: "Lun. 15/02 · 18:00", route: "participant/messages",
      text: "La veille, Monique reçoit un SMS de rappel, sans aucune mention de l'étude." },
    { t: 1980, label: "Mar. 16/02 · 09:00", route: "participant/messages",
      text: "Le jour même, un deuxième SMS la prévient que son chauffeur arrive dans 15 minutes." },
    { t: 1995, label: "Mar. 16/02 · 09:15", route: "chauffeur/mission",
      text: "Alban ne voit que ce qui sert au trajet : adresse, horaire, aide à la montée. Rien sur l'étude." },
    { t: 2375, label: "Mar. 16/02 · 15:35", route: "participant/frais",
      text: "Après la visite, Monique photographie le billet de train de sa fille Claire, qui l'a accompagnée." },
    { t: 2430, label: "Mar. 16/02 · 16:30", route: "centre/frais",
      text: "Le centre vérifie le ticket, la visite confirmée et la règle appliquée, puis valide la demande." },
    { t: 4925, label: "Jeu. 18/02 · 10:05", route: "promoteur/suivi",
      text: "Le promoteur suit les coûts de janvier par numéro de participant, sans jamais connaître leur identité." }
  ]
};
