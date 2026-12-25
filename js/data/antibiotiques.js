window.PHARMA_DATA = window.PHARMA_DATA || { flashcards: [], qcms: [], fiches: [] };

window.PHARMA_DATA.fiches.push(
  {
    id: "atb_f_paroi",
    chapter: "antibiotiques",
    classe: "Cible PAROI bactérienne : Bêta-lactamines & Glycopeptides",
    badge: "Bactéricides · Temps-dépendants",
    summary: "Bloquent la synthèse du peptidoglycane de la paroi → lyse bactérienne. Bêta-lactamines = 1ère ligne large (attention allergie) ; Glycopeptides = IV hôpital (SARM, marge étroite).",
    drugs: [
      { dci: "Amoxicilline / Amox + Ac. clavulanique", brands: "Clamoxyl® / Augmentin®", note: "Pénicilline A (Ac. clavulanique = inhibiteur de β-lactamase)" },
      { dci: "Pipéracilline + Tazobactam", brands: "Tazocilline® (IV)", note: "Uréidopénicilline — infections hospitalières sévères" },
      { dci: "Ceftriaxone / Céfotaxime / Ceftazidime / Céfazoline", brands: "Rocéphine® / Claforan® / Fortum® / Céfacidal®", note: "Céphalosporines (C3G infections graves/méningites ; C1G prophylaxie)" },
      { dci: "Imipénem / Méropénem / Ertapénem", brands: "Tiénam® / Méronem® / Invanz®", note: "Carbapénèmes — spectre très large (réserve hospitalière)" },
      { dci: "Vancomycine / Téicoplanine", brands: "Vancocine® / Targocid®", note: "Glycopeptides — Gram+ (SARM), IV stricte, marge étroite !" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment ça agit (Paroi & Résistance)",
        content: "• Inhibent la fabrication du peptidoglycane → éclatement (lyse) de la bactérie (bactéricides, temps-dépendants : concentration > CMI le plus longtemps possible).\n• Résistance par β-lactamases → contrée par des inhibiteurs suicides sans activité ATB propre : acide clavulanique, tazobactam, sulbactam.\n• Glycopeptides : non résorbés per os (PO uniquement pour action locale sur Clostridium difficile)."
      },
      {
        icon: "⚠️",
        title: "Effets indésirables & Pièges IDE",
        content: "• Bêta-lactamines : ALLERGIE cutanée / anaphylaxie (10-20 % d'allergie croisée pénicilline ↔ céphalosporines), diarrhées/candidose. Sans risque pendant la grossesse.\n• Glycopeptides (Vancomycine) : NÉPHROTOXICITÉ + OTOTOXICITÉ → dosages plasmatiques réguliers ! Perfusion IV trop rapide → SYNDROME DE L'HOMME ROUGE (histamino-libération, hypotension) ; nécrose si IM.\n• Incompatibilité célèbre : Ceftazidime + Vancomycine précipitent dans une même tubulure !"
      }
    ]
  },
  {
    id: "atb_f_prot",
    chapter: "antibiotiques",
    classe: "Cible RIBOSOME (Synthèse protéique) : Aminosides · Macrolides · Tétracyclines",
    badge: "Ribosome bactérien",
    summary: "Bloquent la fabrication des protéines bactériennes. Aminosides = bactéricides IV puissants mais néphro/ototoxiques ; Macrolides = inhibiteurs CYP3A4 + QT ; Tétracyclines = soleil & < 8 ans.",
    drugs: [
      { dci: "Amikacine / Gentamicine / Tobramycine", brands: "Amiklin® / Gentalline® / Nebcine®", note: "Aminosides — Bactéricides, conc.-dépendants, IV/IM uniquement, ≤ 7 j" },
      { dci: "Érythromycine / Spiramycine / Azithromycine / Clarithromycine", brands: "Ery® / Rovamycine® / Zithromax® / Zeclar®", note: "Macrolides — Bactériostatiques (alternative si allergie β-lactamines)" },
      { dci: "Doxycycline / Tétracycline", brands: "Vibramycine®", note: "Tétracyclines — Bactériostatiques, germes intracellulaires" }
    ],
    sections: [
      {
        icon: "🚨",
        title: "Aminosides : Surveillance à connaître par cœur",
        content: "• Marge thérapeutique étroite → DOSAGE AU PIC (efficacité) + DOSAGE RÉSIDUEL / VALLÉE avant la dose suivante (prévenir la toxicité).\n• NÉPHROTOXICITÉ (réversible → créatinine + bonne hydratation, éviter AINS/diurétiques) + OTOTOXICITÉ cumulative (acouphènes, surdité souvent IRRÉVERSIBLE, vertiges).\n• CI : Grossesse, myasthénie (effet curarisant), durée ≤ 7 jours."
      },
      {
        icon: "⚠️",
        title: "Macrolides & Tétracyclines : Points clés",
        content: "• Macrolides : puissants INHIBITEURS CYP3A4 (surdosages médicamenteux, CI ergot de seigle) + risque TORSADES DE POINTES (QT). 1G (érythromycine, spiramycine) OK grossesse ; 2G (azithro/clarithro) CI grossesse.\n• Tétracyclines : PHOTOSENSIBILISATION (écran total), CI enfants < 8 ans et grossesse (coloration dents/os), prendre assis à distance des LAITAGES et anti-acides (Ca²⁺/Mg²⁺ bloquent l'absorption)."
      }
    ]
  },
  {
    id: "atb_f_adn",
    chapter: "antibiotiques",
    classe: "Cibles ADN & FOLATES : Fluoroquinolones · Nitro-imidazolés · Sulfamides",
    badge: "ADN & Acide folinique",
    summary: "Fluoroquinolones = bactéricides puissants (risque rupture tendon d'Achille) ; Métronidazole = anaérobies (effet antabuse) ; Cotrimoxazole = folates (toxidermies).",
    drugs: [
      { dci: "Ofloxacine / Ciprofloxacine / Lévofloxacine", brands: "Oflocet® / Ciflox® / Tavanic®", note: "Fluoroquinolones — Bactéricides, conc.-dépendants, excellente diffusion" },
      { dci: "Métronidazole", brands: "Flagyl®", note: "Nitro-imidazolé — Bactéricide anaérobies & parasites" },
      { dci: "Sulfaméthoxazole + Triméthoprime", brands: "Bactrim® (Cotrimoxazole)", note: "Sulfamide + diaminopyrimidine — double blocage des folates" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Mécanismes d'action",
        content: "• Fluoroquinolones : bloquent la duplication de l'ADN bactérien (excellente diffusion os, poumon, prostate, LCR).\n• Métronidazole : génère des radicaux qui cassent l'ADN des bactéries anaérobies (et C. difficile).\n• Bactrim® : double blocage de la synthèse d'acide folinique (bactériostatique)."
      },
      {
        icon: "⚠️",
        title: "Effets indésirables & Pièges IDE",
        content: "• Fluoroquinolones : TENDINOPATHIES / RUPTURE TENDON D'ACHILLE (stopper le sport, signaler toute douleur !), photosensibilisation, troubles SNC (convulsions, confusion), CI enfants < 15 ans.\n• Métronidazole : EFFET ANTABUSE avec l'alcool (zéro alcool !), troubles neurologiques.\n• Bactrim® : toxidermies graves (Stevens-Johnson), toxicité hématologique, photosensibilisation, CI grossesse, interactions AVK / sulfamides hypoglycémiants."
      }
    ]
  },
  {
    id: "atb_f_regles",
    chapter: "antibiotiques",
    classe: "Règles d'or IDE & Bon Usage des Antibiotiques",
    badge: "Cœur de métier · HAS",
    summary: "Prélèvements AVANT 1ère dose · Réévaluation à 48-72h · Jamais bactéricide + bactériostatique · Vérifier les compatibilités en Y.",
    drugs: [
      { dci: "Temps-dépendants", brands: "β-lactamines, Glycopeptides, Macrolides", note: "Efficacité liée au temps passé > CMI (perfusions prolongées/fractionnées)" },
      { dci: "Concentration-dépendants", brands: "Aminosides, Fluoroquinolones, Métronidazole", note: "Efficacité liée au PIC de concentration (bolus court / 1x/j aminosides)" }
    ],
    sections: [
      {
        icon: "🩺",
        title: "Ordre des soins & Surveillance",
        content: "1) TOUJOURS faire les prélèvements bactériologiques (hémocultures, ECBU...) AVANT la 1ère dose d'ATB.\n2) Vérifier allergies, grossesse, rein, solvant, concentration max et stabilité sur 24h.\n3) Ne JAMAIS mélanger 2 médicaments dans la même poche ; vérifier compatibilités en Y (incompatibilités parfois invisibles → embolie/obstruction).\n4) Antibiothérapie probabiliste = réévaluation obligatoire à 48-72h (apyrexie, antibiogramme, désescalade)."
      },
      {
        icon: "⚡",
        title: "Associations : Synergie vs Antagonisme",
        content: "• 2 BACTÉRICIDES de mécanismes différents (ex. Amikacine + Ofloxacine) = SYNERGIE.\n• BACTÉRICIDE + BACTÉRIOSTATIQUE = ANTAGONISME (à éviter)."
      }
    ]
  }
);

