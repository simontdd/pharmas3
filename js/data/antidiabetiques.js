window.PHARMA_DATA = window.PHARMA_DATA || { flashcards: [], qcms: [], fiches: [] };

window.PHARMA_DATA.fiches.push(
  {
    id: "diab_f_ins",
    chapter: "antidiabetiques",
    classe: "Insulines (Médicament à Haut Risque — MHR)",
    badge: "DT1 · DT2 · Grossesse",
    summary: "Hormone hypoglycémiante et anabolisante se liant à un récepteur tyrosine kinase : fait entrer le glucose dans les cellules (glycogène, lipides) et freine le foie.",
    drugs: [
      { dci: "Ins. asparte / lispro / glulisine", brands: "Novorapid®, Fiasp® / Humalog®, Lyumjev® / Apidra®", note: "Analogues RAPIDES : délai 10-15 min, durée 3-5h (juste avant repas)" },
      { dci: "Insuline humaine rapide", brands: "Actrapid®, Umuline rapide®, Insuman rapid®", note: "Délai 30-60 min, durée 5-8h — SEULES utilisables en IV (urgence)" },
      { dci: "Insuline NPH (isophane)", brands: "Insulatard®, Umuline NPH®", note: "INTERMÉDIAIRE (12-24h) — aspect laiteux → bien homogénéiser !" },
      { dci: "Ins. glargine / détémir / dégludec", brands: "Lantus®, Toujeo® / Levemir® / Tresiba®", note: "Analogues LENTS (basale ~24h, sans pic) — 1x/j à heure fixe" },
      { dci: "Mélanges biphasiques", brands: "Novomix 30®, Humalog Mix 25/50®, Mixtard 30®", note: "Chiffre = % rapide + reste en NPH (homogénéiser)" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment ça agit (Mécanisme)",
        content: "Sous forme monomérique active, l'insuline active son récepteur membranaire à activité tyrosine kinase → augmente la captation cellulaire du glucose, stimule la glycogénogenèse (foie/muscle) et la lipogenèse (tissu adipeux), et inhibe la production hépatique de glucose."
      },
      {
        icon: "💉",
        title: "Sites d'injection, Rotation & Conservation",
        content: "• Vitesse d'absorption : Abdomen (rapide → ins. rapides) > Bras > Cuisses/Fesses (lente → ins. lentes).\n• Rotation : espacer de 1-2 cm, éviter 2-3 cm autour du nombril → prévient les LIPODYSTROPHIES (qui rendent la glycémie instable).\n• Conservation : +2°C à +8°C avant ouverture (JAMAIS congeler). Après ouverture : température ambiante ≤ 25-30°C pendant ~4 semaines (ne pas remettre au frigo)."
      },
      {
        icon: "🚨",
        title: "Hypoglycémie : Signes & Conduite à tenir",
        content: "• Signes neurovégétatifs (~0,6 g/L) : sueurs froides, tremblements, pâleur, palpitations, faim (MASQUÉS par les β-bloquants !).\n• Signes neuroglycopéniques (~0,5 g/L) : malaise, vision floue, confusion, convulsions, coma.\n• Patient CONSCIENT : 15-20 g de sucre rapide (3-4 sucres ou 150 mL jus) → recontrôler glycémie après 10-15 min.\n• Patient INCONSCIENT (RIEN per os !) : PLS + Glucagon (Glucagen®) IM/SC (à domicile) OU G30% IVD lente (~20 mL, à l'hôpital)."
      },
      {
        icon: "⚠️",
        title: "Autres EI & Interactions",
        content: "EI : hypoglycémie, lipodystrophies, prise de poids, douleur injection, HYPOKALIÉMIE dose-dépendante (risque cardiaque).\nHyperglycémiants : corticoïdes, neuroleptiques 2G, diurétiques.\nHypoglycémiants : alcool (hypo retardée nocturne), β-bloquants, IEC, effort physique."
      }
    ]
  },
  {
    id: "diab_f_metf",
    chapter: "antidiabetiques",
    classe: "Biguanides — Metformine",
    badge: "1ère intention DT2 · Insulinosensibilisateur",
    summary: "1ère intention dans le DT2. Diminue la production hépatique de glucose et augmente la sensibilité à l'insuline SANS risque d'hypoglycémie seule.",
    drugs: [
      { dci: "Metformine (chlorhydrate)", brands: "Glucophage® 500/850/1000 mg", note: "Prise pendant/fin de repas (2-3x/j)" },
      { dci: "Metformine (embonate)", brands: "Stagid® 700 mg", note: "Sel différent — attention aux substitutions" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment ça agit (Mécanisme)",
        content: "Action extra-pancréatique : inhibe la néoglucogenèse hépatique et améliore la captation périphérique du glucose (muscle, tissu adipeux). Ne stimule pas la sécrétion d'insuline → pas d'hypoglycémie en monothérapie."
      },
      {
        icon: "🚨",
        title: "EI grave & Règle Produits de Contraste Iodés (PCI)",
        content: "• EI fréquents : troubles digestifs (diarrhées, nausées → titration progressive, prise au repas), carence en vitamine B12.\n• EI GRAVE : ACIDOSE LACTIQUE (mortelle dans 1 cas sur 3) par accumulation rénale.\n• RÈGLE D'OR SCANNER/PCI : SUSPENDRE la metformine avant/au moment de l'injection de PCI et la RÉINTRODUIRE 48h après (risque d'IRA → acidose lactique)."
      },
      {
        icon: "🩺",
        title: "Surveillance & Contre-indications",
        content: "Élimination rénale active → surveillance régulière de la fonction rénale (DFG/créatinine).\nCI : insuffisance rénale terminale, situations d'hypoxie (IC, IR respiratoire, IDM, IH), déshydratation, infection sévère, alcoolisme, grossesse."
      }
    ]
  },
  {
    id: "diab_f_secr",
    chapter: "antidiabetiques",
    classe: "Insulinosécréteurs : Sulfamides & Glinides",
    badge: "DT2 · Risque Hypoglycémie +++",
    summary: "Forcent les cellules β du pancréas à sécréter de l'insuline en fermant les canaux K+ ATP-dépendants → risque majeur d'hypoglycémie grave et prolongée.",
    drugs: [
      { dci: "Glibenclamide / Glimépiride / Gliclazide / Glipizide", brands: "Daonil® / Amarel® / Diamicron® / Ozidia®", note: "Sulfamides (durée 12-24h) — élim. rénale, effet antabuse alcool" },
      { dci: "Répaglinide", brands: "Novonorm®", note: "Glinide (durée 4-6h) — 1 repas = 1 prise ; élim. BILIAIRE (OK si IR sévère)" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment ça agit (Mécanisme)",
        content: "Se fixent sur le récepteur SUR des cellules β pancréatiques → fermeture des canaux K+ ATP-dépendants → dépolarisation → entrée de Ca²⁺ → exocytose d'insuline (indépendante de la glycémie → hypoglycémie !). Inutiles dans le DT1 (plus de cellules β)."
      },
      {
        icon: "⚠️",
        title: "Différences clés & Pièges exam",
        content: "• Forte liaison aux protéines plasmatiques (LPP) → nombreuses interactions médicamenteuses (surdosage).\n• Sulfamides : CI si > 65 ans (longue durée), IR/IH sévère, allergie aux sulfamides antibactériens (Bactrim®), grossesse, association répaglinide. Effet antabuse avec alcool.\n• Répaglinide (Novonorm®) : prise 15-30 min avant chaque repas → SAUTER la prise si repas sauté ! Élimination biliaire = utilisable en IR sévère."
      }
    ]
  },
  {
    id: "diab_f_incr",
    chapter: "antidiabetiques",
    classe: "Incrétinomimétiques (GLP-1 & Gliptines) · Gliflozines · α-glucosidases",
    badge: "DT2 · Classes récentes & digestion",
    summary: "Amplifient l'effet incrétine (glucose-dépendant), éliminent le glucose dans les urines (SGLT2) ou freinent sa digestion intestinale (acarbose).",
    drugs: [
      { dci: "Liraglutide / Dulaglutide / Sémaglutide / Exénatide", brands: "Victoza® / Trulicity® / Ozempic® / Byetta®", note: "Analogues GLP-1 (SC : 1-2x/j ou 1x/sem) — perte de poids, bénéfice CV" },
      { dci: "Sitagliptine / Vildagliptine / Saxagliptine", brands: "Januvia® / Galvus® / Onglyza® (+ assoc. Janumet®, Eucreas®)", note: "Inh. DPP-4 (Gliptines, oral) — prolonge le GLP-1 endogène" },
      { dci: "Dapagliflozine / Empagliflozine / Canagliflozine", brands: "Forxiga® / Jardiance® / Invokana®", note: "Inh. SGLT2 (Gliflozines, oral) — glycosurie, baisse poids & TA" },
      { dci: "Acarbose / Miglitol", brands: "Glucor® / Diastabol®", note: "Inh. α-glucosidases — pris aux premières bouchées" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment chaque classe agit",
        content: "• Analogues GLP-1 (SC) : miment le GLP-1 intestinal → insuline glucose-dépendante, ↓ glucagon, ralentissent la vidange gastrique, ↑ satiété (perte de poids).\n• Gliptines (oral) : bloquent l'enzyme DPP-4 qui détruit le GLP-1 endogène.\n• Gliflozines (oral) : bloquent le cotransporteur SGLT2 rénal → le glucose n'est plus réabsorbé et part dans les urines (glycosurie).\n• α-glucosidases (oral) : bloquent la digestion des glucides dans l'intestin → baisse le pic post-prandial."
      },
      {
        icon: "⚠️",
        title: "Effets indésirables spécifiques à retenir",
        content: "• GLP-1 & Gliptines : troubles digestifs, risque rare mais grave de PANCRÉATITE AIGUË (douleur abdo intense → arrêt) ; Gliptines = pemphigoïde bulleuse (surveillance peau 3 premiers mois).\n• Gliflozines : INFECTIONS URINAIRES & MYCOSES génitales (urine sucrée), hypotension, acidocétose, gangrène de Fournier (urgence). CI si DFG < 45 mL/min.\n• Acarbose : flatulences/diarrhées (fermentation colique) → éviter sucre et aliments sucrés."
      }
    ]
  }
);

