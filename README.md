# PharmaS3 — Révision Pharmacologie IFSI (UE 2.11 S3)

Application web légère (PWA) optimisée pour **iPhone** et **iPad**, conçue pour réviser la pharmacologie IFSI UE 2.11 Semestre 3 (mécanismes d'action, DCI ↔ classes thérapeutiques, surveillance IDE, QCM « tout ou rien » et calculs de doses).

## Fonctionnalités

- **Flashcards en flux continu** (`Nouveaux` / `En cours` / `Appris`) filtrables par chapitre et par thème (*Mécanismes*, *DCI ↔ Classe*, *Surveillance IDE*, *Effets indésirables*, *Antidotes & Urgences*, *Éducation*).
- **QCM Conditions Exam (QuizzBox)** : règle stricte tout ou rien, mini-situations cliniques, corrigé immédiat proposition par proposition et explication dépliable du mécanisme d'action.
- **Fiches Réflexes IDE** : tableau DCI ↔ noms commerciaux, mécanismes, surveillances et pièges en accordéons dépliables + recherche instantanée.
- **Calculs de doses S3** : générateur aléatoire (PSE héparine/insuline/nicardipine, débits gouttes/min, dilutions ATB & KCl) avec correction étape par étape.
- **PWA hors-ligne** : installable sur l'écran d'accueil iPhone/iPad via Safari (*Partager → Sur l'écran d'accueil*).

## Chapitres couverts

1. Asthme & BPCO
2. Hémostase (AAP, HNF, HBPM, AVK, AOD, fibrinolytiques)
3. HTA (IEC, ARA2, inhibiteurs calciques, thiazidiques, β-bloquants, centraux)
4. Antibiotiques (paroi, ribosome, ADN, folates, bon usage)
5. Psychotropes & apparentés (BZD, neuroleptiques, correcteurs, antidépresseurs, lithium)
6. Antidiabétiques (insulines, metformine, sulfamides/glinides, incrétines, gliflozines, α-glucosidases)
7. Transversal : *Never Events* 2024 (15 items) & rappels S1 (pharmacodynamie, pharmacocinétique, corticoïdes)

## Lancer en local

```bash
python3 -m http.server 8080
```

Puis ouvrir `http://localhost:8080`.
