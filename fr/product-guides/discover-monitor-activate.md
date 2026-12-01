# Découvrir, Mes leads & Campagne

Leadbay organise votre prospection en trois onglets : **Découvrir**, **Mes leads** et **Campagne**. Chacun remplit un rôle distinct dans le cycle de vie des leads.

## Le flux des leads

```
Découvrir → Like → Mes leads → Campagne → Prospecter
```

1. **Découvrir** fait remonter de nouveaux leads recommandés par l'IA
2. Vous **likez** ceux qui correspondent à votre cible
3. Dès que vous agissez sur un lead (un like, un statut, une note, un contact, une qualification, une action de prospection, une pause ou un export), il passe dans **Mes leads** pour le suivi à long terme
4. Vous ajoutez les leads à travailler à une **Campagne** pour la prospection quotidienne
5. Au fil de vos actions (enrichissement, messages, rendez-vous), les leads changent de statut

---

## Découvrir

Des leads recommandés par l'IA en fonction de votre ICP (Ideal Customer Profile), de vos affaires gagnées et de votre historique de likes/dislikes.

<figure><img src="../../.gitbook/assets/screenshot-discover-tab.png" alt=""><figcaption><p>Onglet Découvrir</p></figcaption></figure>

**Ce que vous voyez :**

| Colonne | Signification |
|---------|---------------|
| Aimé | Cœur pour liker le lead (épinglé à droite) |
| Nouveau | Point vert : nouveau lead, pas encore consulté |
| Entreprise | Nom de l'entreprise |
| Localisation | Ville / région |
| Taille | Tranche d'effectifs |
| Qualification | Résultat de la qualification par l'IA, une fois le lead qualifié |
| Contact recommandé | Le meilleur contact connu par Leadbay — cliquez pour l'enrichir |
| Données | Indicateur de complétude des données |
| Campagne | Les campagnes auxquelles appartient le lead |

**Actions principales :**

