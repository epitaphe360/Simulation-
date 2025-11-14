/**
 * Moteur de calcul avancé pour le portage salarial français
 * Conforme à la législation 2024-2025
 */

// Constantes pour 2024-2025
export const CONSTANTS = {
  // Plafond de la Sécurité Sociale 2024
  PLAFOND_SS_MENSUEL: 3864,
  PLAFOND_SS_ANNUEL: 46368,

  // Frais de gestion société de portage (typiquement 5-10%)
  FRAIS_GESTION_MIN: 5,
  FRAIS_GESTION_MAX: 10,
  FRAIS_GESTION_DEFAULT: 7,

  // Charges patronales (en % du salaire brut)
  CHARGES_PATRONALES: {
    assuranceMaladie: 13.00,
    allocFamiliales: 3.45,
    assuranceVieillesse: 8.55,
    accidentTravail: 1.00,
    retraiteComplementaire: 4.72,
    chomage: 4.05,
    apec: 0.06,
    versementTransport: 2.00, // Variable selon commune
    csa: 0.30,
    fnal: 0.50,
    constructionLogement: 0.45,
    formationProfessionnelle: 1.00,
  },

  // Charges salariales (en % du salaire brut)
  CHARGES_SALARIALES: {
    assuranceMaladie: 0.00, // Supprimée depuis 2018
    assuranceVieillesse: 6.90,
    retraiteComplementaire: 3.15,
    chomage: 2.40,
    apec: 0.024,
    csg: 9.20,
    crds: 0.50,
  },

  // Barème de l'impôt sur le revenu 2024 (par part)
  BAREME_IMPOT: [
    { max: 11294, taux: 0 },
    { max: 28797, taux: 11 },
    { max: 82341, taux: 30 },
    { max: 177106, taux: 41 },
    { max: Infinity, taux: 45 },
  ],

  // Déduction forfaitaire de 10% pour frais professionnels
  DEDUCTION_FORFAITAIRE: 10,
  DEDUCTION_FORFAITAIRE_MIN: 472,
  DEDUCTION_FORFAITAIRE_MAX: 13522,
};

/**
 * Calcule le total des charges patronales
 */
export function calculateChargesPatronales(salaireBrut) {
  const plafond = CONSTANTS.PLAFOND_SS_MENSUEL;
  let totalCharges = 0;

  // Assurance maladie (sur tout le salaire)
  totalCharges += salaireBrut * (CONSTANTS.CHARGES_PATRONALES.assuranceMaladie / 100);

  // Allocations familiales (sur tout le salaire)
  totalCharges += salaireBrut * (CONSTANTS.CHARGES_PATRONALES.allocFamiliales / 100);

  // Assurance vieillesse (déplafonnée + plafonnée)
  totalCharges += salaireBrut * 0.0190; // Part déplafonnée
  totalCharges += Math.min(salaireBrut, plafond) * 0.0855; // Part plafonnée

  // Accident du travail
  totalCharges += salaireBrut * (CONSTANTS.CHARGES_PATRONALES.accidentTravail / 100);

  // Retraite complémentaire (sur plafond)
  totalCharges += Math.min(salaireBrut, plafond) * (CONSTANTS.CHARGES_PATRONALES.retraiteComplementaire / 100);

  // Chômage
  totalCharges += salaireBrut * (CONSTANTS.CHARGES_PATRONALES.chomage / 100);

  // APEC (cadres uniquement)
  totalCharges += Math.min(salaireBrut, plafond * 4) * (CONSTANTS.CHARGES_PATRONALES.apec / 100);

  // Versement transport
  totalCharges += salaireBrut * (CONSTANTS.CHARGES_PATRONALES.versementTransport / 100);

  // CSA (Contribution Solidarité Autonomie)
  totalCharges += salaireBrut * (CONSTANTS.CHARGES_PATRONALES.csa / 100);

  // FNAL
  if (salaireBrut <= plafond) {
    totalCharges += salaireBrut * 0.001;
  } else {
    totalCharges += salaireBrut * 0.005;
  }

  // Contribution au logement
  totalCharges += salaireBrut * (CONSTANTS.CHARGES_PATRONALES.constructionLogement / 100);

  // Formation professionnelle
  totalCharges += salaireBrut * (CONSTANTS.CHARGES_PATRONALES.formationProfessionnelle / 100);

  return totalCharges;
}

/**
 * Calcule le total des charges salariales
 */
