# Plugin WordPress - Simulateur Portage Salarial 🚀

Plugin WordPress pour intégrer le simulateur de portage salarial dans votre site WordPress.

## 📦 Installation rapide

### Méthode 1 : Build et installation automatique

1. **Builder l'application et créer le plugin** :
```bash
# À la racine du projet
npm run build:wordpress
```

2. **Compresser le plugin** :
```bash
cd wordpress-plugin
zip -r simulateur-portage-salarial.zip simulateur-portage-salarial/
```

3. **Installer dans WordPress** :
   - Aller dans **Extensions > Ajouter > Téléverser une extension**
   - Choisir le fichier `simulateur-portage-salarial.zip`
   - Cliquer sur **Installer** puis **Activer**

4. **Utiliser le simulateur** :
   - Une page "Simulation" sera créée automatiquement
   - Ou utilisez le shortcode `[simulateur_portage]` dans n'importe quelle page

### Méthode 2 : Installation manuelle dans wp-content/plugins

1. **Builder l'application** :
```bash
npm run build:wordpress
```

2. **Copier le dossier du plugin** :
```bash
# Copier le dossier dans votre installation WordPress
cp -r wordpress-plugin/simulateur-portage-salarial /chemin/vers/wordpress/wp-content/plugins/
```

3. **Activer le plugin** :
   - Aller dans WordPress Admin > Extensions
   - Trouver "Simulateur Portage Salarial"
   - Cliquer sur **Activer**

## 🎯 Utilisation

### Shortcode de base

```
[simulateur_portage]
```

### Shortcode avec options

```
[simulateur_portage height="900px" class="ma-classe-custom"]
```

### Paramètres disponibles

- `height` : Hauteur du conteneur (ex: "800px", défaut: "auto")
- `class` : Classes CSS personnalisées à ajouter

### Exemples d'utilisation

**Page dédiée :**
```
[simulateur_portage]
```

**Dans une sidebar (avec hauteur limitée) :**
```
[simulateur_portage height="600px"]
```

**Avec classe personnalisée :**
```
[simulateur_portage class="simulateur-custom shadow-lg"]
```

## 📁 Structure du plugin

```
simulateur-portage-salarial/
├── simulateur-portage-salarial.php    # Fichier principal du plugin
├── readme.txt                          # Documentation WordPress.org
├── assets/
│   └── dist/                          # Fichiers buildés de l'application React
│       ├── assets/
│       │   ├── index-xxx.css
│       │   ├── index-xxx.js
│       │   └── ...
│       └── .vite/
│           └── manifest.json
└── README.md                          # Ce fichier
```

## ⚙️ Fonctionnalités du plugin

### Page d'administration

Le plugin ajoute une page d'administration accessible via **Simulateur Portage** dans le menu WordPress.

Cette page affiche :
- Instructions d'utilisation
- Exemples de shortcodes
- Lien vers la page "Simulation"
- Liste des fonctionnalités

### Création automatique de page

À l'activation, le plugin crée automatiquement une page "Simulation" avec le shortcode `[simulateur_portage]` déjà intégré.

### Chargement conditionnel des assets

Les fichiers CSS et JavaScript ne sont chargés que sur les pages contenant le shortcode `[simulateur_portage]`, ce qui optimise les performances.

### Support du manifest Vite

Le plugin détecte et utilise le fichier `manifest.json` de Vite pour charger les bons fichiers avec leur hash.

## 🛠️ Développement

### Prérequis

- Node.js 18+
- npm
- WordPress 5.8+
- PHP 7.4+

### Build pour le développement

1. **Développer l'application React** :
```bash
# À la racine du projet
npm run dev
```

2. **Tester les modifications** :
```bash
npm run build:wordpress
```

3. **Recharger le plugin** :
   - Désactiver puis réactiver le plugin dans WordPress
   - Ou vider le cache si vous utilisez un plugin de cache

### Personnalisation

#### Modifier les constantes

Éditez le fichier `simulateur-portage-salarial.php` :

```php
define('SIMULATEUR_PORTAGE_VERSION', '1.0.0');
```

#### Ajouter des hooks

Le plugin fournit des hooks pour les développeurs :

```php
// Avant le rendu du simulateur
do_action('simulateur_portage_before_render');

// Après le rendu du simulateur
do_action('simulateur_portage_after_render');
```

## 🎨 Personnalisation CSS

### Cibler le conteneur

```css
.simulateur-portage-container {
    /* Vos styles */
}
```

### Via le shortcode

```
[simulateur_portage class="mon-style-custom"]
```

Puis dans votre CSS :
```css
.mon-style-custom {
    background: #f5f5f5;
    padding: 20px;
    border-radius: 10px;
}
```

### Mode sombre automatique

Le simulateur détecte automatiquement le mode sombre/clair via son propre bouton toggle.

## 📊 Performances

- ✅ Chargement conditionnel (uniquement sur les pages avec shortcode)
- ✅ Assets minifiés et optimisés par Vite
- ✅ Code splitting automatique
- ✅ Compression gzip des assets
- ✅ Cache navigateur (versioning automatique)

## 🔧 Dépannage

### Le simulateur ne s'affiche pas

1. Vérifiez que JavaScript est activé dans le navigateur
2. Ouvrez la console développeur pour voir les erreurs
3. Vérifiez que les fichiers sont bien dans `assets/dist/`
4. Videz le cache WordPress et du navigateur

### Les styles ne sont pas appliqués

1. Vérifiez que le fichier CSS est chargé (inspecteur réseau)
2. Vérifiez les conflits avec le thème WordPress
3. Essayez de désactiver les autres plugins de cache/minification

### Erreur 404 sur les assets

1. Vérifiez les permaliens : **Réglages > Permaliens** > **Enregistrer**
2. Vérifiez les permissions des fichiers (644 pour les fichiers, 755 pour les dossiers)
3. Vérifiez que le dossier `assets/dist/` contient bien les fichiers buildés

### Le build échoue

1. Vérifiez que vous avez exécuté `npm install`
2. Vérifiez que Node.js est à jour (18+)
3. Supprimez `node_modules` et `package-lock.json`, puis réinstallez

## 🔒 Sécurité

- ✅ Échappement de toutes les sorties
- ✅ Protection contre l'accès direct
- ✅ Vérification des capacités utilisateur
- ✅ Nonces pour les formulaires (si ajoutés)
- ✅ Validation et sanitisation des données

## 📝 Changelog

### Version 1.0.0 (Initial)

- ✅ Système de shortcode complet
- ✅ Chargement conditionnel des assets
- ✅ Page d'administration
- ✅ Création automatique de la page "Simulation"
- ✅ Support du manifest Vite
- ✅ Fallback pour le chargement des assets
- ✅ Documentation complète

## 🤝 Support

Pour toute question ou problème :

1. Vérifiez la documentation ci-dessus
2. Consultez les logs d'erreurs WordPress
3. Ouvrez une issue sur GitHub

## 📄 Licence

MIT License - Voir le fichier LICENSE

## 🙏 Remerciements

- Framework React
- Vite build tool
- WordPress Plugin API
- Communauté open source

---

**Note** : Ce plugin est fourni "tel quel" sans garantie. Les résultats du simulateur sont indicatifs et ne constituent pas un conseil financier.
