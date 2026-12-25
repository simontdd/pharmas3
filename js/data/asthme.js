window.PHARMA_DATA = window.PHARMA_DATA || { flashcards: [], qcms: [], fiches: [] };

window.PHARMA_DATA.fiches.push(
  {
    id: "ast_f_csi",
    chapter: "asthme",
    classe: "Corticoïdes inhalés (CSI) — Traitement de fond",
    badge: "Anti-inflammatoire · Fond Asthme",
    summary: "Traitement de fond indispensable de l'asthme persistant (action anti-inflammatoire locale). Délai long (≥ 10 j, max 6 sem). Toujours RINCER LA BOUCHE après.",
    drugs: [
      { dci: "Budésonide", brands: "Pulmicort® (Turbuhaler®)", note: "Utilisable pendant la grossesse quel que soit le terme" },
      { dci: "Béclométasone", brands: "Beclojet®, Becotide®, QvarSpray®", note: "CSI classique (et assoc. Innovair®)" },
      { dci: "Fluticasone / Mométasone / Ciclésonide", brands: "Flixotide® / Asmanex® / Alvesco®", note: "CSI (et assoc. Seretide®, Flutiform®, Relvar®)" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment ça agit (Mécanisme)",
        content: "• Voie génomique : récepteur intracellulaire GR → noyau → ↑ lipocortine (annexine 1) qui bloque la phospholipase A2 (stoppe prostaglandines ET leucotriènes) + ↓ cytokines inflammatoires.\n• Voie non génomique : empêche le remodelage bronchique.\n• Bonus clé : restaure la sensibilité des récepteurs β2-adrénergiques (d'où l'association CSI + LABA)."
      },
      {
        icon: "⚠️",
        title: "Délai d'action, EI & Règles clés",
        content: "• Délai : minimum 10 jours (effet max à 6 semaines) → prendre TOUS LES JOURS même sans symptômes !\n• EI locaux (les plus fréquents) : CANDIDOSE OROPHARYNGÉE (mycose buccale) et raucité de la voix (dysphonie) → RINCER LA BOUCHE à l'eau après chaque inhalation.\n• EI systémiques (fortes doses) : freination surrénalienne, retard de croissance chez l'enfant.\n• BPCO : JAMAIS de CSI en monothérapie (uniquement stades 3-4 avec exacerbations, en association)."
      }
    ]
  },
  {
    id: "ast_f_b2",
    chapter: "asthme",
    classe: "Bronchodilatateurs β2-mimétiques (SABA · LABA · ultra-LABA)",
    badge: "Agonistes β2 · Crise & Fond",
    summary: "Stimulent les récepteurs β2 des bronches → relaxation du muscle lisse = bronchodilatation rapide. SABA = secours (crise) ; LABA = fond (toujours + CSI dans l'asthme).",
    drugs: [
      { dci: "Salbutamol / Terbutaline", brands: "Ventoline® / Bricanyl®", note: "SABA (courte durée 4-6h, délai qq min) — TRAITEMENT DE CRISE" },
      { dci: "Formotérol", brands: "Foradil® (+ Symbicort®, Innovair®)", note: "LABA (12h) à DÉLAI RAPIDE → fond + crise possible si assoc. CSI" },
      { dci: "Salmétérol", brands: "Sérévent® (+ Seretide®)", note: "LABA (12h) à délai LONG — fond uniquement" },
      { dci: "Indacatérol / Olodatérol", brands: "Onbrez® / Striverdi®", note: "Ultra-LABA (> 24h) — traitement de fond BPCO" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment ça agit (Mécanisme)",
        content: "Agonistes des récepteurs β2-adrénergiques des cellules musculaires lisses bronchiques → régulation du Ca²⁺ intracellulaire → relaxation rapide = bronchodilatation.\n(Récepteurs β2 aussi présents sur cœur, utérus [effet tocolytique] et foie [glycogénolyse])."
      },
      {
        icon: "⚠️",
        title: "Effets indésirables & Surveillance IDE",
        content: "• EI fréquents : TACHYCARDIE / palpitations, TREMBLEMENTS des extrémités, céphalées, crampes, HYPERGLYCÉMIE, HYPOKALIÉMIE (piège exam !).\n• Surveillance : TA, pouls, ECG, kaliémie, glycémie, et fréquence de recours à la Ventoline® (recours fréquent = asthme NON CONTRÔLÉ).\n• Interactions : antagonisme avec les β-bloquants (asthme = CI β-bloquants ; éviter aspirine et AINS)."
      }
    ]
  },
  {
    id: "ast_f_anti",
    chapter: "asthme",
    classe: "Anticholinergiques (SAMA / LAMA) · Théophylline · Dispositifs",
    badge: "BPCO · Crise grave · Technique",
    summary: "Anticholinergiques bloquent M1/M2/M3 (base du traitement de fond BPCO) ; Théophylline = 2e intention à marge étroite ; Technique d'inhalation = clé du succès.",
    drugs: [
      { dci: "Bromure d'ipratropium", brands: "Atrovent®", note: "SAMA (5-6h) — crise d'asthme aiguë grave (en association)" },
      { dci: "Tiotropium / Uméclidinium / Glycopyrronium", brands: "Spiriva® / Incruse® / Seebri®", note: "LAMA (> 24h) — traitement de fond BPCO (+ assoc. Ultibro®, Anoro®, Spiolto®)" },
      { dci: "Théophylline / Aminophylline", brands: "Dilatrane LP®, Théostat LP® / Aminophylline® IV", note: "Xanthine (inh. phosphodiestérases) — 2e intention, MARGE ÉTROITE" },
      { dci: "Montélukast", brands: "Singulair®", note: "Anti-leucotriène (complément asthme)" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Mécanismes (Anticholinergiques & Théophylline)",
        content: "• Anticholinergiques (SAMA/LAMA) : bloquent les récepteurs muscariniques M1-M3 → suppriment la bronchoconstriction parasympathique et diminuent la sécrétion de mucus. Synergiques avec les LABA dans la BPCO.\n• Théophylline : inhibe les phosphodiestérases (bronchodilatation + anti-inflammatoire). Métabolisme CYP450 → nombreuses interactions, dosage de la théophyllinémie, CI enfant < 30 mois et porphyrie."
      },
      {
        icon: "⚠️",
        title: "Effets indésirables atropiniques (SAMA/LAMA)",
        content: "Sécheresse buccale, constipation, rétention urinaire/dysurie, glaucome / vision floue, tachycardie / FA, confusion.\nVaccination BPCO (TD 2025) : Prevenar® 20 (dose unique) + Grippe et Covid tous les ans."
      },
      {
        icon: "💨",
        title: "Technique d'inhalation (Éducation IDE +++ )",
        content: "1) Expirer à fond (JAMAIS dans un inhalateur de poudre sèche !).\n2) Inspirer profondément par la bouche :\n   • Spray (aérosol-doseur) : coordination main-poumon (sinon chambre d'inhalation ou Autohaler®).\n   • Poudre sèche (Turbuhaler®, Diskus®, Ellipta®) : pas de coordination, mais dépend du débit inspiratoire et craint l'humidité.\n3) Retenir sa respiration 5 à 10 secondes.\n4) Rincer la bouche si CSI."
      }
    ]
  }
);

