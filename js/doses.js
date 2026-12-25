// Générateur aléatoire de calculs de doses IFSI S3 classés par difficulté (1: Facile, 2: Intermédiaire, 3: Difficile)
window.PHARMA_DOSES = (function () {
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function round1(n) {
    return Math.round(n * 10) / 10;
  }
  function round0(n) {
    return Math.round(n);
  }

  const generators = [
    // NIV 1 — FACILE : Dilution KCl 10 %
    {
      level: 1,
      build: function () {
        const prescG = pick([1, 1.5, 2, 3]);
        const volMl = round1(prescG * 10);
        return {
          level: 1,
          category: "Dilution · Never Event KCl",
          title: "Prélèvement de KCl 10 % à diluer",
          statement: `Prescription : ajouter <strong>${prescG} g de KCl</strong> dans une poche de 1000 mL de NaCl 0,9 % sur 12 h.<br>Vous disposez d'ampoules de <strong>KCl 10 % de 10 mL</strong> (10 % = 10 g pour 100 mL).`,
          question: "Quel volume de KCl 10 % prélevez-vous pour l'injecter DANS la poche ?",
          unit: "mL",
          answer: volMl,
          tolerance: 0.1,
          steps: [
            `1) Une solution à 10 % contient 10 g dans 100 mL, soit <strong>1 g pour 10 mL</strong> (0,1 g/mL).`,
            `2) Pour ${prescG} g : ${prescG} × 10 = <strong>${volMl} mL</strong> à prélever et diluer dans la poche de 1000 mL.`
          ],
          tip: "NEVER EVENT : le KCl injectable hypertonique ne s'injecte JAMAIS en IV directe pure (risque d'arrêt cardiaque immédiat). Toujours diluer, homogénéiser, étiqueter et contrôler le débit."
        };
      }
    },

    // NIV 1 — FACILE : Nicardipine PSE (1 mg/mL)
    {
      level: 1,
      build: function () {
        const mgH = pick([1, 1.5, 2, 2.5, 3, 4]);
        const debit = round1(mgH);
        return {
          level: 1,
          category: "SAP / PSE · HTA",
          title: "Débit PSE de Nicardipine (Loxen®)",
          statement: `Prescription : <strong>Nicardipine (Loxen®) ${mgH} mg/h</strong> au PSE pour poussée hypertensive.<br>Vous préparez <strong>5 ampoules de 10 mg/10 mL</strong> (soit 50 mg) dans une seringue de <strong>50 mL</strong>.`,
          question: "Quel débit réglez-vous sur le PSE ?",
          unit: "mL/h",
          answer: debit,
          tolerance: 0.1,
          steps: [
            `1) Concentration : 50 mg ÷ 50 mL = <strong>1 mg/mL</strong>.`,
            `2) Débit PSE : ${mgH} mg/h ÷ 1 mg/mL = <strong>${debit} mL/h</strong>.`
          ],
          tip: "Nicardipine = inhibiteur calcique (-dipine) : surveiller PA en continu, FC (tachycardie réflexe), céphalées et VVP (veinotoxique)."
        };
      }
    },

    // NIV 2 — INTERMÉDIAIRE : Débit de perfusion en gouttes/min (20 gtt/mL)
    {
      level: 2,
      build: function () {
        const pairs = [
          [250, 4], [500, 6], [500, 8], [500, 12],
          [1000, 8], [1000, 12], [1000, 24], [1500, 24]
        ];
        const [vol, heures] = pick(pairs);
        const gttMin = round0((vol * 20) / (heures * 60));
        return {
          level: 2,
          category: "Perfusion · Gouttes/min",
          title: "Calcul de débit en gouttes/minute",
          statement: `Prescription : <strong>Glucidion G5 % — ${vol} mL</strong> à passer sur <strong>${heures} heures</strong> par gravité (perfuseur standard : <strong>1 mL = 20 gouttes</strong>).`,
          question: "Quel débit réglez-vous (arrondi à l'entier le plus proche) ?",
          unit: "gtt/min",
          answer: gttMin,
          tolerance: 1,
          steps: [
            `1) Formule : Débit (gtt/min) = (Volume en mL × 20) ÷ (Durée en heures × 60).`,
            `2) Astuce IFSI : (Volume ÷ Durée en h) ÷ 3 = (${vol} ÷ ${heures}) ÷ 3.`,
            `3) Calcul : (${vol} × 20) ÷ (${heures} × 60) = ${vol * 20} ÷ ${heures * 60} ≈ <strong>${gttMin} gtt/min</strong>.`
          ],
          tip: "Pour un perfuseur standard 20 gtt/mL, diviser le débit en mL/h par 3 donne immédiatement les gouttes/min !"
        };
      }
    },

    // NIV 2 — INTERMÉDIAIRE : Antibiotique IV sur 30 à 90 min -> mL/h
    {
      level: 2,
      build: function () {
        const drug = pick([
          { name: "Amikacine (Amiklin®) 800 mg", vol: 100, min: 30 },
          { name: "Ofloxacine (Oflocet®) 200 mg", vol: 40, min: 30 },
          { name: "Vancomycine 1 g", vol: 250, min: 90 },
          { name: "Pipéracilline/Tazobactam (Tazocilline®) 4 g", vol: 100, min: 30 },
          { name: "Ceftriaxone (Rocéphine®) 2 g", vol: 50, min: 30 }
        ]);
        const debit = round1((drug.vol * 60) / drug.min);
        return {
          level: 2,
          category: "Perfusion · Antibiotique",
          title: `Débit de perfusion : ${drug.name}`,
          statement: `Prescription : <strong>${drug.name}</strong> dilué dans une poche de <strong>${drug.vol} mL</strong> à passer sur <strong>${drug.min} minutes</strong> sur pompe volumétrique.`,
          question: "Quel débit réglez-vous sur la pompe ?",
          unit: "mL/h",
          answer: debit,
          tolerance: 0.5,
          steps: [
            `1) Formule : Débit (mL/h) = (Volume en mL × 60) ÷ Durée en minutes.`,
            `2) Calcul : (${drug.vol} × 60) ÷ ${drug.min} = <strong>${debit} mL/h</strong>.`
          ],
          tip: drug.name.includes("Vancomycine")
            ? "Vancomycine : toujours perfuser lentement (≥ 60-90 min) pour éviter le syndrome de l'homme rouge !"
            : "Aminosides et fluoroquinolones sont concentration-dépendants : perfusion courte de 30 min pour obtenir un pic efficace."
        };
      }
    },

    // NIV 2 — INTERMÉDIAIRE : Insuline rapide au PSE (UI/h -> mL/h)
    {
      level: 2,
      build: function () {
        const uiH = pick([2, 3, 4, 5, 6, 8]);
        const conc = pick([1, 0.5]);
        const prepUi = conc === 1 ? 50 : 25;
        const prepVol = 50;
        const debit = round1(uiH / conc);
        return {
          level: 2,
          category: "SAP / PSE · Insuline",
          title: "Débit PSE d'Insuline rapide IV",
          statement: `Prescription : <strong>Insuline rapide (Actrapid®) ${uiH} UI/h</strong> au PSE.<br>Protocole de service : <strong>${prepUi} UI d'insuline rapide</strong> complétées à <strong>${prepVol} mL</strong> de NaCl 0,9 % (soit ${conc} UI/mL).`,
          question: "Quel débit réglez-vous sur le PSE ?",
          unit: "mL/h",
          answer: debit,
          tolerance: 0.1,
          steps: [
            `1) Concentration de la seringue : ${prepUi} UI ÷ ${prepVol} mL = <strong>${conc} UI/mL</strong>.`,
            `2) Débit PSE : ${uiH} UI/h ÷ ${conc} UI/mL = <strong>${debit} mL/h</strong>.`
          ],
          tip: "Seules les insulines humaines rapides standard (Actrapid®, Umuline rapide®) s'utilisent en IV. Double contrôle obligatoire (Never Event)."
        };
      }
    },

    // NIV 3 — DIFFICILE : Héparine sodique 24h -> UI/h -> mL/h
    {
      level: 3,
      build: function () {
        const ui24 = pick([15000, 18000, 21000, 24000, 27000, 30000]);
        const conc = 500; // 25 000 UI dans 50 mL
        const uiPerH = round1(ui24 / 24);
        const debit = round1(uiPerH / conc);
        return {
          level: 3,
          category: "SAP / PSE · Héparine",
          title: "Débit PSE d'Héparine sodique (24h → mL/h)",
          statement: `Prescription : <strong>Héparine sodique (Choay®) ${ui24.toLocaleString("fr-FR")} UI / 24 h</strong> en continu au PSE.<br>Vous préparez une seringue standardisée à <strong>500 UI/mL</strong> (25 000 UI dans 50 mL).`,
          question: "Quel débit réglez-vous sur le PSE ?",
          unit: "mL/h",
          answer: debit,
          tolerance: 0.15,
          steps: [
            `1) Dose par heure : ${ui24.toLocaleString("fr-FR")} UI ÷ 24 h = <strong>${uiPerH} UI/h</strong>.`,
            `2) Concentration de la seringue : <strong>500 UI/mL</strong>.`,
            `3) Débit PSE : ${uiPerH} ÷ 500 = <strong>${debit} mL/h</strong>.`
          ],
          tip: "Règle S3 Hémostase : NFS préalable, TCA à H4 (cible 1,5 à 3), surveillance VVP et double contrôle du PSE (Never Event)."
        };
      }
    },

    // NIV 3 — DIFFICILE : Héparine au poids (UI/kg/j -> mL/h)
    {
      level: 3,
      build: function () {
        const poids = pick([60, 70, 75, 80, 90]);
        const doseKg = 400; // 400 UI/kg/24h
        const ui24 = poids * doseKg;
        const conc = 500; // 500 UI/mL
        const uiH = round1(ui24 / 24);
        const debit = round1(uiH / conc);
        return {
          level: 3,
          category: "SAP / PSE · Posologie au poids",
          title: "Héparine IV prescrite au poids (UI/kg/24h)",
          statement: `Un patient de <strong>${poids} kg</strong> en insuffisance rénale sévère reçoit de l'<strong>Héparine sodique à ${doseKg} UI/kg/24h</strong> au PSE.<br>Seringue préparée à <strong>500 UI/mL</strong> (25 000 UI dans 50 mL).`,
          question: "Quel débit réglez-vous sur le PSE (arrondi au dixième) ?",
          unit: "mL/h",
          answer: debit,
          tolerance: 0.15,
          steps: [
            `1) Dose sur 24h : ${poids} kg × ${doseKg} UI/kg = <strong>${ui24.toLocaleString("fr-FR")} UI / 24h</strong>.`,
            `2) Dose par heure : ${ui24.toLocaleString("fr-FR")} ÷ 24 h = <strong>${uiH} UI/h</strong>.`,
            `3) Débit PSE : ${uiH} ÷ 500 = <strong>${debit} mL/h</strong>.`
          ],
          tip: "En insuffisance rénale sévère, l'HNF est préférée aux HBPM (qui sont contre-indiquées). Toujours surveiller plaquettes (TIH) et TCA."
        };
      }
    }
  ];

  return {
    generate: function (levelFilter) {
      const lvl = Number(levelFilter) || 0;
      const pool = lvl > 0 ? generators.filter((g) => g.level === lvl) : generators;
      const chosen = pick(pool.length ? pool : generators);
      return chosen.build();
    }
  };
})();
