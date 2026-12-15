import GboroLegalDocument from "../components/legal/GboroLegalDocument.jsx";

const sections = [
  {
    id: "responsable-traitement",
    title: "Responsable du traitement",
    shortTitle: "Responsable",
    content: <><p>Le responsable du traitement est <strong>Ronna Group SARL</strong>, établi à Abidjan, Côte d’Ivoire. Les traitements de données liés à GBORO sont soumis aux règles applicables en Côte d’Ivoire, notamment à la loi n° 2013-450 du 19 juin 2013 relative à la protection des données à caractère personnel.</p><address><p>Contact : <a href="mailto:contact@ronnagroup.net">contact@ronnagroup.net</a>.</p></address></>,
  },
  {
    id: "portee",
    title: "Portée de la politique",
    content: <><p>Cette politique décrit les traitements de données liés à l’utilisation de l’application mobile GBORO, dédiée au suivi du football ivoirien, ainsi qu’aux services techniques nécessaires à son fonctionnement.</p><p>La consultation des matchs, résultats, classements, compétitions, équipes, joueurs et actualités accessibles publiquement ne nécessite pas la création d’un compte supporter. Les parcours publics examinés ne demandent ni nom, ni numéro de téléphone, ni adresse électronique, ni géolocalisation, ni accès aux contacts ou au microphone.</p></>,
  },
  {
    id: "donnees-traitees",
    title: "Données traitées",
    content: <><p>Selon les fonctionnalités utilisées et les autorisations accordées, GBORO peut traiter les catégories de données suivantes :</p><ul><li><strong>Installation et appareil :</strong> identifiant d’installation généré sous la forme d’un UUID, plateforme Android ou iOS, informations relatives au système d’exploitation, à la version de l’application, au runtime et au canal de mise à jour ;</li><li><strong>Mises à jour Expo :</strong> identifiant technique aléatoire généré automatiquement pour une installation de l’application (EAS Client ID), informations de plateforme, de version et de runtime, canal et identifiants des mises à jour ; en cas d’échec de démarrage, identifiants des mises à jour concernées et texte de l’erreur éventuellement transmis ;</li><li><strong>Services natifs Android :</strong> identifiant Firebase d’installation (FID), token natif Firebase Cloud Messaging (FCM) et métadonnées techniques nécessaires au fonctionnement de ces services, susceptibles d’être générés et transmis lors de leur initialisation automatique ;</li><li><strong>Notifications :</strong> préférences, état du consentement, token Expo Push après autorisation du système, empreinte du credential d’installation, événement ou article concerné, contenu envoyé, dates, états de livraison, tentatives, erreurs techniques, tickets et reçus du fournisseur ;</li><li><strong>Publicités :</strong> identifiant de la campagne, type d’interaction — impression ou clic — et horodatage. Le modèle technique prévoit un identifiant de session, mais l’application mobile examinée ne le transmet pas ;</li><li><strong>Stockage publicitaire local :</strong> date du dernier affichage d’une fenêtre publicitaire pour une campagne et information temporaire permettant de limiter son affichage pendant une session ;</li><li><strong>Données techniques :</strong> erreurs applicatives, identifiants de connexion Socket.IO et informations nécessaires à la sécurité, à la maintenance et à la continuité du service ;</li><li><strong>Assistance :</strong> informations volontairement communiquées à Ronna Group lors d’une demande adressée au support.</li></ul><p>Comme pour tout service en ligne, les requêtes réseau rendent l’adresse IP accessible aux serveurs et prestataires destinataires. La politique de conservation des journaux d’infrastructure correspondants dépend également des services techniques concernés.</p></>,
  },
  {
    id: "finalites",
    title: "Finalités des traitements",
    content: <><p>Les données décrites sont utilisées pour :</p><ul><li>fournir les fonctionnalités et les informations sportives de GBORO ;</li><li>mettre à jour les matchs, résultats, classements et contenus en direct ;</li><li>enregistrer les préférences, acheminer les notifications autorisées et suivre leur livraison technique ;</li><li>afficher les campagnes publicitaires actives et établir leurs statistiques agrégées d’impressions, de clics et de taux de clic ;</li><li>prévenir les abus, diagnostiquer les erreurs et assurer la sécurité, la maintenance et la continuité du service ;</li><li>distribuer les mises à jour adaptées à l’installation, analyser leur déploiement et les échecs de démarrage, et maintenir les services techniques de notification ;</li><li>répondre aux demandes d’assistance et aux demandes relatives aux données personnelles.</li></ul></>,
  },
  {
    id: "notifications",
    title: "Notifications sportives",
    content: <><p>Un identifiant technique d’installation peut être créé lors de la consultation des préférences, avant l’autorisation des notifications. Le token Expo Push permettant l’envoi est transmis au serveur après l’autorisation accordée par l’utilisateur dans le système de son appareil. Les envois nécessitent également que la préférence correspondante soit activée.</p><p>Sur Android, Firebase Installations et Firebase Cloud Messaging peuvent s’initialiser automatiquement et générer ou renouveler leurs propres identifiants et tokens natifs avant l’activation des notifications par l’utilisateur. Ces opérations techniques sont distinctes de l’enregistrement du token Expo Push auprès du backend GBORO, qui intervient dans le parcours d’activation soumis aux permissions du système et au choix de l’utilisateur. L’existence d’un identifiant ou d’un token natif ne vaut pas consentement aux envois GBORO. L’interrupteur GBORO ne désactive pas à lui seul l’initialisation native Firebase ni les recherches de mises à jour Expo.</p><p>GBORO conserve les informations nécessaires au suivi technique des envois, notamment les tentatives, états de livraison, erreurs, tickets et reçus du fournisseur. Aucun mécanisme automatique de suivi de l’ouverture des notifications n’a été identifié dans la version stable examinée.</p><p>L’utilisateur peut modifier ses préférences dans GBORO ou désactiver les notifications depuis les paramètres de son appareil. La désactivation n’empêche pas l’accès aux fonctionnalités publiques. Elle retire le token actif côté serveur, mais ne supprime pas automatiquement l’identifiant d’installation ni l’historique technique des livraisons.</p></>,
  },
  {
    id: "publicites",
    title: "Publicités et statistiques",
    content: <><p>GBORO utilise un module publicitaire interne. Aucun SDK publicitaire tiers tel que Google AdMob ou Meta Audience Network n’a été identifié dans la version stable examinée.</p><p>Les campagnes sont sélectionnées selon leur emplacement dans l’application, leurs dates de diffusion, leur statut actif et leur priorité. GBORO comptabilise les impressions et les clics afin de produire le nombre d’affichages, le nombre de clics et le taux de clic d’une campagne. Aucun ciblage individuel fondé sur les favoris, l’identité, la localisation ou un profil utilisateur n’a été identifié.</p><p>Lorsqu’un utilisateur ouvre le lien d’un annonceur, il quitte l’environnement de GBORO. Le site de destination et les hébergeurs de ses contenus reçoivent alors les données techniques inhérentes à cette connexion et appliquent leurs propres politiques.</p></>,
  },
  {
    id: "diagnostic",
    title: "Diagnostic et journaux techniques",
    shortTitle: "Diagnostic",
    content: <><p>Aucun SDK dédié d’analyse d’audience ou de suivi des crashs tel que Firebase Analytics, Firebase Crashlytics ou Sentry n’a été identifié dans l’application mobile examinée. Cela n’exclut pas les transmissions techniques des bibliothèques nécessaires à son fonctionnement.</p><p>Expo Updates peut transmettre, lors d’une recherche de mise à jour, les identifiants de mises à jour dont le démarrage a échoué et, lorsqu’il est disponible, le texte d’une erreur ayant empêché le démarrage. Ces informations servent à l’analyse technique, à la maintenance et à la fiabilité des mises à jour ; elles ne constituent pas une collecte générale de toutes les activités de l’utilisateur.</p><p>Les journaux du service peuvent contenir des erreurs applicatives et des identifiants techniques de connexion. Dans les espaces réservés aux acteurs métier authentifiés, certains journaux peuvent également contenir leur nom et leur rôle.</p></>,
  },
  {
    id: "prestataires",
    title: "Prestataires techniques et traitements hors de Côte d’Ivoire",
    shortTitle: "Prestataires",
    content: <><p>GBORO s’appuie sur les prestataires techniques suivants :</p><ul><li><strong>Render</strong>, pour l’hébergement de l’API et de l’interface d’administration ainsi que pour l’exécution et les journaux serveur. Le service <strong>gboro-api</strong> est hébergé à Francfort, en Allemagne, dans la région EU Central ;</li><li><strong>Supabase</strong>, pour la base de données PostgreSQL principale et le stockage public des médias. Le projet <strong>GboroData</strong> est hébergé à Francfort, en Allemagne, dans la région Central EU — <strong>eu-central-1</strong> ;</li><li><strong>Expo / EAS</strong>, pour la construction et la distribution technique de l’application, les mises à jour et le relais des notifications push ;</li><li><strong>Google Firebase Cloud Messaging</strong>, pour le transport natif des notifications sur Android. Aucun usage de Firebase Analytics n’a été identifié.</li></ul><p>Les requêtes de mise à jour Expo comprennent notamment l’identifiant technique d’installation Expo, la plateforme, le runtime, le canal et les identifiants de mises à jour nécessaires à leur distribution et à leur analyse technique, ainsi que les informations d’échec de démarrage lorsqu’elles sont disponibles. Les services natifs Firebase traitent également leurs identifiants et métadonnées pour leur initialisation et le transport des notifications. Ces traitements de fonctionnement et de maintenance sont distincts des statistiques publicitaires internes de GBORO.</p><p>L’API de GBORO et sa base de données principale sont ainsi hébergées à Francfort, en Allemagne. Cette localisation ne signifie toutefois pas que l’ensemble des traitements réalisés par tous les prestataires de GBORO reste exclusivement situé en Allemagne ou dans l’Union européenne. Selon leurs infrastructures et les services utilisés, certaines opérations techniques peuvent impliquer d’autres régions, dans le respect des obligations légales applicables.</p></>,
  },
  {
    id: "conservation-securite",
    title: "Conservation et sécurité",
    shortTitle: "Conservation et sécurité",
    content: <><p>Une notification expire par défaut après six heures pour son traitement technique ; cette expiration ne supprime pas l’enregistrement associé.</p><p>Pour les identifiants d’installation, tokens et historiques de livraison, statistiques publicitaires et journaux d’audit, aucun mécanisme général de purge automatique ni aucune durée uniforme de conservation n’est actuellement documenté. La suppression complète de ces données n’est donc pas présentée comme une fonction déjà disponible. Les règles de conservation et le dispositif technique de suppression doivent être arrêtés avant leur mise en œuvre.</p><p>Ronna Group met en œuvre des mesures organisationnelles et techniques proportionnées aux risques afin de protéger les données contre l’accès non autorisé, la perte, l’altération ou la divulgation. Aucune sécurité absolue ne peut toutefois être garantie.</p></>,
  },
  {
    id: "droits",
    title: "Droits des utilisateurs",
    content: <><p>Dans les conditions prévues par la législation applicable, toute personne concernée peut demander l’accès à ses données, leur rectification ou leur suppression, et s’opposer à certains traitements.</p><p>Les demandes peuvent être adressées à <a href="mailto:contact@ronnagroup.net">contact@ronnagroup.net</a>. Elles doivent préciser leur objet et peuvent nécessiter des éléments permettant de vérifier l’identité du demandeur et de retrouver les données concernées, sans collecter plus d’informations que nécessaire. Ronna Group ne demandera pas à l’utilisateur de transmettre un token de notification ou un credential secret.</p><p>GBORO ne dispose pas actuellement d’un compte supporter, d’un parcours mobile de suppression complète des données d’installation ni d’une procédure automatisée de suppression. La réception d’une demande ne signifie donc pas qu’une suppression technique immédiate est déjà disponible. Ronna Group doit d’abord identifier de manière fiable les données concernées et déterminer les mesures techniquement et légalement applicables. Les statistiques publicitaires enregistrées sans identifiant d’installation ne peuvent pas être rattachées de manière fiable à une personne déterminée.</p><p>Après avoir adressé une réclamation préalable à Ronna Group, l’utilisateur peut saisir l’<strong>Autorité de Régulation des Télécommunications/TIC de Côte d’Ivoire (ARTCI)</strong>, autorité ivoirienne compétente en matière de protection des données personnelles, notamment au moyen de sa <a href="https://consommateurs.artci.ci/deposer/" target="_blank" rel="noreferrer">plateforme de dépôt des requêtes</a>.</p></>,
  },
  {
    id: "contact-mises-a-jour",
    title: "Contact et mises à jour",
    shortTitle: "Contact et mises à jour",
    content: <><p><strong>Dernière mise à jour : 15 décembre 2026.</strong></p><address><p><strong>Ronna Group SARL</strong><br />Abidjan, Côte d’Ivoire<br /><a href="mailto:contact@ronnagroup.net">contact@ronnagroup.net</a></p></address><p>Cette politique pourra être mise à jour afin de refléter l’évolution de GBORO, de ses prestataires ou des exigences légales applicables. Toute nouvelle version indiquera sa date d’entrée en vigueur.</p></>,
  },
];

export default function GboroPrivacy() {
  return (
    <GboroLegalDocument
      title="Politique de confidentialité de GBORO"
      description="Politique de confidentialité de l’application GBORO éditée par Ronna Group SARL : données techniques, notifications, statistiques publicitaires, prestataires et droits des utilisateurs."
      canonical="https://www.ronnagroup.net/gboro/privacy"
      intro="Cette politique présente les données traitées par GBORO, les statistiques publicitaires, le fonctionnement des notifications, les prestataires techniques et les droits des utilisateurs."
      activeDocument="privacy"
      effectiveDate="15 décembre 2026"
      sections={sections}
    />
  );
}