window.PHARMA_DATA.flashcards.push(
  {
    id: "ast_fc_01",
    chapter: "asthme",
    tag: "DCI ↔ Classe",
    front: "Asthme : quelle différence entre Salbutamol (Ventoline®) et Budésonide (Pulmicort®), et quelle particularité a le Formotérol ?",
    frontSub: "Crise vs Fond",
    answer: "Salbutamol = SABA (bronchodilatateur de CRISE, qq min). Budésonide = CSI (anti-inflammatoire de FOND, délai ≥ 10 j, max 6 sem). Formotérol = LABA (12h) à DÉLAI RAPIDE (utilisable fond + crise avec CSI, ex. Symbicort®).",
    dci: "Salbutamol (Ventoline®), Budésonide (Pulmicort®), Formotérol (Foradil®, Symbicort®)",
    classe: "SABA / CSI / LABA",
    details: [
      { title: "Grossesse", body: "Le budésonide inhalé est utilisable pendant la grossesse quel que soit le terme. Dans l'asthme, un LABA est TOUJOURS associé à un CSI." }
    ]
  },
  {
    id: "ast_fc_02",
    chapter: "asthme",
    tag: "Effets indésirables",
    front: "Quels sont les effets indésirables métaboliques et cardiaques des β2-mimétiques (Salbutamol, Formotérol) ?",
    frontSub: "Piège classique du TD Asthme",
    answer: "Tachycardie / palpitations, tremblements des extrémités, céphalées, HYPERGLYCÉMIE et HYPOKALIÉMIE (pas hyperkaliémie !).",
    dci: "Salbutamol (Ventoline®), Terbutaline (Bricanyl®), Formotérol",
    classe: "Agonistes β2-adrénergiques",
    details: [
      { title: "Surveillance IDE", body: "TA, pouls, ECG, kaliémie, glycémie, tremblements, et fréquence de recours au traitement de secours (si fréquent = asthme non contrôlé)." }
    ]
  },
  {
    id: "ast_fc_03",
    chapter: "asthme",
    tag: "Éducation",
    front: "Quels sont les 2 effets indésirables locaux majeurs des corticoïdes inhalés (CSI) et comment les prévenir ?",
    frontSub: "Éducation patient asthme",
    answer: "Candidose oropharyngée (mycose buccale) et raucité de la voix (dysphonie). Prévention : RINCER LA BOUCHE à l'eau après chaque inhalation (ou inhaler avant le repas).",
    dci: "Budésonide, Béclométasone, Fluticasone",
    classe: "Corticoïdes inhalés (CSI)",
    details: [
      { title: "Technique d'inhalation", body: "Expirer à fond (jamais dans un système poudre), inspirer profondément, retenir 5 à 10 secondes. Ne jamais souffler ni laver un inhalateur de poudre sèche (craint l'humidité)." }
    ]
  },
  {
    id: "ast_fc_04",
    chapter: "asthme",
    tag: "DCI ↔ Classe",
    front: "Quelle est la différence physiopathologique et thérapeutique entre Asthme et BPCO ?",
    frontSub: "TD Asthme & BPCO 2025",
    answer: "Asthme = bronchoconstriction RÉVERSIBLE (fond = CSI ± LABA). BPCO = obstruction NON complètement réversible liée au tabac (fond = LABA + LAMA ; JAMAIS de CSI seul ; vaccins Prevenar 20 + Grippe + Covid).",
    dci: "LAMA : Tiotropium (Spiriva®), Uméclidinium (Incruse®), Glycopyrronium (Seebri®)",
    classe: "Asthme vs BPCO",
    details: [
      { title: "Médicaments à éviter dans l'asthme", body: "Aspirine, AINS et β-bloquants (risque de bronchospasme / crise d'asthme)." }
    ]
  },
  {
    id: "ast_fc_05",
    chapter: "asthme",
    tag: "Surveillance IDE",
    front: "Quels effets indésirables surveiller sous anticholinergiques inhalés (Atrovent®, Spiriva®) ?",
    frontSub: "Antagonistes muscariniques M1-M3",
    answer: "Effets atropiniques : sécheresse buccale, constipation, rétention urinaire, glaucome / troubles visuels, tachycardie / FA, confusion.",
    dci: "Ipratropium (Atrovent®), Tiotropium (Spiriva®)",
    classe: "Anticholinergiques (SAMA / LAMA)",
    details: [
      { title: "Mécanisme", body: "Bloquent les récepteurs muscariniques M1-M3 → inhibent la bronchoconstriction parasympathique et réduisent la sécrétion de mucus." }
    ]
  },
  {
    id: "ast_fc_06",
    chapter: "asthme",
    tag: "Mécanisme",
    front: "Pourquoi associe-t-on toujours un corticoïde inhalé (CSI) à un LABA dans le traitement de fond de l'asthme ?",
    frontSub: "Synergie pharmacodynamique CSI + LABA",
    answer: "L'inflammation chronique désensibilise les récepteurs β2 : les CSI calment l'inflammation (via lipocortine/PLA2) et restaurent la sensibilité des récepteurs β2 aux bronchodilatateurs.",
    dci: "Symbicort® (budésonide + formotérol), Seretide® (fluticasone + salmétérol), Innovair® (béclométasone + formotérol)",
    classe: "Associations fixes CSI + LABA",
    details: [
      { title: "Différence Formotérol vs Salmétérol", body: "Formotérol (Symbicort®, Innovair®) agit vite (délai court) → utilisable en fond + crise selon prescription. Salmétérol (Seretide®) a un délai long → fond uniquement." }
    ]
  },
  {
    id: "ast_fc_07",
    chapter: "asthme",
    tag: "Surveillance IDE",
    front: "Théophylline (Dilatrane LP®, Théostat LP®) : quel est son mécanisme, sa marge thérapeutique et ses signes de surdosage ?",
    frontSub: "Bronchodilatateur de 2e intention (Xanthine)",
    answer: "Inhibiteur des phosphodiestérases à MARGE THÉRAPEUTIQUE ÉTROITE (dosage théophyllinémie, CYP450). Surdosage : tachycardie, arythmie, excitation, insomnie, céphalées, nausées/vomissements.",
    dci: "Théophylline LP (Dilatrane®, Théostat®), Aminophylline® IV",
    classe: "Xanthines",
    details: [
      { title: "Contre-indications", body: "Enfant < 30 mois et porphyrie. Nombreuses interactions avec les inducteurs et inhibiteurs du CYP450." }
    ]
  },
  {
    id: "ast_fc_08",
    chapter: "asthme",
    tag: "Éducation",
    front: "Aérosol-doseur (spray) vs Inhalateur de poudre sèche (Turbuhaler®, Diskus®) : quelles différences techniques expliquer au patient ?",
    frontSub: "Éducation thérapeutique IDE",
    answer: "Spray : nécessite une coordination main-poumon (sinon chambre d'inhalation ou Autohaler®). Poudre sèche : pas de coordination, mais nécessite un bon débit inspiratoire et craint l'humidité (ne jamais souffler dedans ni laver).",
    dci: "Ventoline® (spray) vs Pulmicort Turbuhaler®, Symbicort®, Spiriva® (poudre)",
    classe: "Dispositifs d'inhalation",
    details: [
      { title: "Les 3 étapes communes", body: "1) Expirer à fond loin de l'inhalateur · 2) Inspirer profondément par la bouche · 3) Bloquer la respiration 5 à 10 secondes (+ rincer la bouche si CSI)." }
    ]
  },
  {
    id: "ast_fc_09",
    chapter: "asthme",
    tag: "DCI ↔ Classe",
    front: "À quelle classe appartiennent Indacatérol (Onbrez®), Tiotropium (Spiriva®) et Montélukast (Singulair®) ?",
    frontSub: "DCI ↔ Classe respiratoire",
    answer: "Indacatérol = ultra-LABA (> 24h, BPCO) ; Tiotropium = LAMA anticholinergique (> 24h, BPCO) ; Montélukast = antagoniste des récepteurs des leucotriènes (complément asthme).",
    dci: "Indacatérol (Onbrez®), Olodatérol (Striverdi®), Tiotropium (Spiriva®), Montélukast (Singulair®)",
    classe: "Ultra-LABA · LAMA · Anti-leucotriènes",
    details: [
      { title: "Associations BPCO", body: "Ultibro® (indacatérol + glycopyrronium), Anoro Ellipta® (vilantérol + uméclidinium), Spiolto® (olodatérol + tiotropium)." }
    ]
  }
);

