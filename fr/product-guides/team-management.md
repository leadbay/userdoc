# Équipe & Organisation

Gérez les paramètres de votre organisation et les membres de votre équipe depuis le menu de gauche.

---

## Informations de l'organisation

Dans le menu de gauche, allez dans **Mon organisation**. Seuls les admins le voient.

<figure><img src="../../.gitbook/assets/screenshot-team-organization.png" alt=""><figcaption><p>Paramètres de l'organisation</p></figcaption></figure>

Ici, vous pouvez :

- Consulter et modifier le **nom de votre organisation**
- Supprimer l'organisation depuis **Zone de danger** → **Supprimer l'organisation**

---

## Membres de l'équipe

La section Membres affiche tous les membres et un compteur de sièges (ex. *« 12 places de plus disponibles »* ou *« Places illimitées »*). Quand il n'y a plus de places, le compteur l'indique et le bouton **Ajouter un nouveau membre** devient **Gérer mon abonnement**. Chaque ligne contient :

| Colonne | Description |
|---------|-------------|
| **Name** | Nom affiché |
| **Email** | Email de connexion |
| **Verified** | Si l'utilisateur a confirmé son email |
| **Rôle** | Admin, Membre ou Manager |
| **Manager** | Le manager de l'utilisateur (défini depuis le menu d'actions de la ligne) |

### Ajouter des membres

Cliquez sur **+ Ajouter un nouveau membre** pour inviter quelqu'un par email. Le dialogue demande :

1. Un **Email**
2. Un **Rôle** — `Admin` ou `Membre` (avec une description d'une ligne de ce que chacun peut faire)

Pour lui assigner un manager, attendez que la personne ait rejoint l'organisation, puis utilisez **Modifier le manager** dans le menu d'actions de sa ligne.

L'invité reçoit une invitation par email à rejoindre votre organisation.

### Rôles

| Rôle | Capacités |
|------|-----------|
| **Admin** | Accès complet : gestion équipe, paramètres, Profil caractéristique, Données, facturation, lenses |
| **Membre** | Utilisation de Leadbay : découvrir, liker, enrichir, exporter, mener des campagnes. Pas d'accès aux paramètres ni à la facturation |
| **Manager** | Un Membre qui est le manager d'un ou plusieurs autres membres. Ne modifie pas les permissions applicatives — change seulement qui apparaît sous qui. Dans le [Dashboard Manager](manager-dashboard.md), un manager qui n'est pas admin ne voit que ses propres données ; un admin qui est aussi manager peut n'afficher que les utilisateurs qu'il gère |

Utilisez le menu d'actions (trois points) sur chaque ligne pour modifier le rôle d'un membre (**Passer au rôle d'administrateur** / **Rétrograder au rôle d'utilisateur**), définir/modifier son manager (**Modifier le manager**), ou le retirer (**Supprimer l'utilisateur**). Pour une invitation en attente, le menu propose **Annuler l'invitation du membre**. Le bouton **Personne en charge**, à côté de **Ajouter un nouveau membre**, associe chaque membre aux noms des responsables présents dans les données de vos connecteurs.

{% hint style="info" %}
Seuls les admins peuvent importer des données, gérer la facturation et modifier les paramètres de l'organisation.
{% endhint %}
