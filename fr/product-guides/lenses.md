# Lenses

Les Lenses sont des configurations de filtres sauvegardées qui définissent quels leads vous voyez. Chaque lens cible un segment de marché — par secteur, localisation, taille d'entreprise ou mots-clés.

Les Lenses alimentent aussi les recommandations IA : le système apprend de vos likes et de vos affaires gagnées.

---

## Choisir une Lens

Le sélecteur **Vue** apparaît en haut du panneau latéral, à côté du tableau Découvrir. Il est masqué dans Mes leads et Campagne, ainsi que lorsqu'une fiche lead est ouverte. Choisissez une lens dans le menu déroulant pour charger instantanément ses filtres et recommandations. Une icône d'alerte rouge signale une lens dont les filtres sont trop restrictifs.

<figure><img src="../../.gitbook/assets/screenshot-lenses.png" alt=""><figcaption><p>Sélecteur de lens</p></figcaption></figure>

Les filtres que vous modifiez restent attachés à la lens actuellement sélectionnée. Changez de lens et les paramètres changent avec.

---

## Lenses d'organisation vs Lenses privées

Il existe deux types de lenses :

| Type | Visibilité | Qui peut modifier |
|------|-----------|-------------------|
| **Lenses d'organisation** | Partagées avec toute l'équipe | Admins |
| **Lenses privées** | Visibles uniquement par vous | Vous |

La lens que vous utilisez est marquée **Actuel**. Un admin peut rendre publique une lens privée, qui devient alors une lens d'organisation, si l'équipe doit la partager.

---

## Créer et gérer les Lenses

Cliquez sur l'icône réglages (engrenage) pour ouvrir le panneau de gestion des lenses.

Depuis ce panneau, vous pouvez :

- **Créer une nouvelle lens** : saisissez un nom et cliquez sur +
- **Modifier** une lens (icône crayon) : la renommer, et activer ou désactiver **Vue spécifique au produit** et **Sièges sociaux uniquement**
- **Supprimer** une lens (icône poubelle) ; vous ne pouvez pas supprimer la lens que vous utilisez
- **Rendre cette vue publique** (flèche vers le haut, admins uniquement) : partager une lens privée avec l'organisation
- **Rendre cette vue privée** (flèche vers le bas, admins uniquement) : repasser une lens d'organisation en lens privée

### Lenses brouillon

Si la lens active est en **lecture seule** (ex. la lens d'organisation par défaut quand vous n'êtes pas admin), vous pouvez cliquer sur **Créer une nouvelle vue** pour en faire une copie modifiable. Ajustez les filtres dans votre brouillon ; un admin peut ensuite le rendre public.

---

## Filtres de lens

Les filtres définissent quels leads correspondent à une lens. Tout ce que Leadbay sait d'une entreprise peut servir de critère de filtre.

### Types de filtres disponibles

| Filtre | Exemple |
|--------|---------|
| **Localisation** | Paris, Lyon, Occitanie |
| **Secteur** | Services financiers, Agriculture |
| **Taille** | 10–200 employés |
| **Mots-clés** | SaaS, B2B, énergie renouvelable |

### Combinaison des filtres

**Au sein d'un même type** (ex. plusieurs secteurs) : logique **OU**. Un lead correspondant à *n'importe lequel* des secteurs sélectionnés est retenu.

**Entre types différents** (ex. secteur + taille) : logique **ET**. Un lead doit correspondre à *tous* les types de filtres.

**Exemple :** Secteurs = `Services financiers, Agriculture` + Taille = `50-100`
- Une banque avec 75 employés : **correspond** (Services financiers ET 50-100)
- Une exploitation agricole avec 200 employés : **ne correspond pas** (Agriculture mais PAS 50-100)
- Une entreprise tech avec 80 employés : **ne correspond pas** (PAS Services financiers ni Agriculture)

---

## Impact sur les recommandations IA

Le système apprend à partir de :

- Vos leads **likés**
- Vos leads marqués comme **gagnés**
- Vos réponses aux **questions de qualification**

Par défaut, une lens apprend de l'ensemble des leads de votre organisation. Activez **Vue spécifique au produit** (icône crayon) pour qu'une lens apprenne uniquement des leads gagnés et perdus associés à son produit.

Le résultat est un **score de pertinence (0–99)** par lead, classé parmi les leads de la lens active. Changez de lens et les scores changent car chaque lens classe un ensemble de leads différent.

{% hint style="info" %}
Si vous vendez plusieurs produits à des marchés différents, créez une lens par produit/segment et activez **Vue spécifique au produit** sur chacune. Chaque segment aura son propre modèle IA et ses propres recommandations.
{% endhint %}