export function calculateChargesSalariales(salaireBrut) {
  const plafond = CONSTANTS.PLAFOND_SS_MENSUEL;
  let totalCharges = 0;

  // Assurance vieillesse (déplafonnée + plafonnée)
  totalCharges += salaireBrut * 0.004; // Part déplafonnée
  totalCharges += Math.min(salaireBrut, plafond) * 0.069; // Part plafonnée

  // Retraite complémentaire
  totalCharges += Math.min(salaireBrut, plafond) * (CONSTANTS.CHARGES_SALARIALES.retraiteComplementaire / 100);

  // Chômage
  totalCharges += salaireBrut * (CONSTANTS.CHARGES_SALARIALES.chomage / 100);

  // APEC (cadres)
  totalCharges += Math.min(salaireBrut, plafond * 4) * (CONSTANTS.CHARGES_SALARIALES.apec / 100);

  // CSG déductible et non déductible
  const baseCSGCRDS = salaireBrut * 0.9825; // Assiette CSG/CRDS = 98.25% du brut
  totalCharges += baseCSGCRDS * (CONSTANTS.CHARGES_SALARIALES.csg / 100);

  // CRDS
  totalCharges += baseCSGCRDS * (CONSTANTS.CHARGES_SALARIALES.crds / 100);

  return totalCharges;
}

/**
 * Calcule l'impôt sur le revenu selon le barème progressif
 */
export function calculateImpot(revenuImposable, nbParts = 1) {
  const revenuParPart = revenuImposable / nbParts;
  let impot = 0;
  let revenuRestant = revenuParPart;

  for (let i = 0; i < CONSTANTS.BAREME_IMPOT.length; i++) {
    const tranche = CONSTANTS.BAREME_IMPOT[i];
    const trancheInf = i === 0 ? 0 : CONSTANTS.BAREME_IMPOT[i - 1].max;
    const trancheSup = tranche.max;
    const montantTranche = Math.min(revenuRestant, trancheSup - trancheInf);

    if (montantTranche <= 0) break;

    impot += montantTranche * (tranche.taux / 100);
    revenuRestant -= montantTranche;

    if (revenuRestant <= 0) break;
  }

  return impot * nbParts;
}

/**
 * Calcul complet du portage salarial
 */
export function calculatePortageSalarial(params) {
  const {
    chiffreAffaires,
    fraisGestion = CONSTANTS.FRAIS_GESTION_DEFAULT,
    fraisProfessionnels = 0,
    nbParts = 1,
    situationFamiliale = 'celibataire',
  } = params;

  // 1. CA après frais de gestion
  const montantFraisGestion = chiffreAffaires * (fraisGestion / 100);
  const caApresFraisGestion = chiffreAffaires - montantFraisGestion;

  // 2. CA après frais professionnels
  const caApresFraisPro = caApresFraisGestion - fraisProfessionnels;

  // 3. Calcul du salaire brut
  // On doit résoudre: salaireBrut + chargesPatronales = caApresFraisPro
  // chargesPatronales ≈ 42% du salaireBrut (moyenne)
  let salaireBrut = caApresFraisPro / 1.42;

  // Affinage itératif pour plus de précision
  for (let i = 0; i < 5; i++) {
    const chargesPatronales = calculateChargesPatronales(salaireBrut);
    salaireBrut = caApresFraisPro - chargesPatronales;
  }

  // 4. Charges patronales finales
  const chargesPatronales = calculateChargesPatronales(salaireBrut);

  // 5. Charges salariales
  const chargesSalariales = calculateChargesSalariales(salaireBrut);

  // 6. Salaire net avant impôt
  const salaireNetAvantImpot = salaireBrut - chargesSalariales;

  // 7. Calcul de l'impôt sur le revenu
  // Revenu imposable = salaire net - CSG déductible - déduction 10%
  const csgDeductible = salaireBrut * 0.9825 * 0.068; // 6.8% de CSG déductible
  const revenuNetApresAbattement = (salaireBrut - csgDeductible) * 12; // Annualisation

  let deductionForfaitaire = revenuNetApresAbattement * (CONSTANTS.DEDUCTION_FORFAITAIRE / 100);
  deductionForfaitaire = Math.max(CONSTANTS.DEDUCTION_FORFAITAIRE_MIN,
                                   Math.min(deductionForfaitaire, CONSTANTS.DEDUCTION_FORFAITAIRE_MAX));

  const revenuImposable = revenuNetApresAbattement - deductionForfaitaire;
  const impotAnnuel = calculateImpot(revenuImposable, nbParts);
  const impotMensuel = impotAnnuel / 12;

  // 8. Salaire net après impôt
  const salaireNetApresImpot = salaireNetAvantImpot - impotMensuel;

  // 9. Taux de charge global
  const tauxCharge = ((chiffreAffaires - salaireNetApresImpot) / chiffreAffaires) * 100;

  return {
    // Entrées
    chiffreAffaires,
    fraisGestion,
    montantFraisGestion,
    fraisProfessionnels,

    // Intermédiaires
    caApresFraisGestion,
    caApresFraisPro,

    // Salaires
    salaireBrut,
    chargesPatronales,
    chargesSalariales,
    salaireNetAvantImpot,
    impotMensuel,
    salaireNetApresImpot,

    // Statistiques
    tauxCharge,
    coutTotal: chiffreAffaires,
    coutEmployeur: salaireBrut + chargesPatronales,

    // Annuels
    annuel: {
      chiffreAffaires: chiffreAffaires * 12,
      salaireBrut: salaireBrut * 12,
      salaireNetAvantImpot: salaireNetAvantImpot * 12,
      impot: impotAnnuel,
      salaireNetApresImpot: salaireNetApresImpot * 12,
    },
  };
}

