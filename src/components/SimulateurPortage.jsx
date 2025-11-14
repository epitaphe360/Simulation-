import { useState, useEffect } from 'react';
import {
  Calculator,
  TrendingUp,
  Percent,
  Euro,
  Users,
  FileText,
  Download,
  Sun,
  Moon,
  Info,
} from 'lucide-react';
import {
  calculatePortageSalarial,
  calculateFromTJM,
  calculateTJMFromNetTarget,
  CONSTANTS,
  getChargesDetails,
  comparePortageVsSalariat,
} from '../utils/salaryCalculator';
import ResultatsDetailles from './ResultatsDetailles';
import GraphiquesVisuels from './GraphiquesVisuels';
import ComparateurMode from './ComparateurMode';
import ExportPDF from './ExportPDF';

export default function SimulateurPortage() {
  // État du mode sombre
  const [darkMode, setDarkMode] = useState(false);

  // Mode de calcul: 'ca', 'tjm', 'netTarget'
  const [modeCalcul, setModeCalcul] = useState('tjm');

  // Paramètres d'entrée
  const [tjm, setTjm] = useState(500);
  const [joursParMois, setJoursParMois] = useState(19);
  const [chiffreAffaires, setChiffreAffaires] = useState(9500);
  const [salaireNetCible, setSalaireNetCible] = useState(3500);
  const [fraisGestion, setFraisGestion] = useState(CONSTANTS.FRAIS_GESTION_DEFAULT);
  const [fraisProfessionnels, setFraisProfessionnels] = useState(0);
  const [nbParts, setNbParts] = useState(1);
  const [situationFamiliale, setSituationFamiliale] = useState('celibataire');

  // Vue active
  const [vueActive, setVueActive] = useState('resultats'); // 'resultats', 'graphiques', 'comparateur', 'details'

  // Résultats
  const [resultats, setResultats] = useState(null);
  const [chargesDetails, setChargesDetails] = useState(null);
  const [comparaison, setComparaison] = useState(null);

  // Mode avancé
  const [modeAvance, setModeAvance] = useState(false);

  // Calculer les résultats
  useEffect(() => {
    let res;

    if (modeCalcul === 'tjm') {
      res = calculateFromTJM(tjm, joursParMois, fraisGestion, fraisProfessionnels, nbParts);
    } else if (modeCalcul === 'ca') {
      res = calculatePortageSalarial({
        chiffreAffaires,
        fraisGestion,
        fraisProfessionnels,
        nbParts,
        situationFamiliale,
      });
    } else if (modeCalcul === 'netTarget') {
      const tjmCalcule = calculateTJMFromNetTarget(salaireNetCible, joursParMois, fraisGestion);
      res = calculateFromTJM(tjmCalcule, joursParMois, fraisGestion, fraisProfessionnels, nbParts);
      res.tjmNecessaire = tjmCalcule;
    }

    setResultats(res);

    if (res) {
      const details = getChargesDetails(res.salaireBrut);
      setChargesDetails(details);

      const comp = comparePortageVsSalariat(res.chiffreAffaires, fraisGestion);
      setComparaison(comp);
    }
  }, [modeCalcul, tjm, joursParMois, chiffreAffaires, salaireNetCible, fraisGestion, fraisProfessionnels, nbParts, situationFamiliale]);

  // Gestion du dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const formatEuro = (value) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${darkMode ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-xl shadow-lg">
                <Calculator className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Simulateur Portage Salarial
                </h1>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Calcul avancé conforme 2024-2025
                </p>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-3 rounded-lg transition-colors ${
                darkMode ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-white text-gray-700 hover:bg-gray-50'
              } shadow-md`}
            >
              {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Panneau de configuration */}
          <div className={`lg:col-span-1 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6`}>
            <h2 className={`text-xl font-bold mb-6 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Paramètres de simulation
            </h2>

            {/* Mode de calcul */}
            <div className="mb-6">
              <label className={`block text-sm font-semibold mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Mode de calcul
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setModeCalcul('tjm')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    modeCalcul === 'tjm'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : darkMode
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  TJM
                </button>
                <button
                  onClick={() => setModeCalcul('ca')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    modeCalcul === 'ca'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : darkMode
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  CA
                </button>
                <button
                  onClick={() => setModeCalcul('netTarget')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    modeCalcul === 'netTarget'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : darkMode
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Net cible
                </button>
              </div>
            </div>

            {/* Champs selon le mode */}
            {modeCalcul === 'tjm' && (
              <>
                <div className="mb-5">
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Taux Journalier Moyen (TJM)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={tjm}
                      onChange={(e) => setTjm(Number(e.target.value))}
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                        darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                      }`}
                    />
                    <Euro className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
                  </div>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    Tarif journalier facturé au client
                  </p>
                </div>
                <div className="mb-5">
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Jours travaillés / mois
                  </label>
                  <input
                    type="number"
                    value={joursParMois}
                    onChange={(e) => setJoursParMois(Number(e.target.value))}
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  />
                  <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    Moyenne: 19-21 jours/mois
                  </p>
                </div>
              </>
            )}

            {modeCalcul === 'ca' && (
              <div className="mb-5">
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Chiffre d'affaires mensuel
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={chiffreAffaires}
                    onChange={(e) => setChiffreAffaires(Number(e.target.value))}
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  />
                  <Euro className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
                </div>
              </div>
            )}

            {modeCalcul === 'netTarget' && (
              <>
                <div className="mb-5">
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Salaire net mensuel souhaité
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={salaireNetCible}
                      onChange={(e) => setSalaireNetCible(Number(e.target.value))}
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                        darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                      }`}
                    />
                    <Euro className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
                  </div>
                </div>
                <div className="mb-5">
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Jours travaillés / mois
                  </label>
                  <input
                    type="number"
                    value={joursParMois}
                    onChange={(e) => setJoursParMois(Number(e.target.value))}
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  />
                </div>
              </>
            )}

            {/* Frais de gestion */}
            <div className="mb-5">
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Frais de gestion: {fraisGestion}%
              </label>
              <input
                type="range"
                min={CONSTANTS.FRAIS_GESTION_MIN}
                max={CONSTANTS.FRAIS_GESTION_MAX}
                step={0.5}
                value={fraisGestion}
                onChange={(e) => setFraisGestion(Number(e.target.value))}
                className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>{CONSTANTS.FRAIS_GESTION_MIN}%</span>
                <span>{CONSTANTS.FRAIS_GESTION_MAX}%</span>
              </div>
            </div>

            {/* Bouton mode avancé */}
            <button
              onClick={() => setModeAvance(!modeAvance)}
              className={`w-full py-2 mb-4 rounded-lg text-sm font-medium transition-all ${
                darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {modeAvance ? '▼' : '▶'} Paramètres avancés
            </button>

            {/* Paramètres avancés */}
            {modeAvance && (
              <div className="space-y-4 border-t border-gray-300 dark:border-gray-700 pt-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Frais professionnels (HT)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={fraisProfessionnels}
                      onChange={(e) => setFraisProfessionnels(Number(e.target.value))}
                      className={`w-full px-4 py-2 rounded-lg border-2 focus:ring-2 focus:ring-blue-500 ${
                        darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                      }`}
                    />
                    <Euro className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" />
                  </div>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    Déplacement, restauration, matériel...
                  </p>
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Situation familiale
                  </label>
                  <select
                    value={situationFamiliale}
                    onChange={(e) => {
                      setSituationFamiliale(e.target.value);
                      // Ajuster le nombre de parts
                      if (e.target.value === 'celibataire') setNbParts(1);
                      else if (e.target.value === 'marie') setNbParts(2);
                      else if (e.target.value === 'marie_1enfant') setNbParts(2.5);
                      else if (e.target.value === 'marie_2enfants') setNbParts(3);
                    }}
                    className={`w-full px-4 py-2 rounded-lg border-2 focus:ring-2 focus:ring-blue-500 ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  >
                    <option value="celibataire">Célibataire</option>
                    <option value="marie">Marié(e) sans enfant</option>
                    <option value="marie_1enfant">Marié(e) 1 enfant</option>
                    <option value="marie_2enfants">Marié(e) 2 enfants</option>
                  </select>
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Nombre de parts fiscales: {nbParts}
                  </label>
                  <input
                    type="number"
                    step={0.5}
                    min={1}
                    max={6}
                    value={nbParts}
                    onChange={(e) => setNbParts(Number(e.target.value))}
                    className={`w-full px-4 py-2 rounded-lg border-2 focus:ring-2 focus:ring-blue-500 ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Panneau des résultats */}
          <div className="lg:col-span-2">
            {/* Navigation des vues */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl mb-6 p-2`}>
              <div className="flex gap-2 overflow-x-auto">
                <button
                  onClick={() => setVueActive('resultats')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                    vueActive === 'resultats'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : darkMode
                      ? 'text-gray-400 hover:bg-gray-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Calculator className="w-4 h-4" />
                  Résultats
                </button>
                <button
                  onClick={() => setVueActive('graphiques')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                    vueActive === 'graphiques'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : darkMode
                      ? 'text-gray-400 hover:bg-gray-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <TrendingUp className="w-4 h-4" />
                  Graphiques
                </button>
                <button
                  onClick={() => setVueActive('comparateur')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                    vueActive === 'comparateur'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : darkMode
                      ? 'text-gray-400 hover:bg-gray-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  Comparateur
                </button>
                <button
                  onClick={() => setVueActive('details')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                    vueActive === 'details'
                      ? 'bg-blue-600 text-white shadow-lg'
                      : darkMode
                      ? 'text-gray-400 hover:bg-gray-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  Détails
                </button>
              </div>
            </div>

            {/* Contenu selon la vue */}
            {resultats && (
              <>
                {vueActive === 'resultats' && (
                  <ResultatsDetailles resultats={resultats} darkMode={darkMode} formatEuro={formatEuro} modeCalcul={modeCalcul} />
                )}
                {vueActive === 'graphiques' && (
                  <GraphiquesVisuels resultats={resultats} darkMode={darkMode} formatEuro={formatEuro} />
                )}
                {vueActive === 'comparateur' && comparaison && (
                  <ComparateurMode comparaison={comparaison} darkMode={darkMode} formatEuro={formatEuro} />
                )}
                {vueActive === 'details' && chargesDetails && (
                  <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6`}>
                    <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Détail des charges
                    </h3>
                    <ExportPDF resultats={resultats} chargesDetails={chargesDetails} darkMode={darkMode} formatEuro={formatEuro} />
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className={`mt-8 text-center text-sm ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
          <div className={`inline-flex items-center gap-2 px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow`}>
            <Info className="w-4 h-4" />
            <p>
              Simulation basée sur la législation française 2024-2025. Résultats à titre indicatif.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
