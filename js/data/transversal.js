window.PHARMA_DATA = window.PHARMA_DATA || { flashcards: [], qcms: [], fiches: [] };

window.PHARMA_DATA.fiches.push(
  {
    id: "tr_f_never",
    chapter: "transversal",
    classe: "Never Events médicamenteux (Liste actualisée 2024 — 15 items)",
    badge: "Sécurité des soins · Cœur de métier",
    summary: "Événements indésirables graves évitables qui ne devraient JAMAIS arriver. Actualisés à 15 items en mai 2024 (3 ajouts + 3 mises à jour).",
    drugs: [
      { dci: "KCl injectable", brands: "Chlorure de potassium hypertonique", note: "JAMAIS en IVD pur ! Toujours diluer + contrôler le débit" },
      { dci: "Méthotrexate PO/SC (hors cancéro)", brands: "Novatrex®, Metoject®", note: "1 SEULE prise par SEMAINE (jamais quotidienne !)" },
      { dci: "Insuline & Anticoagulants", brands: "Médicaments à Haut Risque (MHR)", note: "Vérifier type, UI, dose, voie, surveillance" },
      { dci: "Fluoropyrimidines / Méthadone / Colchicine", brands: "3 AJOUTS 2024", note: "DPD obligatoire avant 5-FU ; doses/CI/interactions méthadone & colchicine" },
      { dci: "Morphiniques / PCA / Pompes / SAP", brands: "Dispositifs d'administration", note: "Double contrôle de programmation (débit, concentration, bolus)" }
    ],
    sections: [
      {
        icon: "🆕",
        title: "Les 3 nouveaux Never Events (Mai 2024)",
        content: "1) Fluoropyrimidines (5-FU, capécitabine) SANS recherche de déficit en DPD → dosage DPD obligatoire avant initiation.\n2) Méthadone : erreur d'utilisation (doses, CI, interactions).\n3) Colchicine : erreur d'utilisation (respect schémas posologiques, interactions, vigilance IR/IH)."
      },
      {
        icon: "🔄",
        title: "Les 3 Never Events mis à jour en 2024",
        content: "4) Erreur de programmation des pompes / SAP / PCA (morphiniques, insuline, sédatifs).\n5) Méthotrexate PO ou SC hors cancérologie : erreur de rythme → STRICTEMENT 1 fois/semaine.\n6) Anesthésie/Réa au bloc : confusion éphédrine/épinéphrine, kétamine/eskétamine, curares."
      },
      {
        icon: "🚨",
        title: "Les 9 autres Never Events essentiels",
        content: "• KCl injectable (jamais IVD pur, arrêt cardiaque).\n• Insuline (type + UI) & Anticoagulants (risque hémorragique).\n• Erreur de voie : intrathécale au lieu d'IV (vinca-alcaloïdes) ; parentérale au lieu d'orale/entérale.\n• Préparation d'injectables à risque (calculs de dose/concentration) & surdosage anticancéreux (pédiatrie).\n• Surdosage lidocaïne IV · Erreur de gaz médical · Confusion unidoses plastique (« une dosette peut en cacher une autre »)."
      }
    ]
  },
  {
    id: "tr_f_pkpd",
    chapter: "transversal",
    classe: "Rappels S1 — Pharmacodynamie & Pharmacocinétique (10 % de l'épreuve)",
    badge: "Bases S1 · ADME & Cibles",
    summary: "Pharmacodynamie = ce que le médicament fait à l'organisme (agoniste/antagoniste). Pharmacocinétique = ce que l'organisme fait au médicament (ADME).",
    drugs: [
      { dci: "Agoniste vs Antagoniste", brands: "Ex. Salbutamol, Morphine vs β-bloquants, Naloxone", note: "Agoniste = active le récepteur ; Antagoniste = bloque sans activer" },
      { dci: "Inducteurs CYP450", brands: "Rifampicine, Carbamazépine, Phénytoïne", note: "Accélèrent le métabolisme → risque de SOUS-DOSAGE" },
      { dci: "Inhibiteurs CYP450", brands: "Jus de pamplemousse, macrolides, azolés", note: "Bloquent le métabolisme → risque de SURDOSAGE immédiat" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Pharmacodynamie (Cibles & Interactions)",
        content: "• 3 cibles spécifiques : canaux ioniques (bloqueurs), enzymes (inhibiteurs ex. AINS/COX), récepteurs (agoniste active / antagoniste compétitif bloque).\n• Effet secondaire = lié au mode d'action (prévisible, effet classe).\n• Interactions PD : ne jamais associer 2 médicaments sur la même cible (ex. 2 AINS) ni agoniste + antagoniste (sauf antidote compétitif : naloxone/morphine, flumazénil/BZD)."
      },
      {
        icon: "🔄",
        title: "Pharmacocinétique (ADME & 5 Demi-vies)",
        content: "• Absorption = Résorption + Effet de Premier Passage (EPP hépatique en voie orale ; pas d'EPP hépatique en IV, sublingual, IM, SC).\n• Distribution : seule la FRACTION LIBRE (non liée à l'albumine) est active.\n• Métabolisme (CYP450) : Inducteur = sous-dosage (délai qq jours) ; Inhibiteur = surdosage (immédiat).\n• Élimination : État d'équilibre atteint après ~5 T1/2 ; élimination quasi totale après 5 à 7 T1/2.\n• Marge thérapeutique étroite (ex. lithium, AVK, vancomycine, aminosides) → dosages sanguins indispensables."
      }
    ]
  },
  {
    id: "tr_f_cort",
    chapter: "transversal",
    classe: "Rappels S1 — Glucocorticoïdes (Corticoïdes)",
    badge: "Anti-inflammatoires stéroïdiens · S1",
    summary: "Bloquent la phospholipase A2 (récepteur intracellulaire) → anti-inflammatoire puissant + immunosuppresseur. Prise le MATIN, arrêt PROGRESSIF.",
    drugs: [
      { dci: "Hydrocortisone", brands: "Action courte (8-12h)", note: "Pouvoir AI = 1" },
      { dci: "Prednisone / Prednisolone / Méthylprednisolone", brands: "Cortancyl® / Solupred® / Solumédrol®", note: "Action intermédiaire (12-36h) — AI = 4 à 5" },
      { dci: "Bétaméthasone / Dexaméthasone", brands: "Célestène® / Dectancyl®", note: "Action longue (36-54h) — AI = 25 à 30" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Mécanisme & Physiologie",
        content: "Traversent la membrane → récepteurs intracellulaires → régulation génique → bloquent la phospholipase A2 (inhibent prostaglandines ET leucotriènes, contrairement aux AINS) + inhibent cytokines (immunosuppresseur). Pic physiologique du cortisol entre 7h et 9h."
      },
      {
        icon: "⚠️",
        title: "Effets indésirables & Risque à l'arrêt brutal",
        content: "• Métaboliques : HYPERGLYCÉMIE (déséquilibre diabète), aspect cushingoïde, amyotrophie, ostéoporose.\n• Rénaux (minéralocorticoïde) : rétention hydrosodée, HTA, HYPOKALIÉMIE (risque torsades de pointes / toxicité digitaliques).\n• Immunitaires : infections, retard cicatrisation, troubles neuropsychiques (insomnie).\n• ARRÊT BRUTAL après cure prolongée → INSUFFISANCE SURRÉNALIENNE AIGUË (urgence vitale : hypotension/choc)."
      },
      {
        icon: "🩺",
        title: "Règles d'or IDE & Régime",
        content: "• Prise UNIQUE le MATIN (respect cycle nycthéméral).\n• Arrêt TOUJOURS PROGRESSIF (~10 % tous les 15 j).\n• Régime : hyposodé, hypoglucidique, hyperprotidique + Calcium/Vitamine D (+ K+ si besoin).\n• Surveillance : poids, TA, œdèmes, glycémie, kaliémie, vaccins à jour."
      }
    ]
  }
);

