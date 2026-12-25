window.PHARMA_DATA = window.PHARMA_DATA || { flashcards: [], qcms: [], fiches: [] };

window.PHARMA_DATA.fiches.push(
  {
    id: "psy_f_bzd",
    chapter: "psychotropes",
    classe: "Benzodiazépines (BZD) & apparentés (Z-drugs)",
    badge: "Anxiolytiques · Hypnotiques",
    summary: "Potentialisent le GABA (frein du cerveau) → effet HAMAC : Hypnotique, Anxiolytique, Myorelaxant, Anti-Convulsivant (+ amnésiant).",
    drugs: [
      { dci: "Oxazépam", brands: "Séresta®", note: "½-vie courte (8h) — privilégié sujet âgé" },
      { dci: "Alprazolam", brands: "Xanax®", note: "½-vie intermédiaire (12h)" },
      { dci: "Lorazépam", brands: "Témesta®", note: "½-vie intermédiaire (10-20h)" },
      { dci: "Bromazépam", brands: "Lexomil®", note: "½-vie longue (20h, métab. 150h) — éviter sujet âgé" },
      { dci: "Prazépam / Diazépam", brands: "Lysanxia® / Valium®", note: "½-vie très longue ; Valium® oral/IM/IV/IR pédiatrie" },
      { dci: "Clonazépam / Clobazam", brands: "Rivotril® / Urbanyl®", note: "Antiépileptiques / anticonvulsivants" },
      { dci: "Estazolam / Loprazolam / Lormétazépam / Nitrazépam", brands: "Nuctalon® / Havlane® / Noctamide® / Mogadon®", note: "BZD hypnotiques (max 4 sem)" },
      { dci: "Zolpidem / Zopiclone", brands: "Stilnox® / Imovane®", note: "Apparentés BZD (Z-drugs) ; Stilnox® = ordonnance sécurisée (stupéfiant)" },
      { dci: "Hydroxyzine", brands: "Atarax®", note: "Anxiolytique non-BZD (antihistaminique H1)" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment ça agit (Mécanisme)",
        content: "Se fixent sur le récepteur ionotrope GABA-A (site distinct du GABA) et augmentent la fréquence d'ouverture du canal chlorure (Cl⁻) → entrée de Cl⁻ → hyperpolarisation du neurone → baisse de l'excitabilité cérébrale. Les apparentés (zolpidem, zopiclone) préservent le sommeil lent profond et paradoxal."
      },
      {
        icon: "🎯",
        title: "Indications & Durées max légales",
        content: "Anxiolytiques (max 12 semaines) : anxiété, phobies, TOC, stress post-traumatique, prévention/traitement du delirium tremens (sevrage alcoolique), prémédication.\nHypnotiques (max 4 semaines) : insomnies.\nAnticonvulsivants : crise d'épilepsie, état de mal."
      },
      {
        icon: "⚠️",
        title: "Effets indésirables & Contre-indications",
        content: "EI : somnolence, vertiges, hypotonie (chutes sujet âgé +++), amnésie antérograde, troubles cognitifs, réactions paradoxales (agitation/confusion), tolérance & dépendance.\nSurdosage : coma, dépression respiratoire mortelle (majorée avec alcool ou morphiniques).\nCI : insuffisance respiratoire, apnée du sommeil, myasthénie, insuffisance hépatique sévère."
      },
      {
        icon: "🩺",
        title: "Surveillance IDE & Antidote",
        content: "ANTIDOTE SPÉCIFIQUE : Flumazénil (antagoniste compétitif des récepteurs BZD, en réa/urgence).\nSurveiller : vigilance, risque de chute, fréquence respiratoire (matériel de réa si IV), durée de prescription.\nSujet âgé : éviter les ½-vies longues (> 20h), préférer oxazépam, demi-dose pour zolpidem/zopiclone."
      },
      {
        icon: "💬",
        title: "Éducation patient & Pièges exam",
        content: "Ne JAMAIS arrêter brutalement → syndrome de sevrage (anxiété, insomnie, tremblements, hallucinations, CONVULSIONS) → arrêt toujours lent et progressif.\nZéro alcool, prudence conduite automobile."
      }
    ]
  },
  {
    id: "psy_f_nlp",
    chapter: "psychotropes",
    classe: "Neuroleptiques / Antipsychotiques (+ Correcteurs)",
    badge: "Antipsychotiques · 1G / 2G / 3G",
    summary: "Bloquent les récepteurs dopaminergiques D2 (calment délires et hallucinations). Les 2G/3G bloquent aussi 5-HT2A (moins d'effets moteurs, plus d'effets métaboliques).",
    drugs: [
      { dci: "Halopéridol", brands: "Haldol® / Haldol Decanoas® LP", note: "1G (typique) ; forme LP IM toutes les 2-4 sem, JAMAIS/jour, JAMAIS IV" },
      { dci: "Chlorpromazine / Sulpiride", brands: "Largactil® / Dogmatil®", note: "1G (typiques) — risque allongement QT" },
      { dci: "Clozapine", brands: "Leponex®", note: "2G (2e intention, résistance) — risque AGRANULOCYTOSE (carnet NFS)" },
      { dci: "Olanzapine / Rispéridone / Quétiapine", brands: "Zyprexa® / Risperdal® / Xeroquel®", note: "2G (atypiques) — risque métabolique (poids, glycémie, lipides)" },
      { dci: "Aripiprazole", brands: "Abilify®", note: "3G — agoniste partiel D2, antagoniste 5-HT2" },
      { dci: "Trihexyphénidyle / Bipéridène / Tropatépine", brands: "Artane®, Parkinane LP® / Akineton® / Lepticur®", note: "Correcteurs antiparkinsoniens anticholinergiques (si syndrome extrapyramidal)" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment ça agit (4 voies de la dopamine)",
        content: "• Voie mésolimbique (blocage D2) → effet antiproductif recherché (stoppe délires/hallucinations).\n• Voie mésocorticale (blocage D2) → aggrave les symptômes négatifs (corrigé en partie par blocage 5-HT2A des 2G).\n• Voie nigrostriée (blocage D2) → syndrome extrapyramidal (parkinsonien).\n• Voie tubéro-infundibulaire (blocage D2) → hyperprolactinémie (galactorrhée, aménorrhée).\nAutres cibles : H1 (sédation, poids), α1 (hypotension orthostatique), muscariniques (effets atropiniques)."
      },
      {
        icon: "🚨",
        title: "2 URGENCES VITALES à connaître par cœur",
        content: "1) SYNDROME MALIN DES NEUROLEPTIQUES (10 % mortalité) : Fièvre > 38,5-39°C + rigidité musculaire + troubles neurovégétatifs (tachycardie, sueurs, TA instable) + confusion + CPK très élevées (rhabdomyolyse).\n→ CAT : arrêt immédiat, réa, refroidissement, réhydratation, antidote = DANTROLÈNE.\n2) AGRANULOCYTOSE sous Clozapine (Leponex®) : chute des PNN (< 2000/mm³) et leucocytes (< 3500/mm³). Carnet NFS obligatoire : 1x/sem pendant 18 sem, puis 1x/mois, et 1 mois après arrêt. Alerte : fièvre, angine."
      },
      {
        icon: "⚠️",
        title: "Autres effets indésirables",
        content: "• Neurologiques : dystonies aiguës (36h : torticolis, crise oculogyre, trismus), syndrome extrapyramidal (rigidité, tremblements, akinésie, akathisie), dyskinésies tardives (> 3 mois).\n• Cardiaques : allongement du QT (ECG !), hypotension orthostatique.\n• Métaboliques (surtout 2G) : prise de poids, diabète, dyslipidémie.\n• Anticholinergiques : bouche sèche, constipation (occlusion sous clozapine), rétention urinaire, mydriase."
      },
      {
        icon: "🩺",
        title: "Surveillance IDE & Correcteurs",
        content: "Bilan pré-ttt : ECG, NFS, glycémie, lipides, bilan rénal/hépatique, iono, β-hCG.\nSurveillance : T° (fièvre = alerte SMN/agranulocytose), TA couché/debout, transit, poids, mouvements anormaux, ECG.\nCorrecteurs (Parkinane®, Lepticur®) : NON systématiques, uniquement si troubles extrapyramidaux ; donnent eux-mêmes des EI anticholinergiques (bouche sèche, confusion, constipation, rétention urinaire)."
      }
    ]
  },
  {
    id: "psy_f_ad",
    chapter: "psychotropes",
    classe: "Antidépresseurs (ISRS, IRSNA, Tricycliques, IMAO)",
    badge: "Antidépresseurs",
    summary: "Augmentent la sérotonine (et/ou noradrénaline) dans la synapse en bloquant leur recapture. Délai d'action ≥ 10 jours ; risque suicidaire par levée d'inhibition au début.",
    drugs: [
      { dci: "Citalopram / Escitalopram", brands: "Seropram® / Seroplex®", note: "ISRS (1ère int.) — ATTENTION allongement du QT (ECG)" },
      { dci: "Fluoxétine / Paroxétine / Sertraline / Fluvoxamine", brands: "Prozac® / Deroxat® / Zoloft® / Floxyfral®", note: "ISRS (1ère intention dépression légère à moyenne)" },
      { dci: "Venlafaxine / Duloxétine / Milnacipran", brands: "Effexor LP® / Cymbalta® / Ixel®", note: "IRSNA (sérotonine + noradrénaline) — risque poussée HTA / palpitations" },
      { dci: "Tricycliques (imipraminiques)", brands: "Anafranil®, Laroxyl®...", note: "Dépressions sévères — nombreux EI atropiniques et cardiaques" },
      { dci: "IMAO", brands: "Marsilid®...", note: "2e intention (dépression résistante) — CI association ISRS" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Comment ça agit (Mécanisme)",
        content: "• ISRS : bloquent sélectivement la recapture présynaptique de la sérotonine → plus de sérotonine disponible dans la fente synaptique.\n• IRSNA : bloquent la recapture de la sérotonine ET de la noradrénaline.\n• Tricycliques : blocage non sélectif + effets α-adrénolytiques et anticholinergiques.\n• IMAO : inhibent la monoamine oxydase (enzyme qui dégrade les monoamines)."
      },
      {
        icon: "🚨",
        title: "Surveillance IDE capitale en début de traitement",
        content: "• DÉLAI D'ACTION : 10 jours minimum (jusqu'à 4-6 semaines ; attendre ≥ 3 sem avant de changer).\n• RISQUE MAJEUR AU DÉBUT : passage à l'acte suicidaire par LEVÉE D'INHIBITION (l'énergie revient avant l'amélioration de l'humeur) → sécurisation de la chambre (pas d'objets coupants, lacets, fenêtres fermées) + anxiolytique souvent associé.\n• Citalopram/Escitalopram : vérifier ATCD cardiaques et QT (ECG)."
      },
      {
        icon: "⚠️",
        title: "Effets indésirables & Arrêt",
        content: "• ISRS : nausées/diarrhées, nervosité, hypotension, syndrome sérotoninergique (si assoc. IMAO ou triptans).\n• IRSNA : poussée hypertensive, palpitations.\n• Tricycliques : effets atropiniques (bouche sèche, rétention urinaire, glaucome, constipation), troubles du rythme cardiaque, hypotension orthostatique.\n• Durée : 6-12 sem phase aiguë + 4-12 mois consolidation. Arrêt TOUJOURS PROGRESSIF."
      }
    ]
  },
  {
    id: "psy_f_lithium",
    chapter: "psychotropes",
    classe: "Thymorégulateurs — Lithium",
    badge: "Normothymique · Marge étroite",
    summary: "Traitement de référence du trouble bipolaire. Médicament à marge thérapeutique étroite (0,5 à 0,8 mmol/L) à élimination rénale stricte.",
    drugs: [
      { dci: "Lithium", brands: "Téralithe® 400 mg LP", note: "Seul thymorégulateur spécifique du trouble bipolaire" },
      { dci: "Valproate / Carbamazépine / Lamotrigine", brands: "Dépakote® / Tégrétol® / Lamictal®", note: "Antiépileptiques utilisés comme thymorégulateurs" }
    ],
    sections: [
      {
        icon: "⚙️",
        title: "Mécanisme & Bilan pré-thérapeutique",
        content: "Diminue la réponse cellulaire aux neurotransmetteurs (délai long : plusieurs mois).\nBilan avant initiation : ECG, ionogramme sanguin (Na+), créatinine (rein), TSH/T3/T4 (thyroïde), NFS, β-hCG (tératogène cardiaque < 10 SA → contraception)."
      },
      {
        icon: "🩺",
        title: "Surveillance de la lithiémie (Piège exam +++)",
        content: "• Prise PENDANT le repas (moins de nausées).\n• Prélèvement JUSTE AVANT la prise du soir = taux résiduel minimal (tous les 7 j jusqu'à équilibre).\n• Zone cible : 0,5 à 0,8 mmol/L (< 0,5 inefficace ; > 0,8 toxique).\n• TOUT ce qui fait baisser le sodium ou la filtration rénale fait MONTER la lithiémie : déshydratation, fièvre, diarrhée, régime désodé, AINS, diurétiques, IEC, sartans."
      },
      {
        icon: "⚠️",
        title: "Signes de toxicité & EI tardifs",
        content: "• EI tardifs : hypothyroïdie/goitre, soif/polyurie, prise de poids, tremblement fin.\n• Signes de SURDOSAGE GRAVE : tremblements marqués, diarrhées persistantes, dysarthrie, ataxie, myoclonies, syndrome cérébelleux, confusion."
      }
    ]
  }
);

