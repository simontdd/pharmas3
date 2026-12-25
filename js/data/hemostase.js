window.PHARMA_DATA = window.PHARMA_DATA || { flashcards: [], qcms: [], fiches: [] };

window.PHARMA_DATA.fiches.push(
  {
    id: "hem_f_aap",
    chapter: "hemostase",
    classe: "Antiagrégants plaquettaires (AAP) — Hémostase primaire",
    badge: "Clou plaquettaire · Artériel",
    summary: "Empêchent l'activation et l'agrégation des plaquettes (prévention secondaire AVC, IDM, stents). Pas de TIH, mais risque d'hémorragie muqueuse et d'ulcère (aspirine).",
    drugs: [
      { dci: "Acide acétylsalicylique (Aspirine)", brands: "Kardégic® (75-325 mg)", note: "Inhibition IRRÉVERSIBLE de la COX-1 → bloque TXA2 (effet 4-8 j)" },
      { dci: "Clopidogrel / Prasugrel / Ticagrélor", brands: "Plavix® / Efient® / Brilique®", note: "Bloque récepteur P2Y12 de l'ADP (Plavix® = prodrogue CYP450, délai ~5 j)" },
      { dci: "Abciximab / Eptifibatide / Tirofiban", brands: "Usage USIC / cathétérisme", note: "Inhibiteurs GP IIb/IIIa (empêchent liaison au fibrinogène)" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment ça agit (Hémostase primaire)",
        content: "Agissent sur la 1ère étape de l'hémostase (formation du clou plaquettaire) :\n• Aspirine : bloque irréversiblement la COX-1 → plus de thromboxane A2 (TXA2) → effet durable 4 à 8 jours.\n• Clopidogrel : bloque le récepteur P2Y12 de l'ADP → empêche l'activation plaquettaire.\n• Anti-GP IIb/IIIa : bloquent le pontage par le fibrinogène."
      },
      {
        icon: "⚠️",
        title: "EI, CI & Surveillance IDE",
        content: "• EI : saignements cutanéo-muqueux (épistaxis, gingivorragies, ecchymoses), ULCÈRE GASTRODUODÉNAL / hémorragie digestive (aspirine), allergie.\n• CI absolues aspirine : ulcère évolutif, hémorragie active, hypersensibilité.\n• Piège exam : PAS de TIH sous AAP ! Et Kardégic® = acide acétylsalicylique (pas prasugrel)."
      }
    ]
  },
  {
    id: "hem_f_hep",
    chapter: "hemostase",
    classe: "Héparines (HNF, HBPM) & Fondaparinux — Coagulation injectable",
    badge: "Anticoagulants injectables · Action immédiate",
    summary: "Potentialisent l'antithrombine pour bloquer IIa et Xa (action immédiate). HNF = OK si IR sévère (TCA + plaquettes) ; HBPM = CI si IR sévère. Risque majeur : TIH !",
    drugs: [
      { dci: "Héparine sodique / Héparine calcique", brands: "Choay® (IV PSE) / Calciparine® (SC)", note: "HNF : anti-Xa = anti-IIa · OK si IR sévère · Surveillance TCA (1,5-3) + NFS" },
      { dci: "Énoxaparine / Tinzaparine", brands: "Lovenox® / Innohep® (SC)", note: "HBPM : anti-Xa > anti-IIa · CI si IR sévère · Pas de TCA en routine" },
      { dci: "Fondaparinux", brands: "Arixtra® (SC)", note: "Pentasaccharide anti-Xa pur · Élimination rénale · Pas de surveillance routine" },
      { dci: "Danaparoïde / Argatroban", brands: "Orgaran® / Arganova®", note: "Relais anticoagulant EN CAS DE TIH (sans héparine)" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment ça agit (Mécanisme & Antidote)",
        content: "Se lient à l'ANTITHROMBINE et potentialisent son inhibition des facteurs Xa et IIa (HNF : ratio 1:1 ; HBPM : surtout anti-Xa ; Arixtra® : anti-Xa pur).\n• ANTIDOTE : Sulfate de protamine (neutralise surtout l'HNF)."
      },
      {
        icon: "🚨",
        title: "URGENCE : TIH type 2 (Thrombopénie Induite par l'Héparine)",
        content: "• Mécanisme immunologique (anticorps anti-PF4) → hyperactivation plaquettaire → CHUTE DES PLAQUETTES + THROMBOSES GRAVES (ex. embolie pulmonaire) ! (3 % HNF, 1 % HBPM).\n• CAT : 1) ARRÊT IMMÉDIAT de l'héparine, 2) Relais par Orgaran® ou Arganova®, 3) PAS DE TRANSFUSION DE PLAQUETTES, 4) HNF et HBPM CONTRE-INDIQUÉES À VIE, 5) Déclaration de pharmacovigilance."
      },
      {
        icon: "🩺",
        title: "Surveillance IDE HNF vs HBPM",
        content: "• HNF IV (PSE) : NFS préalable (plaquettes de base), puis NFS/plaquettes régulières + TCA (cible 1,5 à 3× témoin, dosé à H4 en IV / H4-H6 en SC) + surveillance VVP + PSE + signes hémorragiques.\n• HBPM : créatinine/DFG (CI si IR sévère), plaquettes (anti-Xa seulement si obésité ou IR modérée)."
      }
    ]
  },
  {
    id: "hem_f_avk",
    chapter: "hemostase",
    classe: "Anti-Vitamines K (AVK) — Anticoagulants oraux classiques",
    badge: "INR · Marge étroite · Valves mécaniques",
    summary: "Bloquent la synthèse hépatique des facteurs II, VII, IX, X (délai lent 2-4 j, persiste ~4 j après arrêt). Seuls anticoagulants oraux pour valves mécaniques. Suivi par INR.",
    drugs: [
      { dci: "Warfarine", brands: "Coumadine®", note: "AVK de référence (posologie en mg)" },
      { dci: "Acénocoumarol / Fluindione", brands: "Sintrom® / Préviscan®", note: "Autres AVK (doses fractionnées ¼, ½, ¾ cp)" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Mécanisme, Relais & Antidotes",
        content: "• Inhibent la synthèse hépatique des facteurs vit K-dépendants (II, VII, IX, X) et des protéines C et S → phase procoagulante transitoire au début + délai de 2-4 jours → JAMAIS seuls en phase aiguë (toujours relais héparine → AVK).\n• Effet persiste ~4 jours après arrêt.\n• SURDOSAGE / HÉMORRAGIE : Vitamine K (antidote) + PPSB/CCP (Octaplex®, Kanokad® : apporte immédiatement les facteurs II, VII, IX, X si hémorragie grave)."
      },
      {
        icon: "🩺",
        title: "Surveillance INR (Cibles à connaître par cœur)",
        content: "• Sujet non traité : INR ≈ 1 (jamais 0 !).\n• Cible habituelle (FA, TVP/EP) : INR entre 2 et 3.\n• Cible VALVE CARDIAQUE MÉCANIQUE : INR entre 2,5 et 3,5.\n• Geste invasif lourd : INR < 1,5 (arrêt 5 j avant + relais héparine).\n• INR trop élevé (> cible) = risque HÉMORRAGIQUE ; trop bas = INEFFICACE (thrombose)."
      },
      {
        icon: "💬",
        title: "Éducation patient AVK (Cœur de métier IDE)",
        content: "1) Prise régulière à heure fixe · 2) Carnet de suivi AVK toujours sur soi · 3) Connaître sa cible INR et signes de saignement · 4) ZÉRO automédication (aspirine, AINS...) · 5) Alimentation ÉQUILIBRÉE (ne pas supprimer la vitamine K, mais éviter les variations brutales) · 6) Éviter sports violents et injections IM · 7) Prévenir tout pro de santé (dentiste, chirurgien)."
      }
    ]
  },
  {
    id: "hem_f_aod",
    chapter: "hemostase",
    classe: "Anticoagulants Oraux Directs (AOD) & Fibrinolytiques",
    badge: "Anti-Xa / Anti-IIa · Thrombolyse",
    summary: "AOD = action rapide, pas de suivi bio de routine, mais surveiller le REIN (CI si ClCr < 30, pas pour valves mécaniques). Fibrinolytiques = seuls médicaments qui lysent un caillot formé.",
    drugs: [
      { dci: "Apixaban / Rivaroxaban", brands: "Eliquis® / Xarelto®", note: "AOD inhibiteurs directs du facteur Xa" },
      { dci: "Dabigatran étexilate", brands: "Pradaxa®", note: "AOD inhibiteur direct du facteur IIa (antidote : Idarucizumab / Praxbind®)" },
      { dci: "Altéplase / Ténectéplase", brands: "Actilyse® / Métalyse®", note: "Fibrinolytiques IV — AVC ischémique, IDM, EP grave" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "AOD : Points clés & Antidotes",
        content: "• Inhibition directe et réversible du Xa (apixaban, rivaroxaban) ou IIa (dabigatran). Action rapide, demi-vie courte (attention aux oublis !), pas d'INR ni de suivi bio mensuel, pas d'interaction alimentaire.\n• CI : Clairance créatinine < 30 mL/min et valves cardiaques mécaniques.\n• Trépied du mésusage ANSM : > 75 ans + polymédication + absence de contrôle rénal.\n• Antidote Dabigatran : Idarucizumab (Praxbind®)."
      },
      {
        icon: "⚡",
        title: "Fibrinolytiques (Thrombolytiques)",
        content: "• Biothérapies activant le plasminogène en PLASMINE qui dégrade la fibrine → seuls médicaments capables de LYSE d'un caillot déjà formé.\n• Indications : urgence AVC ischémique, IDM, EP grave.\n• CI majeures : tout saignement actif, HTA sévère non contrôlée."
      }
    ]
  }
);