window.PHARMA_DATA.flashcards.push(
  {
    id: "tr_fc_01",
    chapter: "transversal",
    tag: "Antidote / Urgence",
    front: "Quels sont les 3 nouveaux Never Events ajoutés dans la liste 2024 ?",
    frontSub: "Liste passée de 12 à 15 items en mai 2024",
    answer: "1) Fluoropyrimidines sans recherche de déficit en DPD, 2) Erreur d'utilisation de la Méthadone, 3) Erreur d'utilisation de la Colchicine.",
    dci: "Fluoropyrimidines (5-FU), Méthadone, Colchicine",
    classe: "Never Events 2024",
    details: [
      { title: "Autres Never Events incontournables en S3", body: "KCl injectable (jamais IVD pur), Insuline, Anticoagulants, Méthotrexate PO/SC hors cancéro (1 seule prise/SEMAINE), programmation pompes/SAP/PCA, dosettes unidoses." }
    ]
  },
  {
    id: "tr_fc_02",
    chapter: "transversal",
    tag: "Mécanisme",
    front: "Quelle est la différence entre un inducteur enzymatique et un inhibiteur enzymatique (CYP450) ?",
    frontSub: "Rappel Pharmacocinétique S1",
    answer: "Inducteur (rifampicine, carbamazépine) → accélère la dégradation → SOUS-DOSAGE / perte d'efficacité. Inhibiteur (jus de pamplemousse) → bloque la dégradation → SURDOSAGE / toxicité immédiate.",
    dci: "Rifampicine, Carbamazépine (inducteurs) vs Jus de pamplemousse (inhibiteur)",
    classe: "Métabolisme hépatique CYP450",
    details: [
      { title: "Règle des 5 demi-vies", body: "État d'équilibre atteint après ~5 T1/2 ; élimination quasi complète après 5 à 7 T1/2. Seule la fraction libre (non liée à l'albumine) est active." }
    ]
  },
  {
    id: "tr_fc_03",
    chapter: "transversal",
    tag: "Éducation",
    front: "Corticoïdes au long cours : quand les prendre, quel régime associer, et quel est le risque vital d'un arrêt brutal ?",
    frontSub: "Prednisone (Cortancyl®), Prednisolone (Solupred®)",
    answer: "Prise unique le MATIN. Régime hyposodé, hypoglucidique, hyperprotidique + Calcium/Vit D. Arrêt brutal → INSUFFISANCE SURRÉNALIENNE AIGUË (choc/hypotension).",
    dci: "Prednisone (Cortancyl®), Prednisolone (Solupred®), Méthylprednisolone (Solumédrol®)",
    classe: "Glucocorticoïdes",
    details: [
      { title: "Surveillance biologique clé", body: "Glycémie (hyperglycémie) et KALIÉMIE (hypokaliémie → risque torsades de pointes), plus TA, poids, œdèmes." }
    ]
  },
  {
    id: "tr_fc_04",
    chapter: "transversal",
    tag: "Mécanisme",
    front: "Quelle est la différence entre un agoniste et un antagoniste compétitif sur un récepteur ?",
    frontSub: "Rappel Pharmacodynamie S1 (10 % de l'épreuve S3)",
    answer: "Agoniste : se fixe et ACTIVE le récepteur (ex. salbutamol sur β2, morphine sur μ). Antagoniste compétitif : se fixe SANS activer et bloque l'agoniste (ex. β-bloquants, naloxone, flumazénil).",
    dci: "Salbutamol / Morphine vs β-bloquants / Naloxone / Flumazénil",
    classe: "Pharmacodynamie (S1)",
    details: [
      { title: "Effet spécifique vs latéral", body: "Effet spécifique indissociable = même cible que l'effet voulu (morphine : antalgie + dépression respiratoire). Effet latéral = autre cible par manque de sélectivité." }
    ]
  },
  {
    id: "tr_fc_05",
    chapter: "transversal",
    tag: "Mécanisme",
    front: "Qu'est-ce que l'Effet de Premier Passage (EPP) hépatique et quelles voies d'administration l'évitent ?",
    frontSub: "Rappel Pharmacocinétique S1 (ADME)",
    answer: "Perte de principe actif métabolisé par le foie avant la circulation générale (voie orale). Voies évitant l'EPP hépatique : IV, sublinguale, nasale, IM, SC (et rectale inférieure).",
    dci: "Ex. Morphine (30 mg PO ≈ 10 mg IV)",
    classe: "Pharmacocinétique — Absorption (S1)",
    details: [
      { title: "Fraction libre & albumine", body: "Dans le sang, seule la FRACTION LIBRE (non liée aux protéines plasmatiques comme l'albumine) est pharmacologiquement active et diffuse dans les tissus." }
    ]
  },
  {
    id: "tr_fc_06",
    chapter: "transversal",
    tag: "Antidote / Urgence",
    front: "Quelles sont les erreurs de voie d'administration classées dans les Never Events ?",
    frontSub: "Sécurité des soins (liste 2024)",
    answer: "1) Injection INTRATHÉCALE au lieu de voie IV (ex. vinca-alcaloïdes), 2) Injection PARENTÉRALE (IV/IM/SC) au lieu de voie ORALE ou ENTÉRALE, 3) Confusion de gaz médicaux ou de dosettes plastique.",
    dci: "Vinca-alcaloïdes · Gaz médicaux · Unidoses plastique",
    classe: "Never Events 2024",
    details: [
      { title: "Autres Never Events au bloc / service", body: "Confusion éphédrine/épinéphrine, kétamine/eskétamine, curares, surdosage lidocaïne IV, surdosage anticancéreux (pédiatrie)." }
    ]
  }
);