/**
 * Calcul à partir du TJM (Taux Journalier Moyen)
 */
export function calculateFromTJM(tjm, joursParMois, fraisGestion = CONSTANTS.FRAIS_GESTION_DEFAULT, fraisProfessionnels = 0, nbParts = 1) {
  const chiffreAffaires = tjm * joursParMois;
  return calculatePortageSalarial({
    chiffreAffaires,
    fraisGestion,
    fraisProfessionnels,
    nbParts,
  });
}

/**
 * Comparaison Portage vs Salariat classique
 */
export function comparePortageVsSalariat(chiffreAffaires, fraisGestion = CONSTANTS.FRAIS_GESTION_DEFAULT) {
  // Calcul en portage
  const portage = calculatePortageSalarial({ chiffreAffaires, fraisGestion });

  // En salariat classique, le CA correspond au coût employeur
  // salaireBrut = coutEmployeur / (1 + taux charges patronales)
  const salarieBrut = chiffreAffaires / 1.42;
  const salarieChargesPatronales = calculateChargesPatronales(salarieBrut);
  const salarieChargesSalariales = calculateChargesSalariales(salarieBrut);
  const salarieNetAvantImpot = salarieBrut - salarieChargesSalariales;

  const difference = portage.salaireNetAvantImpot - salarieNetAvantImpot;
  const pourcentageDifference = (difference / salarieNetAvantImpot) * 100;

  return {
    portage: {
      net: portage.salaireNetAvantImpot,
      brut: portage.salaireBrut,
    },
    salarie: {
      net: salarieNetAvantImpot,
      brut: salarieBrut,
    },
    difference,
    pourcentageDifference,
    avantageux: difference > 0 ? 'portage' : 'salarie',
  };
}

/**
 * Calcule le TJM nécessaire pour atteindre un salaire net cible
 */
export function calculateTJMFromNetTarget(salaireNetCible, joursParMois, fraisGestion = CONSTANTS.FRAIS_GESTION_DEFAULT) {
  // Estimation initiale (on remonte les calculs)
  let tjm = salaireNetCible * 2.2 / joursParMois;

  // Affinage itératif
  for (let i = 0; i < 10; i++) {
    const result = calculateFromTJM(tjm, joursParMois, fraisGestion);
    const difference = salaireNetCible - result.salaireNetApresImpot;

    if (Math.abs(difference) < 1) break;

    // Ajustement proportionnel
    tjm += (difference * 2.2) / joursParMois;
  }

  return Math.round(tjm);
}

/**
 * Détail des charges par poste
 */
export function getChargesDetails(salaireBrut) {
  const plafond = CONSTANTS.PLAFOND_SS_MENSUEL;

  const patronales = {
    assuranceMaladie: salaireBrut * 0.13,
    allocFamiliales: salaireBrut * 0.0345,
    assuranceVieillesseDepla: salaireBrut * 0.019,
    assuranceVieillessePlaf: Math.min(salaireBrut, plafond) * 0.0855,
    accidentTravail: salaireBrut * 0.01,
    retraiteComplementaire: Math.min(salaireBrut, plafond) * 0.0472,
    chomage: salaireBrut * 0.0405,
    apec: Math.min(salaireBrut, plafond * 4) * 0.0006,
    versementTransport: salaireBrut * 0.02,
    csa: salaireBrut * 0.003,
    fnal: salaireBrut > plafond ? salaireBrut * 0.005 : salaireBrut * 0.001,
    logement: salaireBrut * 0.0045,
    formation: salaireBrut * 0.01,
  };

  const baseCSGCRDS = salaireBrut * 0.9825;

  const salariales = {
    assuranceVieillesseDepla: salaireBrut * 0.004,
    assuranceVieillessePlaf: Math.min(salaireBrut, plafond) * 0.069,
    retraiteComplementaire: Math.min(salaireBrut, plafond) * 0.0315,
    chomage: salaireBrut * 0.024,
    apec: Math.min(salaireBrut, plafond * 4) * 0.00024,
    csg: baseCSGCRDS * 0.092,
    crds: baseCSGCRDS * 0.005,
  };

  return {
    patronales,
    salariales,
    totalPatronales: Object.values(patronales).reduce((a, b) => a + b, 0),
    totalSalariales: Object.values(salariales).reduce((a, b) => a + b, 0),
  };
}
