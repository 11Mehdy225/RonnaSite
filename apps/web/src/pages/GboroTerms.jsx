import { Link } from "react-router-dom";
import GboroLegalDocument from "../components/legal/GboroLegalDocument.jsx";

const sections = [
  {
    id: "presentation",
    title: "Présentation de GBORO et de son éditeur",
    shortTitle: "Présentation",
    content: <><p>GBORO est une application mobile éditée par <strong>Ronna Group SARL</strong>, établie à Abidjan, Côte d’Ivoire. Les présentes conditions encadrent l’accès à l’application et l’utilisation de ses fonctionnalités publiques.</p><p>GBORO est publiée dans une version initiale 1.0.0. L’utilisation de l’application implique l’acceptation des présentes conditions dans leur version applicable.</p></>,
  },
  {
    id: "services",
    title: "Services sportifs proposés",
    content: <p>GBORO permet notamment de consulter des matchs en direct, résultats, calendriers, classements, compétitions, informations sur les équipes et joueurs, actualités ainsi que des notifications sportives lorsque l’utilisateur les active. Les fonctionnalités disponibles peuvent évoluer selon la version de l’application.</p>,
  },
  {
    id: "acces-gratuit",
    title: "Accès et gratuité des fonctionnalités publiques",
    shortTitle: "Accès et gratuité",
    content: <><p>Les fonctionnalités publiques de GBORO sont accessibles sans création de compte utilisateur. Elles sont proposées gratuitement dans la version décrite par les présentes conditions.</p><p>L’utilisateur doit disposer d’un appareil compatible, d’une connexion à Internet et d’une version suffisamment récente de l’application. Les frais facturés par l’opérateur de télécommunications restent à sa charge.</p></>,
  },
  {
    id: "donnees-sportives",
    title: "Caractère informatif des données sportives",
    shortTitle: "Données sportives",
    content: <><p>Les scores, calendriers, classements, compositions, statistiques et actualités sont fournis à titre informatif. Malgré les vérifications mises en œuvre, ils peuvent comporter des retards, omissions ou erreurs, notamment lorsque les données proviennent de sources extérieures ou évoluent en temps réel.</p><p>L’utilisateur est invité à vérifier toute information déterminante auprès de la compétition, du club ou de l’organisme officiellement compétent. GBORO n’est pas un service de paris et les informations affichées ne constituent ni un conseil ni une garantie de résultat.</p></>,
  },
  {
    id: "obligations",
    title: "Obligations des utilisateurs",
    content: <><p>L’utilisateur s’engage à utiliser GBORO de façon licite et loyale. Il est notamment interdit :</p><ul><li>de perturber, contourner ou compromettre le fonctionnement ou la sécurité de l’application ;</li><li>d’extraire massivement, automatiser ou réutiliser les données en violation des droits applicables ;</li><li>d’usurper l’identité d’un tiers ou de transmettre au support des informations frauduleuses ;</li><li>d’utiliser l’application pour porter atteinte aux droits de Ronna Group, de clubs, de compétitions, de joueurs ou de tout autre tiers.</li></ul></>,
  },
  {
    id: "propriete-intellectuelle",
    title: "Propriété intellectuelle et signes de tiers",
    shortTitle: "Propriété intellectuelle",
    content: <><p>La structure, l’interface, le code, les textes propres, les éléments graphiques originaux et la marque GBORO sont protégés selon les droits applicables et ne peuvent être reproduits ou exploités sans autorisation.</p><p>Les marques, noms, emblèmes et logos de clubs, compétitions, fédérations, partenaires ou autres tiers restent la propriété de leurs titulaires respectifs. Leur présence dans l’application n’emporte aucun transfert de droits ni, sauf indication expresse, aucune affiliation ou approbation.</p></>,
  },
  {
    id: "publicites",
    title: "Publicités et contenus promotionnels",
    content: <p>GBORO peut présenter des contenus publicitaires ou promotionnels, identifiés de manière appropriée lorsque leur nature l’exige. Les offres d’un annonceur relèvent de ses propres conditions et de sa responsabilité.</p>,
  },
  {
    id: "notifications",
    title: "Notifications",
    content: <><p>Les notifications sportives ne sont envoyées qu’après l’autorisation donnée par l’utilisateur et l’enregistrement de son consentement. Elles peuvent notamment concerner des matchs, résultats, compétitions ou actualités.</p><p>L’utilisateur peut modifier ses préférences dans GBORO ou désactiver les notifications dans les paramètres de son appareil. Leur désactivation n’empêche pas l’accès aux fonctionnalités publiques.</p></>,
  },
  {
    id: "donnees-personnelles",
    title: "Protection des données personnelles",
    shortTitle: "Données personnelles",
    content: <p>Les conditions dans lesquelles GBORO traite les données techniques, préférences de notification et informations de support sont détaillées dans la <Link to="/gboro/privacy">politique de confidentialité de GBORO</Link>. Cette politique fait partie de l’information fournie aux utilisateurs et doit être consultée avant d’activer les notifications ou de contacter le support.</p>,
  },
  {
    id: "disponibilite-responsabilite",
    title: "Disponibilité du service et responsabilité",
    shortTitle: "Disponibilité et responsabilité",
    content: <><p>Ronna Group met en œuvre des moyens raisonnables pour assurer le fonctionnement de GBORO. Le service peut néanmoins être interrompu ou dégradé en raison d’une maintenance, d’une mise à jour, d’un incident technique, d’une indisponibilité de réseau ou d’un prestataire.</p><p>Dans les limites permises par le droit applicable, Ronna Group ne répond pas des conséquences résultant d’une utilisation contraire aux présentes conditions, d’une décision prise sur la seule base d’une donnée sportive indicative ou d’un événement extérieur échappant raisonnablement à son contrôle. Aucune disposition ne limite les droits impératifs dont bénéficie l’utilisateur.</p></>,
  },
  {
    id: "modifications",
    title: "Modification des conditions",
    content: <p>Ronna Group peut faire évoluer les présentes conditions afin de refléter une modification de l’application, de ses fonctionnalités, de ses prestataires ou du cadre légal. La version applicable et sa date d’entrée en vigueur seront affichées sur cette page. En cas de modification substantielle, une information appropriée sera fournie aux utilisateurs.</p>,
  },
  {
    id: "droit-applicable",
    title: "Droit applicable et règlement des différends",
    shortTitle: "Droit applicable",
    content: <><p>Les présentes conditions sont régies par le droit ivoirien, sous réserve des dispositions impératives éventuellement applicables à l’utilisateur.</p><p>En cas de difficulté, l’utilisateur est invité à contacter Ronna Group afin de rechercher une solution amiable. À défaut d’accord, le différend relève des juridictions compétentes selon les règles de droit applicables.</p></>,
  },
  {
    id: "contact",
    title: "Coordonnées officielles",
    shortTitle: "Contact",
    content: <address><p><strong>Ronna Group SARL</strong><br />Éditeur de GBORO<br />Abidjan, Côte d’Ivoire<br />Site : <a href="https://www.ronnagroup.net">www.ronnagroup.net</a><br />Contact et support : <a href="mailto:contact@ronnagroup.net">contact@ronnagroup.net</a></p></address>,
  },
];

export default function GboroTerms() {
  return (
    <GboroLegalDocument
      title="Conditions d’utilisation de GBORO"
      description="Conditions d’utilisation de l’application GBORO éditée par Ronna Group SARL : accès, données sportives, notifications, propriété intellectuelle et responsabilité."
      canonical="https://www.ronnagroup.net/gboro/terms"
      intro="Ces conditions présentent les règles applicables à l’utilisation de GBORO et à la consultation de ses informations sportives."
      activeDocument="terms"
      sections={sections}
    />
  );
}
