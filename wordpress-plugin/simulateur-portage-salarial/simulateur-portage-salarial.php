<?php
/**
 * Plugin Name: Simulateur Portage Salarial
 * Plugin URI: https://github.com/epitaphe360/Simulation-
 * Description: Simulateur de portage salarial avancé pour calculer votre salaire net. Conforme à la législation française 2024-2025.
 * Version: 1.0.0
 * Author: Epitaphe360
 * Author URI: https://github.com/epitaphe360
 * License: MIT
 * Text Domain: simulateur-portage
 * Domain Path: /languages
 */

// Sécurité : empêcher l'accès direct
if (!defined('ABSPATH')) {
    exit;
}

// Définir les constantes du plugin
define('SIMULATEUR_PORTAGE_VERSION', '1.0.0');
define('SIMULATEUR_PORTAGE_PLUGIN_DIR', plugin_dir_path(__FILE__));
define('SIMULATEUR_PORTAGE_PLUGIN_URL', plugin_dir_url(__FILE__));

/**
 * Classe principale du plugin
 */
class Simulateur_Portage_Salarial {

    /**
     * Instance unique du plugin
     */
    private static $instance = null;

    /**
     * Obtenir l'instance unique
     */
    public static function get_instance() {
        if (null === self::$instance) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    /**
     * Constructeur
     */
    private function __construct() {
        // Hooks d'activation et désactivation
        register_activation_hook(__FILE__, array($this, 'activate'));
        register_deactivation_hook(__FILE__, array($this, 'deactivate'));

        // Enregistrer les scripts et styles
        add_action('wp_enqueue_scripts', array($this, 'enqueue_assets'));

        // Enregistrer le shortcode
        add_shortcode('simulateur_portage', array($this, 'render_simulateur'));

        // Ajouter un menu dans l'admin
        add_action('admin_menu', array($this, 'add_admin_menu'));

        // Ajouter les paramètres du plugin
        add_action('admin_init', array($this, 'register_settings'));
    }

    /**
     * Activation du plugin
     */
    public function activate() {
        // Créer automatiquement une page "Simulation" si elle n'existe pas
        $page_title = 'Simulation Portage Salarial';
        $page_slug = 'simulation';

        // Vérifier si la page existe déjà
        $page = get_page_by_path($page_slug);

        if (!$page) {
            // Créer la page
            $page_data = array(
                'post_title'    => $page_title,
                'post_content'  => '[simulateur_portage]',
                'post_status'   => 'publish',
                'post_type'     => 'page',
                'post_name'     => $page_slug,
                'post_author'   => 1,
                'comment_status' => 'closed',
                'ping_status'   => 'closed'
            );

            wp_insert_post($page_data);
        }

        // Message de succès
        set_transient('simulateur_portage_activation_notice', true, 5);
    }

    /**
     * Désactivation du plugin
     */
    public function deactivate() {
        // Nettoyage si nécessaire
        delete_transient('simulateur_portage_activation_notice');
    }

    /**
     * Enregistrer les scripts et styles
     */
    public function enqueue_assets() {
        // Charger uniquement si le shortcode est présent sur la page
        global $post;

        if (is_a($post, 'WP_Post') && has_shortcode($post->post_content, 'simulateur_portage')) {
            // Récupérer les fichiers du build
            $assets_dir = SIMULATEUR_PORTAGE_PLUGIN_DIR . 'assets/dist/';
            $assets_url = SIMULATEUR_PORTAGE_PLUGIN_URL . 'assets/dist/';

            // Lire le manifest pour obtenir les noms de fichiers avec hash
            $manifest_file = $assets_dir . '.vite/manifest.json';

            if (file_exists($manifest_file)) {
                $manifest = json_decode(file_get_contents($manifest_file), true);

                // CSS
                if (isset($manifest['index.html']['css'])) {
                    foreach ($manifest['index.html']['css'] as $index => $css_file) {
                        wp_enqueue_style(
                            'simulateur-portage-css-' . $index,
                            $assets_url . $css_file,
                            array(),
                            SIMULATEUR_PORTAGE_VERSION
                        );
                    }
                }

                // JavaScript principal
                if (isset($manifest['index.html']['file'])) {
                    wp_enqueue_script(
                        'simulateur-portage-js',
                        $assets_url . $manifest['index.html']['file'],
                        array(),
                        SIMULATEUR_PORTAGE_VERSION,
                        true
                    );
                }
            } else {
                // Fallback : charger les fichiers directement depuis dist
                $this->enqueue_assets_fallback($assets_dir, $assets_url);
            }
        }
    }

    /**
     * Fallback pour charger les assets sans manifest
     */
    private function enqueue_assets_fallback($assets_dir, $assets_url) {
        // Scanner le dossier dist pour les fichiers CSS
        $css_files = glob($assets_dir . 'assets/*.css');
        foreach ($css_files as $index => $css_file) {
            $css_filename = basename($css_file);
            wp_enqueue_style(
                'simulateur-portage-css-' . $index,
                $assets_url . 'assets/' . $css_filename,
                array(),
                SIMULATEUR_PORTAGE_VERSION
            );
        }

        // Scanner le dossier dist pour les fichiers JS
        $js_files = glob($assets_dir . 'assets/*.js');
        foreach ($js_files as $js_file) {
            $js_filename = basename($js_file);

            // Charger le fichier principal (index)
            if (strpos($js_filename, 'index') !== false && strpos($js_filename, '.js') !== false) {
                wp_enqueue_script(
                    'simulateur-portage-js-main',
                    $assets_url . 'assets/' . $js_filename,
                    array(),
                    SIMULATEUR_PORTAGE_VERSION,
                    true
                );
            }
        }

        // Charger les autres fichiers JS
        foreach ($js_files as $index => $js_file) {
            $js_filename = basename($js_file);

            if (strpos($js_filename, 'index') === false) {
                wp_enqueue_script(
                    'simulateur-portage-js-' . $index,
                    $assets_url . 'assets/' . $js_filename,
                    array(),
                    SIMULATEUR_PORTAGE_VERSION,
                    true
                );
            }
        }
    }

    /**
     * Rendu du simulateur via shortcode
     */
    public function render_simulateur($atts) {
        // Paramètres du shortcode
        $atts = shortcode_atts(array(
            'height' => 'auto',
            'class'  => '',
        ), $atts, 'simulateur_portage');

        // Style inline si hauteur définie
        $style = '';
        if ($atts['height'] !== 'auto') {
            $style = sprintf('style="height: %s; overflow-y: auto;"', esc_attr($atts['height']));
        }

        // Classes CSS
        $classes = 'simulateur-portage-container';
        if (!empty($atts['class'])) {
            $classes .= ' ' . esc_attr($atts['class']);
        }

        // HTML de sortie
        ob_start();
        ?>
        <div class="<?php echo $classes; ?>" <?php echo $style; ?>>
            <div id="root"></div>
            <noscript>
                <div style="padding: 20px; background: #fff3cd; border: 1px solid #ffc107; border-radius: 8px; margin: 20px 0;">
                    <strong>⚠️ JavaScript requis</strong>
                    <p>Le simulateur de portage salarial nécessite JavaScript pour fonctionner. Veuillez activer JavaScript dans votre navigateur.</p>
                </div>
            </noscript>
        </div>
        <?php
        return ob_get_clean();
    }

    /**
     * Ajouter un menu dans l'administration
     */
    public function add_admin_menu() {
        add_menu_page(
            'Simulateur Portage',
            'Simulateur Portage',
            'manage_options',
            'simulateur-portage',
            array($this, 'render_admin_page'),
            'dashicons-calculator',
            30
        );
    }

    /**
     * Enregistrer les paramètres
     */
    public function register_settings() {
        register_setting('simulateur_portage_settings', 'simulateur_portage_options');
    }

    /**
     * Rendu de la page d'administration
     */
    public function render_admin_page() {
        ?>
        <div class="wrap">
            <h1><?php echo esc_html(get_admin_page_title()); ?></h1>

            <div class="card" style="max-width: 800px; margin-top: 20px;">
                <h2>📊 Simulateur de Portage Salarial</h2>
                <p>Plugin pour calculer votre salaire net en portage salarial selon la législation française 2024-2025.</p>

                <h3>🚀 Utilisation</h3>
                <p>Pour afficher le simulateur sur une page, utilisez le shortcode suivant :</p>
                <pre style="background: #f0f0f0; padding: 10px; border-radius: 5px;"><code>[simulateur_portage]</code></pre>

                <h3>⚙️ Options du shortcode</h3>
                <ul>
                    <li><code>height</code> - Hauteur du conteneur (ex: "800px", défaut: "auto")</li>
                    <li><code>class</code> - Classes CSS personnalisées</li>
                </ul>

                <p><strong>Exemple :</strong></p>
                <pre style="background: #f0f0f0; padding: 10px; border-radius: 5px;"><code>[simulateur_portage height="900px" class="ma-classe-custom"]</code></pre>

                <h3>📋 Fonctionnalités</h3>
                <ul>
                    <li>✅ 3 modes de calcul (TJM, CA, Net cible)</li>
                    <li>✅ Calculs précis des charges (patronales, salariales)</li>
                    <li>✅ Impôt sur le revenu avec barème progressif</li>
                    <li>✅ Graphiques interactifs</li>
                    <li>✅ Comparateur Portage vs Salariat</li>
                    <li>✅ Export PDF</li>
                    <li>✅ Mode sombre/clair</li>
                    <li>✅ Design responsive</li>
                </ul>

                <h3>📄 Page créée</h3>
                <?php
                $page = get_page_by_path('simulation');
                if ($page) {
                    $page_url = get_permalink($page->ID);
                    echo '<p>✅ Une page "Simulation" a été créée automatiquement : <a href="' . esc_url($page_url) . '" target="_blank">' . esc_url($page_url) . '</a></p>';
                } else {
                    echo '<p>❌ La page "Simulation" n\'a pas été créée. Créez une page manuellement et ajoutez le shortcode <code>[simulateur_portage]</code></p>';
                }
                ?>

                <h3>ℹ️ Informations</h3>
                <ul>
                    <li><strong>Version :</strong> <?php echo SIMULATEUR_PORTAGE_VERSION; ?></li>
                    <li><strong>Répertoire :</strong> <?php echo SIMULATEUR_PORTAGE_PLUGIN_DIR; ?></li>
                </ul>

                <hr>

                <p style="color: #666; font-size: 12px;">
                    ⚠️ Les résultats sont fournis à titre indicatif. Consultez un expert-comptable pour une simulation précise.
                </p>
            </div>
        </div>
        <?php
    }
}

// Initialiser le plugin
function simulateur_portage_salarial_init() {
    return Simulateur_Portage_Salarial::get_instance();
}

// Lancer le plugin
add_action('plugins_loaded', 'simulateur_portage_salarial_init');

// Afficher un message après l'activation
add_action('admin_notices', function() {
    if (get_transient('simulateur_portage_activation_notice')) {
        ?>
        <div class="notice notice-success is-dismissible">
            <p><strong>✅ Simulateur Portage Salarial activé !</strong></p>
            <p>Une page "Simulation" a été créée automatiquement. Vous pouvez aussi utiliser le shortcode <code>[simulateur_portage]</code> sur n'importe quelle page.</p>
        </div>
        <?php
        delete_transient('simulateur_portage_activation_notice');
    }
});
