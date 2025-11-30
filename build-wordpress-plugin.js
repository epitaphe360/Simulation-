import { copyFileSync, mkdirSync, readdirSync, statSync, existsSync, rmSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const distDir = join(__dirname, 'dist');
const pluginAssetsDir = join(__dirname, 'wordpress-plugin', 'simulateur-portage-salarial', 'assets', 'dist');

console.log('🚀 Construction du plugin WordPress...\n');

// Nettoyer le dossier de destination
if (existsSync(pluginAssetsDir)) {
    console.log('🧹 Nettoyage du dossier de destination...');
    rmSync(pluginAssetsDir, { recursive: true, force: true });
}

// Créer le dossier de destination
mkdirSync(pluginAssetsDir, { recursive: true });
console.log('✅ Dossier de destination créé\n');

// Fonction pour copier récursivement
function copyRecursiveSync(src, dest) {
    const exists = existsSync(src);
    const stats = exists && statSync(src);
    const isDirectory = exists && stats.isDirectory();

    if (isDirectory) {
        if (!existsSync(dest)) {
            mkdirSync(dest, { recursive: true });
        }
        readdirSync(src).forEach((childItemName) => {
            copyRecursiveSync(join(src, childItemName), join(dest, childItemName));
        });
    } else {
        copyFileSync(src, dest);
        console.log(`   Copié: ${src.replace(__dirname, '.')} -> ${dest.replace(__dirname, '.')}`);
    }
}

// Copier les fichiers
try {
    console.log('📦 Copie des fichiers buildés...\n');
    copyRecursiveSync(distDir, pluginAssetsDir);
    console.log('\n✅ Fichiers copiés avec succès !');
    console.log('\n📍 Plugin WordPress prêt dans: wordpress-plugin/simulateur-portage-salarial/');
    console.log('\n📋 Prochaines étapes :');
    console.log('   1. Compresser le dossier "simulateur-portage-salarial" en ZIP');
    console.log('   2. Dans WordPress : Extensions > Ajouter > Téléverser une extension');
    console.log('   3. Téléverser le fichier ZIP et activer le plugin');
    console.log('   4. Utiliser le shortcode [simulateur_portage] dans vos pages');
    console.log('\n🎉 Terminé !\n');
} catch (error) {
    console.error('❌ Erreur lors de la copie:', error);
    process.exit(1);
}