window.PHARMA_DATA.qcms.push(
  {
    id: "tr_qcm_01",
    chapter: "transversal",
    source: "Cours S3",
    context: "Vous préparez les traitements du matin en service de médecine (médicaments à haut risque / Never Events 2024).",
    question: "Quelles propositions concernant les Never Events sont exactes ?",
    options: [
      { letter: "A", text: "Le méthotrexate oral hors cancérologie s'administre en 1 prise unique par semaine (jamais tous les jours)", correct: true, explain: "Vrai : l'erreur de rythme (prise quotidienne) est un Never Event majeur et potentiellement mortel." },
      { letter: "B", text: "Le KCl injectable hypertonique peut être injecté en IV directe lente en cas d'hypokaliémie sévère", correct: false, explain: "Faux : JAMAIS en IV directe pure (risque d'arrêt cardiaque immédiat) ! Toujours dilué et débit contrôlé." },
      { letter: "C", text: "La recherche d'un déficit en DPD avant fluoropyrimidines fait partie des nouveaux Never Events 2024", correct: true, explain: "Vrai : ajouté en mai 2024 avec la méthadone et la colchicine." },
      { letter: "D", text: "Les erreurs de programmation de SAP/PCA (insuline, morphiniques) et les confusions de dosettes plastique sont des Never Events", correct: true, explain: "Vrai : figurent toutes deux dans la liste des 15 Never Events 2024." }
    ],
    mechanism: "Les Never Events concernent des médicaments à marge thérapeutique étroite, des voies d'administration critiques ou des dispositifs programmables où une seule erreur humaine peut être fatale.",
    keyTakeaway: "KCl jamais pur · Méthotrexate 1x/sem · Double contrôle SAP/insuline/anticoagulants · 3 ajouts 2024 : DPD, Méthadone, Colchicine."
  },
  {
    id: "tr_qcm_02",
    chapter: "transversal",
    source: "Cours S3",
    context: "Rappel S1 (jusqu'à 10 % des questions de l'épreuve S3) : un patient est traité au long cours par prednisolone (Solupred®) et débute un autre traitement.",
    question: "Quelles affirmations sur les corticoïdes et la pharmacocinétique sont exactes ?",
    options: [
      { letter: "A", text: "Les glucocorticoïdes bloquent la phospholipase A2, inhibant à la fois prostaglandines et leucotriènes", correct: true, explain: "Vrai : via des récepteurs intracellulaires, ce qui explique leur action anti-inflammatoire plus large que les AINS." },
      { letter: "B", text: "L'administration d'un corticoïde le soir est recommandée pour éviter les réveils douloureux", correct: false, explain: "Faux : prise UNIQUE le MATIN (pic physiologique du cortisol 7h-9h, limite la freination surrénalienne et l'insomnie)." },
      { letter: "C", text: "Les corticoïdes exposent à une hyperglycémie et une hypokaliémie", correct: true, explain: "Vrai : effet glucocorticoïde (glycémie) + minéralocorticoïde (rétention Na+/eau, perte de K+)." },
      { letter: "D", text: "Un inducteur enzymatique (ex. rifampicine) diminue l'efficacité des corticoïdes", correct: true, explain: "Vrai : il accélère leur métabolisme hépatique → risque de sous-dosage." },
      { letter: "E", text: "L'état d'équilibre d'un médicament pris à intervalles réguliers est atteint après environ 5 demi-vies", correct: true, explain: "Vrai : règle fondamentale de pharmacocinétique (et élimination complète en 5 à 7 T1/2)." }
    ],
    mechanism: "Les corticoïdes agissent sur des récepteurs cytoplasmiques qui migrent dans le noyau pour moduler l'expression de gènes (blocage de la phospholipase A2 et des cytokines). Leur métabolisme hépatique les rend sensibles aux inducteurs enzymatiques.",
    keyTakeaway: "Corticoïdes = matin + arrêt progressif + surveiller glycémie/K+/TA · Équilibre = 5 T1/2 · Inducteur = sous-dosage."
  },
  {
    id: "tr_qcm_03",
    chapter: "transversal",
    source: "Cours S1",
    context: "Rappel S1 (Pharmacocinétique / Pharmacodynamie) : un patient âgé insuffisant rénal reçoit un médicament à marge thérapeutique étroite fortement lié à l'albumine.",
    question: "Quelles propositions sont exactes ?",
    options: [
      { letter: "A", text: "Seule la fraction libre (non liée à l'albumine) du médicament est active et diffuse vers les tissus", correct: true, explain: "Vrai : une hypoalbuminémie ou une compétition augmente la fraction libre → risque de surdosage." },
      { letter: "B", text: "La voie sublinguale et la voie IV évitent l'effet de premier passage hépatique", correct: true, explain: "Vrai : contrairement à la voie orale qui passe par la veine porte et le foie." },
      { letter: "C", text: "Un inhibiteur enzymatique (ex. jus de pamplemousse, macrolides) accélère l'élimination du médicament et provoque un sous-dosage", correct: false, explain: "Faux : un inhibiteur BLOQUE la dégradation → risque de SURDOSAGE immédiat !" },
      { letter: "D", text: "La quasi-totalité d'un médicament est éliminée après 5 à 7 demi-vies (T1/2)", correct: true, explain: "Vrai : ~97 % à 5 T1/2 et > 99 % à 7 T1/2." }
    ],
    mechanism: "L'ADME (Absorption, Distribution, Métabolisme, Élimination) gouverne la concentration active au site d'action : toute atteinte rénale/hépatique ou interaction CYP450 modifie l'exposition du patient.",
    keyTakeaway: "Fraction libre = active · IV/sublingual = pas d'EPP hépatique · Inhibiteur CYP = surdosage · 5-7 T1/2 = élimination."
  }
);
