# Référence des outils

Quand vous connectez Leadbay à Claude, le serveur expose un ensemble d'**outils** que Claude appelle pour vous. Vous ne les appelez jamais directement — vous demandez en langage naturel (« récupère les leads du jour », « recherche acme.com », « note que j'ai envoyé un email à Jane ») et Claude choisit le bon outil. Cette page est une référence de ce qui est disponible et de ce que fait chaque outil.

Les outils se répartissent en deux groupes : **lecture** (répondent à vos questions sur votre compte) et **écriture / activation** (effectuent une action sur votre compte).

---

## Outils de lecture

Aucun ne crée, ne supprime ni n'envoie quoi que ce soit. Quelques-uns enregistrent une petite information en répondant : les leads qui vous ont été montrés, ou le filtre que vous avez demandé. `leadbay_prepare_outreach` commande aussi les coordonnées d'un contact quand vous lui demandez de les enrichir.

### Découvrir & relancer

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_welcome` | Ouvre le tableau de bienvenue : ce que l'IA de Leadbay a appris de votre activité (signaux d'intention, questions de qualification, profil d'acheteur idéal) et tout ce que vous pouvez demander, chaque action à un clic |
| `leadbay_getting_started` | Déroule la visite guidée de première utilisation — quatre étapes sur votre propre compte, un bouton chacune |
| `leadbay_pull_leads` | Récupère les nouveaux leads du jour issus de votre lens, scorés et classés. Marque chacun comme vu |
| `leadbay_pull_followups` | Récupère les leads connus qui attendent une relance (la vue Monitor), filtrés par ville, secteur, ancienneté ou dernière action. Enregistre le filtre quand vous en demandez un |
| `leadbay_account_status` | Vérifie l'état de votre compte et votre consommation de quota du jour, de la semaine et du mois |
| `leadbay_scan_portfolio_signals` | Scanne vos leads existants pour un signal web en une seule passe (« lesquels de mes leads ont acquis une entreprise depuis 2025 ? ») — sans consommer de quota. Enregistre le filtre quand vous en demandez un |
| `leadbay_team_activity` | Vue manager : classement de l'activité par commercial et activité de l'équipe dans le temps (un non-admin ne voit que lui-même) |

### Rechercher une entreprise

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_research_lead_by_id` | Fiche de recherche détaillée pour un lead connu — regroupe détails, qualification et contacts dans une seule réponse. Marque le lead comme vu |
| `leadbay_research_lead_by_name_fuzzy` | Retrouve une entreprise par nom, domaine ou contact, parmi vos leads et le registre d'entreprises de Leadbay, quand vous n'avez pas son ID. Marque le lead comme vu |
| `leadbay_account_history` | Historique complet d'un compte — signaux IA actuels + toutes les notes + chronologie des interactions, en un seul appel (« pourquoi ce compte est-il revenu ? »). Marque le lead comme vu |
| `leadbay_get_lead_custom_fields` | Affiche les valeurs des champs personnalisés d'un lead. Marque le lead comme vu |
| `leadbay_prepare_outreach` | Prépare un brief de prospection pour un lead : le contact recommandé, les canaux disponibles et des angles IA. Avec l'enrichissement activé, commande aussi les coordonnées du contact |

### Déplacements & terrain

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_followups_map` | Regroupe vos relances sur une carte pour planifier vos déplacements. Enregistre le filtre quand vous en demandez un |
| `leadbay_tour_plan` | Construit un itinéraire de visites pour un déplacement à venir dans une ville : comptes connus à relancer et nouveaux leads. Marque comme vus les nouveaux leads qu'il montre |

### Campagnes

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_list_campaigns` | Liste vos campagnes existantes |
| `leadbay_campaign_progression` | Affiche la progression de chaque lead dans une campagne |
| `leadbay_campaign_call_sheet` | Récupère la feuille d'appels d'une campagne |

