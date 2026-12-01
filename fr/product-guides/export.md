# Export

Exportez des leads depuis n'importe quel onglet pour les utiliser en dehors de Leadbay.

<figure><img src="../../.gitbook/assets/screenshot-export.png" alt=""><figcaption><p>Export de leads</p></figcaption></figure>

---

## Comment exporter

1. Sélectionnez des leads avec les cases à cocher, dans n'importe quel onglet (Découvrir, Mes leads ou Campagne)
2. Cliquez sur **Exporter** dans la barre d'outils
3. Choisissez **Leads** ou **Contacts**

### Export CSV

Chaque choix télécharge un fichier CSV :

- **Leads** (`leads_<timestamp>.csv`) : identifiant Leadbay, identifiant CRM, nom, secteur, taille, site web, localisation, description, statut, score, bonus de score IA, SIREN, liens des réseaux sociaux (LinkedIn, Twitter, Facebook, Instagram, TikTok, Crunchbase), une colonne de réponse et une colonne de score par question de qualification, et une colonne par champ personnalisé
- **Contacts** (`contacts_<timestamp>.csv`) : identifiant et nom du lead, prénom, nom, email, téléphone, profil LinkedIn, poste, adresse, et une colonne par champ personnalisé

Le fichier contacts inclut tous les contacts que votre organisation détient pour les leads sélectionnés, enrichis ou non.

Quand vous exportez depuis un enrichissement (la vue **Enrichissement n° id**), une fenêtre **Paramètres d'exportation** propose d'abord d'attribuer le statut « En cours » aux leads sélectionnés.

### Export carte

La barre de sélection n'a plus de bouton **Map** : sur le web, elle propose uniquement **Qualifier**, **Enrichir**, **Campagne** et **Exporter**.

---

## Que se passe-t-il après l'export ?

- Les leads exportés depuis **Découvrir** passent dans **Mes leads** — c'est normal, ils intègrent votre pipeline.
- Les leads déjà dans **Mes leads** restent en place après export.
- Le menu **Exporter** se contente de télécharger des fichiers ; il n'envoie pas les leads vers votre CRM via [Zapier](data-sources.md).

{% hint style="info" %}
Si des leads semblent « disparaître » de Découvrir après export, vérifiez Mes leads — c'est là qu'ils se trouvent.
{% endhint %}
