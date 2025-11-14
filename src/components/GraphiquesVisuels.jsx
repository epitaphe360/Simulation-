import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line } from 'recharts';

export default function GraphiquesVisuels({ resultats, darkMode, formatEuro }) {
  // Données pour le graphique de répartition du CA
  const repartitionCA = [
    { name: 'Frais de gestion', value: resultats.montantFraisGestion, color: '#ef4444' },
    { name: 'Charges patronales', value: resultats.chargesPatronales, color: '#f97316' },
    { name: 'Charges salariales', value: resultats.chargesSalariales, color: '#f59e0b' },
    { name: 'Impôt', value: resultats.impotMensuel, color: '#eab308' },
    { name: 'Salaire net', value: resultats.salaireNetApresImpot, color: '#22c55e' },
  ];

  // Données pour le waterfall
  const waterfall = [
    { name: 'CA', value: resultats.chiffreAffaires },
    { name: 'Après frais gestion', value: resultats.caApresFraisGestion },
    { name: 'Salaire brut', value: resultats.salaireBrut },
    { name: 'Net avant impôt', value: resultats.salaireNetAvantImpot },
    { name: 'Net après impôt', value: resultats.salaireNetApresImpot },
  ];

  // Données pour la comparaison charges
  const comparaisonCharges = [
    {
      name: 'Charges',
      'Patronales': resultats.chargesPatronales,
      'Salariales': resultats.chargesSalariales,
      'Frais gestion': resultats.montantFraisGestion,
      'Impôt': resultats.impotMensuel,
    },
  ];

  // Simulation sur 12 mois
  const projectionAnnuelle = Array.from({ length: 12 }, (_, i) => ({
    mois: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'][i],
    CA: resultats.chiffreAffaires,
    Net: resultats.salaireNetApresImpot,
  }));

  const COLORS = ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#22c55e'];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg shadow-lg p-3`}>
          <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{payload[0].name}</p>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {formatEuro(payload[0].value)}
          </p>
          {payload[0].payload.percent && (
            <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
              {payload[0].payload.percent.toFixed(1)}%
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Répartition du CA - Graphique en camembert */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6`}>
        <h3 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Répartition du chiffre d'affaires
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={repartitionCA}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${((entry.value / resultats.chiffreAffaires) * 100).toFixed(1)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {repartitionCA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col justify-center space-y-3">
            {repartitionCA.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }}></div>
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{item.name}</span>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {formatEuro(item.value)}
                  </p>
                  <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    {((item.value / resultats.chiffreAffaires) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cascade des revenus */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6`}>
        <h3 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Évolution du CA au salaire net
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={waterfall}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
              <XAxis dataKey="name" stroke={darkMode ? '#9ca3af' : '#6b7280'} />
              <YAxis stroke={darkMode ? '#9ca3af' : '#6b7280'} />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                  border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                  borderRadius: '0.5rem',
                }}
                labelStyle={{ color: darkMode ? '#ffffff' : '#000000' }}
              />
              <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Comparaison des charges */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6`}>
        <h3 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Comparaison des charges et prélèvements
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparaisonCharges} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
              <XAxis type="number" stroke={darkMode ? '#9ca3af' : '#6b7280'} />
              <YAxis type="category" dataKey="name" stroke={darkMode ? '#9ca3af' : '#6b7280'} />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                  border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                  borderRadius: '0.5rem',
                }}
                labelStyle={{ color: darkMode ? '#ffffff' : '#000000' }}
              />
              <Legend />
              <Bar dataKey="Patronales" fill="#ef4444" radius={[0, 8, 8, 0]} />
              <Bar dataKey="Salariales" fill="#f97316" radius={[0, 8, 8, 0]} />
              <Bar dataKey="Frais gestion" fill="#f59e0b" radius={[0, 8, 8, 0]} />
              <Bar dataKey="Impôt" fill="#eab308" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Projection sur 12 mois */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-xl p-6`}>
        <h3 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Projection annuelle (constant)
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={projectionAnnuelle}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e5e7eb'} />
              <XAxis dataKey="mois" stroke={darkMode ? '#9ca3af' : '#6b7280'} />
              <YAxis stroke={darkMode ? '#9ca3af' : '#6b7280'} />
              <Tooltip
                contentStyle={{
                  backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                  border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                  borderRadius: '0.5rem',
                }}
                labelStyle={{ color: darkMode ? '#ffffff' : '#000000' }}
              />
              <Legend />
              <Line type="monotone" dataKey="CA" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="Net" stroke="#22c55e" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-blue-50'}`}>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>CA cumulé sur 12 mois</p>
            <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {formatEuro(resultats.annuel.chiffreAffaires)}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-green-50'}`}>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Net cumulé sur 12 mois</p>
            <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {formatEuro(resultats.annuel.salaireNetApresImpot)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