window.PHARMA_DATA.flashcards.push(
  {
    id: "diab_fc_01",
    chapter: "antidiabetiques",
    tag: "DCI ↔ Classe",
    front: "Quelles sont les différences entre insuline rapide analogue (Novorapid®) et insuline lente analogue (Lantus®, Toujeo®) ?",
    frontSub: "Délai, pic, durée et site d'injection",
    answer: "Rapide (asparte/lispro) : agit en 10-15 min, dure 3-5h (abdomen, juste avant repas). Lente (glargine/détémir) : agit en 2-4h, sans pic, dure ~24h (cuisse/fesse, 1x/j heure fixe).",
    dci: "Insuline asparte (Novorapid®), lispro (Humalog®) vs glargine (Lantus®, Toujeo®), détémir (Levemir®)",
    classe: "Insulines (MHR)",
    details: [
      { title: "Voie IV en urgence", body: "Seules les insulines humaines rapides standard (Actrapid®, Umuline rapide®) s'utilisent en IV." },
      { title: "Insuline NPH (Insulatard®)", body: "Intermédiaire (12-24h), suspension laiteuse (protamine) → toujours bien homogénéiser avant injection." }
    ]
  },
  {
    id: "diab_fc_02",
    chapter: "antidiabetiques",
    tag: "Éducation",
    front: "Quelles sont les règles de conservation d'un stylo d'insuline et comment éviter les lipodystrophies ?",
    frontSub: "Éducation patient DT1/DT2",
    answer: "Avant ouverture : 2-8°C (jamais congeler). Après ouverture : température ambiante ≤ 25-30°C max ~4 semaines (ne pas remettre au frigo). Rotation des sites (1-2 cm d'écart).",
    dci: "Toutes les insulines",
    classe: "Insulines",
    details: [
      { title: "Conséquence des lipodystrophies", body: "Ces boules graisseuses provoquent une résorption irrégulière de l'insuline → glycémies imprévisibles (alternance hypo/hyperglycémies)." }
    ]
  },
  {
    id: "diab_fc_03",
    chapter: "antidiabetiques",
    tag: "Antidote / Urgence",
    front: "Hypoglycémie : conduite à tenir si le patient est conscient vs inconscient ?",
    frontSub: "Urgence diabétique",
    answer: "Conscient : 15-20 g de sucre rapide (3-4 morceaux ou 150 mL jus), recontrôler à 10-15 min. Inconscient : RIEN per os, PLS + Glucagon IM/SC (domicile) ou G30% IVD lente (hôpital).",
    dci: "Glucagon (Glucagen®) / Glucose 30% (G30%)",
    classe: "Antidotes de l'hypoglycémie",
    details: [
      { title: "Interaction piège", body: "Les β-bloquants masquent les signes annonciateurs neurovégétatifs (tremblements, palpitations) de l'hypoglycémie ! L'alcool provoque des hypoglycémies retardées nocturnes." }
    ]
  },
  {
    id: "diab_fc_04",
    chapter: "antidiabetiques",
    tag: "Surveillance IDE",
    front: "Un patient sous Metformine (Glucophage®) passe un scanner avec injection d'iode demain : quelle est la règle absolue ?",
    frontSub: "Cas clinique TD Antidiabétiques",
    answer: "Suspendre la metformine avant/au moment de l'injection de produit de contraste iodé (PCI) et la réintroduire 48h après (risque d'IRA → acidose lactique mortelle).",
    dci: "Metformine (Glucophage®, Stagid®)",
    classe: "Biguanide (1ère intention DT2)",
    details: [
      { title: "Mécanisme de la metformine", body: "Insulinosensibilisateur : diminue la production hépatique de glucose et augmente sa captation périphérique. Ne donne PAS d'hypoglycémie en monothérapie." }
    ]
  },
  {
    id: "diab_fc_05",
    chapter: "antidiabetiques",
    tag: "Mécanisme",
    front: "Comment agissent les sulfamides hypoglycémiants et les glinides, et quelle différence majeure a le répaglinide (Novonorm®) ?",
    frontSub: "Gliclazide (Diamicron®), Glibenclamide (Daonil®) vs Répaglinide",
    answer: "Ils ferment les canaux K+ ATP-dépendants des cellules β → sécrétion d'insuline glucose-indépendante (risque hypo +++). Le répaglinide agit 4-6h (1 repas = 1 prise) et s'élimine par la bile (OK si IR sévère).",
    dci: "Gliclazide (Diamicron®), Glimépiride (Amarel®), Glibenclamide (Daonil®), Répaglinide (Novonorm®)",
    classe: "Insulinosécréteurs",
    details: [
      { title: "Pièges examen", body: "Forte liaison aux protéines plasmatiques (interactions), contre-indiqués dans le DT1 et la grossesse ; allergie croisée aux sulfamides antibactériens (Bactrim®) ; effet antabuse avec l'alcool." }
    ]
  },
  {
    id: "diab_fc_06",
    chapter: "antidiabetiques",
    tag: "Mécanisme",
    front: "Comment agissent les analogues du GLP-1 (Ozempic®, Victoza®) et les gliptines (Januvia®) ?",
    frontSub: "Incrétinomimétiques",
    answer: "Les GLP-1 (SC) miment l'incrétine intestinale (insuline glucose-dépendante, ↓ glucagon, satiété/perte de poids). Les gliptines (oral) bloquent l'enzyme DPP-4 qui dégrade le GLP-1 endogène.",
    dci: "Sémaglutide (Ozempic®), Liraglutide (Victoza®), Dulaglutide (Trulicity®) ; Sitagliptine (Januvia®), Vildagliptine (Galvus®)",
    classe: "Incrétinomimétiques",
    details: [
      { title: "EI graves à surveiller", body: "Pancréatite aiguë (douleur abdo intense → arrêt immédiat). Pour les gliptines : pemphigoïde bulleuse (surveillance cutanée les 3 premiers mois)." }
    ]
  },
  {
    id: "diab_fc_07",
    chapter: "antidiabetiques",
    tag: "Mécanisme",
    front: "Comment agissent les Gliflozines (Forxiga®, Jardiance®) et quels effets indésirables en découlent ?",
    frontSub: "Inhibiteurs SGLT2",
    answer: "Elles bloquent la réabsorption rénale du glucose (SGLT2) → glycosurie (sucre dans les urines) → infections urinaires, mycoses génitales, hypotension, acidocétose, gangrène de Fournier.",
    dci: "Dapagliflozine (Forxiga®), Empagliflozine (Jardiance®), Canagliflozine (Invokana®)",
    classe: "Inhibiteurs de SGLT2 (Gliflozines)",
    details: [
      { title: "Contre-indication rénale", body: "Contre-indiquées si DFG < 45 mL/min. Intérêt : perte de poids (2-3 kg), baisse TA, bénéfice cardiovasculaire (empagliflozine)." }
    ]
  },
  {
    id: "diab_fc_08",
    chapter: "antidiabetiques",
    tag: "Éducation",
    front: "Diabète gestationnel : quels antidiabétiques oraux (ADO) peut-on prescrire ?",
    frontSub: "Piège classique du TD",
    answer: "AUCUN ! Tous les antidiabétiques oraux sont contre-indiqués pendant la grossesse. On fait d'abord les MHD (alimentation + activité physique), puis de l'insuline uniquement en cas d'échec.",
    dci: "Insuline uniquement (si échec MHD)",
    classe: "Diabète gestationnel",
    details: [
      { title: "Objectif HbA1c général DT2", body: "HbA1c reflète les 2-3 derniers mois ; objectif usuel < 6,5 – 7 %." }
    ]
  },
  {
    id: "diab_fc_09",
    chapter: "antidiabetiques",
    tag: "DCI ↔ Classe",
    front: "Dans quel ordre décroissant de vitesse d'absorption injecte-t-on l'insuline selon les sites anatomiques ?",
    frontSub: "Technique d'injection sous-cutanée",
    answer: "Abdomen (le plus rapide → insulines rapides) > Bras (intermédiaire) > Cuisses et Fesses (le plus lent → insulines basales/lentes).",
    dci: "Insulines rapides (abdomen) vs basales (cuisses/fesses)",
    classe: "Administration des insulines",
    details: [
      { title: "Zone à éviter", body: "Éviter les 2-3 cm autour du nombril et toute zone indurée/lipodystrophique. Espacer chaque injection de 1-2 cm (4 quadrants)." }
    ]
  },
  {
    id: "diab_fc_10",
    chapter: "antidiabetiques",
    tag: "DCI ↔ Classe",
    front: "Que signifie le chiffre dans Novomix 30® ou Humalog Mix 50® et quel geste est obligatoire avant injection ?",
    frontSub: "Insulines pré-mélangées (biphasiques) & NPH",
    answer: "Le chiffre indique le % d'insuline rapide (le reste étant de la NPH intermédiaire). Aspect laiteux (protamine) → TOUJOURS bien homogénéiser (retourner doucement) avant injection.",
    dci: "Novomix 30/50®, Humalog Mix 25/50®, Insulatard® (NPH)",
    classe: "Insulines intermédiaires & mélanges",
    details: [
      { title: "Concentrations pièges", body: "Attention aux stylos concentrés : Toujeo® = 300 UI/mL, Humalog KwikPen® = 200 UI/mL (ne jamais prélever dans un stylo avec une seringue !)." }
    ]
  },
  {
    id: "diab_fc_11",
    chapter: "antidiabetiques",
    tag: "Mécanisme",
    front: "Quelle est la stratégie thérapeutique par étapes du DT2 (recommandations HAS) ?",
    frontSub: "De la 1ère intention à l'insuline",
    answer: "1) MHD à toutes les étapes → 2) Monothérapie : Metformine → 3) Bithérapie : Metformine + sulfamide (ou répaglinide / gliptine / gliflozine / GLP-1 / insuline selon écart HbA1c) → 4) Trithérapie / Insulinothérapie.",
    dci: "Metformine (1ère intention)",
    classe: "Stratégie thérapeutique DT2",
    details: [
      { title: "Critères diagnostiques du diabète", body: "Glycémie à jeun ≥ 1,26 g/L (7 mmol/L) à 2 reprises, OU ≥ 2,00 g/L à tout moment avec signes cliniques (3P : polyurie, polydipsie, polyphagie/amaigrissement)." }
    ]
  },
  {
    id: "diab_fc_12",
    chapter: "antidiabetiques",
    tag: "Effets indésirables",
    front: "Quels médicaments peuvent DÉSÉQUILIBRER la glycémie d'un diabétique (hyperglycémiants vs hypoglycémiants) ?",
    frontSub: "Interactions clés en pharmacologie S3",
    answer: "Hyperglycémiants : corticoïdes, neuroleptiques 2G (atypiques), diurétiques, catécholamines. Hypoglycémiants : alcool (hypo retardée nocturne), β-bloquants (masquent aussi les signes !), IEC.",
    dci: "Corticoïdes · Olanzapine · Alcool · β-bloquants",
    classe: "Interactions glycémiques",
    details: [
      { title: "Carence sous Metformine", body: "Au long cours, la metformine expose à une carence en vitamine B12." }
    ]
  }
);

