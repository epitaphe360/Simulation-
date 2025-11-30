# 🚀 Guide d'installation WordPress - Simulateur Portage Salarial

Guide complet pour installer le simulateur de portage salarial dans votre site WordPress.

## 📦 Fichiers disponibles

Le plugin WordPress est disponible dans :
- **Dossier** : `wordpress-plugin/simulateur-portage-salarial/`
- **ZIP prêt à installer** : `wordpress-plugin/simulateur-portage-salarial.zip`

## 🎯 Méthode 1 : Installation via fichier ZIP (Recommandée)

### Étape 1 : Télécharger le fichier ZIP

Le fichier `simulateur-portage-salarial.zip` se trouve dans le dossier `wordpress-plugin/`.

### Étape 2 : Installer dans WordPress

1. **Connectez-vous à votre administration WordPress**
   - URL : `https://votre-site.com/wp-admin`

2. **Accédez aux extensions**
   - Menu : **Extensions** > **Ajouter**

3. **Téléverser le plugin**
   - Cliquez sur **Téléverser une extension** (en haut de la page)
   - Cliquez sur **Choisir un fichier**
   - Sélectionnez `simulateur-portage-salarial.zip`
   - Cliquez sur **Installer maintenant**

4. **Activer le plugin**
   - Une fois l'installation terminée, cliquez sur **Activer l'extension**
   - Vous verrez un message de confirmation ✅

### Étape 3 : Vérifier l'installation

1. **Page créée automatiquement**
   - Une page "Simulation" a été créée automatiquement
   - URL : `https://votre-site.com/simulation`
   - Visitez cette page pour voir le simulateur en action !

2. **Menu d'administration**
   - Un nouveau menu **Simulateur Portage** apparaît dans l'admin
   - Vous y trouverez toutes les infos et le shortcode

## 🎯 Méthode 2 : Installation manuelle (FTP)

### Étape 1 : Préparer les fichiers

1. Décompressez `simulateur-portage-salarial.zip`
2. Vous obtenez le dossier `simulateur-portage-salarial/`

### Étape 2 : Upload via FTP

1. **Connectez-vous à votre serveur via FTP** (FileZilla, Cyberduck, etc.)

