---
description: Comment fonctionne l'enrichissement ?
---

# Enrichissement de contacts

### 1. D'où viennent les numéros de téléphone et les emails ?

Leadbay s'appuie sur **FullEnrich**, le fournisseur le plus fiable que nous ayons testé.\
FullEnrich utilise une **stratégie en cascade** — interrogeant plus de 15 bases de données successivement. Si une source n'a pas la donnée, la suivante est interrogée automatiquement.

**Résultats :**

* Téléphones : ~65% de couverture
* Emails : ~80% de couverture

Testé sur différents secteurs et types d'entreprises.

### 2. Enrichir un contact suggéré

1. Ouvrez la fiche d'un lead, section **Contacts à enrichir**

<figure><img src="../../.gitbook/assets/Capture d’écran 2025-08-20 à 10.56.03.png" alt="" width="366"><figcaption></figcaption></figure>

2. Cliquez sur **Enrichir** sur un contact suggéré, puis choisissez ce qu'il faut trouver : **E-mail**, **Téléphone** ou **Les deux**

<figure><img src="../../.gitbook/assets/Capture d’écran 2025-08-20 à 10.57.03.png" alt="" width="375"><figcaption></figcaption></figure>

3. Attendez quelques secondes (2 minutes max)
4. Vous n'êtes facturé que si les données sont trouvées

**Comment Leadbay suggère-t-il des contacts ?**

Leadbay suggère automatiquement des personnes à enrichir en fonction de votre **persona cible**.

Si votre cible est **Directeur Commercial**, Leadbay trouvera et suggérera :

* Des personnes **proches de ce rôle** (ex. Responsable des Ventes, Directeur du Développement)
* Au sein des entreprises que vous suivez

Les suggestions apparaissent sous **« Contacts à enrichir »**.\
Une fois enrichis, ils passent dans **« Mes contacts »** avec email, téléphone et profil LinkedIn.

<figure><img src="../../.gitbook/assets/Screenshot 2025-04-09 at 18.57.48.png" alt="" width="375"><figcaption></figcaption></figure>

### 3. Enrichir un contact non suggéré

<figure><img src="../../.gitbook/assets/Screenshot 2025-04-09 at 19.01.16.png" alt="" width="375"><figcaption></figcaption></figure>

Cliquez sur **Ajouter un contact** dans **Mes contacts**, saisissez le prénom et le nom du contact, puis cliquez sur **Enrichir**. Vous pouvez aussi coller son URL LinkedIn, mais une URL LinkedIn seule ne suffit pas : l'enrichissement nécessite un prénom et un nom.

### 4. Enrichissement en masse

Vous pouvez enrichir les contacts de plusieurs leads à la fois :

1. Sélectionnez des leads via les cases à cocher dans n'importe quel onglet (Découvrir, Mes leads ou Campagne)
2. Cliquez sur **Enrichir** dans la barre d'outils
3. Choisissez les **intitulés de poste** que vous souhaitez cibler
4. Choisissez la **Méthode de contact à rechercher** : **E-mail** (1 jeton) et/ou **Téléphone** (10 jetons). Vous pouvez aussi cocher **Ignorer les contacts dont l'enrichissement a échoué précédemment**
5. Lancez l'enrichissement en masse

Vous recevrez une **notification** (icône cloche, en haut à droite) une fois les enrichissements terminés.

### 5. Combien ça coûte ?

* **Email** : 1 token (0,06 € par résultat en France, 0,07 $ aux États-Unis)
* **Téléphone** : 10 tokens (0,60 € par résultat en France, 0,70 $ aux États-Unis)

**Exemples :**

* 30 € → jusqu'à 500 emails **ou** 50 téléphones
* 3 000 € → jusqu'à 50 000 emails **ou** 5 000 téléphones

### 6. Abonnement et tokens d'enrichissement

Gérez la facturation et les tokens d'enrichissement depuis **Abonnement** dans le menu de gauche.

<figure><img src="../../.gitbook/assets/screenshot-subscription.png" alt=""><figcaption><p>Abonnement et tokens d'enrichissement</p></figcaption></figure>

#### Facturation

* Leadbay utilise **Stripe** pour la facturation sécurisée
* Cliquez sur **« Gérer mon abonnement »** pour mettre à jour votre moyen de paiement ou votre abonnement

#### Tokens d'enrichissement

Sur les offres actuelles, **Abonnement** affiche **Quotas individuels**, **Quotas de l'entreprise** et **Rechargement**, et les enrichissements sont comptés en **E-mails enrichis** et **Téléphones enrichis**. La section **Enrichissement de contacts** ci-dessous n'apparaît que sur les offres Legacy :

* Vous disposez d'un pack mensuel de tokens (variable selon votre plan)
* La barre de progression indique combien de tokens vous avez utilisés
* Vous n'êtes **facturé que pour les tokens consommés avec succès**
* Ajustez votre pack mensuel avec les boutons **+ / –**
* Activez/désactivez l'enrichissement à tout moment via le switch

### 7. Confidentialité

Vos données enrichies sont **visibles uniquement par votre organisation**.\
Elles ne seront **jamais** partagées avec ou réutilisées par d'autres clients Leadbay.