window.PHARMA_DATA.flashcards.push(
  {
    id: "hem_fc_01",
    chapter: "hemostase",
    tag: "Mécanisme",
    front: "Quelles sont les 3 étapes de l'hémostase dans l'ordre, et quelle classe de médicament agit sur chacune ?",
    frontSub: "Fondamental TD Hémostase",
    answer: "1) Hémostase primaire (clou plaquettaire → Antiagrégants plaquettaires), 2) Coagulation (fibrine → Anticoagulants : héparines, AVK, AOD), 3) Fibrinolyse (lyse du caillot → Fibrinolytiques).",
    dci: "Aspirine/Clopidogrel · Héparines/AVK/AOD · Altéplase",
    classe: "Les 3 étapes de l'hémostase",
    details: [
      { title: "Piège TD", body: "Les héparines n'agissent PAS sur l'hémostase primaire mais sur la coagulation (via l'antithrombine sur IIa et Xa). L'aspirine agit sur l'hémostase primaire (COX-1 → TXA2)." }
    ]
  },
  {
    id: "hem_fc_02",
    chapter: "hemostase",
    tag: "Surveillance IDE",
    front: "HNF (Choay®, Calciparine®) vs HBPM (Lovenox®, Innohep®) : quelle différence en cas d'insuffisance rénale sévère et de surveillance bio ?",
    frontSub: "Cas clinique TD Hémostase",
    answer: "HNF : utilisable en IR sévère (élimination réticulo-endothéliale), surveillance par TCA (1,5-3×) + plaquettes. HBPM : CONTRE-INDIQUÉES en IR sévère (élimination rénale), pas de TCA en routine.",
    dci: "Héparine sodique (Choay® IV), Calciparine® SC vs Énoxaparine (Lovenox®), Tinzaparine (Innohep®)",
    classe: "Héparines (HNF vs HBPM)",
    details: [
      { title: "Antidote des héparines", body: "Sulfate de protamine (neutralise surtout l'HNF). HNF inhibe autant Xa que IIa ; HBPM inhibe surtout Xa." }
    ]
  },
  {
    id: "hem_fc_03",
    chapter: "hemostase",
    tag: "Antidote / Urgence",
    front: "Patient sous héparine depuis 7 jours : plaquettes chutent à 45 000/mm³ + embolie pulmonaire. Quel diagnostic et quelle conduite à tenir ?",
    frontSub: "Urgence vitale Héparines",
    answer: "TIH type 2 (anticorps anti-PF4 → agrégation plaquettaire + thromboses). CAT : arrêt immédiat héparine, relais Orgaran® ou Arganova®, PAS de transfusion plaquettaire, héparines CI À VIE, pharmacovigilance.",
    dci: "Relais : Danaparoïde (Orgaran®) ou Argatroban (Arganova®)",
    classe: "Complication grave des héparines (TIH)",
    details: [
      { title: "Fréquence", body: "≈ 3 % sous HNF, ≈ 1 % sous HBPM, 0 % sous antiagrégants plaquettaires. Justifie la NFS de référence avant initiation + surveillance plaquettaire." }
    ]
  },
  {
    id: "hem_fc_04",
    chapter: "hemostase",
    tag: "Surveillance IDE",
    front: "AVK (Coumadine®, Préviscan®, Sintrom®) : quels sont les 2 objectifs d'INR, la durée d'action après arrêt, et le traitement d'une hémorragie grave ?",
    frontSub: "Warfarine, Fluindione, Acénocoumarol",
    answer: "INR cible : 2 à 3 (FA, TVP/EP) ; 2,5 à 3,5 (valve cardiaque mécanique). Effet persiste ~4 jours après arrêt. Hémorragie grave : Vitamine K + PPSB/CCP (Octaplex®, Kanokad®).",
    dci: "Warfarine (Coumadine®), Fluindione (Préviscan®), Acénocoumarol (Sintrom®)",
    classe: "Anti-Vitamines K (AVK)",
    details: [
      { title: "Mécanisme", body: "Inhibent la synthèse hépatique des facteurs II, VII, IX, X (délai 2-4 j → jamais seuls en aigu d'une TVP, toujours relais héparine → AVK). Sans traitement, INR = 1 (jamais 0)." }
    ]
  },
  {
    id: "hem_fc_05",
    chapter: "hemostase",
    tag: "DCI ↔ Classe",
    front: "Associe chaque AOD à sa cible (Xa ou IIa), cite son antidote et ses 2 grandes contre-indications.",
    frontSub: "Eliquis®, Xarelto®, Pradaxa®",
    answer: "Apixaban (Eliquis®) et Rivaroxaban (Xarelto®) = anti-Xa. Dabigatran (Pradaxa®) = anti-IIa (antidote : Idarucizumab / Praxbind®). CI : ClCr < 30 mL/min et valves mécaniques.",
    dci: "Apixaban (Eliquis®), Rivaroxaban (Xarelto®), Dabigatran (Pradaxa®)",
    classe: "Anticoagulants Oraux Directs (AOD)",
    details: [
      { title: "Trépied du mésusage ANSM", body: "Patient > 75 ans + polymédication + absence de contrôle de la fonction rénale. Pas de suivi biologique mensuel (pas d'INR)." }
    ]
  },
  {
    id: "hem_fc_06",
    chapter: "hemostase",
    tag: "Mécanisme",
    front: "Comment agit l'Altéplase (Actilyse®) et quelle est son unique particularité par rapport aux anticoagulants ?",
    frontSub: "Urgence AVC / IDM / EP grave",
    answer: "Elle active le plasminogène en plasmine qui dégrade la fibrine : c'est la seule classe capable de LYSER (dissoudre) un caillot déjà formé (les anticoagulants empêchent seulement son extension).",
    dci: "Altéplase (Actilyse®), Ténectéplase (Métalyse®)",
    classe: "Fibrinolytiques (Thrombolytiques)",
    details: [
      { title: "CI majeures", body: "Tout saignement actif et HTA sévère non contrôlée." }
    ]
  },
  {
    id: "hem_fc_07",
    chapter: "hemostase",
    tag: "Mécanisme",
    front: "Comment agit le Clopidogrel (Plavix®) par rapport à l'Aspirine (Kardégic®) ?",
    frontSub: "Bithérapie antiagrégante (stent, SCA)",
    answer: "Aspirine bloque irréversiblement la COX-1 (→ ↓ TXA2). Clopidogrel (prodrogue CYP450) bloque irréversiblement le récepteur P2Y12 de l'ADP (délai max ~5 j sans dose de charge).",
    dci: "Acide acétylsalicylique (Kardégic®) + Clopidogrel (Plavix®), Prasugrel, Ticagrélor",
    classe: "Antiagrégants plaquettaires",
    details: [
      { title: "Surveillance & CI Aspirine", body: "Surveiller épistaxis, gingivorragies, hémorragie digestive. CI absolues : ulcère gastroduodénal évolutif, hémorragie active, hypersensibilité." }
    ]
  },
  {
    id: "hem_fc_08",
    chapter: "hemostase",
    tag: "Éducation",
    front: "Un patient sous Coumadine® (AVK) te demande s'il doit supprimer tous les légumes verts (vitamine K). Que réponds-tu ?",
    frontSub: "Éducation thérapeutique AVK",
    answer: "NON ! Il ne faut pas faire de régime strict sans vitamine K, mais garder une alimentation ÉQUILIBRÉE et régulière en évitant les variations brutales d'apports en aliments riches en vitamine K.",
    dci: "Warfarine (Coumadine®), Fluindione (Préviscan®), Acénocoumarol (Sintrom®)",
    classe: "AVK — Éducation patient",
    details: [
      { title: "Les autres règles clés AVK", body: "Prise à heure fixe, carnet de suivi AVK, connaître sa cible INR, zéro automédication (aspirine/AINS), pas d'injection IM, prévenir tout pro de santé." }
    ]
  },
  {
    id: "hem_fc_09",
    chapter: "hemostase",
    tag: "Surveillance IDE",
    front: "Quel est l'objectif d'INR avant un geste invasif à fort risque hémorragique (chirurgie lourde, ponction lombaire) sous AVK ?",
    frontSub: "Gestion péri-opératoire des AVK",
    answer: "INR < 1,5 (arrêt de l'AVK ~5 jours avant, relais par héparine 3 jours avant, arrêt de l'héparine la veille). Les gestes à faible risque (dentaire, cataracte) restent possibles sous INR 2-3.",
    dci: "AVK (Coumadine®, Préviscan®, Sintrom®)",
    classe: "AVK — Péri-opératoire",
    details: [
      { title: "Et si INR > 6 sans hémorragie grave ?", body: "Arrêt de l'AVK + Vitamine K per os (si hémorragie grave : Vitamine K + PPSB/Octaplex®)." }
    ]
  },
  {
    id: "hem_fc_10",
    chapter: "hemostase",
    tag: "DCI ↔ Classe",
    front: "À quoi correspond le Fondaparinux (Arixtra®) : voie, mécanisme, élimination et surveillance ?",
    frontSub: "Pentasaccharide synthétique",
    answer: "Anticoagulant injectable SC à action anti-Xa pure (via antithrombine), élimination rénale, sans surveillance biologique en routine (utilisation curative).",
    dci: "Fondaparinux (Arixtra®)",
    classe: "Pentasaccharide (Anticoagulant injectable)",
    details: [
      { title: "Et la Bivalirudine ?", body: "Hirudine injectable IV à action anti-IIa directe, utilisée en cardiologie interventionnelle / SCA." }
    ]
  }
);