window.PHARMA_DATA.flashcards.push(
  {
    id: "atb_fc_01",
    chapter: "antibiotiques",
    tag: "Mécanisme",
    front: "À quoi sert l'acide clavulanique dans l'Augmentin® (ou le tazobactam dans la Tazocilline®) ?",
    frontSub: "Résistance aux bêta-lactamines",
    answer: "C'est un inhibiteur de bêta-lactamases (substrat suicide sans activité antibiotique propre) qui protège la pénicilline contre les enzymes bactériennes.",
    dci: "Amoxicilline + acide clavulanique (Augmentin®), Pipéracilline + tazobactam (Tazocilline®)",
    classe: "Bêta-lactamines",
    details: [
      { title: "Allergie croisée", body: "10 à 20 % d'allergie croisée entre pénicillines et céphalosporines. Les β-lactamines agissent sur la paroi (peptidoglycane), sont bactéricides et temps-dépendantes." }
    ]
  },
  {
    id: "atb_fc_02",
    chapter: "antibiotiques",
    tag: "Surveillance IDE",
    front: "Aminosides (Amikacine, Gentamicine) : quels sont les 2 organes toxiques cibles et les 2 dosages sanguins à réaliser ?",
    frontSub: "Marge thérapeutique étroite",
    answer: "Organes : REIN (néphrotoxicité réversible) et OREILLE (ototoxicité cochléaire/vestibulaire souvent IRRÉVERSIBLE). Dosages : PIC (efficacité) et RÉSIDUEL/VALLÉE avant la dose suivante (toxicité).",
    dci: "Amikacine (Amiklin®), Gentamicine (Gentalline®), Tobramycine (Nebcine®)",
    classe: "Aminosides (Bactéricides, conc.-dépendants)",
    details: [
      { title: "Voie & CI", body: "Voie parentérale uniquement (non résorbés PO), durée ≤ 7 jours. CI : grossesse, myasthénie. Bonne hydratation indispensable." }
    ]
  },
  {
    id: "atb_fc_03",
    chapter: "antibiotiques",
    tag: "Effets indésirables",
    front: "Qu'est-ce que le « syndrome de l'homme rouge » sous Vancomycine et comment le prévenir ?",
    frontSub: "Glycopeptides",
    answer: "Érythème intense du cou/tronc + hypotension par histamino-libération causé par une perfusion IV trop rapide. Prévention : respecter une perfusion IV lente !",
    dci: "Vancomycine, Téicoplanine (Targocid®)",
    classe: "Glycopeptides (Gram+ / SARM)",
    details: [
      { title: "Autres points clés Vancomycine", body: "Marge étroite (néphro/ototoxique → dosages), voie IV stricte (nécrose en IM), voie orale réservée uniquement aux colites à C. difficile. Incompatible en Y avec la ceftazidime !" }
    ]
  },
  {
    id: "atb_fc_04",
    chapter: "antibiotiques",
    tag: "Éducation",
    front: "Fluoroquinolones (Ofloxacine, Ciprofloxacine, Lévofloxacine) : quels conseils indispensables donner au patient ?",
    frontSub: "Oflocet®, Ciflox®, Tavanic®",
    answer: "Stopper le sport et signaler toute douleur tendineuse (risque de rupture du tendon d'Achille), se protéger du soleil (photosensibilisation). CI chez l'enfant < 15 ans.",
    dci: "Ofloxacine (Oflocet®), Ciprofloxacine (Ciflox®), Lévofloxacine (Tavanic®)",
    classe: "Fluoroquinolones (cible ADN)",
    details: [
      { title: "Mécanisme & Diffusion", body: "Bactéricides concentration-dépendants bloquant la synthèse d'ADN. Excellente diffusion dans l'os, le poumon, la prostate et le LCR." }
    ]
  },
  {
    id: "atb_fc_05",
    chapter: "antibiotiques",
    tag: "Effets indésirables",
    front: "Quels antibiotiques provoquent : 1) un effet antabuse avec l'alcool, 2) des torsades de pointes + inhibition CYP3A4, 3) une chélation par les laitages ?",
    frontSub: "Réflexes DCI ↔ Effets",
    answer: "1) Métronidazole (Flagyl®) ; 2) Macrolides (Érythromycine, Clarithromycine, Azithromycine) ; 3) Tétracyclines (Doxycycline — aussi CI < 8 ans et grossesse).",
    dci: "Métronidazole · Macrolides · Doxycycline",
    classe: "ATB spécifiques",
    details: [
      { title: "Et Bactrim® (Cotrimoxazole) ?", body: "Double blocage des folates → risque de toxidermie grave (Stevens-Johnson), toxicité hématologique, interactions AVK/sulfamides." }
    ]
  },
  {
    id: "atb_fc_06",
    chapter: "antibiotiques",
    tag: "Mécanisme",
    front: "Quelle est la différence entre un antibiotique temps-dépendant et concentration-dépendant ?",
    frontSub: "Optimisation de l'administration IDE",
    answer: "Temps-dépendant (β-lactamines, glycopeptides) : doit rester > CMI le plus longtemps possible (prises fractionnées/perfusions longues). Concentration-dépendant (aminosides, FQ) : dépend du pic de dose (bolus court / 1x/j).",
    dci: "β-lactamines / Vancomycine vs Amikacine / Ofloxacine",
    classe: "PK/PD des Antibiotiques",
    details: [
      { title: "Associations", body: "2 bactéricides de mécanismes différents = SYNERGIE (ex. Amikacine + Ofloxacine). Bactéricide + bactériostatique = ANTAGONISME." }
    ]
  },
  {
    id: "atb_fc_07",
    chapter: "antibiotiques",
    tag: "Surveillance IDE",
    front: "Qu'est-ce qu'une incompatibilité physico-chimique en perfusion IV, et quels sont les 2 exemples célèbres du cours ?",
    frontSub: "Sécurité des perfusions en Y",
    answer: "Réaction in vitro entre 2 molécules (précipité, cristaux, parfois INVISIBLE) → obstruction KT, embolie mortelle, perte d'efficacité. Exemples : Ceftazidime + Vancomycine ; Furosémide + G5 %.",
    dci: "Ceftazidime + Vancomycine · Furosémide + G5 %",
    classe: "Incompatibilités IV",
    details: [
      { title: "Règle IDE absolue", body: "Ne JAMAIS mélanger 2 médicaments dans la même poche. Toujours vérifier le tableau de compatibilité en Y (ou appeler la pharmacie) et vérifier la stabilité sur 24h (ex. Céfotaxime 20 g/24h impossible en une seule poche)." }
    ]
  },
  {
    id: "atb_fc_08",
    chapter: "antibiotiques",
    tag: "DCI ↔ Classe",
    front: "Quelles familles d'antibiotiques sont SANS RISQUE pendant la grossesse, et lesquelles sont CONTRE-INDIQUÉES ?",
    frontSub: "Terrain grossesse — Antibiotiques",
    answer: "SANS RISQUE : Bêta-lactamines (pénicillines, céphalosporines), Macrolides 1G (érythromycine, spiramycine), Métronidazole. CONTRE-INDIQUÉS : Aminosides, Tétracyclines, Fluoroquinolones, Bactrim®, Macrolides 2G (azithro/clarithro), Phénicolés.",
    dci: "Amoxicilline, Ceftriaxone, Spiramycine vs Amikacine, Doxycycline, Ciprofloxacine, Bactrim®",
    classe: "Antibiotiques & Grossesse",
    details: [
      { title: "Pourquoi ?", body: "Aminosides = néphro/ototoxicité fœtale ; Tétracyclines = dents/os ; FQ = cartilages ; Phénicolés = syndrome du bébé gris ; Bactrim® = anémie/malformations." }
    ]
  },
  {
    id: "atb_fc_09",
    chapter: "antibiotiques",
    tag: "DCI ↔ Classe",
    front: "Relie chaque C3G / Pénicilline à sa spécialité : Ceftriaxone, Ceftazidime, Cloxacilline, Pipéracilline-Tazobactam, Imipénem.",
    frontSub: "DCI ↔ Noms commerciaux Bêta-lactamines",
    answer: "Ceftriaxone = Rocéphine® (C3G) · Ceftazidime = Fortum® (C3G) · Cloxacilline = Orbénine® (Péni M) · Pipéracilline-Tazobactam = Tazocilline® · Imipénem = Tiénam® (Carbapénème).",
    dci: "Rocéphine®, Fortum®, Orbénine®, Tazocilline®, Tiénam®",
    classe: "Bêta-lactamines",
    details: [
      { title: "C1G / C2G / C4G / C5G", body: "C1G : Céfazoline (antibioprophylaxie chir.) ; C2G : Céfuroxime (Zinnat®) ; C4G : Céfépime (Axépim®) ; C5G : Ceftaroline (Zinforo®)." }
    ]
  },
  {
    id: "atb_fc_10",
    chapter: "antibiotiques",
    tag: "Surveillance IDE",
    front: "Comment évalue-t-on l'efficacité d'une antibiothérapie probabiliste à 48–72 h ?",
    frontSub: "Bon usage HAS & Rôle IDE",
    answer: "1) Amélioration clinique des symptômes, 2) Apyrexie (baisse de la fièvre), 3) Négativation des cultures + désescalade vers un spectre plus étroit selon l'antibiogramme (S / I / R).",
    dci: "Toute antibiothérapie probabiliste",
    classe: "Bon usage des antibiotiques",
    details: [
      { title: "Antibiogramme S / I / R", body: "S = Sensible (efficace), I = Sensible à forte exposition, R = Résistante (inefficace). Rappel : CMI = plus faible concentration inhibant la croissance bactérienne après 18h à 37°C." }
    ]
  }
);

