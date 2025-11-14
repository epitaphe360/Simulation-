import { Users, TrendingUp, TrendingDown, Minus, CheckCircle, XCircle } from 'lucide-react';

export default function ComparateurMode({ comparaison, darkMode, formatEuro }) {
  const avantages = {
    portage: [
      'Flexibilité et autonomie',
      'Pas de création d\'entreprise',
      'Protection sociale complète',
      'Gestion administrative simplifiée',
      'Assurance chômage',
      'Formation professionnelle',
      'Retraite complémentaire',
    ],
    salarie: [
      'Stabilité de l\'emploi',
      'Avantages en nature possibles',
      'Intégration en équipe',
      'Plan d\'épargne entreprise',
      'Tickets restaurant',
      'Mutuelle collective',
      'Congés payés garantis',
    ],
  };

  const inconvenients = {
    portage: [
      'Frais de gestion (5-10%)',
      'Intermittence des missions',
      'Pas de congés payés',
      'Responsabilité de trouver des clients',
    ],
    salarie: [
      'Moins de flexibilité',
      'Salaire fixe',
      'Hiérarchie',
      'Mobilité limitée',
    ],
  };

  return (
    <div className="space-y-6">
      {/* Comparaison des revenus */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6`}>
        <h3 className={`text-xl font-bold mb-6 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          <Users className="w-6 h-6 text-blue-600" />
          Comparaison Portage vs Salariat classique
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Portage */}
          <div className={`p-6 rounded-xl ${darkMode ? 'bg-gradient-to-br from-blue-900 to-blue-800' : 'bg-gradient-to-br from-blue-500 to-blue-600'}`}>
            <h4 className="text-white text-lg font-semibold mb-4">Portage salarial</h4>
            <div className="space-y-3">
              <div>
                <p className="text-blue-100 text-sm">Salaire brut</p>
                <p className="text-2xl font-bold text-white">{formatEuro(comparaison.portage.brut)}</p>
              </div>
              <div className="border-t border-blue-400 pt-3">
                <p className="text-blue-100 text-sm">Salaire net</p>
                <p className="text-3xl font-bold text-white">{formatEuro(comparaison.portage.net)}</p>
              </div>
            </div>
          </div>

          {/* Salariat */}
          <div className={`p-6 rounded-xl ${darkMode ? 'bg-gradient-to-br from-purple-900 to-purple-800' : 'bg-gradient-to-br from-purple-500 to-purple-600'}`}>
            <h4 className="text-white text-lg font-semibold mb-4">Salariat classique</h4>
            <div className="space-y-3">
              <div>
                <p className="text-purple-100 text-sm">Salaire brut</p>
                <p className="text-2xl font-bold text-white">{formatEuro(comparaison.salarie.brut)}</p>
              </div>
              <div className="border-t border-purple-400 pt-3">
                <p className="text-purple-100 text-sm">Salaire net</p>
                <p className="text-3xl font-bold text-white">{formatEuro(comparaison.salarie.net)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Différence */}
        <div className={`p-6 rounded-xl ${
          comparaison.difference > 0
            ? 'bg-gradient-to-r from-green-500 to-emerald-500'
            : comparaison.difference < 0
            ? 'bg-gradient-to-r from-red-500 to-rose-500'
            : 'bg-gradient-to-r from-gray-500 to-gray-600'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {comparaison.difference > 0 ? (
                <TrendingUp className="w-8 h-8 text-white" />
              ) : comparaison.difference < 0 ? (
                <TrendingDown className="w-8 h-8 text-white" />
              ) : (
                <Minus className="w-8 h-8 text-white" />
              )}
              <div>
                <p className="text-white text-sm opacity-90">
                  {comparaison.difference > 0 ? 'Avantage portage' : comparaison.difference < 0 ? 'Avantage salariat' : 'Équivalent'}
                </p>
                <p className="text-3xl font-bold text-white">
                  {formatEuro(Math.abs(comparaison.difference))}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white text-sm opacity-90">Différence</p>
              <p className="text-4xl font-bold text-white">
                {comparaison.pourcentageDifference > 0 ? '+' : ''}
                {comparaison.pourcentageDifference.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Avantages et inconvénients */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Portage */}
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6`}>
          <h4 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Portage salarial
          </h4>

          <div className="mb-6">
            <h5 className={`text-sm font-semibold mb-3 flex items-center gap-2 ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
              <CheckCircle className="w-4 h-4" />
              Avantages
            </h5>
            <ul className="space-y-2">
              {avantages.portage.map((avantage, index) => (
                <li key={index} className={`text-sm flex items-start gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <span className="text-green-500 mt-0.5">•</span>
                  {avantage}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className={`text-sm font-semibold mb-3 flex items-center gap-2 ${darkMode ? 'text-red-400' : 'text-red-600'}`}>
              <XCircle className="w-4 h-4" />
              Inconvénients
            </h5>
            <ul className="space-y-2">
              {inconvenients.portage.map((inconvenient, index) => (
                <li key={index} className={`text-sm flex items-start gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <span className="text-red-500 mt-0.5">•</span>
                  {inconvenient}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Salariat */}
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6`}>
          <h4 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Salariat classique
          </h4>

          <div className="mb-6">
            <h5 className={`text-sm font-semibold mb-3 flex items-center gap-2 ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
              <CheckCircle className="w-4 h-4" />
              Avantages
            </h5>
            <ul className="space-y-2">
              {avantages.salarie.map((avantage, index) => (
                <li key={index} className={`text-sm flex items-start gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <span className="text-green-500 mt-0.5">•</span>
                  {avantage}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className={`text-sm font-semibold mb-3 flex items-center gap-2 ${darkMode ? 'text-red-400' : 'text-red-600'}`}>
              <XCircle className="w-4 h-4" />
              Inconvénients
            </h5>
            <ul className="space-y-2">
              {inconvenients.salarie.map((inconvenient, index) => (
                <li key={index} className={`text-sm flex items-start gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <span className="text-red-500 mt-0.5">•</span>
                  {inconvenient}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Résumé */}
      <div className={`${darkMode ? 'bg-gradient-to-r from-blue-900 to-purple-900' : 'bg-gradient-to-r from-blue-100 to-purple-100'} rounded-2xl p-6`}>
        <h4 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Conclusion
        </h4>
        <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'} space-y-2`}>
          <p>
            {comparaison.avantageux === 'portage' ? (
              <>
                Le <strong className={darkMode ? 'text-blue-400' : 'text-blue-600'}>portage salarial</strong> est plus avantageux
                financièrement avec un gain de <strong>{formatEuro(comparaison.difference)}</strong> par mois
                (soit <strong>{comparaison.pourcentageDifference.toFixed(1)}%</strong> de plus).
              </>
            ) : comparaison.avantageux === 'salarie' ? (
              <>
                Le <strong className={darkMode ? 'text-purple-400' : 'text-purple-600'}>salariat classique</strong> est plus avantageux
                financièrement avec un gain de <strong>{formatEuro(Math.abs(comparaison.difference))}</strong> par mois.
              </>
            ) : (
              <>Les deux statuts offrent un revenu net équivalent.</>
            )}
          </p>
          <p className="pt-2">
            Cependant, le choix entre portage et salariat dépend aussi de critères non financiers : autonomie,
            flexibilité, sécurité, avantages sociaux et vos préférences personnelles.
          </p>
        </div>
      </div>
    </div>
  );
}