window.PHARMA_DATA.qcms.push(
  {
    id: "hem_qcm_01",
    chapter: "hemostase",
    source: "TD Stabilisation",
    context: "Mme X., 68 ans, porteuse d'une valve cardiaque mécanique sous warfarine (Coumadine®), arrive aux urgences pour céphalées brutales avec hémorragie intracrânienne. Son INR est à 6.",
    question: "Quelles propositions sont exactes ?",
    options: [
      { letter: "A", text: "Pour une valve cardiaque mécanique, l'INR cible est compris entre 2,5 et 3,5", correct: true, explain: "Vrai : cible standard = 2-3 (FA, TVP/EP), mais valve mécanique = 2,5-3,5." },
      { letter: "B", text: "Après arrêt de la warfarine seule, son effet anticoagulant persiste environ 4 jours", correct: true, explain: "Vrai : délai de disparition lent (~4 jours), d'où l'urgence de réverser." },
      { letter: "C", text: "Le traitement d'urgence associe Vitamine K (antidote) et PPSB/CCP (Octaplex®/Kanokad®)", correct: true, explain: "Vrai : le PPSB apporte immédiatement les facteurs II, VII, IX, X pour stopper l'hémorragie." },
      { letter: "D", text: "L'INR permet de surveiller l'efficacité de tous les anticoagulants (AVK, AOD, héparines)", correct: false, explain: "Faux : l'INR n'a de signification que pour les AVK !" },
      { letter: "E", text: "On aurait pu remplacer la warfarine par un AOD (Eliquis®) pour éviter les prises de sang", correct: false, explain: "Faux : les AOD sont contre-indiqués chez les porteurs de valves cardiaques mécaniques." }
    ],
    mechanism: "Les AVK inhibent la synthèse hépatique des facteurs II, VII, IX, X. En cas d'hémorragie grave, la vitamine K met plusieurs heures à relancer la synthèse hépatique → le PPSB apporte immédiatement les facteurs manquants.",
    keyTakeaway: "Valve mécanique = AVK (INR 2,5-3,5), jamais AOD · Hémorragie grave AVK = Vit K + PPSB · Effet dure ~4 j."
  },
  {
    id: "hem_qcm_02",
    chapter: "hemostase",
    source: "TD Stabilisation",
    context: "Mme K., 58 ans, en insuffisance rénale sévère, fait une phlébite (TVP) post-opératoire. Elle est traitée par héparine sodique (Choay® IV) puis Calciparine® SC. À J7, elle présente une dyspnée aiguë, PAS 85 mmHg et des plaquettes à 45 000/mm³.",
    question: "Quelles affirmations sont exactes ?",
    options: [
      { letter: "A", text: "L'HNF (Choay®) était préférée à une HBPM (Lovenox®) en raison de son insuffisance rénale sévère", correct: true, explain: "Vrai : les HBPM s'éliminent par le rein (CI si IR sévère), contrairement à l'HNF." },
      { letter: "B", text: "Le tableau à J7 évoque une thrombopénie induite par l'héparine (TIH type 2) compliquée d'embolie pulmonaire", correct: true, explain: "Vrai : anticorps anti-PF4 → hyperactivation plaquettaire → chute des plaquettes + thrombose grave." },
      { letter: "C", text: "Il faut transfuser des plaquettes en urgence pour corriger la thrombopénie", correct: false, explain: "Faux : PAS de transfusion plaquettaire dans une TIH (ça aggraverait les thromboses !)." },
      { letter: "D", text: "Il faut arrêter l'héparine immédiatement, relayer par Argatroban (Arganova®) ou Orgaran®, contre-indiquer HNF/HBPM à vie et déclarer en pharmacovigilance", correct: true, explain: "Vrai : conduite à tenir complète et obligatoire." },
      { letter: "E", text: "La surveillance biologique de l'HNF repose sur le TCA (cible 1,5 à 3) et la NFS/plaquettes", correct: true, explain: "Vrai : dosé à H4 en IV (H4-H6 en SC) + plaquettes régulières." }
    ],
    mechanism: "L'HNF potentialise l'antithrombine (anti-Xa = anti-IIa). Dans la TIH type 2, des anticorps anti-PF4/héparine activent massivement les plaquettes, consommant les plaquettes tout en créant des caillots.",
    keyTakeaway: "IR sévère = HNF (pas HBPM) · TIH = STOP héparine + Orgaran®/Arganova® + zéro transfusion plaquettaire + CI à vie."
  },
  {
    id: "hem_qcm_03",
    chapter: "hemostase",
    source: "TD Stabilisation",
    context: "Vous révisez les mécanismes d'action des différents médicaments de l'hémostase.",
    question: "Quelles propositions sont exactes ?",
    options: [
      { letter: "A", text: "L'aspirine (Kardégic®) agit sur l'hémostase primaire en inhibant irréversiblement la COX-1 (TXA2)", correct: true, explain: "Vrai : bloque l'agrégation plaquettaire pendant 4 à 8 jours." },
      { letter: "B", text: "Le dabigatran (Pradaxa®) est un anticoagulant oral direct anti-Xa", correct: false, explain: "Faux : Pradaxa® est un anti-IIa (anti-thrombine) ! Les anti-Xa sont Eliquis® (apixaban) et Xarelto® (rivaroxaban)." },
      { letter: "C", text: "L'altéplase (Actilyse®) active le plasminogène en plasmine pour lyser un caillot de fibrine", correct: true, explain: "Vrai : c'est un fibrinolytique (thrombolytique)." },
      { letter: "D", text: "Les antiagrégants plaquettaires exposent au même risque de TIH que les héparines", correct: false, explain: "Faux : pas de TIH sous antiagrégants plaquettaires." },
      { letter: "E", text: "Le fluindione (Préviscan®) peut être instauré seul dès le 1er jour d'une TVP aiguë sans héparine", correct: false, explain: "Faux : délai d'action 2-4 j + phase procoagulante initiale → toujours couverture par héparine au début !" }
    ],
    mechanism: "Hémostase primaire (AAP : COX-1/P2Y12) → Coagulation (Héparines via antithrombine, AVK sur II/VII/IX/X, AOD directs sur Xa ou IIa) → Fibrinolyse (Altéplase → plasmine).",
    keyTakeaway: "Kardégic® = aspirine (COX-1, primaire) · Pradaxa® = anti-IIa · Eliquis®/Xarelto® = anti-Xa · Actilyse® = fibrinolyse."
  },
  {
    id: "hem_qcm_04",
    chapter: "hemostase",
    source: "TD Stabilisation",
    context: "M. P., 81 ans, polymédiqué, vient en consultation avec une prescription d'apixaban (Eliquis®) pour une fibrillation atriale. Aucune prise de sang n'a été faite depuis 1 an.",
    question: "Quelles propositions concernant les AOD (Eliquis®, Xarelto®, Pradaxa®) sont exactes ?",
    options: [
      { letter: "A", text: "Le patient cumule le trépied du mésusage ANSM : âge > 75 ans, polymédication et absence de contrôle de la fonction rénale", correct: true, explain: "Vrai : même sans suivi INR, le contrôle de la créatinine/DFG est indispensable sous AOD !" },
      { letter: "B", text: "Les AOD sont contre-indiqués si la clairance de la créatinine est inférieure à 30 mL/min", correct: true, explain: "Vrai : risque d'accumulation et d'hémorragie grave." },
      { letter: "C", text: "Les AOD ont une action rapide et une demi-vie courte, ce qui expose à un sous-dosage rapide en cas d'oubli", correct: true, explain: "Vrai : l'observance régulière est capitale." },
      { letter: "D", text: "Un contrôle mensuel de l'INR est obligatoire sous Eliquis®", correct: false, explain: "Faux : pas de surveillance biologique de routine ni d'INR sous AOD." },
      { letter: "E", text: "L'idarucizumab (Praxbind®) est l'antidote spécifique du dabigatran (Pradaxa®)", correct: true, explain: "Vrai : anticorps monoclonal spécifique anti-dabigatran." }
    ],
    mechanism: "Apixaban et rivaroxaban bloquent directement le facteur Xa ; dabigatran bloque directement le facteur IIa (thrombine). Élimination rénale partielle/importante → fonction rénale obligatoire.",
    keyTakeaway: "AOD = action rapide, pas d'INR, MAIS surveiller la fonction rénale (CI < 30 mL/min) · Antidote Pradaxa® = Praxbind®."
  },
  {
    id: "hem_qcm_05",
    chapter: "hemostase",
    source: "TD Stabilisation",
    context: "Vous préparez l'éducation thérapeutique d'une patiente qui rentre chez elle sous warfarine (Coumadine®) après une embolie pulmonaire.",
    question: "Quels conseils sont exacts ?",
    options: [
      { letter: "A", text: "Prendre son traitement à heure fixe et tenir à jour son carnet de suivi AVK", correct: true, explain: "Vrai : à présenter à tout professionnel de santé." },
      { letter: "B", text: "Supprimer définitivement tous les aliments contenant de la vitamine K (choux, épinards, brocolis)", correct: false, explain: "Faux : alimentation équilibrée et régulière, sans régime strict ni variation brutale." },
      { letter: "C", text: "Éviter toute automédication (en particulier aspirine et AINS) et les injections intramusculaires", correct: true, explain: "Vrai : risque hémorragique majeur et hématome profond en IM." },
      { letter: "D", text: "Pour une embolie pulmonaire, son INR cible habituel se situe entre 2 et 3", correct: true, explain: "Vrai : 2-3 pour MTEV/FA (2,5-3,5 pour valve mécanique)." }
    ],
    mechanism: "La warfarine antagonise la vitamine K au niveau hépatique : un apport alimentaire régulier en vitamine K permet de stabiliser l'INR sans carence.",
    keyTakeaway: "AVK = heure fixe, carnet, cible INR (2-3 ou 2,5-3,5), alimentation équilibrée, zéro AINS/aspirine/IM."
  }
);