window.PHARMA_DATA.flashcards.push(
  {
    id: "psy_fc_01",
    chapter: "psychotropes",
    tag: "Mécanisme",
    front: "Comment agissent les benzodiazépines (BZD) sur le cerveau ?",
    frontSub: "Ex. oxazépam, alprazolam, diazépam, lorazépam",
    answer: "Elles potentialisent le GABA en se fixant sur le récepteur GABA-A, augmentant la fréquence d'ouverture du canal Cl⁻ → hyperpolarisation neuronale.",
    dci: "Oxazépam (Séresta®), Alprazolam (Xanax®), Lorazépam (Témesta®), Diazépam (Valium®)",
    classe: "Benzodiazépines (Anxiolytiques / Hypnotiques)",
    details: [
      { title: "Les 5 propriétés (HAMAC)", body: "Hypnotique, Anxiolytique, Myorelaxant, Anti-Convulsivant (+ amnésiant)." },
      { title: "Différence avec les Z-drugs (zolpidem, zopiclone)", body: "Même cible GABA-A (site différent), mais les Z-drugs préservent le sommeil lent profond et paradoxal." }
    ]
  },
  {
    id: "psy_fc_02",
    chapter: "psychotropes",
    tag: "Antidote / Urgence",
    front: "Quel est l'antidote spécifique d'un surdosage aux benzodiazépines et comment agit-il ?",
    frontSub: "Ex. coma / dépression respiratoire au bromazépam",
    answer: "Le Flumazénil — antagoniste par inhibition compétitive spécifique des récepteurs aux BZD.",
    dci: "Flumazénil",
    classe: "Antidote des benzodiazépines",
    details: [
      { title: "Risque vital du surdosage BZD", body: "Dépression respiratoire mortelle, fortement majorée en cas d'association aux morphiniques ou à l'alcool." },
      { title: "Durées max de prescription", body: "12 semaines max pour les BZD anxiolytiques ; 4 semaines max pour les hypnotiques (Zolpidem/Stilnox® = ordonnance sécurisée)." }
    ]
  },
  {
    id: "psy_fc_03",
    chapter: "psychotropes",
    tag: "DCI ↔ Classe",
    front: "Quelle BZD privilégier chez le sujet âgé, et lesquelles proscrire ?",
    frontSub: "Raison pharmacocinétique",
    answer: "Privilégier une demi-vie courte comme l'oxazépam (Séresta®, 8h). Proscrire les demi-vies longues (> 20h) : bromazépam, prazépam, diazépam.",
    dci: "Oxazépam (Séresta®) vs Bromazépam (Lexomil®), Prazépam (Lysanxia®), Diazépam (Valium®)",
    classe: "Benzodiazépines",
    details: [
      { title: "Pourquoi ?", body: "Chez le sujet âgé, la demi-vie s'allonge → accumulation, somnolence, hypotonie et risque majeur de chutes et de confusion. Pour zolpidem/zopiclone : demi-dose." }
    ]
  },
  {
    id: "psy_fc_04",
    chapter: "psychotropes",
    tag: "Mécanisme",
    front: "Comment les neuroleptiques expliquent-ils à la fois l'effet anti-délirant ET le syndrome extrapyramidal ?",
    frontSub: "Voies dopaminergiques D2",
    answer: "Ils bloquent les récepteurs D2 : dans la voie mésolimbique ça calme délires/hallucinations, mais dans la voie nigrostriée ça crée un syndrome parkinsonien.",
    dci: "Halopéridol (Haldol®), Chlorpromazine, Olanzapine, Rispéridone, Clozapine",
    classe: "Neuroleptiques / Antipsychotiques",
    details: [
      { title: "Les 2 autres voies D2", body: "Voie tubéro-infundibulaire → hyperprolactinémie (galactorrhée, aménorrhée). Voie mésocorticale → aggrave symptômes négatifs (limitée par le blocage 5-HT2A des 2G)." },
      { title: "Différence 1G vs 2G vs 3G", body: "1G : D2 > 5-HT2 (plus d'EI moteurs). 2G : 5-HT2 > D2 (plus d'EI métaboliques : poids, diabète). 3G (aripiprazole) : agoniste partiel D2." }
    ]
  },
  {
    id: "psy_fc_05",
    chapter: "psychotropes",
    tag: "Antidote / Urgence",
    front: "Syndrome Malin des Neuroleptiques (SMN) : quels sont les signes d'alerte, la biologie et l'antidote ?",
    frontSub: "Urgence vitale (10 % de mortalité)",
    answer: "Fièvre > 38,5-39°C + rigidité musculaire + troubles neurovégétatifs/confusion + CPK très élevées (rhabdomyolyse). Antidote : Dantrolène.",
    dci: "Dantrolène (antidote)",
    classe: "Urgence Neuroleptiques",
    details: [
      { title: "Conduite à tenir IDE", body: "Arrêt immédiat du neuroleptique, alerte médecin / transfert réanimation, refroidissement corporel, réhydratation massive." }
    ]
  },
  {
    id: "psy_fc_06",
    chapter: "psychotropes",
    tag: "Surveillance IDE",
    front: "Quelle surveillance biologique OBLIGATOIRE impose la Clozapine (Leponex®) et pourquoi ?",
    frontSub: "Neuroleptique 2G de 2e intention",
    answer: "Carnet de surveillance NFS obligatoire (PNN > 2000/mm³, leuco > 3500/mm³) à cause du risque mortel d'agranulocytose.",
    dci: "Clozapine (Leponex®)",
    classe: "Antipsychotique 2G (atypique)",
    details: [
      { title: "Rythme des NFS", body: "Avant initiation, 1x/semaine pendant 18 semaines, puis 1x/mois, et 1 mois après l'arrêt. Alerte clinique : fièvre, angine. Surveiller aussi constipation (risque occlusion)." }
    ]
  },
  {
    id: "psy_fc_07",
    chapter: "psychotropes",
    tag: "DCI ↔ Classe",
    front: "À quoi sert le Trihexyphénidyle (Artane®, Parkinane LP®) et quels sont ses propres effets indésirables ?",
    frontSub: "Avec Bipéridène (Akineton®) et Tropatépine (Lepticur®)",
    answer: "Antiparkinsonien anticholinergique corrigeant les troubles extrapyramidaux des neuroleptiques. Ses EI sont atropiniques : bouche sèche, constipation, rétention urinaire, tachycardie, confusion.",
    dci: "Trihexyphénidyle (Parkinane LP®), Bipéridène (Akineton®), Tropatépine (Lepticur®)",
    classe: "Correcteurs antiparkinsoniens",
    details: [
      { title: "Piège classique du TD", body: "Prescription NON systématique (uniquement dès apparition des troubles moteurs) et à réévaluer. Ne pas confondre ce qu'il corrige (extrapyramidal) avec ses propres EI (anticholinergiques)." }
    ]
  },
  {
    id: "psy_fc_08",
    chapter: "psychotropes",
    tag: "Surveillance IDE",
    front: "Pourquoi vérifier les ATCD cardiaques avant Citalopram (Seropram®) ou Escitalopram (Seroplex®), et quel est le risque majeur les premières semaines ?",
    frontSub: "Antidépresseurs ISRS",
    answer: "1) Risque d'allongement dose-dépendant de l'intervalle QT (arythmie). 2) Passage à l'acte suicidaire par levée d'inhibition (délai d'action ≥ 10 jours).",
    dci: "Citalopram (Seropram®), Escitalopram (Seroplex®), Fluoxétine (Prozac®), Paroxétine (Deroxat®), Sertraline (Zoloft®)",
    classe: "Antidépresseurs ISRS (1ère intention)",
    details: [
      { title: "Mécanisme", body: "Inhibition sélective de la recapture présynaptique de la sérotonine. Les IRSNA (venlafaxine, duloxétine) bloquent aussi la noradrénaline (risque poussée HTA)." },
      { title: "Rôle IDE", body: "Sécuriser l'environnement (pas d'objets tranchants, lacets, fenêtres fermées), attendre ≥ 3 semaines pour juger l'efficacité, arrêt toujours progressif." }
    ]
  },
  {
    id: "psy_fc_09",
    chapter: "psychotropes",
    tag: "Surveillance IDE",
    front: "Lithium (Téralithe® LP) : quelle est la zone cible, quand prélever la lithiémie, et quels médicaments la font monter ?",
    frontSub: "Thymorégulateur (trouble bipolaire)",
    answer: "Cible : 0,5 à 0,8 mmol/L. Prélèvement juste AVANT la prise du soir (taux résiduel). Monte avec : AINS, diurétiques, IEC, sartans, régime désodé, déshydratation/IR.",
    dci: "Lithium (Téralithe® 400 mg LP)",
    classe: "Thymorégulateur (Normothymique)",
    details: [
      { title: "Pourquoi ?", body: "Élimination rénale stricte et marge thérapeutique étroite : toute baisse de la filtration rénale ou du sodium fait réabsorber le lithium → surdosage (tremblements marqués, diarrhées, ataxie, dysarthrie)." },
      { title: "Bilan pré-ttt", body: "ECG, créatinine, ionogramme, TSH/T3/T4 (risque hypothyroïdie), NFS, β-hCG (tératogène cardiaque)." }
    ]
  },
  {
    id: "psy_fc_10",
    chapter: "psychotropes",
    tag: "Éducation",
    front: "Pourquoi une prescription d'« Haldol Decanoas® 100 mg IM / jour » est-elle une erreur grave ?",
    frontSub: "Cas clinique TD Psychotropes",
    answer: "Haldol Decanoas® est une forme retard (LP) qui s'injecte en IM toutes les 2 à 4 semaines — JAMAIS tous les jours et JAMAIS en IV.",
    dci: "Halopéridol décanoate (Haldol Decanoas®)",
    classe: "Neuroleptique 1G — Forme LP (Retard)",
    details: [
      { title: "Avantage / Inconvénient des formes LP", body: "Avantage : meilleure observance et qualité de vie (chez patient stabilisé). Inconvénient : demi-vie très longue → si surdosage ou EI, l'effet persiste plusieurs semaines." }
    ]
  },
  {
    id: "psy_fc_11",
    chapter: "psychotropes",
    tag: "DCI ↔ Classe",
    front: "Quelle est la particularité réglementaire du Zolpidem (Stilnox®) et quel est son avantage sur le sommeil ?",
    frontSub: "Apparentés BZD (Z-drugs : zolpidem, zopiclone)",
    answer: "Zolpidem (Stilnox®) est assimilé stupéfiant (ordonnance sécurisée en toutes lettres, max 4 sem). Comme le zopiclone (Imovane®), il préserve les sommeils lent profond et paradoxal.",
    dci: "Zolpidem (Stilnox®), Zopiclone (Imovane®)",
    classe: "Hypnotiques apparentés BZD",
    details: [
      { title: "Sujet âgé", body: "Demi-dose recommandée pour zolpidem et zopiclone (risque de chutes, confusion, amnésie antérograde)." }
    ]
  },
  {
    id: "psy_fc_12",
    chapter: "psychotropes",
    tag: "Effets indésirables",
    front: "Neuroleptiques : distingue les dystonies aiguës (36h), le syndrome extrapyramidal (semaines) et les dyskinésies tardives (> 3 mois).",
    frontSub: "Chronologie des effets moteurs D2",
    answer: "36 premières h : dystonies aiguës (torticolis, crise oculogyre, trismus, protrusion langue). Premières sem : parkinsonien (rigidité, akinésie, tremblements, akathisie). > 3 mois : dyskinésies tardives (mouvements involontaires orofaciaux).",
    dci: "Surtout neuroleptiques 1G (Halopéridol, Chlorpromazine)",
    classe: "Effets neurologiques des neuroleptiques",
    details: [
      { title: "Autres EI à surveiller", body: "Allongement du QT (ECG !), hypotension orthostatique (α1), effets métaboliques des 2G (poids, diabète, lipides), hyperprolactinémie." }
    ]
  },
  {
    id: "psy_fc_13",
    chapter: "psychotropes",
    tag: "Mécanisme",
    front: "Quelle différence d'effets indésirables entre ISRS (Sertraline), IRSNA (Venlafaxine) et Tricycliques ?",
    frontSub: "Les 3 grandes familles d'antidépresseurs",
    answer: "ISRS : nausées/diarrhées, syndrome sérotoninergique (+ QT citalopram/escitalopram). IRSNA : poussées hypertensives & palpitations (noradrénaline). Tricycliques : nombreux effets atropiniques (bouche sèche, rétention urinaire, glaucome) et troubles du rythme.",
    dci: "Sertraline (Zoloft®), Venlafaxine (Effexor LP®), Duloxétine (Cymbalta®)",
    classe: "Antidépresseurs",
    details: [
      { title: "Durée & arrêt", body: "Phase aiguë 6-12 sem + consolidation 4-12 mois. Arrêt TOUJOURS progressif." }
    ]
  },
  {
    id: "psy_fc_14",
    chapter: "psychotropes",
    tag: "Effets indésirables",
    front: "Quels sont les signes cliniques d'un surdosage GRAVE au Lithium (lithiémie > 0,8 mmol/L) ?",
    frontSub: "Intoxication au Téralithe®",
    answer: "Tremblements marqués, diarrhées persistantes, soif, dysarthrie, ataxie (troubles de l'équilibre), myoclonies, syndrome cérébelleux, état stuporeux.",
    dci: "Lithium (Téralithe® 400 mg LP)",
    classe: "Thymorégulateur",
    details: [
      { title: "EI tardifs fréquents", body: "Hypothyroïdie et goitre (surveiller TSH/T3/T4), prise de poids, soif/polyurie, acné. Tératogène cardiaque < 10 SA." }
    ]
  }
);

