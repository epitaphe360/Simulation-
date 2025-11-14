import { Download, FileText } from 'lucide-react';
import jsPDF from 'jspdf';

export default function ExportPDF({ resultats, chargesDetails, darkMode, formatEuro }) {
  const exportToPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let yPos = 20;

    // Titre
    doc.setFontSize(20);
    doc.setTextColor(37, 99, 235);
    doc.text('Simulation Portage Salarial', pageWidth / 2, yPos, { align: 'center' });

    yPos += 15;
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Généré le ${new Date().toLocaleDateString('fr-FR')}`, pageWidth / 2, yPos, { align: 'center' });

    yPos += 15;

    // Résultats principaux
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('Résultats principaux', 20, yPos);
    yPos += 10;

    doc.setFontSize(10);
    const resultatsData = [
      ['Chiffre d\'affaires mensuel', formatEuro(resultats.chiffreAffaires)],
      ['Frais de gestion (' + resultats.fraisGestion + '%)', formatEuro(resultats.montantFraisGestion)],
      ['Frais professionnels', formatEuro(resultats.fraisProfessionnels)],
      ['', ''],
      ['Salaire brut', formatEuro(resultats.salaireBrut)],
      ['Charges patronales', formatEuro(resultats.chargesPatronales)],
      ['Charges salariales', formatEuro(resultats.chargesSalariales)],
      ['', ''],
      ['Salaire net avant impôt', formatEuro(resultats.salaireNetAvantImpot)],
      ['Impôt sur le revenu', formatEuro(resultats.impotMensuel)],
      ['Salaire net après impôt', formatEuro(resultats.salaireNetApresImpot)],
    ];

    resultatsData.forEach(([label, value]) => {
      if (label === '') {
        yPos += 5;
      } else {
        doc.text(label, 25, yPos);
        doc.text(value, pageWidth - 25, yPos, { align: 'right' });
        yPos += 7;
      }
    });

    // Détail des charges patronales
    yPos += 10;
    doc.setFontSize(14);
    doc.text('Détail des charges patronales', 20, yPos);
    yPos += 10;

    doc.setFontSize(9);
    const chargesPatronalesData = [
      ['Assurance maladie', formatEuro(chargesDetails.patronales.assuranceMaladie)],
      ['Allocations familiales', formatEuro(chargesDetails.patronales.allocFamiliales)],
      ['Assurance vieillesse déplafonnée', formatEuro(chargesDetails.patronales.assuranceVieillesseDepla)],
      ['Assurance vieillesse plafonnée', formatEuro(chargesDetails.patronales.assuranceVieillessePlaf)],
      ['Accident du travail', formatEuro(chargesDetails.patronales.accidentTravail)],
      ['Retraite complémentaire', formatEuro(chargesDetails.patronales.retraiteComplementaire)],
      ['Chômage', formatEuro(chargesDetails.patronales.chomage)],
      ['APEC', formatEuro(chargesDetails.patronales.apec)],
      ['Versement transport', formatEuro(chargesDetails.patronales.versementTransport)],
      ['CSA', formatEuro(chargesDetails.patronales.csa)],
      ['FNAL', formatEuro(chargesDetails.patronales.fnal)],
      ['Logement', formatEuro(chargesDetails.patronales.logement)],
      ['Formation professionnelle', formatEuro(chargesDetails.patronales.formation)],
      ['', ''],
      ['TOTAL', formatEuro(chargesDetails.totalPatronales)],
    ];

    chargesPatronalesData.forEach(([label, value]) => {
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }

      if (label === '') {
        yPos += 3;
      } else if (label === 'TOTAL') {
        doc.setFontSize(10);
        doc.setFont(undefined, 'bold');
        doc.text(label, 25, yPos);
        doc.text(value, pageWidth - 25, yPos, { align: 'right' });
        doc.setFont(undefined, 'normal');
        yPos += 7;
      } else {
        doc.text(label, 30, yPos);
        doc.text(value, pageWidth - 25, yPos, { align: 'right' });
        yPos += 6;
      }
    });

    // Détail des charges salariales
    yPos += 10;
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }

    doc.setFontSize(14);
    doc.text('Détail des charges salariales', 20, yPos);
    yPos += 10;

    doc.setFontSize(9);
    const chargesSalarialesData = [
      ['Assurance vieillesse déplafonnée', formatEuro(chargesDetails.salariales.assuranceVieillesseDepla)],
      ['Assurance vieillesse plafonnée', formatEuro(chargesDetails.salariales.assuranceVieillessePlaf)],
      ['Retraite complémentaire', formatEuro(chargesDetails.salariales.retraiteComplementaire)],
      ['Chômage', formatEuro(chargesDetails.salariales.chomage)],
      ['APEC', formatEuro(chargesDetails.salariales.apec)],
      ['CSG', formatEuro(chargesDetails.salariales.csg)],
      ['CRDS', formatEuro(chargesDetails.salariales.crds)],
      ['', ''],
      ['TOTAL', formatEuro(chargesDetails.totalSalariales)],
    ];

    chargesSalarialesData.forEach(([label, value]) => {
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }

      if (label === '') {
        yPos += 3;
      } else if (label === 'TOTAL') {
        doc.setFontSize(10);
        doc.setFont(undefined, 'bold');
        doc.text(label, 25, yPos);
        doc.text(value, pageWidth - 25, yPos, { align: 'right' });
        doc.setFont(undefined, 'normal');
        yPos += 7;
      } else {
        doc.text(label, 30, yPos);
        doc.text(value, pageWidth - 25, yPos, { align: 'right' });
        yPos += 6;
      }
    });

    // Résultats annuels
    yPos += 10;
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }

    doc.setFontSize(14);
    doc.text('Projection annuelle', 20, yPos);
    yPos += 10;

    doc.setFontSize(10);
    const annuelData = [
      ['Chiffre d\'affaires annuel', formatEuro(resultats.annuel.chiffreAffaires)],
      ['Salaire brut annuel', formatEuro(resultats.annuel.salaireBrut)],
      ['Salaire net avant impôt', formatEuro(resultats.annuel.salaireNetAvantImpot)],
      ['Impôt annuel', formatEuro(resultats.annuel.impot)],
      ['Salaire net après impôt', formatEuro(resultats.annuel.salaireNetApresImpot)],
    ];

    annuelData.forEach(([label, value]) => {
      doc.text(label, 25, yPos);
      doc.text(value, pageWidth - 25, yPos, { align: 'right' });
      yPos += 7;
    });

    // Footer
    yPos = doc.internal.pageSize.getHeight() - 20;
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text('Simulation à titre indicatif - Conforme législation 2024-2025', pageWidth / 2, yPos, { align: 'center' });

    // Sauvegarder
    doc.save(`simulation-portage-${new Date().toISOString().split('T')[0]}.pdf`);
  };

  return (
    <div className="space-y-6">
      {/* Bouton d'export */}
      <div className="flex justify-end">
        <button
          onClick={exportToPDF}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
        >
          <Download className="w-5 h-5" />
          Exporter en PDF
        </button>
      </div>

      {/* Tableau des charges patronales */}
      <div>
        <h4 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          <FileText className="w-5 h-5 text-blue-600" />
          Charges patronales détaillées
        </h4>
        <div className={`overflow-x-auto rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <table className="w-full text-sm">
            <thead className={`${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
              <tr>
                <th className={`px-4 py-3 text-left font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Poste de charge
                </th>
                <th className={`px-4 py-3 text-right font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Montant
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-300 dark:divide-gray-600">
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Assurance maladie</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.patronales.assuranceMaladie)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Allocations familiales</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.patronales.allocFamiliales)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Assurance vieillesse déplafonnée</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.patronales.assuranceVieillesseDepla)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Assurance vieillesse plafonnée</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.patronales.assuranceVieillessePlaf)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Accident du travail</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.patronales.accidentTravail)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Retraite complémentaire</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.patronales.retraiteComplementaire)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Chômage</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.patronales.chomage)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>APEC</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.patronales.apec)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Versement transport</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.patronales.versementTransport)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>CSA</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.patronales.csa)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>FNAL</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.patronales.fnal)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Logement</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.patronales.logement)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Formation professionnelle</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.patronales.formation)}
                </td>
              </tr>
              <tr className={`font-bold ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
                <td className={`px-4 py-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>TOTAL</td>
                <td className={`px-4 py-3 text-right ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.totalPatronales)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Tableau des charges salariales */}
      <div>
        <h4 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          <FileText className="w-5 h-5 text-blue-600" />
          Charges salariales détaillées
        </h4>
        <div className={`overflow-x-auto rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
          <table className="w-full text-sm">
            <thead className={`${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
              <tr>
                <th className={`px-4 py-3 text-left font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Poste de charge
                </th>
                <th className={`px-4 py-3 text-right font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Montant
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-300 dark:divide-gray-600">
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Assurance vieillesse déplafonnée</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.salariales.assuranceVieillesseDepla)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Assurance vieillesse plafonnée</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.salariales.assuranceVieillessePlaf)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Retraite complémentaire</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.salariales.retraiteComplementaire)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Chômage</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.salariales.chomage)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>APEC</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.salariales.apec)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>CSG</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.salariales.csg)}
                </td>
              </tr>
              <tr>
                <td className={`px-4 py-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>CRDS</td>
                <td className={`px-4 py-2 text-right font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.salariales.crds)}
                </td>
              </tr>
              <tr className={`font-bold ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
                <td className={`px-4 py-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>TOTAL</td>
                <td className={`px-4 py-3 text-right ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {formatEuro(chargesDetails.totalSalariales)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
