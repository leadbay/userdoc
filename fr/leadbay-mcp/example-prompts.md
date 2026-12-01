# Exemples de prompts

Leadbay MCP fonctionne mieux quand vous parlez à Claude comme à un collègue — décrivez le résultat, pas l'outil. Voici une bibliothèque de prompts qui fonctionnent d'emblée, regroupés par objectif. Copiez, adaptez, et appropriez-vous-les.

{% hint style="success" %}
**Mieux dans le chat Claude.** Les résultats riches ci-dessous — tableaux de leads classés, cartes de tournée interactives et brouillons prêts à envoyer — s'affichent nativement là. Sur ChatGPT et sur les assistants capables d'afficher des MCP Apps (GitHub Copilot dans VS Code, Goose…), Leadbay affiche plutôt ses propres tableaux : les leads du jour s'ouvrent dans le **Lead Triage Board**, un déplacement ouvre le **planificateur d'itinéraire**, et un nouvel utilisateur voit le **tableau de bienvenue**. Les autres clients MCP fonctionnent aussi, mais retombent en texte brut.
{% endhint %}

---

## C'est votre première fois

> *Qu'est-ce que Leadbay peut faire ?*

> *Je découvre Leadbay.*

Claude ouvre le **tableau de bienvenue** : ce que l'IA de Leadbay a appris de votre activité (signaux d'intention, questions de qualification, votre profil d'acheteur idéal) et ce que vous pouvez demander, chaque action à un clic. Un simple « bonjour » comme tout premier message l'ouvre aussi.

> *Fais-moi découvrir Leadbay.*

> *Comment ça marche ?*

> *Fais-moi visiter.*

Claude déroule une visite guidée sur votre propre compte plutôt que de vous l'expliquer : vérifier votre compte, voir les leads du jour, rédiger un premier email au meilleur d'entre eux, puis trouver à qui l'envoyer. Un bouton par étape. Rien n'est envoyé, rien n'est dépensé sans votre accord, et taper autre chose à n'importe quel moment met fin à la visite et vous donne ce que vous avez demandé.

Vous voulez l'explication sans les clics ? Demandez plutôt *« donne-moi un aperçu de ma prospection »*.

---

## Commencer votre journée

> *Montre-moi les leads du jour.*

> *Qu'est-ce qu'il y a dans mon inbox ce matin ?*

> *Récupère mes meilleurs nouveaux prospects et dis-moi lesquels valent la peine d'être ouverts en premier.*

> *Donne-moi une vue d'ensemble de ma prospection — où en suis-je, que dois-je faire ensuite ?*

Claude récupère votre lot frais, le classe, et propose une courte liste. Il n'effectue aucune action tant que vous ne le demandez pas :

<figure><img src="../../.gitbook/assets/mcp-pull-leads-shortlist.png" alt="Un tableau de prospects classés — fit, raison de qualification et contact — suivi du choix par Claude des deux à ouvrir en premier"><figcaption><p>« Récupère mes meilleurs nouveaux prospects et dis-moi lesquels valent la peine d'être ouverts en premier. » Claude renvoie un tableau classé — fit, raison de qualification et meilleur contact — puis désigne les deux premiers avec une justification pour chacun.</figcaption></figure>

---

## Trouver de nouvelles entreprises

> *Trouve-moi 10 salles de sport autour de Lyon qui pourraient acheter nos revêtements de sol.*

> *Donne-moi le top 50 des comptes à activer.*

Décrivez qui vous cherchez et Leadbay recherche de nouvelles entreprises qui correspondent, scorées selon leur fit et, si vous êtes d'accord, qualifiées avec un contact. « Le top des comptes à activer » construit un plan classé des comptes à aller chercher, chacun avec sa raison, un argumentaire et une checklist.

---

## Relancer & réengager

> *Quels leads dois-je relancer cette semaine ?*

