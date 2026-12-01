# Connecteur SFTP

Importez automatiquement des leads depuis un fichier CSV hébergé sur votre serveur SFTP. Leadbay se connecte au serveur, lit le fichier et maintient vos données synchronisées.

{% hint style="info" %}
Le connecteur SFTP est réservé aux utilisateurs **admin**. Voir [Équipe & Organisation](team-management.md) pour le détail des rôles.
{% endhint %}

---

## Quand utiliser le SFTP

Utilisez le connecteur SFTP lorsque votre CRM ou système interne exporte les données leads sous forme de fichier CSV vers un serveur SFTP. Au lieu de télécharger et ré-uploader le fichier manuellement à chaque fois, Leadbay se connecte directement et synchronise automatiquement.

---

## Configurer une connexion

1. Depuis le menu de gauche, ouvrez **Données**
2. Dans la section **Connecteurs**, cliquez sur **Ajouter une nouvelle intégration**
3. Sélectionnez **SFTP** dans la liste

<figure><img src="../../.gitbook/assets/screenshot-sftp-connector.png" alt="Formulaire du connecteur SFTP"><figcaption><p>Le formulaire de connexion SFTP</p></figcaption></figure>

Remplissez le formulaire de connexion :

| Champ | Description |
|-------|-------------|
| **Host** | Adresse du serveur SFTP (ex. `sftp.votreentreprise.com`) |
| **Port** | Port du serveur, généralement `22`. Le champ est vide au départ et obligatoire |
| **Username** | Identifiant SFTP |
| **Password** | Mot de passe SFTP |
| **File Path** | Chemin complet vers le fichier CSV sur le serveur (ex. `/exports/leads.csv`) |

### Tester avant de connecter

Cliquez sur **Tester la connexion** pour vérifier que Leadbay peut atteindre le serveur et trouver le fichier. Une coche verte confirme que la connexion fonctionne.

Une fois le test réussi, cliquez sur **Connecter** pour créer le connecteur. La création ne fait qu'enregistrer le connecteur : aucune synchronisation ne démarre à ce moment-là. Enregistrer les paramètres du connecteur (voir plus bas) lance une synchronisation.

---

## Fonctionnement de la synchronisation

- Leadbay vérifie le fichier SFTP périodiquement
- Le fichier n'est ré-importé que si son contenu a changé (détection par somme de contrôle)
- Chaque synchronisation analyse le CSV et importe les leads en utilisant les mappings de champs et de statuts enregistrés sur le connecteur lui-même, et non ceux des imports CSV classiques. Depuis l'application web, vous pouvez modifier le **Mappage des statuts** et la **Personne en charge** du connecteur

{% hint style="info" %}
Votre fichier CSV doit suivre le même format qu'un import CSV Leadbay classique — au minimum une colonne avec le nom d'entreprise. Voir [Sources de données](data-sources.md) pour les colonnes acceptées et le détail du mapping.
{% endhint %}

---

## Modifier ou supprimer un connecteur

Cliquez sur **Modifier le connecteur** (icône crayon) dans la liste **Connecteurs** pour changer le nom, le **Mappage des statuts** et la **Personne en charge** du connecteur. L'hôte, le port, l'identifiant, le mot de passe et le chemin du fichier ne peuvent plus être modifiés après la création. Pour supprimer le connecteur, cliquez sur l'icône de suppression, puis sur **Déconnecter**.