window.PHARMA_DATA.qcms.push(
  {
    id: "ast_qcm_01",
    chapter: "asthme",
    source: "TD Stabilisation",
    context: "Mme F., 28 ans, enceinte de 4 mois, est traitée pour son asthme par Symbicort Turbuhaler® (budésonide + formotérol). Elle se plaint de tremblements des mains et d'une mycose buccale.",
    question: "Quelles propositions sont exactes ?",
    options: [
      { letter: "A", text: "Les tremblements des extrémités sont un effet indésirable du formotérol (β2-mimétique)", correct: true, explain: "Vrai : tachycardie, céphalées, tremblements, hyperglycémie et hypokaliémie sont des EI des β2-mimétiques." },
      { letter: "B", text: "Le formotérol peut provoquer une hyperkaliémie", correct: false, explain: "Faux : les β2-mimétiques provoquent une HYPOKALIÉMIE (et une hyperglycémie)." },
      { letter: "C", text: "Il faut lui rappeler de se rincer systématiquement la bouche à l'eau après chaque inhalation de Symbicort®", correct: true, explain: "Vrai : prévient la candidose buccale et la dysphonie liées au corticoïde inhalé (budésonide)." },
      { letter: "D", text: "Le budésonide inhalé est contre-indiqué pendant la grossesse et doit être arrêté immédiatement", correct: false, explain: "Faux : le budésonide peut être utilisé pendant la grossesse quel que soit le terme (un asthme non contrôlé est bien plus dangereux)." },
      { letter: "E", text: "Le Turbuhaler® est un inhalateur de poudre sèche : il ne faut jamais souffler dedans ni le laver à l'eau", correct: true, explain: "Vrai : la poudre sèche craint l'humidité." }
    ],
    mechanism: "Le budésonide (CSI) bloque l'inflammation bronchique via la lipocortine/PLA2 et restaure les récepteurs β2 ; le formotérol (LABA à délai rapide) stimule les récepteurs β2 pour dilater les bronches sur 12h.",
    keyTakeaway: "β2-mimétiques = tremblements, tachycardie, hyperglycémie, HYPOKALIÉMIE · CSI = rincer la bouche · Budésonide OK grossesse."
  },
  {
    id: "ast_qcm_02",
    chapter: "asthme",
    source: "TD Stabilisation",
    context: "Vous comparez la prise en charge médicamenteuse de l'asthme et de la BPCO.",
    question: "Quelles propositions sont exactes ?",
    options: [
      { letter: "A", text: "L'asthme se caractérise par une bronchoconstriction réversible et une hypersécrétion de mucus", correct: true, explain: "Vrai : réversible spontanément ou sous traitement, contrairement à la BPCO." },
      { letter: "B", text: "La BPCO se caractérise par une obstruction non complètement réversible pouvant mener à une insuffisance respiratoire chronique", correct: true, explain: "Vrai : liée principalement au tabac." },
      { letter: "C", text: "Dans la BPCO, les corticoïdes inhalés (CSI) constituent le traitement de fond de 1ère intention en monothérapie", correct: false, explain: "Faux : JAMAIS de CSI en monothérapie dans la BPCO ! La base du fond BPCO c'est LABA + LAMA (CSI ajoutés seulement stades 3-4 avec exacerbations)." },
      { letter: "D", text: "Chez le patient BPCO, la vaccination recommandée comprend Prevenar® 20 (dose unique), Grippe et Covid tous les ans", correct: true, explain: "Vrai : recommandation actualisée du TD 2025." },
      { letter: "E", text: "L'aspirine et les AINS sont déconseillés/à éviter en automédication chez l'asthmatique", correct: true, explain: "Vrai : peuvent déclencher un bronchospasme." }
    ],
    mechanism: "Dans l'asthme, l'inflammation (éosinophiles/LT CD4+) répond très bien aux CSI. Dans la BPCO, l'hypertonus parasympathique et l'obstruction répondent avant tout à la double bronchodilatation LABA (β2) + LAMA (anticholinergique M1-M3).",
    keyTakeaway: "Asthme = réversible, fond CSI · BPCO = non totalement réversible, fond LABA+LAMA (jamais CSI seul), Prevenar 20 + Grippe + Covid."
  },
  {
    id: "ast_qcm_03",
    chapter: "asthme",
    source: "TD Stabilisation",
    context: "Un patient asthmatique sous Pulmicort Turbuhaler® (budésonide) et Ventoline® (salbutamol) revient à 3 mois : il fait désormais 3 à 4 crises nocturnes par semaine et redemande des flacons de Ventoline®.",
    question: "Quelles hypothèses et conduites infirmières sont adaptées ?",
    options: [
      { letter: "A", text: "Un recours fréquent au salbutamol traduit un asthme non contrôlé nécessitant une réévaluation médicale", correct: true, explain: "Vrai : le traitement de secours ne doit pas être utilisé fréquemment." },
      { letter: "B", text: "Il faut vérifier l'observance quotidienne du traitement de fond (budésonide) et la technique d'inhalation", correct: true, explain: "Vrai : première cause d'échec thérapeutique dans l'asthme." },
      { letter: "C", text: "Il faut rechercher une nouvelle exposition à un facteur déclenchant (allergène, tabac, AINS, infection)", correct: true, explain: "Vrai : fait partie de l'évaluation globale avant escalade thérapeutique." },
      { letter: "D", text: "On peut lui conseiller d'arrêter le budésonide les jours où il respire bien pour éviter l'accoutumance", correct: false, explain: "Faux : un CSI se prend TOUS LES JOURS même sans symptômes (délai ≥ 10 j, effet max 6 sem)." }
    ],
    mechanism: "Le budésonide agit par régulation génique lente (lipocortine → inhibition de la PLA2) : son arrêt entraîne le retour progressif de l'inflammation bronchique et de l'hyperréactivité.",
    keyTakeaway: "Recours fréquent Ventoline® = asthme non contrôlé → vérifier observance, technique d'inhalation et facteurs déclenchants."
  },
  {
    id: "ast_qcm_04",
    chapter: "asthme",
    source: "Cours S3",
    context: "Un patient BPCO sévère est traité par Spiriva® (tiotropium) et reçoit ponctuellement de la théophylline LP (Dilatrane LP®).",
    question: "Quelles propositions sont exactes ?",
    options: [
      { letter: "A", text: "Le tiotropium est un anticholinergique longue durée d'action (LAMA) bloquant les récepteurs muscariniques M1-M3", correct: true, explain: "Vrai : réduit le tonus parasympathique bronchoconstricteur et le mucus." },
      { letter: "B", text: "Le tiotropium peut provoquer sécheresse buccale, constipation, rétention urinaire et troubles visuels (glaucome)", correct: true, explain: "Vrai : effets indésirables atropiniques classiques." },
      { letter: "C", text: "La théophylline a un index thérapeutique large et ne nécessite aucun dosage sanguin", correct: false, explain: "Faux : marge thérapeutique ÉTROITE + métabolisme CYP450 → dosage de la théophyllinémie et vigilance interactions." },
      { letter: "D", text: "Les signes de surdosage en théophylline associent tachycardie, arythmie, agitation, céphalées et vomissements", correct: true, explain: "Vrai : signes cardiaques, neurologiques et digestifs d'alerte." }
    ],
    mechanism: "Le tiotropium bloque l'acétylcholine sur les récepteurs muscariniques bronchiques ; la théophylline inhibe les phosphodiestérases (relaxation musculaire + anti-inflammatoire) avec une marge très étroite.",
    keyTakeaway: "LAMA (Spiriva®) = effets atropiniques · Théophylline = marge étroite, CYP450, théophyllinémie."
  }
);