<figure><img src="../../.gitbook/assets/mcp-pull-followups.png" alt="Le plan de relance de Claude — leads regroupés en à faire d'abord, ensuite, et priorité basse, avec l'action concrète pour chacun"><figcaption><p>« Quels leads dois-je relancer cette semaine ? » Claude lit votre vue Monitor et la classe en <strong>à faire d'abord</strong> (agir aujourd'hui), <strong>ensuite</strong> (enrichir un contact d'abord) et <strong>priorité basse</strong> — puis termine par les actions exactes : qui appeler, qui contacter par email, qui enrichir.</figcaption></figure>

> *Qui ai-je contacté et que je devrais relancer ?*

> *Quel est l'historique complet de ce compte — vaut-il une nouvelle visite ?*

> *Lesquels de mes leads ont acquis une entreprise depuis 2025 ?*

> *Scanne mon portefeuille pour des signaux de levée de fonds.*

Les prompts de scan de portefeuille filtrent vos leads existants par un signal web en une seule passe — pas besoin de rechercher chacun individuellement.

---

## Rechercher une entreprise

> *Parle-moi de jaxpartycompany.com — est-ce un bon fit pour nous ?*

> *Recherche Acme Corp et résume pourquoi ils ont ce score.*

> *Récupère les contacts et la qualification de ce lead.*

Claude renvoie une fiche de recherche avec le score de l'entreprise, pourquoi elle correspond, et le meilleur contact à joindre.

---

## Planifier un déplacement / terrain

> *Je vais à New York dans 2 jours — planifie une tournée de prospection.*

> *Je vais à Jacksonville dans 3 jours — planifie mes visites.*

> *Je vais à Chicago jeudi — qui devrais-je rencontrer sur place ?*

> *Montre mes relances autour de Lyon sur une carte.*

> *Donne-moi 3 clients existants, 3 leads qualifiés et 3 nouveaux prospects près de Limoges, sur une seule carte.*

> *Planifie ma tournée de jeudi.*

Ces prompts s'affichent sur une carte là où votre client le permet, avec le meilleur contact et une raison en une ligne par étape. Chaque espace Leadbay couvre un seul pays, la France ou les États-Unis : demandez des lieux dans le vôtre. Voici la tournée new-yorkaise ci-dessus, planifiée et cartographiée en une seule réponse :

<figure><img src="../../.gitbook/assets/mcp-tour-plan-nyc.png" alt="Claude planifie une tournée de prospection de deux jours à New York — une carte interactive avec un itinéraire Jour 1/Jour 2 et une fiche d'étapes détaillée"><figcaption><p>« Je vais à New York dans 2 jours — planifie une tournée de prospection. » Claude choisit les comptes les mieux scorés, trace un itinéraire de deux jours de Brooklyn à Harlem sur une carte interactive, et regroupe le tout dans une campagne <strong>NYC Tour</strong> — comptes qualifiés plus nouvelles découvertes à fort score, chacun avec horaire et contact.</figcaption></figure>

---

## Rédiger & journaliser la prospection

> *Rédige-moi un email de prospection pour Brooklyn Brewery.*

> *Rédige-moi un email de prospection pour JAX PARTY COMPANY LLC.*

> *Écris une accroche d'appel à froid pour Acme — je vends un logiciel de gestion d'interventions.*

> *Je viens d'envoyer un email à Jane chez Acme. Journalise-le comme prospection.*

> *J'ai appelé Acme ce matin et laissé un message vocal — note-le.*

> *On a gagné Acme. Passe-le en gagné.*

> *Qui dois-je appeler aujourd'hui ?*

> *Synchronise ma prospection.*

« Qui dois-je appeler aujourd'hui ? » lance une session d'appels sur vos relances, une lens ou une campagne, et enregistre chaque résultat à mesure que vous le dictez. « Synchronise ma prospection » lit votre boîte mail et votre agenda (si votre assistant y est connecté) et journalise chaque email et rendez-vous avec un lead Leadbay.

La rédaction est en lecture seule. La journalisation écrit l'activité sur votre compte. Un brouillon revient sous forme de plusieurs variantes prêtes à envoyer, chacune avec un angle différent :

<figure><img src="../../.gitbook/assets/mcp-outreach-draft-brooklyn.png" alt="Claude rédige un email de prospection pour Brooklyn Brewery avec trois variantes de stratégie — intro chaleureuse, angle durabilité + opérations, et demande directe"><figcaption><p>« Rédige-moi un email de prospection pour Brooklyn Brewery. » Claude renvoie trois variantes de stratégie — une intro chaleureuse, un angle durabilité + opérations, et une demande directe — chacune personnalisée avec objet et corps, prête à ouvrir dans votre client mail.</figcaption></figure>

---

## Importer & qualifier une liste

> *J'ai 400 participants à un événement — importe-les et classe les plus prometteurs.*

> *Voici un CSV de domaines. Importe et qualifie le top 50.*

> *Qualifie les 10 meilleurs leads de mon lot.*

> *Où en est mon import ?*

Claude mappe les colonnes de votre fichier, importe les lignes, et peut lancer immédiatement la qualification IA sur les plus prometteuses.

---

## Gérer votre audience (lenses)

> *Montre-moi mes lenses et bascule sur celle de Joinery.*

> *Crée une lens appelée Joinery pour le secteur fintech.*

> *Arrête de me montrer les entreprises de plus de 50 employés.*

> *Je préfère les entreprises de l'UE qui recrutent activement des commerciaux — affine mon audience.*

> *Je veux plus de leads sur cette lens — un lot plus large aujourd'hui.*

Les changements de lens sont réversibles et reflétés immédiatement dans votre prochain pull.

---

## Construire une campagne d'équipe

> *Mets en place une campagne de prospection pour mon équipe.*

> *Crée une campagne pour les leads que je viens de qualifier et ajoute le top 20.*

> *Montre-moi comment progresse la campagne Q3.*

> *Donne-moi la feuille d'appels de la campagne de Lyon.*

Les campagnes persistent un cohorte de leads triés sur le volet que votre équipe peut travailler ensemble.

---

## Gérer les contacts

> *Acme n'a aucun contact — ajoute Jane Doe, VP Eng, voici son LinkedIn.*

> *Épingle Jane Doe comme contact principal sur cette entreprise.*

> *Mets à jour le poste de Jane Doe en SVP Engineering.*

> *Retire Jane Doe — je l'ai ajoutée par erreur.*

---

## Intendance & retours

> *Combien de quota d'enrichissement me reste-t-il ?*

> *Recharge mon quota.*

> *Envoie un feedback à l'équipe : les scores de leads me semblent décalés cette semaine.*

La recharge n'est pas disponible dans ChatGPT : là, achetez des crédits ou changez de plan depuis votre compte Leadbay.

---

## Tout enchaîner

Vous pouvez demander toute une séquence en un seul message, ou la construire tour par tour :

> *Récupère les leads du jour, recherche le meilleur, et rédige-moi un email pour lui.*

> *Montre-moi mes relances près de Marseille, mets-les sur une carte, et prépare la prospection pour les trois plus proches.*

Claude conserve le contexte au fil de la conversation — une fois qu'il a fait remonter un lead, vous pouvez continuer à parler du « meilleur » ou de « cette entreprise » sans vous répéter. Voici ce premier prompt exécuté de bout en bout :

<figure><img src="../../.gitbook/assets/mcp-chain-1.png" alt="Les leads du jour sous forme de tableau classé avec barres de score, entreprises liées, raison de qualification et contacts liés"><figcaption><p><strong>1. Récupérer les leads du jour.</strong> Un tableau classé avec barres de score, raison de qualification et meilleur contact — Claude choisit YouFit LLC, le mieux scoré, pour la recherche.</figcaption></figure>

<figure><img src="../../.gitbook/assets/mcp-chain-2.png" alt="Une fiche de recherche détaillée sur YouFit LLC — signaux business, indices de prospection et positionnement stratégique"><figcaption><p><strong>2. Rechercher le meilleur.</strong> Une fiche détaillée sur YouFit : signaux business, indices de prospection et positionnement stratégique, chacun sourcé.</figcaption></figure>

<figure><img src="../../.gitbook/assets/mcp-chain-3.png" alt="Les contacts de YouFit — nom et poste, l'un marqué recommandé et 152 autres dans le système"><figcaption><p><strong>…avec la bonne personne identifiée.</strong> Contacts classés par pertinence — le Director of Operations signalé comme contact recommandé.</figcaption></figure>

<figure><img src="../../.gitbook/assets/mcp-chain-4.png" alt="Un brouillon d'email pour le Director of Operations avec deux variantes de stratégie — accroche expansion et angle opérations"><figcaption><p><strong>3. Rédiger l'email.</strong> Un brouillon personnalisé pour le contact recommandé, en deux angles (accroche expansion / angle opérations), lié à l'expansion de YouFit à Boynton Beach — prêt à ouvrir dans votre client mail.</figcaption></figure>

---

## Étape suivante

Nouveau ici ? Commencez par l'aperçu, puis connectez-vous.

{% content-ref url="what-is-leadbay-mcp.md" %}
[Qu'est-ce que Leadbay MCP ?](what-is-leadbay-mcp.md)
{% endcontent-ref %}

{% content-ref url="quickstart.md" %}
[Démarrage rapide](quickstart.md)
{% endcontent-ref %}