### Lenses & audience

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_list_sectors` | Liste les vrais libellés de la taxonomie de secteurs — pour que vous (et Claude) nommiez les secteurs correctement |
| `leadbay_list_locations` | Fait correspondre un nom de ville ou de région aux zones sur lesquelles Leadbay peut filtrer |
| `leadbay_list_previously_enriched_titles` | Rappelle les intitulés de poste que votre organisation a déjà enrichis |
| `leadbay_list_lens_seed_candidates` | Choisit des leads de départ dans votre lens, la première étape de `leadbay_extend_lens` |
| `leadbay_get_qualification_questions` | Affiche les questions de qualification de votre organisation, son profil d'acheteur idéal et son prompt de ciblage : tout ce qui décide des leads que Leadbay fait remonter |

### Imports & jobs

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_import_status` | Vérifie l'état d'un job d'import |
| `leadbay_qualify_status` | Vérifie l'état d'un job de qualification |
| `leadbay_bulk_enrich_status` | Vérifie l'état d'un job d'enrichissement |
| `leadbay_lead_job_status` | Suit un job `leadbay_find_new_leads` ou `leadbay_qualify_leads` en cours : résultats obtenus et entonnoir |
| `leadbay_resolve_import_rows` | Fait correspondre les lignes d'un fichier aux leads de Leadbay avant un import, et renvoie les IDs de lead trouvés |
| `leadbay_list_mappable_fields` | Liste les champs CRM sur lesquels mapper un import |
| `leadbay_acknowledge_notification` | Efface la notification d'un job terminé pour qu'elle ne réapparaisse plus |

### Facturation

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_create_topup_link` | Génère un lien Stripe pour recharger votre quota (vous payez dans votre navigateur — rien n'est débité automatiquement) |
| `leadbay_open_billing_portal` | Ouvre votre tableau de bord de facturation |

Ces deux outils ne sont pas disponibles dans ChatGPT. Là, achetez des crédits ou changez de plan depuis votre compte Leadbay.

### Tableaux

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_get_artifact_runtime` | Fournit les tableaux prêts à l'emploi de Leadbay (planificateur d'itinéraire, Lead Triage Board, tableau de bienvenue) et le kit pour construire d'autres tableaux interactifs dont les boutons appellent Leadbay |
| `leadbay_get_basemap` | Fournit au planificateur d'itinéraire le contour de votre pays. Appelé par le tableau, jamais par l'assistant |
| `leadbay_report_artifact_error` | Permet à un tableau de signaler un contrôle qui a échoué. Appelé par le tableau, jamais par l'assistant |

