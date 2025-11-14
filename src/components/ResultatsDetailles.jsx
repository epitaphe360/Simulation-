import { Euro, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

export default function ResultatsDetailles({ resultats, darkMode, formatEuro, modeCalcul }) {
  return (
    <div className="space-y-6">
      {/* Résultats principaux */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6`}>
        <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Résultats de la simulation
        </h3>

        {/* TJM nécessaire si mode net target */}
        {modeCalcul === 'netTarget' && resultats.tjmNecessaire && (
          <div className="mb-6 p-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl text-white">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6" />
              <div>
                <p className="text-sm font-medium opacity-90">TJM nécessaire</p>
                <p className="text-3xl font-bold">{formatEuro(resultats.tjmNecessaire)}</p>
              </div>
            </div>
          </div>
        )}

        {/* Grille des résultats principaux */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* CA */}
          <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-blue-50'}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Chiffre d'affaires
                </p>
                <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(resultats.chiffreAffaires)}
                </p>
              </div>
              <div className="bg-blue-600 p-3 rounded-lg">
                <Euro className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          {/* Salaire brut */}
          <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-indigo-50'}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Salaire brut
                </p>
                <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(resultats.salaireBrut)}
                </p>
              </div>
              <div className="bg-indigo-600 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          {/* Salaire net avant impôt */}
          <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-green-50'}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Salaire net avant impôt
                </p>
                <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(resultats.salaireNetAvantImpot)}
                </p>
              </div>
              <div className="bg-green-600 p-3 rounded-lg">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          {/* Salaire net après impôt */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-100">
                  Salaire net après impôt
                </p>
                <p className="text-3xl font-bold mt-1 text-white">
                  {formatEuro(resultats.salaireNetApresImpot)}
                </p>
              </div>
              <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                <Euro className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Détail des charges */}
        <div className={`border-t-2 pt-6 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h4 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Détail des prélèvements
          </h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Frais de gestion ({resultats.fraisGestion}%)
              </span>
              <span className={`font-semibold ${darkMode ? 'text-red-400' : 'text-red-600'}`}>
                - {formatEuro(resultats.montantFraisGestion)}
              </span>
            </div>

            {resultats.fraisProfessionnels > 0 && (
              <div className="flex justify-between items-center">
                <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Frais professionnels
                </span>
                <span className={`font-semibold ${darkMode ? 'text-red-400' : 'text-red-600'}`}>
                  - {formatEuro(resultats.fraisProfessionnels)}
                </span>
              </div>
            )}

            <div className="flex justify-between items-center">
              <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Charges patronales
              </span>
              <span className={`font-semibold ${darkMode ? 'text-red-400' : 'text-red-600'}`}>
                - {formatEuro(resultats.chargesPatronales)}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Charges salariales
              </span>
              <span className={`font-semibold ${darkMode ? 'text-red-400' : 'text-red-600'}`}>
                - {formatEuro(resultats.chargesSalariales)}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Impôt sur le revenu
              </span>
              <span className={`font-semibold ${darkMode ? 'text-red-400' : 'text-red-600'}`}>
                - {formatEuro(resultats.impotMensuel)}
              </span>
            </div>

            <div className={`border-t-2 pt-3 mt-3 flex justify-between items-center ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <span className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Taux de charge global
              </span>
              <span className={`text-xl font-bold ${darkMode ? 'text-orange-400' : 'text-orange-600'}`}>
                {resultats.tauxCharge.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Résultats annuels */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6`}>
        <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Projection annuelle
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>CA annuel</p>
            <p className={`text-lg font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {formatEuro(resultats.annuel.chiffreAffaires)}
            </p>
          </div>
          <div className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Brut annuel</p>
            <p className={`text-lg font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {formatEuro(resultats.annuel.salaireBrut)}
            </p>
          </div>
          <div className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Net avant impôt</p>
            <p className={`text-lg font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {formatEuro(resultats.annuel.salaireNetAvantImpot)}
            </p>
          </div>
          <div className={`p-3 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600`}>
            <p className="text-xs text-green-100">Net annuel</p>
            <p className="text-lg font-bold mt-1 text-white">
              {formatEuro(resultats.annuel.salaireNetApresImpot)}
            </p>
          </div>
        </div>
      </div>

      {/* Informations utiles */}
      <div className={`${darkMode ? 'bg-blue-900 border-blue-700' : 'bg-blue-50 border-blue-200'} border-2 rounded-xl p-4`}>
        <div className="flex gap-3">
          <AlertCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
          <div className={`text-sm ${darkMode ? 'text-blue-300' : 'text-blue-800'}`}>
            <p className="font-semibold mb-1">Informations importantes:</p>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li>Les calculs sont basés sur le plafond SS 2024: 3 864 €/mois</li>
              <li>Le taux de charges patronales varie selon votre salaire</li>
              <li>L'impôt est calculé selon le barème progressif 2024</li>
              <li>Les résultats sont donnés à titre indicatif</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