window.PHARMA_DATA.qcms.push(
  {
    id: "diab_qcm_01",
    chapter: "antidiabetiques",
    source: "TD Stabilisation",
    context: "Vous assurez l'éducation thérapeutique d'un patient DT1 qui rentre à domicile avec des stylos de Novorapid® et de Lantus®.",
    question: "Quelles règles concernant la conservation et les propriétés de ses insulines sont exactes ?",
    options: [
      { letter: "A", text: "Avant ouverture, les stylos se conservent au réfrigérateur entre +2 °C et +8 °C", correct: true, explain: "Vrai : à l'abri de la lumière, sans jamais congeler." },
      { letter: "B", text: "Le stylo entamé doit être remis au réfrigérateur après chaque injection", correct: false, explain: "Faux : un stylo entamé se garde à température ambiante (≤ 25-30 °C) pendant ~4 semaines." },
      { letter: "C", text: "L'effet de Novorapid® (insuline asparte) débute en 10 à 15 minutes", correct: true, explain: "Vrai : analogue rapide à injecter juste avant le repas (pic 30-90 min, durée 3-5h)." },
      { letter: "D", text: "Lantus® (insuline glargine) est une insuline basale lente d'action ~24h sans pic", correct: true, explain: "Vrai : 1 injection par jour à heure fixe indépendamment des repas." },
      { letter: "E", text: "L'insuline peut provoquer une hyperkaliémie dose-dépendante", correct: false, explain: "Faux : elle provoque une HYPOKALIÉMIE (elle fait entrer le K+ dans les cellules avec le glucose)." }
    ],
    mechanism: "Les analogues rapides (asparte, lispro, glulisine) se dissocient très vite en monomères actifs sous la peau (10-15 min), alors que les analogues lents (glargine, détémir) précipitent ou se lient à l'albumine pour une libération plate sur ~24h.",
    keyTakeaway: "2-8°C avant ouverture · Ambiante ≤ 4 sem après ouverture · Rotation des sites = 0 lipodystrophie."
  },
  {
    id: "diab_qcm_02",
    chapter: "antidiabetiques",
    source: "TD Stabilisation",
    context: "Mme Z., 67 ans, DT2 sous metformine (Glucophage®), gliclazide (Diamicron®) et acarbose (Glucor®) depuis 1 semaine, doit passer un scanner injecté (PCI) demain et se plaint de douleurs abdominales et flatulences.",
    question: "Quelles propositions sont exactes dans cette situation ?",
    options: [
      { letter: "A", text: "Il faut suspendre la metformine avant/au moment du scanner iodé et la réintroduire 48h après", correct: true, explain: "Vrai : le PCI peut déclencher une insuffisance rénale aiguë → accumulation de metformine → acidose lactique mortelle." },
      { letter: "B", text: "Les douleurs abdominales et flatulences sont typiquement liées à l'initiation de l'acarbose", correct: true, explain: "Vrai : l'acarbose bloque les α-glucosidases → les glucides non digérés fermentent dans le côlon (conseiller d'éviter les aliments sucrés)." },
      { letter: "C", text: "La metformine expose à un risque élevé d'hypoglycémie même en monothérapie", correct: false, explain: "Faux : la metformine est un insulinosensibilisateur sans risque d'hypoglycémie seule (ici c'est le gliclazide qui fait des hypos)." },
      { letter: "D", text: "Le gliclazide est un sulfamide hypoglycémiant qui stimule la sécrétion pancréatique d'insuline", correct: true, explain: "Vrai : il ferme les canaux K+ ATP-dépendants des cellules β." },
      { letter: "E", text: "La metformine a une très forte liaison aux protéines plasmatiques", correct: false, explain: "Faux : ce sont les sulfamides et glinides qui ont une forte LPP." }
    ],
    mechanism: "La metformine freine la néoglucogenèse hépatique (éliminée par le rein → risque d'acidose lactique si IRA au PCI). Le gliclazide force la sécrétion d'insuline (cellule β). L'acarbose inhibe les α-glucosidases intestinales.",
    keyTakeaway: "Metformine + Scanner iodé = STOP puis reprise à +48h · Acarbose = troubles digestifs → limiter le sucre."
  },
  {
    id: "diab_qcm_03",
    chapter: "antidiabetiques",
    source: "TD Stabilisation",
    context: "Mme N., 32 ans, enceinte de 6 mois, présente un diabète gestationnel découvert au dépistage.",
    question: "Quelles mesures thérapeutiques peuvent être envisagées chez cette patiente ?",
    options: [
      { letter: "A", text: "Une alimentation équilibrée adaptée", correct: true, explain: "Vrai : les mesures hygiéno-diététiques (MHD) sont la 1ère intention." },
      { letter: "B", text: "Une activité physique adaptée", correct: true, explain: "Vrai : fait partie intégrante des MHD." },
      { letter: "C", text: "La metformine en 1ère intention", correct: false, explain: "Faux : tous les antidiabétiques oraux sont contre-indiqués pendant la grossesse." },
      { letter: "D", text: "Une gliptine ou un analogue GLP-1", correct: false, explain: "Faux : contre-indiqués pendant la grossesse." },
      { letter: "E", text: "Une insulinothérapie uniquement en cas d'échec des mesures hygiéno-diététiques", correct: true, explain: "Vrai : l'insuline ne passe pas la barrière placentaire et est le seul traitement médicamenteux autorisé si échec des MHD." }
    ],
    mechanism: "L'insuline est un gros peptide qui ne traverse pas le placenta, contrairement aux antidiabétiques oraux qui exposent le fœtus.",
    keyTakeaway: "Diabète gestationnel = MHD d'abord, puis Insuline si échec. Zéro ADO !"
  },
  {
    id: "diab_qcm_04",
    chapter: "antidiabetiques",
    source: "Mini-cas clinique",
    context: "Un patient DT2 sous insuline et dapagliflozine (Forxiga®) est retrouvé inconscient en sueurs avec une glycémie capillaire à 0,35 g/L.",
    question: "Quelles propositions sont exactes ?",
    options: [
      { letter: "A", text: "Il faut lui faire boire immédiatement 150 mL de jus d'orange", correct: false, explain: "Faux : patient INCONSCIENT → RIEN per os (risque majeur de fausse route !)." },
      { letter: "B", text: "À l'hôpital (avec VVP), on administre du G30% en IVD lente (~20 mL)", correct: true, explain: "Vrai : réveil rapide ; à domicile / sans VVP, on injecte du Glucagon (Glucagen®) en IM ou SC." },
      { letter: "C", text: "La dapagliflozine agit en bloquant la réabsorption rénale du glucose (cotransporteur SGLT2)", correct: true, explain: "Vrai : elle provoque une glycosurie, exposant aux infections urinaires et mycoses génitales." },
      { letter: "D", text: "La dapagliflozine est contre-indiquée si le DFG est inférieur à 45 mL/min", correct: true, explain: "Vrai : son mécanisme dépend de la filtration rénale." }
    ],
    mechanism: "En hypoglycémie sévère, le cerveau manque de glucose (neuroglycopénie → coma) : il faut un apport parentéral immédiat (G30% IV ou glucagon qui déclenche la glycogénolyse hépatique).",
    keyTakeaway: "Hypo inconscient = RIEN par la bouche → PLS + G30% IV (hôpital) ou Glucagon IM/SC (domicile)."
  },
  {
    id: "diab_qcm_05",
    chapter: "antidiabetiques",
    source: "TD Stabilisation",
    context: "Un patient DT2 en insuffisance rénale sévère (DFG 22 mL/min) doit adapter son traitement antidiabétique oral.",
    question: "Quelles propositions concernant les différentes classes d'antidiabétiques sont exactes ?",
    options: [
      { letter: "A", text: "Le répaglinide (Novonorm®) a une élimination biliaire et reste utilisable en cas d'insuffisance rénale sévère", correct: true, explain: "Vrai : contrairement à la metformine, aux sulfamides et aux gliflozines." },
      { letter: "B", text: "Avec le répaglinide (Novonorm®), si le patient saute un repas, il doit sauter la prise correspondante", correct: true, explain: "Vrai : 1 repas = 1 prise (15-30 min avant, action courte 4-6h) pour éviter l'hypoglycémie." },
      { letter: "C", text: "Les analogues du GLP-1 (Ozempic®, Victoza®) s'administrent par voie sous-cutanée et favorisent une perte de poids", correct: true, explain: "Vrai : ralentissent la vidange gastrique, augmentent la satiété et réduisent le risque CV." },
      { letter: "D", text: "Les gliptines (Januvia®, Galvus®) stimulent directement la sécrétion de glucagon", correct: false, explain: "Faux : les incrétinomimétiques INHIBENT le glucagon et stimulent l'insuline de façon glucose-dépendante." },
      { letter: "E", text: "Les gliptines et analogues du GLP-1 exposent à un risque rare mais grave de pancréatite aiguë", correct: true, explain: "Vrai : toute douleur abdominale intense persistante impose l'arrêt et un avis médical." }
    ],
    mechanism: "Le répaglinide ferme les canaux K+ ATP-dépendants des cellules β (action brève, élimination biliaire). Les incrétinomimétiques amplifient la voie GLP-1 de manière glucose-dépendante.",
    keyTakeaway: "Répaglinide = 1 repas = 1 prise + OK IR sévère · GLP-1/Gliptines = risque pancréatite · Gliptines = peau (pemphigoïde)."
  }
);