### Retours

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_report_friction` | Signale un problème précis à l'équipe Leadbay (une recherche vide, un résultat faux, une fonction manquante). Il vous demande d'abord, vous montre ce qui a été envoyé et ne modifie rien dans votre compte |

---

## Outils d'écriture / activation

Ils effectuent une action sur votre compte. Activés par défaut. Chaque action est une action que vous pourriez effectuer vous-même dans l'application — il n'y a rien de destructeur au niveau de la plateforme, et chaque suppression vous demande d'abord confirmation.

### Qualifier & enrichir

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_find_new_leads` | Cherche de nouvelles entreprises correspondant au profil que vous décrivez, scorées selon leur fit et, si vous le souhaitez, qualifiées par l'IA avec des contacts |
| `leadbay_qualify_leads` | Traite en un lot (jusqu'à 500) des entreprises que vous avez déjà, comme une liste collée, un fichier ou des lignes de CRM : site web et LinkedIn d'abord, puis un verdict de fit avec preuves et un contact |
| `leadbay_bulk_qualify_leads` | Déclenche la qualification IA sur un lot de leads |
| `leadbay_enrich_titles` | Enrichit les contacts par intitulé de poste |
| `leadbay_enrich_contacts` | Commande l'email et/ou le téléphone d'une personne précise que vous avez nommée, pas d'un intitulé de poste |

### Prospection & activité

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_report_outreach` | Journalise une action de prospection (appel, email, rendez-vous) sur un lead |
| `leadbay_add_note` | Ajoute une note à un lead, visible par toute votre organisation |
| `leadbay_set_lead_status` | Définit le statut CRM d'un ou plusieurs leads : WANTED, WON, LOST ou UNWANTED |
| `leadbay_set_prospecting_action` | Active ou désactive l'une des actions de prospection du jour sur un lead (Toujours en cours, Impossible à joindre, Réunion prévue, Pas intéressé), comme dans l'application web |
| `leadbay_like_lead` | Marque un lead comme aimé — entraîne votre profil de goût |
| `leadbay_dislike_lead` | Marque un lead comme rejeté, le masque pour vous et enregistre votre raison dans une note |

### Contacts

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_add_contact` | Ajoute une personne à une entreprise (nom + LinkedIn / poste / email / téléphone optionnels) |
| `leadbay_remove_contact` | Supprime un contact que vous avez ajouté |
| `leadbay_pin_contact` | Épingle un contact comme priorité sur une entreprise |
| `leadbay_unpin_contact` | Désépingle un contact |
| `leadbay_update_contact` | Modifie les détails d'un contact (poste, email, LinkedIn…) |

### Lenses & audience

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_manage_lenses` | Liste, change, renomme ou supprime vos lenses |
| `leadbay_new_lens` | Crée une lens nommée avec des critères de secteur / taille d'entreprise / localisation |
| `leadbay_adjust_audience` | Modifie l'audience d'une lens (« arrête de me montrer les entreprises de plus de 50 employés ») |
| `leadbay_extend_lens` | Remplit votre lens actuelle avec plus de leads à la demande (soumis à un quota de recharge quotidien) |
| `leadbay_refine_lead_targeting` | Affine le type de leads que Leadbay fait remonter au-delà du secteur et de la taille (ce qui fait qu'une entreprise colle). Réservé aux admins |
| `leadbay_answer_clarification` | Répond à une question de clarification posée par Leadbay sur votre audience. Réservé aux admins |
| `leadbay_set_qualification_questions` | Modifie les questions de qualification de votre organisation (5 au maximum), ou ajoute à votre profil d'acheteur idéal ce qui fait un mauvais fit |

### Imports & campagnes

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_import_leads` | Importe une liste d'entreprises (domaines, ou lignes de fichier avec colonnes mappées) |
| `leadbay_import_and_qualify` | Importe une liste et la qualifie immédiatement |
| `leadbay_create_custom_field` | Crée un champ CRM personnalisé (ex. pour préserver un ID système source) |
| `leadbay_update_custom_field` | Renomme un champ personnalisé ou change son type |
| `leadbay_delete_custom_field` | Supprime un champ personnalisé et ses valeurs sur tous les leads |
| `leadbay_create_campaign` | Crée une nouvelle campagne |
| `leadbay_add_leads_to_campaign` | Ajoute des leads à une campagne |
| `leadbay_remove_leads_from_campaign` | Retire des leads d'une campagne |

### Retours & confidentialité

| Outil | Ce qu'il fait |
|------|--------------|
| `leadbay_send_feedback` | Envoie un message à l'équipe Leadbay (même boîte que le formulaire de feedback de l'application) |
| `leadbay_set_telemetry` | Active ou désactive la télémétrie d'usage, ou indique le réglage actuel. Toujours disponible, même là où les autres outils d'écriture sont désactivés |

---

## Comment Claude choisit un outil

Vous ne choisissez pas les outils — vous décrivez le résultat. Quelques exemples de correspondance :

| Vous dites… | Claude appelle… |
|----------|---------------|
| « Qu'est-ce que Leadbay peut faire ? » | `leadbay_welcome` |
| « Fais-moi découvrir Leadbay » | `leadbay_getting_started` |
| « Montre-moi les leads du jour » | `leadbay_pull_leads` |
| « Quels leads dois-je relancer ? » | `leadbay_pull_followups` |
| « Parle-moi de acme.com » | `leadbay_research_lead_by_name_fuzzy` |
| « Je vais à Lyon la semaine prochaine — planifie mes visites » | `leadbay_tour_plan` |
| « Je viens d'appeler Jane chez Acme — journalise-le » | `leadbay_report_outreach` |
| « Crée une lens appelée Joinery pour la fintech » | `leadbay_new_lens` |
| « Arrête de me montrer les entreprises de plus de 50 personnes » | `leadbay_adjust_audience` |

Voir la page [Exemples de prompts](example-prompts.md) pour une bibliothèque plus complète à copier-coller.

---

## Étape suivante

{% content-ref url="example-prompts.md" %}
[Exemples de prompts](example-prompts.md)
{% endcontent-ref %}
