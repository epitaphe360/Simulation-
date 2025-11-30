# Simulateur de Portage Salarial Avancé 🚀

Application React complète pour simuler le portage salarial en France avec calculs détaillés conformes à la législation 2024-2025.

![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-5-purple)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-cyan)
![License](https://img.shields.io/badge/license-MIT-green)

## 🌟 Aperçu

Un simulateur professionnel de portage salarial qui calcule précisément votre salaire net à partir de différents paramètres (TJM, CA, ou salaire cible). L'application propose une interface moderne avec mode sombre, des graphiques interactifs et un export PDF complet.

## 🔌 Plugin WordPress

**Installez facilement sur votre site WordPress !**

Le simulateur est disponible sous forme de plugin WordPress prêt à installer :

- 📦 **Fichier ZIP** : `wordpress-plugin/simulateur-portage-salarial.zip`
- 📖 **Guide rapide** : Voir [QUICK-START-WORDPRESS.md](QUICK-START-WORDPRESS.md)
- 📚 **Documentation complète** : Voir [INSTALLATION-WORDPRESS.md](INSTALLATION-WORDPRESS.md)

**Installation en 3 étapes** :
1. Téléchargez le fichier `wordpress-plugin/simulateur-portage-salarial.zip`
2. Dans WordPress : **Extensions** > **Ajouter** > **Téléverser**
3. Utilisez le shortcode `[simulateur_portage]` dans vos pages

✅ Une page "Simulation" est créée automatiquement à l'activation !

## ✨ Fonctionnalités

### 🎯 Modes de calcul multiples
- **TJM (Taux Journalier Moyen)** : Calculez votre salaire net à partir de votre tarif journalier et du nombre de jours travaillés
- **Chiffre d'affaires** : Simulation directe à partir du CA mensuel
- **Salaire net cible** : Déterminez le TJM nécessaire pour atteindre votre objectif de salaire

### 📊 Fonctionnalités avancées
- ✅ **Calculs précis** des charges patronales (42% en moyenne) et salariales (22% en moyenne)
- ✅ **Impôt sur le revenu** avec barème progressif 2024 à 5 tranches
- ✅ **Frais de gestion** personnalisables (5-10%) avec curseur interactif
- ✅ **Frais professionnels** déductibles (déplacements, restauration, matériel)
- ✅ **Situation familiale** et quotient familial (célibataire, marié, enfants)
- ✅ **Graphiques interactifs** : camembert, barres, lignes avec Recharts
- ✅ **Comparateur** Portage salarial vs Salariat classique
- ✅ **Export PDF** complet avec détails de toutes les charges
- ✅ **Mode sombre / clair** avec transition fluide
- ✅ **Design responsive** : mobile, tablette, desktop
- ✅ **Projection annuelle** avec visualisation sur 12 mois

### 📈 Visualisations
- **Répartition du CA** : graphique camembert détaillant la ventilation du chiffre d'affaires
- **Cascade des revenus** : du CA au salaire net en passant par toutes les étapes
- **Comparaison des charges** : visualisation des charges patronales, salariales, frais et impôts
- **Projection annuelle** : évolution mensuelle du CA et du salaire net
- **Tableaux détaillés** : toutes les charges ligne par ligne avec montants exacts

### 🔍 Détails des calculs

#### Constantes 2024-2025
- **Plafond de la Sécurité Sociale** : 3 864 € / mois (46 368 € / an)
- **Frais de gestion société de portage** : 5-10% (défaut: 7%)
- **Déduction forfaitaire** : 10% (min 472€, max 13 522€)

#### Charges Patronales (~42% du salaire brut)
- Assurance maladie : 13.00%
- Allocations familiales : 3.45%
- Assurance vieillesse déplafonnée : 1.90%
- Assurance vieillesse plafonnée : 8.55%
- Accident du travail : 1.00%
- Retraite complémentaire : 4.72%
- Chômage : 4.05%
- APEC (cadres) : 0.06%
- Versement transport : 2.00%
- CSA : 0.30%
- FNAL : 0.10% ou 0.50%
- Logement : 0.45%
- Formation professionnelle : 1.00%

#### Charges Salariales (~22% du salaire brut)
- Assurance vieillesse déplafonnée : 0.40%
- Assurance vieillesse plafonnée : 6.90%
- Retraite complémentaire : 3.15%
- Chômage : 2.40%
- APEC : 0.024%
- CSG : 9.20% (sur 98.25% du brut)
- CRDS : 0.50% (sur 98.25% du brut)

#### Barème Impôt sur le Revenu 2024
- Jusqu'à 11 294€ : 0%
- De 11 294€ à 28 797€ : 11%
- De 28 797€ à 82 341€ : 30%
- De 82 341€ à 177 106€ : 41%
- Au-delà de 177 106€ : 45%

## 🚀 Installation

### Prérequis
- Node.js 18+
- npm ou yarn

### Installation des dépendances

```bash
npm install
```

## 💻 Développement

Lancer le serveur de développement :

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## 🏗️ Build

Créer une version de production :

```bash
npm run build
```

Prévisualiser la version de production :

```bash
npm run preview
```

## 📦 Technologies utilisées

- **React 18** : Framework UI moderne avec hooks
- **Vite** : Build tool ultra-rapide avec HMR
- **Tailwind CSS v3** : Framework CSS utilitaire
- **Recharts** : Bibliothèque de graphiques pour React
- **jsPDF** : Génération de PDF côté client
- **html2canvas** : Capture d'écran pour PDF
- **Lucide React** : Icônes modernes et élégantes

## 📝 Structure du projet

```
Simulation-/
├── src/
│   ├── components/
│   │   ├── SimulateurPortage.jsx      # Composant principal avec formulaire
│   │   ├── ResultatsDetailles.jsx     # Affichage détaillé des résultats
│   │   ├── GraphiquesVisuels.jsx      # Graphiques et visualisations
│   │   ├── ComparateurMode.jsx        # Comparaison portage/salarié
│   │   └── ExportPDF.jsx              # Export PDF avec détails complets
│   ├── utils/
│   │   └── salaryCalculator.js        # Moteur de calcul (formules)
│   ├── App.jsx                         # Point d'entrée React
│   ├── main.jsx                        # Rendu React
│   ├── index.css                       # Styles Tailwind + custom
│   └── App.css                         # Styles app
├── public/                             # Assets statiques
├── dist/                               # Build de production
├── package.json                        # Dépendances npm
├── vite.config.js                      # Configuration Vite
├── tailwind.config.js                  # Configuration Tailwind
└── README.md                           # Documentation
```

## 🎨 Utilisation

### Interface principale

1. **Sélectionnez un mode de calcul** : TJM, CA mensuel, ou Net cible
2. **Ajustez les paramètres** :
   - TJM ou CA selon le mode
   - Nombre de jours travaillés par mois
   - Frais de gestion (curseur 5-10%)
3. **Paramètres avancés** (optionnel) :
   - Frais professionnels
   - Situation familiale
   - Nombre de parts fiscales

### Onglets de visualisation

- **Résultats** : Affichage des montants clés (CA, brut, net avant/après impôt)
- **Graphiques** : Visualisations interactives des données
- **Comparateur** : Comparaison portage vs salariat classique
- **Détails** : Tableaux exhaustifs de toutes les charges + export PDF

### Export PDF

Cliquez sur "Exporter en PDF" dans l'onglet Détails pour générer un document complet incluant :
- Tous les résultats de simulation
- Détail ligne par ligne des charges patronales
- Détail ligne par ligne des charges salariales
- Projection annuelle
- Date de génération

## 🧮 Exemple de calcul

Pour un TJM de **500€** et **19 jours** travaillés :

```
CA mensuel                     : 9 500 €
- Frais de gestion (7%)        : -  665 €
= CA après frais gestion       : 8 835 €

Salaire brut estimé            : 6 222 €
- Charges patronales (42%)     : -2 613 €
= Coût employeur               : 8 835 €

Salaire brut                   : 6 222 €
- Charges salariales (22%)     : -1 369 €
= Salaire net avant impôt      : 4 853 €

- Impôt sur le revenu          : -  683 €
= Salaire net après impôt      : 4 170 €

Taux de charge global          : 56.1%
```

## 🔧 Personnalisation

### Modifier les constantes

Éditez `src/utils/salaryCalculator.js` pour ajuster :
- Le plafond de la Sécurité Sociale
- Les taux de charges
- Le barème de l'impôt

### Personnaliser le style

Modifiez `tailwind.config.js` pour changer :
- Les couleurs
- Les polices
- Les breakpoints responsive

## ⚠️ Avertissement

Les résultats sont fournis **à titre indicatif uniquement**. Les calculs sont basés sur la législation française 2024-2025 mais peuvent varier selon :
- Votre situation personnelle exacte
- La société de portage choisie
- Les conventions collectives applicables
- Les spécificités de votre contrat

**Consultez un expert-comptable** ou votre société de portage pour une simulation précise et personnalisée.

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Forkez le projet
2. Créez une branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Pushez vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question, suggestion ou bug :
- Ouvrez une issue sur GitHub
- Consultez la documentation dans le code
- Vérifiez les constantes dans `salaryCalculator.js`

## 🙏 Remerciements

- Documentation officielle de l'URSSAF
- Barèmes fiscaux 2024 de la Direction Générale des Finances Publiques
- Communauté React et Tailwind CSS

---

**Note** : Ce simulateur est un outil éducatif et informatif. Les données réelles peuvent varier en fonction de nombreux facteurs. Utilisez-le comme base de réflexion, pas comme conseil financier définitif.