- **Like** (pouce vers le haut) : indique au modèle « montre-moi des leads similaires ». Le lead passe dans Mes leads.
- **Dislike** (pouce vers le bas) : indique au modèle « pas pertinent ». Le lead est retiré de Découvrir.
- **Cliquer sur un lead** pour ouvrir sa fiche et consulter les détails avant de décider.
- **Sélectionnez des leads** via la colonne de cases à cocher, puis utilisez la barre d'actions flottante pour **Qualifier**, **Enrichir**, les ajouter à une **Campagne** (**Nouvelle campagne** ou **Ajouter à une campagne existante**) ou **Exporter**. **Tout sélectionner** et **Désélectionner** se trouvent dans la même barre.
- **Plus de leads** ouvre **Obtenez davantage de leads**, pour ajouter à la demande des leads à votre vue actuelle (non inclus dans l'offre Freemium).
- **Affiner les résultats** (admins uniquement) ouvre **Affiner les résultats grâce à l'IA**, où vous rédigez un prompt qui oriente les recommandations.
- **Colonnes** permet de réordonner, afficher ou masquer les colonnes.

<figure><img src="../../.gitbook/assets/screenshot-discover-detail.png" alt=""><figcaption><p>Panneau de détail d'un lead (tiroir latéral)</p></figcaption></figure>

**Comment la liste se renouvelle :** Leadbay alimente en continu Découvrir avec de nouveaux leads. Les leads ignorés sont automatiquement remplacés pour faire place à de nouveaux. Vous les retrouvez dans la **Corbeille** du menu de gauche, où **Récupérer de la corbeille** restaure un lead. Les leads sur lesquels vous agissez, y compris les leads exportés, passent dans Mes leads.

{% hint style="info" %}
Likez 10 à 20 leads par session pour de meilleurs résultats. Liker en masse dilue le signal envoyé à l'IA.
{% endhint %}

---

## Mes leads

Votre pipeline : leads importés depuis un fichier, synchronisés via Zapier, ou sur lesquels vous avez agi dans Découvrir (likés, exportés, avec un statut attribué, etc.). Utilisez Mes leads pour scorer et suivre vos comptes existants. La première fois que vous attribuez un statut à un lead, un message confirme qu'il a été déplacé vers votre onglet « Mes leads ».

<figure><img src="../../.gitbook/assets/screenshot-monitor-tab.png" alt=""><figcaption><p>Onglet Mes leads</p></figcaption></figure>

**Colonnes :** Aimé, Entreprise, Statut, Localisation, Taille, Contact recommandé, Dernière action, Qualification, Données, Campagne.

**Statuts des leads :**

| Statut | Signification |
|--------|---------------|
| WANTED | Vous souhaitez poursuivre ce lead |
| NO STATUS | Pas encore classé |
| WON | Affaire conclue |
| LOST | Affaire perdue |

### Filtres

Cliquez sur **Filtre** dans la barre d'outils pour ouvrir le popover. Les filtres sont de style Notion : des lignes empilées **[champ] [opérateur] [valeur]** combinées en AND, plus deux toggles en haut du popover.

À côté de **Filtre**, l'interrupteur **Inclure leads de l'org** affiche les leads avec lesquels vos coéquipiers ont interagi, en plus des vôtres, pour une vue pipeline org-wide complète.

| Contrôle | Ce qu'il fait |
|----------|--------------|
| **Uniquement les leads aimés** | Limite Mes leads aux leads que vous avez likés |
| **Inclure les filiales** | Inclut aussi les entreprises ayant une filiale dans le lieu filtré, pas seulement celles dont le siège s'y trouve |
| **Ajouter un filtre** | Ajoute une ligne [champ] [opérateur] [valeur]. Le sélecteur de champs est groupé en champs standards (Localisation, Secteur, Taille, Status, Dernière action, Dernière action par date) et champs personnalisés CRM |
| **Réinitialiser** | Efface tous les filtres d'un coup |

Les valeurs texte des champs personnalisés s'auto-complètent depuis vos données au fil de la saisie.

### Autres actions

- Cliquez sur un lead pour ouvrir sa fiche et modifier son statut
- Utilisez **Colonnes** pour réordonner, afficher ou masquer les colonnes
- Exportez des leads en CSV

{% hint style="info" %}
Les leads exportés depuis Découvrir apparaissent ici automatiquement. C'est pourquoi ils « disparaissent » de Découvrir : ils ont intégré votre pipeline.
{% endhint %}

---

## Campagne

Votre espace de prospection quotidien. Une campagne regroupe les leads que vous avez choisi de travailler, avec leurs contacts, pour suivre la prise de contact contact par contact.

<figure><img src="../../.gitbook/assets/screenshot-activate-tab.png" alt=""><figcaption><p>Onglet Campagne</p></figcaption></figure>

**Créer une campagne :** sélectionnez des leads dans Découvrir ou Mes leads, cliquez sur **Campagne**, puis **Nouvelle campagne** ou **Ajouter à une campagne existante**.

**Liste des campagnes :** le panneau de gauche liste vos **Campagnes**. **Nouvelle** en crée une. Les campagnes archivées se trouvent sous **Archivé**, où **Récupérer** en restaure une. Chaque campagne affiche son nombre de leads, de contacts, de contactés, de réunions et de déclinés.

**Colonnes :** Nom, Statut, Prochaine étape, Progression, Téléphone de l'entreprise, Données, Description, Localisation, Taille. Chaque lead ouvre une sous-ligne par contact, avec les coordonnées du contact, une colonne **Prospection** et une **Note**.

**Prospection** (par contact) :

- **Toujours en cours** : vous êtes en cours de relance
- **Réunion prévue** : un rendez-vous est planifié
- **Impossible à joindre** : pas de réponse
- **Pas intéressé** : le lead a décliné

Pour mettre un lead en pause, utilisez **Prospection en pause** (3 mois, 6 mois ou un an) dans sa fiche.

**Comment utiliser Campagne au quotidien :**

1. Ouvrez Campagne en début de session de prospection
2. Parcourez les leads de haut en bas
3. Ouvrez chaque fiche, consultez le résumé IA et les réponses de qualification
4. Enrichissez les contacts, préparez votre approche
5. Enregistrez votre action de prospection

{% hint style="info" %}
Visez un ratio 1:1 entre leads likés et actions de prospection. Liker sans agir, c'est le « mode écureuil » : ça ne conclut pas d'affaires.
{% endhint %}

---

## Recherche

Retrouvez n'importe quel lead instantanément dans Découvrir et Mes leads.

<figure><img src="../../.gitbook/assets/screenshot-search.png" alt="Recherche avec suggestions"><figcaption><p>Recherchez des leads par nom dans tous les onglets</p></figcaption></figure>

**Comment rechercher :**

- Appuyez sur **⌘K** (Mac) ou **Ctrl+K** (Windows/Linux) pour ouvrir la recherche
- Tapez un nom d'entreprise — des suggestions apparaissent au fil de la saisie
- Cliquez sur un résultat pour accéder directement à la fiche lead

Les résultats indiquent dans quel onglet se trouve chaque lead (un lead de Mes leads porte l'étiquette **Piloter**), pour vous situer immédiatement dans le pipeline. Appuyez sur Entrée pour lister tous les résultats ; **Retour à** vous ramène à votre onglet.
