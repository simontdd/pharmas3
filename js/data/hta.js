window.PHARMA_DATA = window.PHARMA_DATA || { flashcards: [], qcms: [], fiches: [] };

window.PHARMA_DATA.fiches.push(
  {
    id: "hta_f_sraa",
    chapter: "hta",
    classe: "Inhibiteurs du SRAA : IEC (-pril) & ARA2 / Sartans (-sartan)",
    badge: "1ère intention HTA · SRAA",
    summary: "Bloquent le système rénine-angiotensine-aldostérone → vasodilatation (↓ RP) + fuite hydrosodée (↓ volémie) + rétention de K+. CI absolue : grossesse.",
    drugs: [
      { dci: "Ramipril / Périndopril / Énalapril / Captopril / Lisinopril", brands: "Triatec® / Coversyl® / Rénitec® / Lopril® / Zestril®", note: "IEC (suffixe -pril) — Coversyl® 2,5/5/10 mg = Périndopril gén. 2/4/8 mg !" },
      { dci: "Candésartan / Valsartan / Losartan / Irbésartan / Olmésartan", brands: "Kenzen® / Tareg® / Cozaar® / Aprovel® / Olmetec®", note: "ARA2 / Sartans (suffixe -sartan) — alternative si toux sous IEC" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment ça agit (SRAA & Loi d'Ohm)",
        content: "Loi d'Ohm : PA = Résistances périphériques (RP) × Débit cardiaque (DC).\n• IEC : bloquent l'enzyme de conversion (ECA) → ↓ angiotensine II (vasodilatation, ↓ aldostérone → fuite Na+/eau, rétention K+) + accumulation de BRADYKININE (vasodilatatrice, mais cause la toux sèche !).\n• ARA2 (Sartans) : bloquent directement les récepteurs AT1 de l'angiotensine II sans toucher à la bradykinine → pas de toux sèche."
      },
      {
        icon: "⚠️",
        title: "Effets indésirables & Contre-indications",
        content: "• IEC : TOUX SÈCHE persistante (effet classe), œdème angioneurotique, HYPERKALIÉMIE, vertiges.\n• ARA2 : HYPERKALIÉMIE (pas de toux).\n• CI ABSOLUE commune : GROSSESSE ET ALLAITEMENT.\n• Éviter l'automédication par AINS (risque insuffisance rénale aiguë)."
      },
      {
        icon: "🩺",
        title: "Surveillance IDE & Associations",
        content: "Surveiller : PA, hypotension orthostatique, ionogramme sanguin (KALIÉMIE +++), créatinine/fonction rénale.\nAssociation fixe très pertinente : IEC ou ARA2 (hyperkaliémiant) + Diurétique thiazidique (hypokaliémiant) — ex. Cokenzen® (candésartan + HCTZ), Cotareg®, Co-Rénitec®."
      }
    ]
  },
  {
    id: "hta_f_ic",
    chapter: "hta",
    classe: "Inhibiteurs calciques (-dipine & non-DHP)",
    badge: "1ère intention HTA · Canaux Ca²⁺",
    summary: "Bloquent les canaux calciques voltage-dépendants : les -dipines dilatent surtout les artères (↓ RP), diltiazem/vérapamil freinent aussi le cœur.",
    drugs: [
      { dci: "Amlodipine / Nicardipine / Nifédipine / Lercanidipine", brands: "Amlor® / Loxen® / Adalate® / Lercan®", note: "Dihydropyridines (-dipine) : tropisme VASCULAIRE +++" },
      { dci: "Diltiazem / Vérapamil", brands: "Tildiem® / Isoptine®", note: "Non-DHP : tropisme CARDIAQUE (bradycardisant, anti-arythmique, anti-angoreux)" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment ça agit (Mécanisme)",
        content: "Bloquent l'entrée du calcium (Ca²⁺) dans les cellules musculaires lisses artérielles → relaxation vasculaire → ↓ RP → ↓ PA et ↓ travail cardiaque.\n• DHP (-dipine) : vasodilatation puissante → tachycardie réflexe possible.\n• Diltiazem / Vérapamil : action directe cardiaque → ralentissent la FC (bradycardie) et la contractilité."
      },
      {
        icon: "⚠️",
        title: "Effets indésirables & Surveillance",
        content: "EI typiques : ŒDÈMES DES MEMBRES INFÉRIEURS (dilatation artériolaire), CÉPHALÉES, FLUSH FACIAL (bouffées de chaleur), palpitations (DHP) ou bradycardie (diltiazem/vérapamil), constipation.\nSurveillance : PA, FC, œdèmes des chevilles."
      }
    ]
  },
  {
    id: "hta_f_diur",
    chapter: "hta",
    classe: "Diurétiques thiazidiques",
    badge: "1ère intention HTA · Volémie",
    summary: "Inhibent le cotransporteur Na+/Cl- au rein → fuite d'eau et de sodium → baisse progressive du volume sanguin (↓ DC). Prise le MATIN.",
    drugs: [
      { dci: "Hydrochlorothiazide (HCTZ)", brands: "Esidrex® (souvent en assoc. fixe : Cokenzen®, Cotareg®)", note: "Diurétique thiazidique de 1ère intention HTA" },
      { dci: "Indapamide", brands: "Fludex®", note: "Apparenté thiazidique (1ère intention HTA)" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment ça agit (Mécanisme)",
        content: "Bloquent la réabsorption de Na+ et Cl- dans le tubule rénal → fuite urinaire de Na+ et d'eau (diurèse modérée mais prolongée, contrairement au furosémide qui est un diurétique de l'anse) → ↓ volémie → ↓ PA."
      },
      {
        icon: "⚠️",
        title: "Effets indésirables, CI & Surveillance IDE",
        content: "• Troubles ioniques : HYPOKALIÉMIE (crampes, troubles du rythme → parfois Diffu-K®), hyponatrémie (confusion), HYPERCALCÉMIE, hyperuricémie, hyperglycémie.\n• Déshydratation / hypotension orthostatique.\n• CI : Insuffisance rénale sévère (inefficaces).\n• ETP : prise le MATIN (éviter nycturie), bien s'hydrater, surveiller ionogramme (K+, Na+, Ca²⁺), poids, diurèse."
      }
    ]
  },
  {
    id: "hta_f_bb",
    chapter: "hta",
    classe: "Bêta-bloquants (-lol) · Alpha-bloquants · Centraux",
    badge: "2e intention / Indications spécifiques",
    summary: "Freinent le système sympathique : les β-bloquants ralentissent le cœur (↓ FC, ↓ DC, ↓ rénine) ; les α-bloquants et centraux diminuent la vasoconstriction.",
    drugs: [
      { dci: "Bisoprolol / Aténolol / Métoprolol / Acébutolol", brands: "Bisoce®, Detensiel® / Ténormine® / Lopressor® / Sectral®", note: "β-bloquants cardiosélectifs (β1)" },
      { dci: "Propranolol / Sotalol / Timolol", brands: "Avlocardyl® / Sotalex® / Cosopt® (collyre)", note: "β-bloquants non cardiosélectifs (β1 + β2)" },
      { dci: "Urapidil / Prazosine", brands: "Eupressyl® / Minipress®, Alpress LP®", note: "Alpha-bloquants (blocage α1 → hypotension orthostatique +++ )" },
      { dci: "Clonidine / Rilménidine / Alpha-méthyldopa", brands: "Catapressan® / Hyperium® / Aldomet®", note: "Centraux (2e intention) — sédation + effet rebond HTA à l'arrêt brutal" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment agissent les β-bloquants (-lol)",
        content: "• Blocage β1 (cœur/rein) : ↓ fréquence cardiaque, ↓ contractilité, ↓ conduction AV, ↓ sécrétion de rénine → ↓ débit cardiaque → ↓ PA.\n• Blocage β2 (bronches/vaisseaux) : bronchoconstriction (DANGER asthme !), vasoconstriction périphérique, masquage de l'hypoglycémie."
      },
      {
        icon: "🚨",
        title: "CI absolues, Pièges & Surveillance IDE",
        content: "• CI ABSOLUE des β-bloquants : ASTHME (même cardiosélectifs !) et syndrome de Raynaud sévère.\n• Diabète : pas CI mais prudence car masque les signes d'hypoglycémie.\n• EI : BRADYCARDIE (toujours prendre FC + PA avant !), impuissance (cause fréquente d'arrêt par le patient).\n• JAMAIS d'arrêt brutal (β-bloquants et centraux → effet rebond hypertensif / angor)."
      }
    ]
  }
);

window.PHARMA_DATA.flashcards.push(
  {
    id: "hta_fc_01",
    chapter: "hta",
    tag: "Mécanisme",
    front: "Quelle est la loi d'Ohm appliquée à la pression artérielle, et sur quoi agissent les antihypertenseurs ?",
    frontSub: "Physiopathologie HTA",
    answer: "PA = Résistances périphériques (RP) × Débit cardiaque (DC, avec DC = FC × VES). Les antihypertenseurs baissent les RP (vasodilatateurs/IEC/ARA2/IC), la FC (β-bloquants) ou la volémie (diurétiques).",
    dci: "Toutes les classes antihypertensives",
    classe: "Bases HTA",
    details: [
      { title: "Seuils diagnostiques HTA", body: "≥ 140/90 mmHg au cabinet (sur 3 consultations en 3-6 mois) ou ≥ 135/85 mmHg en automesure (Règle des 3 : 3 mesures matin, 3 soir, pendant 3 jours). HTA sévère (> 180/110) = traitement immédiat." }
    ]
  },
  {
    id: "hta_fc_02",
    chapter: "hta",
    tag: "Mécanisme",
    front: "Pourquoi les IEC (-pril) donnent-ils une toux sèche persistante alors que les ARA2 (-sartan) non ?",
    frontSub: "Système Rénine-Angiotensine-Aldostérone",
    answer: "Les IEC bloquent l'ECA, qui dégrade normalement la bradykinine → la bradykinine s'accumule et irrite les bronches (toux sèche). Les ARA2 bloquent uniquement le récepteur AT1 sans toucher à la bradykinine.",
    dci: "Ramipril (Triatec®), Périndopril (Coversyl®) vs Candésartan (Kenzen®), Valsartan (Tareg®)",
    classe: "IEC vs ARA2 (Sartans)",
    details: [
      { title: "Points communs IEC / ARA2", body: "1ère intention HTA, risque d'HYPERKALIÉMIE (baisse d'aldostérone), contre-indiqués pendant la GROSSESSE et l'allaitement, éviter les AINS." }
    ]
  },
  {
    id: "hta_fc_03",
    chapter: "hta",
    tag: "Effets indésirables",
    front: "Quels sont les 3 effets indésirables typiques des inhibiteurs calciques en -dipine (ex. Amlodipine / Amlor®) ?",
    frontSub: "Vasodilatateurs artériels",
    answer: "Œdèmes des membres inférieurs (chevilles), céphalées et flush facial (bouffées de chaleur) + tachycardie réflexe possible.",
    dci: "Amlodipine (Amlor®), Nicardipine (Loxen®), Nifédipine (Adalate®)",
    classe: "Inhibiteurs calciques DHP",
    details: [
      { title: "Différence avec Diltiazem / Vérapamil", body: "Diltiazem (Tildiem®) et Vérapamil (Isoptine®) ont un tropisme cardiaque → ils ralentissent la FC (bradycardisants, anti-arythmiques)." }
    ]
  },
  {
    id: "hta_fc_04",
    chapter: "hta",
    tag: "Surveillance IDE",
    front: "Diurétiques thiazidiques (Hydrochlorothiazide, Indapamide) : quel est l'effet sur la kaliémie et à quel moment les prendre ?",
    frontSub: "Esidrex®, Fludex®, Cokenzen®",
    answer: "Ils provoquent une HYPOKALIÉMIE (et hyponatrémie, hypercalcémie). À prendre le MATIN pour éviter les réveils nocturnes (nycturie).",
    dci: "Hydrochlorothiazide (Esidrex®), Indapamide (Fludex®)",
    classe: "Diurétiques thiazidiques (1ère intention HTA)",
    details: [
      { title: "Pourquoi les associer aux IEC/ARA2 ?", body: "Complémentarité des EI : IEC/ARA2 (hyperkaliémiant) + Thiazidique (hypokaliémiant) s'équilibrent, et 1 seul comprimé améliore l'observance." }
    ]
  },
  {
    id: "hta_fc_05",
    chapter: "hta",
    tag: "Surveillance IDE",
    front: "Bêta-bloquants (-lol) : quelles sont les 2 constantes à vérifier avant administration et les 2 contre-indications absolues ?",
    frontSub: "Bisoprolol (Bisoce®), Aténolol, Propranolol...",
    answer: "Constantes : Fréquence cardiaque (bradycardie) ET Pression artérielle. CI absolues : ASTHME (même cardiosélectifs !) et syndrome de Raynaud sévère.",
    dci: "Bisoprolol (Bisoce®), Métoprolol, Aténolol, Propranolol (Avlocardyl®)",
    classe: "Bêta-bloquants",
    details: [
      { title: "Autres vigilances", body: "Diabète (masquent l'hypoglycémie), impuissance (risque d'inobservance), JAMAIS d'arrêt brutal (effet rebond)." }
    ]
  },
  {
    id: "hta_fc_06",
    chapter: "hta",
    tag: "Surveillance IDE",
    front: "Comment définit-on l'hypotension orthostatique, risque majeur en début de traitement antihypertenseur ?",
    frontSub: "Surveillance IDE HTA",
    answer: "Chute de PAS ≥ 20 mmHg et/ou de PAD ≥ 10 mmHg dans les 5 minutes suivant le passage de la position allongée à debout (risque de chute, vertiges, confusion).",
    dci: "Surtout Alpha-bloquants (Urapidil, Prazosine) et tous les antihypertenseurs",
    classe: "Surveillance HTA",
    details: [
      { title: "Éducation patient", body: "Se lever progressivement (s'asseoir au bord du lit puis se lever), bien s'hydrater (surtout sujet âgé), éviter les AINS en automédication." }
    ]
  },
  {
    id: "hta_fc_07",
    chapter: "hta",
    tag: "DCI ↔ Classe",
    front: "Pourquoi faut-il être très vigilant lors d'une substitution entre Coversyl® et un générique de Périndopril ?",
    frontSub: "Piège d'équivalence de sels (TD HTA)",
    answer: "Ce sont deux sels différents : Coversyl® 2,5 / 5 / 10 mg (sel d'arginine) correspond à Périndopril générique 2 / 4 / 8 mg (sel de tert-butylamine).",
    dci: "Périndopril (Coversyl® vs génériques)",
    classe: "IEC (-pril)",
    details: [
      { title: "Autres équivalences citées au TD", body: "Ofloxacine 200 mg PO ≈ 200 mg IV ; Morphine 30 mg PO ≈ 10 mg IV. Toujours vérifier les équivalences avant toute substitution !" }
    ]
  },
  {
    id: "hta_fc_08",
    chapter: "hta",
    tag: "DCI ↔ Classe",
    front: "Diltiazem (Tildiem®) et Vérapamil (Isoptine®) vs Amlodipine (Amlor®) : quelle différence d'effet sur la fréquence cardiaque ?",
    frontSub: "Inhibiteurs calciques (non-DHP vs DHP)",
    answer: "Amlodipine (-dipine) a un tropisme vasculaire → tachycardie réflexe possible. Diltiazem et Vérapamil ont un tropisme cardiaque → BRADYCARDISANTS (anti-arythmiques, anti-angoreux).",
    dci: "Diltiazem (Tildiem®), Vérapamil (Isoptine®) vs Amlodipine (Amlor®), Nicardipine (Loxen®)",
    classe: "Inhibiteurs calciques",
    details: [
      { title: "Association complémentaire", body: "Inhibiteur calcique DHP (tachycardisant) + β-bloquant (bradycardisant) : ex. Tenordate®, Logimax®." }
    ]
  },
  {
    id: "hta_fc_09",
    chapter: "hta",
    tag: "Éducation",
    front: "Quelles sont les Règles Hygiéno-Diététiques (RHD) de 1ère ligne dans l'HTA, et quelle est la « règle des 3 » en automesure ?",
    frontSub: "Prise en charge initiale HTA",
    answer: "RHD : sel < 5 g/j, arrêt tabac, activité physique, perte de poids, modération alcool, fruits/légumes (K+). Règle des 3 : 3 mesures le matin, 3 le soir, pendant 3 jours (seuil HTA ≥ 135/85 mmHg).",
    dci: "Mesures non médicamenteuses (1ère étape systématique)",
    classe: "RHD & Automesure HTA",
    details: [
      { title: "HTA blouse blanche vs HTA sévère", body: "Blouse blanche = élevée au cabinet mais < 135/85 à domicile → pas de médicament d'emblée, RHD + suivi annuel. HTA sévère (> 180/110) → médicament immédiat + RHD." }
    ]
  },
  {
    id: "hta_fc_10",
    chapter: "hta",
    tag: "Mécanisme",
    front: "Comment agissent les alpha-bloquants (Urapidil, Prazosine) et les dérivés nitrés (Trinitrine / Natispray®) ?",
    frontSub: "Antihypertenseurs de 2e intention & urgences",
    answer: "Alpha-bloquants : bloquent les récepteurs α1 vasculaires → vasodilatation (↓ RP ; EI : hypotension orthostatique +++). Dérivés nitrés : vasodilatation directe (angor, urgences HTA ; EI : céphalées, tachycardie).",
    dci: "Urapidil (Eupressyl®), Prazosine (Minipress®) · Trinitrine (Natispray®, Nitriderm®)",
    classe: "Alpha-bloquants & Dérivés nitrés",
    details: [
      { title: "Et les centraux (Clonidine / Catapressan®, Aldomet®) ?", body: "Freinent le tonus sympathique dans le bulbe rachidien → sédation (prudence conduite/alcool) et EFFET REBOND hypertensif si arrêt brutal." }
    ]
  }
);

window.PHARMA_DATA.qcms.push(
  {
    id: "hta_qcm_01",
    chapter: "hta",
    source: "TD Stabilisation",
    context: "M. V., 75 ans, asthmatique équilibré et diabétique de type 2, présente une HTA confirmée à 160/95 mmHg malgré les RHD. Le médecin lui prescrit ramipril (Triatec®) et amlodipine (Amlor®).",
    question: "Quelles propositions sont exactes concernant ce traitement ?",
    options: [
      { letter: "A", text: "Le ramipril est un IEC qui diminue la production d'angiotensine II et d'aldostérone", correct: true, explain: "Vrai : vasodilatation + fuite hydrosodée + rétention de potassium." },
      { letter: "B", text: "Le ramipril expose à un risque d'hypokaliémie nécessitant une supplémentation en potassium", correct: false, explain: "Faux : la baisse d'aldostérone entraîne une rétention de K+ → risque d'HYPERKALIÉMIE !" },
      { letter: "C", text: "Un bêta-bloquant comme le bisoprolol aurait été contre-indiqué chez ce patient en raison de son asthme", correct: true, explain: "Vrai : l'asthme est une contre-indication absolue aux β-bloquants (même cardiosélectifs)." },
      { letter: "D", text: "L'amlodipine est un inhibiteur calcique diminuant les résistances périphériques et pouvant donner des œdèmes des membres inférieurs", correct: true, explain: "Vrai : les -dipines dilatent les artérioles (EI : œdèmes MI, céphalées, flush)." },
      { letter: "E", text: "Une toux sèche persistante sous ramipril peut justifier un relais par un ARA2 (sartan)", correct: true, explain: "Vrai : la toux est liée à la bradykinine sous IEC et disparaît sous sartan." }
    ],
    mechanism: "Le ramipril bloque l'ECA (SRAA) → ↓ angiotensine II, ↓ aldostérone (K+ ↑), ↑ bradykinine (toux). L'amlodipine bloque les canaux Ca²⁺ vasculaires → relaxation artérielle (↓ RP).",
    keyTakeaway: "IEC (-pril) = hyperkaliémie + toux sèche · Asthme = CI β-bloquants · -dipine = œdèmes MI + flush."
  },
  {
    id: "hta_qcm_02",
    chapter: "hta",
    source: "TD Stabilisation",
    context: "M. M., 70 ans, est traité par Cokenzen® 8 mg/12,5 mg (association fixe de candésartan et d'hydrochlorothiazide).",
    question: "Quelles propositions concernant cette association sont exactes ?",
    options: [
      { letter: "A", text: "L'hydrochlorothiazide est un diurétique thiazidique de 1ère intention dans l'HTA", correct: true, explain: "Vrai : il inhibe le cotransporteur Na+/Cl- rénal → baisse progressive de la volémie." },
      { letter: "B", text: "L'association candésartan + hydrochlorothiazide permet d'équilibrer leurs effets opposés sur la kaliémie", correct: true, explain: "Vrai : ARA2 hyperkaliémiant + thiazidique hypokaliémiant." },
      { letter: "C", text: "L'inconvénient d'une association fixe est l'impossibilité d'ajuster séparément les doses des deux molécules", correct: true, explain: "Vrai : avantage = meilleure observance (1 comprimé), inconvénient = doses liées." },
      { letter: "D", text: "Ce traitement doit être pris préférentiellement le soir au coucher", correct: false, explain: "Faux : présence d'un diurétique → prise le MATIN pour éviter la nycturie." },
      { letter: "E", text: "L'automédication par AINS (ibuprofène) est déconseillée en raison du risque rénal", correct: true, explain: "Vrai : l'association ARA2 + diurétique + AINS expose à une insuffisance rénale aiguë." }
    ],
    mechanism: "Le candésartan bloque les récepteurs AT1 (vasodilatation, ↓ aldostérone) et l'HCTZ augmente l'excrétion rénale de Na+ et d'eau (↓ volume circulant). Deux actions complémentaires sur la loi d'Ohm (PA = RP × DC).",
    keyTakeaway: "Thiazidique = matin + surveiller iono/rein · Association ARA2+HCTZ = K+ équilibré + bonne observance · Zéro AINS."
  },
  {
    id: "hta_qcm_03",
    chapter: "hta",
    source: "TD Stabilisation",
    context: "Vous prenez en charge un patient hospitalisé sous bisoprolol (Bisoce®) et clonidine (Catapressan®).",
    question: "Quelles propositions sont exactes ?",
    options: [
      { letter: "A", text: "Les bêta-bloquants (suffixe -lol) nécessitent de surveiller la fréquence cardiaque et la pression artérielle", correct: true, explain: "Vrai : ils sont bradycardisants (blocage β1 cardiaque)." },
      { letter: "B", text: "L'arrêt brutal de la clonidine (inhibiteur sympathique central) expose à un effet rebond hypertensif", correct: true, explain: "Vrai : jamais d'arrêt brutal pour les centraux et les β-bloquants." },
      { letter: "C", text: "Les bêta-bloquants sont formellement contre-indiqués chez tout patient diabétique", correct: false, explain: "Faux : ce n'est pas une CI absolue, mais une précaution d'emploi (ils masquent les signes d'hypoglycémie)." },
      { letter: "D", text: "Les bêta-bloquants cardiosélectifs peuvent être prescrits sans risque chez le patient asthmatique", correct: false, explain: "Faux : l'asthme reste une contre-indication absolue même pour les cardiosélectifs !" }
    ],
    mechanism: "Le bisoprolol bloque les récepteurs β1 cardiaques (↓ FC, ↓ contractilité, ↓ rénine) et la clonidine diminue le tonus sympathique central dans le bulbe rachidien.",
    keyTakeaway: "β-bloquants = FC + PA, CI Asthme/Raynaud sévère, prudence diabète · Centraux = sédation + rebond HTA à l'arrêt."
  },
  {
    id: "hta_qcm_04",
    chapter: "hta",
    source: "TD Stabilisation",
    context: "Vous révisez la physiopathologie de l'HTA (Loi d'Ohm) et les critères diagnostiques avec un patient de 62 ans qui a une PA à 152/94 mmHg lors d'une première consultation.",
    question: "Quelles affirmations sont exactes ?",
    options: [
      { letter: "A", text: "Selon la loi d'Ohm, PA = Résistances périphériques (RP) × Débit cardiaque (DC)", correct: true, explain: "Vrai : la PA augmente si la FC, la volémie ou la vasoconstriction (RP) augmentent." },
      { letter: "B", text: "Une vasoconstriction diminue les résistances périphériques", correct: false, explain: "Faux : une vasoconstriction rétrécit le calibre artériel et AUGMENTE les résistances périphériques (donc la PA)." },
      { letter: "C", text: "Le diagnostic d'HTA au cabinet se confirme sur 3 consultations successives sur 3 à 6 mois (≥ 140/90 mmHg)", correct: true, explain: "Vrai : ou par automesure à domicile selon la règle des 3 (seuil ≥ 135/85 mmHg)." },
      { letter: "D", text: "Un traitement médicamenteux doit être instauré immédiatement dès la première mesure à 152/94 mmHg", correct: false, explain: "Faux : traitement immédiat seulement si HTA sévère (> 180/110 mmHg) ; sinon confirmation + RHD d'abord." },
      { letter: "E", text: "Les organes cibles menacés par l'HTA chronique sont principalement le cerveau, le cœur et les reins", correct: true, explain: "Vrai : risque d'AVC, IC, IDM, insuffisance rénale, rétinopathie." }
    ],
    mechanism: "L'HTA chronique rigidifie les grosses artères et épaissit les petites artères, altérant la perfusion du cerveau, du cœur et des reins.",
    keyTakeaway: "PA = RP × DC · Diagnostic sur 3 consultations (≥140/90) ou automesure (≥135/85) · RHD toujours en 1ère étape."
  }
);
