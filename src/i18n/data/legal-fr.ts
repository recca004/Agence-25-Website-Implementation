import { LegalDocs } from './legal-i18n';

/**
 * French translation of the legal documents — same draft status as the
 * English master. Owner-dependent facts stay honest placeholders.
 * Pending owner review.
 */

export const legalDocsFr: LegalDocs = {
  legalNotice: {
    eyebrow: 'MENTIONS LÉGALES',
    title: 'Mentions légales',
    intro:
      'Informations sur l’éditeur et mentions légales du site web Agence 25, conformément aux exigences suisses en matière de transparence.',
    draftLead: 'Statut d’aperçu et de brouillon :',
    draftNote:
      'La forme juridique officielle, l’adresse enregistrée, l’e-mail de contact vérifié ainsi que les éventuels numéros de registre ou de TVA doivent être confirmés par le propriétaire avant la publication. Aucune information commerciale non vérifiée n’est inventée sur cette page.',
    contentsLabel: 'Sommaire',
    backHome: 'Retour à l’accueil',
    tocAria: 'Sommaire des mentions légales',
    readPrivacy: 'Lire la politique de confidentialité',
    readLegal: 'Lire les mentions légales',
    goContact: 'Aller à la page contact',
    sections: [
      {
        id: 'operator',
        tocLabel: '01. Informations sur l’exploitant du site',
        title: '1. Informations sur l’exploitant du site',
        blocks: [
          {
            type: 'rows',
            rows: [
              { label: 'Exploitant du site', value: 'Agence 25', strong: true },
              { label: 'Forme juridique', value: 'À confirmer par le propriétaire avant publication' },
              { label: 'Personne responsable', value: 'Mario (fondateur)' },
              { label: 'Ville et pays', value: 'Zurich, Suisse' },
              { label: 'Adresse enregistrée', value: 'À confirmer par le propriétaire avant publication' },
              {
                label: 'Contact direct',
                value: 'Adresse e-mail et numéro de téléphone vérifiés à confirmer avant publication',
              },
            ],
          },
        ],
      },
      {
        id: 'registration',
        tocLabel: '02. Registre du commerce et informations fiscales',
        title: '2. Registre du commerce et informations fiscales',
        blocks: [
          {
            type: 'rows',
            rows: [
              { label: 'Registre du commerce / UID', value: 'À confirmer le cas échéant avant publication' },
              { label: 'Numéro de TVA', value: 'À confirmer le cas échéant avant publication' },
            ],
          },
        ],
      },
      {
        id: 'copyright',
        tocLabel: '03. Droits d’auteur et propriété intellectuelle',
        title: '3. Droits d’auteur et propriété intellectuelle',
        blocks: [
          {
            type: 'paragraph',
            text: 'Sauf indication contraire, les textes, le design visuel, les graphiques interactifs sur mesure et les contenus sources présentés sur ce site sont la propriété d’Agence 25 ou utilisés avec les droits appropriés. Toute reproduction ou redistribution au-delà de l’usage légal autorisé nécessite une autorisation écrite préalable.',
          },
        ],
      },
      {
        id: 'liability',
        tocLabel: '04. Exactitude des contenus',
        title: '4. Exactitude des contenus',
        blocks: [
          {
            type: 'paragraph',
            text: 'Les contenus de cet aperçu de site web sont présentés avec soin pour la revue de la mise en page, de la navigation et des textes. Les descriptions de services sont informatives et ne constituent pas une offre contraignante ; le périmètre, les prix et les délais de chaque projet sont convenus séparément par écrit.',
          },
        ],
      },
      {
        id: 'applicable-law',
        tocLabel: '05. Droit applicable et confidentialité',
        title: '5. Droit applicable et confidentialité',
        blocks: [
          {
            type: 'paragraph',
            text: 'Les informations relatives au traitement des données personnelles figurent dans la politique de confidentialité d’Agence 25. Ces mentions légales provisoires sont exclues de l’indexation des moteurs de recherche via noindex, nofollow jusqu’à la vérification finale par le propriétaire.',
          },
          { type: 'links' },
        ],
      },
    ],
  },
  privacy: {
    eyebrow: 'PROTECTION DES DONNÉES',
    title: 'Politique de confidentialité',
    intro:
      'Comment les données personnelles sont traitées sur ce site web, rédigé conformément à la Loi fédérale suisse sur la protection des données (LPD) et aligné sur le comportement réel de cet aperçu de site.',
    draftLead: 'Statut d’aperçu et de brouillon :',
    draftNote:
      'Ce site web est actuellement publié comme un aperçu statique. Les coordonnées vérifiées du responsable du traitement, la configuration finale de l’hébergement et un gestionnaire de demandes actif seront confirmés avant le lancement public. Les formulaires de cet aperçu valident les saisies dans votre navigateur uniquement et ne transmettent aucune donnée.',
    contentsLabel: 'Sommaire',
    backHome: 'Retour à l’accueil',
    tocAria: 'Sommaire de la politique de confidentialité',
    readPrivacy: 'Lire la politique de confidentialité',
    readLegal: 'Lire les mentions légales',
    goContact: 'Aller à la page contact',
    sections: [
      {
        id: 'controller',
        tocLabel: '01. Responsable du traitement et coordonnées',
        title: '1. Responsable du traitement et coordonnées',
        blocks: [
          { type: 'paragraph', text: 'L’entité responsable du traitement des données sur ce site web est :' },
          {
            type: 'rows',
            rows: [
              { label: 'Agence', value: 'Agence 25', strong: true },
              { label: 'Personne responsable', value: 'Mario (fondateur)' },
              { label: 'Lieu', value: 'Zurich, Suisse' },
              {
                label: 'Adresse postale et e-mail',
                value: 'Adresse postale complète et e-mail de contact confidentialité à confirmer avant le lancement.',
              },
            ],
          },
        ],
      },
      {
        id: 'scope-and-law',
        tocLabel: '02. Champ d’application et droit suisse applicable',
        title: '2. Champ d’application et droit suisse applicable',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cette politique de confidentialité s’applique aux visiteurs du site web Agence 25. Les données personnelles sont traitées conformément à la Loi fédérale sur la protection des données (LPD) et à l’Ordonnance relative à la Loi fédérale sur la protection des données (OLPD).',
          },
        ],
      },
      {
        id: 'gdpr-note',
        tocLabel: '03. Visiteurs UE/EEE et note RGPD',
        title: '3. Visiteurs UE/EEE et note RGPD',
        blocks: [
          {
            type: 'paragraph',
            text: 'Lorsque Agence 25 propose des services à des personnes situées dans l’Union européenne ou l’Espace économique européen, ou communique avec elles, le Règlement général européen sur la protection des données (RGPD) peut s’appliquer en complément du droit suisse. Si l’acquisition de clients UE/EEE est formellement menée en production, les bases légales applicables du RGPD, les exigences de représentation (article 27 RGPD le cas échéant) et les coordonnées de l’autorité de surveillance devraient être confirmées par une revue juridique avant le lancement.',
          },
        ],
      },
      {
        id: 'data-collected',
        tocLabel: '04. Données collectées lors de la navigation',
        title: '4. Données collectées lors de la navigation',
        blocks: [
          {
            type: 'paragraph',
            text: 'Lors de votre visite sur cet aperçu de site statique, l’infrastructure d’hébergement reçoit automatiquement les données de requête HTTP standard nécessaires pour livrer la page à votre navigateur, comme votre adresse IP, le chemin URL demandé, la date et l’heure d’accès, le code de statut HTTP, l’URL de provenance et la chaîne user-agent du navigateur.',
          },
          {
            type: 'paragraph',
            text: 'Le code du site web Agence 25 lui-même n’exécute ni analyse tierce, ni traceurs publicitaires, ni scripts d’enregistrement de session, ni outils de profilage comportemental.',
          },
          {
            type: 'paragraph-lead',
            lead: 'Préparation de la mesure d’audience :',
            text: 'Un système de mesure respectueux de la vie privée est préparé mais désactivé. Il est conçu pour compter uniquement les pages vues, les visites de services et d’études de cas et les demandes acceptées — jamais le contenu des champs de formulaire ni aucune information personnelle. Il ne sera activé qu’après approbation du propriétaire sur le domaine de production, restera inactif sur les aperçus et environnements de test et, lorsque le consentement est requis, ne collectera rien avant que le choix requis ait été fait.',
          },
        ],
      },
      {
        id: 'enquiry-form',
        tocLabel: '05. Formulaires en mode aperçu',
        title: '5. Formulaires en mode aperçu',
        blocks: [
          {
            type: 'paragraph',
            text: 'Le formulaire de demande de projet de la page Démarrer un projet demande votre nom, votre adresse e-mail, le nom facultatif de votre entreprise, votre site web actuel facultatif, le service souhaité facultatif, le budget estimé facultatif, la date cible facultative ainsi que l’objectif et la description du projet. Le formulaire de contact général de la page Contact demande votre nom, votre adresse e-mail, le nom facultatif de votre entreprise, un motif de contact, un objet et un message.',
          },
          {
            type: 'paragraph-lead',
            lead: 'Comportement actuel de l’aperçu :',
            text: 'Ce site web est actuellement publié comme aperçu. Dans cet aperçu, les demandes ne sont ni envoyées, ni stockées dans une base de données, ni transmises par e-mail, ni partagées avec un service de formulaires externe. Le texte saisi reste uniquement dans la mémoire du navigateur jusqu’à ce que vous quittiez ou actualisiez la page.',
          },
          {
            type: 'paragraph-lead',
            lead: 'Comportement en production au lancement :',
            text: 'Au lancement en production, les demandes envoyées sont transmises par HTTPS à un petit point de terminaison exploité sur le même compte d’hébergement que le site lui-même — aucun service de formulaires externe n’est impliqué. Votre saisie est validée, reçoit une référence de demande et est stockée dans une base de données située hors d’accès public sur ce compte d’hébergement. L’agence est informée de votre demande par e-mail et vous recevez un accusé de réception par e-mail portant votre référence ; ni l’un ni l’autre message ne promet de délai de réponse.',
          },
          {
            type: 'paragraph',
            text: 'La protection anti-spam ne traite que des métadonnées d’envoi (durée de remplissage du formulaire, un champ caché que les visiteurs légitimes ne remplissent jamais, et une limitation du nombre d’envois par client). Les adresses réseau des clients ne sont jamais stockées directement : la limitation utilise un empreinte à sens unique. Vous pouvez demander la correction ou la suppression de votre demande à tout moment via les coordonnées ci-dessus, en indiquant votre référence.',
          },
        ],
      },
      {
        id: 'cookies-and-storage',
        tocLabel: '06. Cookies, polices et stockage du navigateur',
        title: '6. Cookies, polices et stockage du navigateur',
        blocks: [
          {
            type: 'paragraph',
            text: 'Ce site web ne dépose ni cookie de suivi propriétaire ou tiers, ni cookie publicitaire ou d’analyse, et n’écrit aucun identifiant de suivi dans le stockage du navigateur.',
          },
          {
            type: 'paragraph',
            text: 'Il utilise le stockage local du navigateur (agence25-theme) uniquement pour mémoriser votre mode d’affichage choisi (thème sombre ou clair). Aucune information personnelle n’est stockée.',
          },
          {
            type: 'paragraph',
            text: 'Les polices (Inter Variable et Geist Mono Variable) et les images de projets sont auto-hébergées avec le site. Aucune requête n’est effectuée vers les serveurs Google Fonts ni vers des CDN de médias tiers.',
          },
        ],
      },
      {
        id: 'hosting-and-processors',
        tocLabel: '07. Hébergement et infrastructure technique',
        title: '7. Hébergement et infrastructure technique',
        blocks: [
          {
            type: 'paragraph',
            text: 'En mode aperçu, les fichiers statiques peuvent être servis via GitHub Pages (GitHub, Inc. / Microsoft) ou un serveur de développement local. Les métadonnées techniques de connexion (y compris les adresses IP dans les journaux d’accès du serveur) sont traitées par l’hébergeur strictement pour la livraison du contenu et la sécurité opérationnelle.',
          },
          {
            type: 'paragraph',
            text: 'Les informations finales sur l’hébergeur de production et tout accord de traitement des données (DPA) seront confirmées avant le lancement public.',
          },
        ],
      },
      {
        id: 'purpose-and-basis',
        tocLabel: '08. Finalités du traitement',
        title: '8. Finalités du traitement',
        blocks: [
          {
            type: 'paragraph',
            text: 'Les journaux techniques du serveur servent uniquement à livrer les pages demandées de manière fiable et à protéger l’intégrité de l’infrastructure. Lorsque les demandes actives seront activées en production, les informations de projet transmises serviront uniquement à examiner votre demande, préparer une consultation ou une proposition et communiquer avec vous.',
          },
        ],
      },
      {
        id: 'retention',
        tocLabel: '09. Durées de conservation',
        title: '9. Durées de conservation',
        blocks: [
          {
            type: 'paragraph',
            text: 'L’envoi des formulaires étant désactivé dans cet aperçu, Agence 25 ne conserve aucune saisie de formulaire des visiteurs de l’aperçu. En production, les demandes sont stockées dans la base de données du compte d’hébergement décrite ci-dessus. La durée exacte de conservation est une décision du propriétaire confirmée avant le lancement ; les demandes peuvent être corrigées, exportées ou supprimées via le mécanisme de consultation authentifié, et vous pouvez demander leur suppression à tout moment. Les journaux d’accès de l’hébergeur suivent son cycle de conservation standard.',
          },
        ],
      },
      {
        id: 'international-transfers',
        tocLabel: '10. Transferts de données transfrontaliers',
        title: '10. Transferts de données transfrontaliers',
        blocks: [
          {
            type: 'paragraph',
            text: 'Lorsque l’hébergement d’aperçu repose sur GitHub Pages, les métadonnées techniques des requêtes peuvent être traitées hors de Suisse, y compris aux États-Unis, sous réserve des garanties de transfert applicables de l’hébergeur. Les lieux d’hébergement de production et les garanties de transfert international au sens des articles 16–17 LPD seront vérifiés avant le lancement.',
          },
        ],
      },
      {
        id: 'security',
        tocLabel: '11. Sécurité technique et organisationnelle',
        title: '11. Sécurité technique et organisationnelle',
        blocks: [
          {
            type: 'paragraph',
            text: 'Ce site web est servi via des connexions HTTPS chiffrées lorsqu’il est déployé sur des hôtes HTTPS, minimise les scripts tiers et n’expose pas les données des utilisateurs à des réseaux de suivi côté client.',
          },
        ],
      },
      {
        id: 'rights',
        tocLabel: '12. Vos droits selon la LPD suisse',
        title: '12. Vos droits selon la LPD suisse',
        blocks: [
          {
            type: 'paragraph',
            text: 'En vertu de la Loi fédérale sur la protection des données, vous avez généralement le droit de demander si des données personnelles vous concernant sont traitées, d’accéder à ces données, de demander la correction de données inexactes, de demander la suppression ou la limitation le cas échéant, ainsi que la portabilité des données dans les conditions légales.',
          },
          {
            type: 'paragraph',
            text: 'Une fois l’adresse e-mail directe vérifiée publiée pour la production, vous pouvez adresser toute demande de protection des données directement à Agence 25. Vous avez également le droit de contacter le Préposé fédéral à la protection des données et à la transparence (PFPDT) si vous estimez que vos droits ont été violés.',
          },
        ],
      },
      {
        id: 'external-links',
        tocLabel: '13. Sites web externes',
        title: '13. Sites web externes',
        blocks: [
          {
            type: 'paragraph',
            text: 'Lorsque ce site web fait référence à des projets clients, chaque capture d’écran et description concerne une organisation tierce indépendante disposant de son propre site web et de ses propres pratiques en matière de confidentialité une fois visitée en externe.',
          },
        ],
      },
      {
        id: 'updates',
        tocLabel: '14. Modifications et versions linguistiques',
        title: '14. Modifications et versions linguistiques',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cette politique de confidentialité sera mise à jour avant le lancement pour inclure les coordonnées confirmées, les informations sur l’hébergement de production et les informations finales sur le traitement des demandes. Les versions française et allemande sont fournies dans le cadre du déploiement multilingue et portent le même statut de brouillon en attendant la confirmation des faits par le propriétaire.',
          },
        ],
      },
      {
        id: 'effective-date',
        tocLabel: '15. Statut et date du document',
        title: '15. Statut et date du document',
        blocks: [
          {
            type: 'paragraph',
            text: 'Statut : brouillon pour revue d’aperçu (exclu de l’indexation des moteurs de recherche via noindex, nofollow jusqu’à la confirmation par le propriétaire et la complétion des informations de publication finales).',
          },
          { type: 'links' },
        ],
      },
    ],
  },
};