window.PHARMA_DATA.qcms.push(
  {
    id: "psy_qcm_01",
    chapter: "psychotropes",
    source: "TD Stabilisation",
    context: "Un patient arrive aux urgences somnolent avec dépression respiratoire après une ingestion massive de bromazépam (Lexomil®). Le médecin prescrit du flumazénil.",
    question: "Quelles propositions sont exactes concernant le bromazépam et le flumazénil ?",
    options: [
      { letter: "A", text: "Le bromazépam est une benzodiazépine anxiolytique à demi-vie longue", correct: true, explain: "Vrai : ½-vie ~20h (métabolite actif jusqu'à 150h), à éviter chez le sujet âgé." },
      { letter: "B", text: "Les BZD agissent en bloquant les récepteurs GABA-A", correct: false, explain: "Faux : elles POTENTIALISENT le GABA en augmentant l'ouverture du canal Cl⁻ (effet inhibiteur renforcé)." },
      { letter: "C", text: "Le flumazénil agit par antagonisme compétitif spécifique des récepteurs aux BZD", correct: true, explain: "Vrai : il déloge la BZD du récepteur GABA-A et réverse la sédation/dépression respiratoire." },
      { letter: "D", text: "L'arrêt brutal d'une BZD prise au long cours peut provoquer des convulsions", correct: true, explain: "Vrai : les BZD sont anticonvulsivantes (HAMAC) ; un arrêt brutal expose à un syndrome de sevrage avec convulsions." },
      { letter: "E", text: "La durée maximale de prescription d'une BZD anxiolytique est de 4 semaines", correct: false, explain: "Faux : 12 semaines pour les anxiolytiques (4 semaines c'est pour les hypnotiques)." }
    ],
    mechanism: "Les BZD se fixent sur le récepteur ionotrope GABA-A et augmentent la fréquence d'ouverture du canal Cl⁻ → entrée de Cl⁻ → hyperpolarisation neuronale (effet HAMAC). Le flumazénil est un antagoniste compétitif sur ce même site.",
    keyTakeaway: "HAMAC · Anxiolytique max 12 sem / Hypnotique max 4 sem · Antidote = Flumazénil · Jamais d'arrêt brutal."
  },
  {
    id: "psy_qcm_02",
    chapter: "psychotropes",
    source: "TD Stabilisation",
    context: "M. K., 34 ans, traité par halopéridol (Haldol®), présente depuis ce matin une fièvre à 39,4 °C, une rigidité musculaire diffuse, des sueurs profuses et une confusion.",
    question: "Quelles affirmations sont exactes face à ce tableau clinique ?",
    options: [
      { letter: "A", text: "Il faut suspecter en priorité un syndrome malin des neuroleptiques (urgence vitale)", correct: true, explain: "Vrai : tétrade classique (fièvre > 39°C, rigidité, troubles neurovégétatifs, confusion), 10 % de mortalité." },
      { letter: "B", text: "Sur le plan biologique, on recherche notamment une élévation majeure des CPK (rhabdomyolyse)", correct: true, explain: "Vrai : la destruction musculaire liée à la rigidité fait exploser les CPK." },
      { letter: "C", text: "Il faut administrer immédiatement du trihexyphénidyle (Parkinane LP®) pour lever la rigidité", correct: false, explain: "Faux : Parkinane® corrige le syndrome extrapyramidal banal, PAS le syndrome malin ! L'antidote du SMN est le dantrolène." },
      { letter: "D", text: "La conduite à tenir associe arrêt immédiat du neuroleptique, réhydratation, refroidissement et dantrolène", correct: true, explain: "Vrai : prise en charge en urgence / réanimation." },
      { letter: "E", text: "L'halopéridol agit principalement en stimulant les récepteurs dopaminergiques D2", correct: false, explain: "Faux : c'est un ANTAGONISTE (bloqueur) des récepteurs D2." }
    ],
    mechanism: "L'halopéridol (neuroleptique 1G) bloque les récepteurs dopaminergiques D2. Un blocage dopaminergique central brutal peut déclencher un dérèglement hypothalamique et musculaire sévère : le Syndrome Malin des Neuroleptiques.",
    keyTakeaway: "Fièvre + Rigidité + CPK élevées sous neuroleptique = SMN → Arrêt immédiat + Réa + Dantrolène."
  },
  {
    id: "psy_qcm_03",
    chapter: "psychotropes",
    source: "TD Stabilisation",
    context: "Un patient sous neuroleptique reçoit en plus du trihexyphénidyle (Parkinane LP®).",
    question: "Que permet de corriger le Parkinane LP® et quels sont ses propres effets indésirables ?",
    options: [
      { letter: "A", text: "Il corrige les troubles extrapyramidaux (tremblements, rigidité) induits par les neuroleptiques", correct: true, explain: "Vrai : c'est son unique indication en tant que correcteur antiparkinsonien." },
      { letter: "B", text: "Il corrige la sécheresse buccale et la constipation", correct: false, explain: "Faux : au contraire, c'est un anticholinergique qui PROVOQUE bouche sèche, constipation et rétention urinaire !" },
      { letter: "C", text: "Il doit être prescrit systématiquement dès le premier jour de tout neuroleptique", correct: false, explain: "Faux : prescription non systématique, uniquement dès apparition de troubles extrapyramidaux, et à réévaluer." },
      { letter: "D", text: "Il peut induire confusion, troubles mnésiques et tachycardie", correct: true, explain: "Vrai : effets indésirables anticholinergiques centraux et périphériques classiques." }
    ],
    mechanism: "Le blocage D2 nigrostrié par les neuroleptiques crée un déséquilibre dopamine/acétylcholine (excès relatif d'acétylcholine). Le trihexyphénidyle bloque les récepteurs muscariniques (anticholinergique) pour rééquilibrer la motricité, mais entraîne des effets atropiniques périphériques et centraux.",
    keyTakeaway: "Parkinane® / Akineton® / Lepticur® = corrigent l'extrapyramidal, mais donnent des EI atropiniques."
  },
  {
    id: "psy_qcm_04",
    chapter: "psychotropes",
    source: "TD Stabilisation",
    context: "Mme L., 29 ans, débute un traitement par citalopram (Seropram® 20 mg/j) pour un épisode dépressif caractérisé.",
    question: "Quelles propositions concernant ce traitement sont exactes ?",
    options: [
      { letter: "A", text: "Le citalopram est un antidépresseur de la classe des ISRS", correct: true, explain: "Vrai : inhibiteur sélectif de la recapture de la sérotonine (1ère intention)." },
      { letter: "B", text: "Il faut vérifier les antécédents cardiaques en raison d'un risque d'allongement de l'intervalle QT", correct: true, explain: "Vrai : spécificité importante du citalopram et de l'escitalopram." },
      { letter: "C", text: "L'amélioration de l'humeur est obtenue en 24 à 48 heures", correct: false, explain: "Faux : délai d'action de 10 jours minimum (jusqu'à 4-6 semaines)." },
      { letter: "D", text: "Le risque majeur des premières semaines est le passage à l'acte suicidaire par levée d'inhibition", correct: true, explain: "Vrai : l'énergie psychomotrice revient avant la disparition des idées noires → surveillance rapprochée." },
      { letter: "E", text: "L'association avec un IMAO est recommandée pour accélérer l'effet", correct: false, explain: "Faux : contre-indiquée en raison du risque grave de syndrome sérotoninergique." }
    ],
    mechanism: "Les ISRS bloquent le transporteur de recapture présynaptique de la sérotonine, augmentant sa concentration dans la fente synaptique. L'adaptation des récepteurs postsynaptiques explique le délai clinique ≥ 10 jours.",
    keyTakeaway: "ISRS (Citalopram) → QT à surveiller, délai ≥ 10 j, levée d'inhibition suicidaire, arrêt progressif."
  },
  {
    id: "psy_qcm_05",
    chapter: "psychotropes",
    source: "TD Stabilisation",
    context: "M. B., 52 ans, bipolaire équilibré sous lithium (Téralithe® 400 mg LP), consulte en été après 3 jours de gastro-entérite fébrile.",
    question: "Quelles propositions concernant la surveillance du lithium sont exactes ?",
    options: [
      { letter: "A", text: "Le lithium est un thymorégulateur à marge thérapeutique étroite (0,5 à 0,8 mmol/L)", correct: true, explain: "Vrai : < 0,5 inefficace, > 0,8 toxique." },
      { letter: "B", text: "Le dosage de la lithiémie se fait juste avant la prise du soir (taux résiduel)", correct: true, explain: "Vrai : permet de mesurer la concentration minimale résiduelle." },
      { letter: "C", text: "La déshydratation et les diarrhées exposent à un risque de surdosage toxique", correct: true, explain: "Vrai : élimination rénale stricte + réabsorption accrue en cas de déplétion hydrosodée." },
      { letter: "D", text: "Un régime sans sel strict est recommandé sous lithium", correct: false, explain: "Faux : un régime désodé fait MONTER la lithiémie → ne jamais modifier brutalement les apports en sel !" },
      { letter: "E", text: "L'association aux AINS, diurétiques ou IEC est sans risque", correct: false, explain: "Faux : ces médicaments diminuent l'élimination rénale du lithium et provoquent un surdosage." }
    ],
    mechanism: "Le lithium est un ion proche du sodium (Na+) éliminé quasi exclusivement par le rein. Quand le rein manque d'eau ou de sodium (déshydratation, régime sans sel, diurétiques, AINS, IEC), il réabsorbe davantage le lithium → intoxication (ataxie, dysarthrie, tremblements).",
    keyTakeaway: "Lithium = 0,5-0,8 mmol/L avant la prise du soir · Rein + Thyroïde + Na+ · Zéro AINS/diurétiques/régime désodé."
  },
  {
    id: "psy_qcm_06",
    chapter: "psychotropes",
    source: "TD Stabilisation",
    context: "Un patient schizophrène pharmacorésistant est traité par clozapine (Leponex®) et lorazépam (Témesta®). Lors d'un transfert de service, le lorazépam est oublié pendant 48h et le patient fait une crise convulsive. De plus, il présente une fièvre à 38,6 °C et une angine.",
    question: "Quelles propositions sont exactes ?",
    options: [
      { letter: "A", text: "La fièvre et l'angine sous clozapine imposent une NFS en urgence pour dépister une agranulocytose", correct: true, explain: "Vrai : chute des PNN (< 2000/mm³) et leucocytes (< 3500/mm³) = risque vital sous Leponex®." },
      { letter: "B", text: "Sous clozapine, le carnet de surveillance impose une NFS hebdomadaire pendant 18 semaines puis mensuelle", correct: true, explain: "Vrai : et encore 1 mois après l'arrêt du traitement." },
      { letter: "C", text: "La crise convulsive peut s'expliquer par le sevrage brutal en lorazépam (BZD anticonvulsivante)", correct: true, explain: "Vrai : ne jamais arrêter brutalement une BZD." },
      { letter: "D", text: "La clozapine est un neuroleptique de 1ère génération prescrit en 1ère intention en ville", correct: false, explain: "Faux : c'est un neuroleptique 2G (atypique) à prescription initiale hospitalière en 2ème intention." }
    ],
    mechanism: "La clozapine bloque préférentiellement les récepteurs 5-HT2A > D2 (très efficace sur les schizophrénies résistantes) mais possède une toxicité hématologique grave (agranulocytose) et digestive (constipation sévère/occlusion).",
    keyTakeaway: "Clozapine (Leponex®) = 2e intention + carnet NFS (18 sem hebdo puis mensuel) + fièvre/angine = NFS urgence."
  }
);