window.PHARMA_DATA.qcms.push(
  {
    id: "atb_qcm_01",
    chapter: "antibiotiques",
    source: "TD Stabilisation",
    context: "Mme R., 68 ans, fébrile sur infection urinaire sévère, a une prescription de : hémocultures, pose de VVP, perfusion G5%, Amikacine (Amiklin®) 800 mg en 30 min PSE et Ofloxacine (Oflocet®) 200 mg × 2/24h.",
    question: "Quelles propositions sont exactes dans cette prise en charge ?",
    options: [
      { letter: "A", text: "L'ordre correct des soins est : hémocultures → pose de VVP → mise en route des perfusions et antibiotiques", correct: true, explain: "Vrai : toujours prélever les hémocultures AVANT les antibiotiques et avant la perfusion." },
      { letter: "B", text: "Il s'agit d'une antibiothérapie probabiliste à réévaluer à 48–72 heures", correct: true, explain: "Vrai : germe pas encore identifié → désescalade possible selon l'antibiogramme." },
      { letter: "C", text: "L'association Amikacine (aminoside) + Ofloxacine (fluoroquinolone) est synergique", correct: true, explain: "Vrai : deux ATB bactéricides à cibles différentes (ribosome + ADN) = synergie." },
      { letter: "D", text: "L'amikacine impose de surveiller la fonction rénale, l'audition/équilibre et des dosages au pic et en résiduel", correct: true, explain: "Vrai : néphrotoxicité et ototoxicité (marge thérapeutique étroite)." },
      { letter: "E", text: "Pour gagner du temps, on peut mélanger l'amikacine et l'ofloxacine dans la même poche", correct: false, explain: "Faux : JAMAIS mélanger 2 médicaments dans la même poche (risque d'incompatibilité physico-chimique parfois invisible)." }
    ],
    mechanism: "L'amikacine (aminoside) bloque le ribosome bactérien et l'ofloxacine (fluoroquinolone) bloque la duplication de l'ADN. Tous deux sont bactéricides et concentration-dépendants (d'où la perfusion courte de 30 min pour obtenir un pic élevé).",
    keyTakeaway: "Prélèvements AVANT ATB · Probabiliste = réévaluation 48-72h · 2 bactéricides = synergie · Jamais mélanger."
  },
  {
    id: "atb_qcm_02",
    chapter: "antibiotiques",
    source: "Cours S3",
    context: "Un patient est traité en réanimation par vancomycine IV pour une bactériémie à staphylocoque méti-R (SARM).",
    question: "Quelles affirmations sur la vancomycine sont exactes ?",
    options: [
      { letter: "A", text: "La vancomycine est un glycopeptide bactéricide temps-dépendant agissant sur la paroi bactérienne", correct: true, explain: "Vrai : spectre étroit Gram+ (dont SARM)." },
      { letter: "B", text: "Une perfusion IV trop rapide peut provoquer un syndrome de l'homme rouge par histamino-libération", correct: true, explain: "Vrai : érythème + hypotension sévère → toujours perfuser lentement." },
      { letter: "C", text: "Elle peut être administrée par voie intramusculaire si la voie veineuse est difficile", correct: false, explain: "Faux : voie IV stricte (risque de nécrose en IM). La voie orale n'agit que localement sur C. difficile." },
      { letter: "D", text: "C'est un antibiotique à marge thérapeutique étroite nécessitant des dosages plasmatiques (néphro/ototoxicité)", correct: true, explain: "Vrai : élimination rénale inchangée → adaptation posologique et dosages." }
    ],
    mechanism: "Les glycopeptides bloquent l'assemblage du peptidoglycane de la paroi des bactéries Gram+. Leur élimination rénale lente et leur index thérapeutique étroit imposent un suivi plasmatique.",
    keyTakeaway: "Vancomycine = IV lente (sinon homme rouge), jamais IM, néphro/ototoxique (dosages), incompatible Y avec ceftazidime."
  },
  {
    id: "atb_qcm_03",
    chapter: "antibiotiques",
    source: "Cours S3",
    context: "Vous révisez les contre-indications et effets indésirables spécifiques des principales familles d'antibiotiques.",
    question: "Quelles associations sont exactes ?",
    options: [
      { letter: "A", text: "Doxycycline (tétracycline) → contre-indiquée chez l'enfant < 8 ans et la femme enceinte, prise à distance des laitages", correct: true, explain: "Vrai : dyschromie dentaire/os, photosensibilisation, chélation par le calcium des laitages." },
      { letter: "B", text: "Ciprofloxacine (fluoroquinolone) → risque de tendinopathie et rupture du tendon d'Achille", correct: true, explain: "Vrai : arrêt du sport + signaler toute douleur tendineuse ; CI < 15 ans." },
      { letter: "C", text: "Métronidazole (Flagyl®) → effet antabuse avec l'alcool", correct: true, explain: "Vrai : nausées, vomissements, bouffées vasomotrices, malaise en cas d'alcool." },
      { letter: "D", text: "Macrolides (érythromycine, clarithromycine) → puissants inducteurs enzymatiques CYP3A4", correct: false, explain: "Faux : ce sont de puissants INHIBITEURS CYP3A4 (risque de surdosage des médicaments associés) + risque de torsades de pointes." }
    ],
    mechanism: "Chaque famille a une toxicité spécifique liée à sa cible ou son métabolisme : chélation calcique (tétracyclines), toxicité tendineuse/cartilagineuse (FQ), inhibition CYP3A4 et allongement QT (macrolides).",
    keyTakeaway: "Tétracyclines (<8 ans, laitages, soleil) · FQ (tendon, <15 ans) · Métronidazole (alcool) · Macrolides (inhib. CYP3A4 + QT)."
  },
  {
    id: "atb_qcm_04",
    chapter: "antibiotiques",
    source: "TD Stabilisation",
    context: "Un patient est hospitalisé pour méningite bactérienne avec prescription de Céfotaxime 20 g / 24 h IV en continu (flacons de 1 g et 2 g).",
    question: "Quelles vérifications IDE sont indispensables avant de préparer cette perfusion ?",
    options: [
      { letter: "A", text: "Vérifier la concentration maximale autorisée et la stabilité de la solution sur 24 heures (tableau institutionnel)", correct: true, explain: "Vrai : le céfotaxime n'est pas stable 24h à 20 g dans une seule seringue/poche → il faut fractionner la préparation !" },
      { letter: "B", text: "Vérifier les antécédents d'allergie aux bêta-lactamines (10 à 20 % d'allergie croisée pénicillines–céphalosporines)", correct: true, explain: "Vrai : le céfotaxime est une céphalosporine de 3e génération (C3G)." },
      { letter: "C", text: "Vérifier que les prélèvements bactériologiques (hémocultures, LCR) ont été réalisés avant la 1ère dose", correct: true, explain: "Vrai : règle d'or pour ne pas décapiter les prélèvements." },
      { letter: "D", text: "Le céfotaxime est un antibiotique bactériostatique concentration-dépendant", correct: false, explain: "Faux : les β-lactamines sont BACTÉRICIDES et TEMPS-DÉPENDANTES (d'où la perfusion continue)." }
    ],
    mechanism: "Le céfotaxime (C3G) inhibe la synthèse du peptidoglycane de la paroi bactérienne ; étant temps-dépendant, la perfusion continue maintient la concentration au-dessus de la CMI en permanence.",
    keyTakeaway: "Injectables à forte dose = toujours vérifier solvant, concentration max, stabilité 24h et compatibilités en Y !"
  },
  {
    id: "atb_qcm_05",
    chapter: "antibiotiques",
    source: "Cours S3",
    context: "Une femme enceinte au 2e trimestre présente une infection bactérienne nécessitant une antibiothérapie.",
    question: "Quelles affirmations sur les antibiotiques et la grossesse / associations sont exactes ?",
    options: [
      { letter: "A", text: "L'amoxicilline (Clamoxyl®) et la spiramycine (Rovamycine®) sont utilisables sans risque pendant la grossesse", correct: true, explain: "Vrai : pénicillines/céphalosporines et macrolides 1G sont autorisés." },
      { letter: "B", text: "La gentamicine (aminoside) et la doxycycline (tétracycline) sont contre-indiquées pendant la grossesse", correct: true, explain: "Vrai : néphro/ototoxicité fœtale (aminosides) et atteinte osseuse/dentaire (tétracyclines)." },
      { letter: "C", text: "Associer un antibiotique bactéricide et un antibiotique bactériostatique produit un effet synergique", correct: false, explain: "Faux : bactéricide + bactériostatique = effet ANTAGONISTE !" },
      { letter: "D", text: "Le cotrimoxazole (Bactrim®) bloque la synthèse des folates et expose à des toxidermies graves (Stevens-Johnson)", correct: true, explain: "Vrai : double blocage de l'acide folinique ; aussi CI grossesse et interactions AVK." }
    ],
    mechanism: "Un bactériostatique bloque la multiplication bactérienne dont certains bactéricides (comme les β-lactamines sur la paroi en construction) ont besoin pour lyser la bactérie → antagonisme.",
    keyTakeaway: "Grossesse OK : β-lactamines, macrolides 1G, métronidazole · Jamais bactéricide + bactériostatique."
  }
);