2. **Naviguez vers le dossier plugins**
   ```
   /public_html/wp-content/plugins/
   ```
   (ou `/www/wp-content/plugins/` selon l'hébergeur)

3. **Uploadez le dossier complet**
   - Glissez-déposez `simulateur-portage-salarial/` dans le dossier `plugins/`
   - Attendez que tous les fichiers soient transférés

### Étape 3 : Activer dans WordPress

1. Allez dans **Extensions** > **Extensions installées**
2. Trouvez "Simulateur Portage Salarial"
3. Cliquez sur **Activer**

## 📝 Utilisation du simulateur

### Option A : Utiliser la page créée automatiquement

1. Dans WordPress Admin : **Pages** > **Toutes les pages**
2. Trouvez la page "Simulation Portage Salarial"
3. Cliquez sur **Voir** pour visualiser
4. Le simulateur est déjà intégré !

### Option B : Ajouter le shortcode dans une page existante

1. **Éditez une page existante** ou créez-en une nouvelle
   - **Pages** > **Ajouter**

2. **Ajoutez le shortcode**

   En mode **Bloc Gutenberg** :
   - Ajoutez un bloc "Shortcode"
   - Tapez : `[simulateur_portage]`

   En mode **Éditeur classique** :
   - Tapez directement : `[simulateur_portage]`

3. **Publiez ou mettez à jour** la page

4. **Visualisez** votre page, le simulateur s'affiche !

### Option C : Ajouter dans un article

Même procédure que pour une page, ajoutez simplement le shortcode `[simulateur_portage]` dans votre article.

### Option D : Ajouter dans un widget (sidebar)

1. **Apparence** > **Widgets**
2. Ajoutez un widget "HTML personnalisé" ou "Shortcode"
3. Ajoutez le code :
   ```
   [simulateur_portage height="700px"]
   ```

## ⚙️ Options du shortcode

### Shortcode de base
```
[simulateur_portage]
```

### Avec hauteur définie
```
[simulateur_portage height="900px"]
```

### Avec classe CSS personnalisée
```
[simulateur_portage class="simulateur-custom"]
```

### Combinaison d'options
```
[simulateur_portage height="850px" class="mon-style shadow-lg"]
```

## 🎨 Personnalisation

### Ajouter du CSS personnalisé

1. **Apparence** > **Personnaliser** > **CSS additionnel**

2. Ajoutez votre CSS :
```css
/* Personnaliser le conteneur */
.simulateur-portage-container {
    background: #f5f5f5;
    padding: 30px;
    border-radius: 15px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

/* Limiter la largeur maximale */
.simulateur-portage-container {
    max-width: 1400px;
    margin: 0 auto;
}
```

### Utiliser une classe personnalisée

1. Dans votre shortcode :
```
[simulateur_portage class="simulateur-style-pro"]
```

2. Dans le CSS :
```css
.simulateur-style-pro {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 40px;
    border-radius: 20px;
}
```

## 🔧 Dépannage

### Le simulateur ne s'affiche pas

**1. Vérifier que le plugin est activé**
- Allez dans **Extensions** > **Extensions installées**
- Vérifiez que "Simulateur Portage Salarial" est bien activé

**2. Vérifier le shortcode**
- Assurez-vous d'avoir tapé : `[simulateur_portage]` (avec underscore, pas tiret)
- Pas d'espaces avant/après les crochets

**3. Vider les caches**
- Cache WordPress : Si vous utilisez un plugin de cache (WP Super Cache, W3 Total Cache), videz-le
- Cache navigateur : Ctrl+F5 (Windows) ou Cmd+Shift+R (Mac)

**4. Vérifier la console développeur**
- Appuyez sur F12 dans votre navigateur
- Onglet "Console" : vérifiez s'il y a des erreurs JavaScript
- Onglet "Réseau" : vérifiez que les fichiers CSS/JS se chargent (code 200)

### Les styles ne sont pas appliqués

**1. Conflits avec le thème**
Certains thèmes WordPress peuvent avoir des styles qui interfèrent. Ajoutez ce CSS pour forcer vos styles :
```css
.simulateur-portage-container * {
    box-sizing: border-box !important;
}
```

**2. Vérifier le chargement du CSS**
- Affichez le code source de la page (Ctrl+U)
- Recherchez "index-" dans le code
- Vérifiez qu'il y a bien un lien `<link rel="stylesheet" href="...index-xxx.css">`

### Erreur 404 sur les fichiers

**1. Régénérer les permaliens**
- Allez dans **Réglages** > **Permaliens**
- Cliquez simplement sur **Enregistrer les modifications** (sans rien changer)
- Rechargez votre page

**2. Vérifier les permissions des fichiers**
Via FTP, vérifiez que :
- Dossiers : permissions 755
- Fichiers : permissions 644

### Le plugin n'apparaît pas dans la liste

**1. Vérifier la structure des fichiers**
Via FTP, assurez-vous que la structure est :
```
wp-content/
└── plugins/
    └── simulateur-portage-salarial/
        ├── simulateur-portage-salarial.php  ← Fichier principal
        ├── readme.txt
        └── assets/
            └── dist/
                └── ...
```

**2. Vérifier les permissions**
Le dossier `plugins` et ses sous-dossiers doivent être accessibles en lecture.

## 📊 Performance et optimisation

### Chargement conditionnel

Le plugin charge les assets **uniquement sur les pages** contenant le shortcode. Cela optimise les performances du reste de votre site.

### Compatibilité avec les plugins de cache

Le plugin est compatible avec :
- ✅ WP Super Cache
- ✅ W3 Total Cache
- ✅ WP Rocket
- ✅ Autoptimize

**Note** : Après installation du plugin, pensez à vider le cache de ces plugins.

### Compatibilité avec les builders

Le shortcode fonctionne avec :
- ✅ Elementor (widget Shortcode)
- ✅ Divi (module Code)
- ✅ Beaver Builder (module HTML)
- ✅ Gutenberg (bloc Shortcode)
- ✅ WPBakery (élément Raw HTML)

## 🔒 Sécurité

Le plugin a été développé en suivant les meilleures pratiques WordPress :
- ✅ Échappement de toutes les sorties
- ✅ Protection contre l'accès direct aux fichiers
- ✅ Vérification des permissions utilisateur
- ✅ Code sécurisé et validé

## 📱 Compatibilité

### Navigateurs supportés
- ✅ Chrome (dernières versions)
- ✅ Firefox (dernières versions)
- ✅ Safari (dernières versions)
- ✅ Edge (dernières versions)
- ⚠️ Internet Explorer : non supporté

### WordPress
- **Version minimale** : WordPress 5.8
- **Version testée** : WordPress 6.7
- **PHP minimum** : 7.4
- **PHP recommandé** : 8.0+

### Responsive
- ✅ Mobile (smartphones)
- ✅ Tablettes
- ✅ Desktop
- ✅ Grand écran (4K)

## 💡 Exemples d'intégration

### Page pleine largeur
```
[simulateur_portage]
```

### Dans une sidebar
```
[simulateur_portage height="650px"]
```

### Pop-up (avec plugin popup)
```html
<!-- Dans le contenu du popup -->
[simulateur_portage height="700px"]
```

### Onglet (avec plugin tabs)
```html
<!-- Dans l'onglet "Simulateur" -->
[simulateur_portage]
```

## 📞 Support

### Vérifier la version du plugin
1. **Extensions** > **Extensions installées**
2. Cherchez "Simulateur Portage Salarial"
3. Version actuelle : **1.0.0**

### Logs d'erreurs
Pour activer les logs WordPress (en cas de problème) :

1. Éditez `wp-config.php` (via FTP)
2. Ajoutez avant `/* C'est tout, ne touchez pas à ce qui suit ! */` :
```php
define('WP_DEBUG', true);
define('WP_DEBUG_LOG', true);
define('WP_DEBUG_DISPLAY', false);
```
3. Les erreurs seront dans `wp-content/debug.log`

## ✅ Checklist post-installation

- [ ] Plugin activé dans WordPress
- [ ] Page "Simulation" créée et visible
- [ ] Shortcode testé sur une page
- [ ] Simulateur s'affiche correctement
- [ ] Mode sombre/clair fonctionne
- [ ] Calculs fonctionnent (tester avec TJM = 500€)
- [ ] Export PDF fonctionne
- [ ] Responsive testé sur mobile
- [ ] Cache vidé

## 🎉 C'est terminé !

Votre simulateur de portage salarial est maintenant installé et fonctionnel sur votre site WordPress !

**URL de la page par défaut** : `https://votre-site.com/simulation`

---

**Besoin d'aide ?** Consultez la page d'administration du plugin dans WordPress : **Simulateur Portage** dans le menu.

**Note importante** : Les résultats du simulateur sont fournis à titre indicatif. Ils sont basés sur la législation française 2024-2025 mais peuvent varier selon la situation personnelle de chaque utilisateur.
