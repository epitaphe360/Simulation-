=== Simulateur Portage Salarial ===
Contributors: epitaphe360
Tags: portage, salarial, simulateur, calculator, france
Requires at least: 5.8
Tested up to: 6.7
Stable tag: 1.0.0
Requires PHP: 7.4
License: MIT
License URI: https://opensource.org/licenses/MIT

Simulateur de portage salarial avancé conforme à la législation française 2024-2025.

== Description ==

**Simulateur Portage Salarial** est un plugin WordPress complet qui permet de calculer précisément votre salaire net en portage salarial selon la législation française en vigueur.

= Fonctionnalités principales =

* 🎯 **3 modes de calcul** : TJM, Chiffre d'affaires, Salaire net cible
* 📊 **Calculs détaillés** : Charges patronales, charges salariales, impôt sur le revenu
* 📈 **Graphiques interactifs** : Visualisation des données avec camembert, barres et lignes
* 🔄 **Comparateur** : Portage salarial vs Salariat classique
* 📄 **Export PDF** : Rapport complet avec détails des charges
* 🌓 **Mode sombre/clair** : Interface moderne et adaptable
* 📱 **Design responsive** : Compatible mobile, tablette et desktop
* ⚡ **Performant** : Application React optimisée

= Calculs conformes 2024-2025 =

* Plafond SS 2024 : 3 864 € / mois
* Charges patronales (~42%)
* Charges salariales (~22%)
* Barème progressif de l'impôt
* Frais de gestion personnalisables

= Utilisation =

Utilisez le shortcode suivant dans vos pages ou articles :

`[simulateur_portage]`

Options disponibles :
* `height` - Hauteur du conteneur (ex: "900px")
* `class` - Classes CSS personnalisées

Exemple :
`[simulateur_portage height="800px" class="ma-classe"]`

== Installation ==

= Installation automatique =

1. Dans WordPress, allez dans **Extensions > Ajouter**
2. Recherchez "Simulateur Portage Salarial"
3. Cliquez sur **Installer** puis **Activer**
4. Une page "Simulation" sera créée automatiquement

= Installation manuelle =

1. Téléchargez le fichier ZIP du plugin
2. Dans WordPress : **Extensions > Ajouter > Téléverser une extension**
3. Choisissez le fichier ZIP et cliquez sur **Installer**
4. Activez le plugin
5. Utilisez le shortcode `[simulateur_portage]` dans vos pages

= Configuration =

1. Après activation, une page "Simulation" est créée automatiquement
2. Vous pouvez aussi créer votre propre page et ajouter le shortcode
3. Rendez-vous dans **Simulateur Portage** dans le menu admin pour plus d'infos

== Frequently Asked Questions ==

= Les calculs sont-ils précis ? =

Les calculs sont basés sur la législation française 2024-2025 avec les taux officiels des charges et le barème de l'impôt. Cependant, ils sont fournis à titre indicatif. Consultez un expert-comptable pour une simulation personnalisée.

= Comment intégrer le simulateur dans une page ? =

Créez ou éditez une page, et ajoutez le shortcode `[simulateur_portage]` dans le contenu. Le simulateur s'affichera automatiquement.

= Puis-je personnaliser l'apparence ? =

Oui, vous pouvez ajouter vos propres classes CSS via le paramètre `class` du shortcode, ou cibler les éléments avec CSS personnalisé.

= Le plugin nécessite-t-il JavaScript ? =

Oui, le simulateur est une application React qui nécessite JavaScript pour fonctionner.

= Puis-je utiliser plusieurs simulateurs sur la même page ? =

Non, pour des raisons techniques (React root unique), utilisez un seul shortcode par page.

== Screenshots ==

1. Interface principale du simulateur avec les 3 modes de calcul
2. Résultats détaillés avec tous les montants
3. Graphiques interactifs de visualisation
4. Comparateur Portage vs Salariat
5. Export PDF complet
6. Page d'administration du plugin

== Changelog ==

= 1.0.0 =
* Version initiale
* 3 modes de calcul (TJM, CA, Net cible)
* Calculs détaillés conformes 2024-2025
* Graphiques interactifs
* Comparateur portage/salarié
* Export PDF
* Mode sombre/clair
* Design responsive
* Création automatique de la page "Simulation"

== Upgrade Notice ==

= 1.0.0 =
Version initiale du plugin.

== Informations légales ==

Les résultats sont fournis à titre indicatif uniquement. Les calculs sont basés sur la législation française 2024-2025 mais peuvent varier selon votre situation personnelle. Consultez un expert-comptable ou votre société de portage pour une simulation précise et personnalisée.
