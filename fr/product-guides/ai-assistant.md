# Profil caractéristique

Le **Profil caractéristique** définit ce qu'est un bon lead pour votre organisation. L'IA s'en sert pour qualifier les leads en répondant à des questions personnalisées sur chaque entreprise. Il vous aide à vous concentrer sur les leads qui correspondent vraiment à votre ICP, sans recherche manuelle.

---

## Fonctionnement

1. Un admin définit le contexte de votre entreprise, le profil de l'acheteur idéal, les questions de qualification et les mots-clés
2. Quand vous qualifiez un lead, l'IA l'analyse à partir de données publiques, de web insights et de votre description ICP
3. Les réponses apparaissent directement dans les fiches leads : Oui, Probablement, Aucune information, Peu probable ou Non
4. Les réponses influencent le score, faisant remonter les leads les mieux qualifiés

---

## Configuration

Ouvrez **Profil caractéristique** depuis le menu de gauche. Seuls les admins le voient.

<figure><img src="../../.gitbook/assets/screenshot-ai-assistant.png" alt=""><figcaption><p>Configuration du Profil caractéristique</p></figcaption></figure>

### Contexte de l'entreprise

Renseignez ces champs pour calibrer l'IA :

| Champ | Que renseigner |
|-------|----------------|
| **Nom de l'entreprise** | Le nom de votre entreprise |
| **Site internet** | L'URL de votre site |
| **Proposition de valeur** | Ce que vous vendez et à qui — soyez précis |
| **Prompt** | Le type d'entreprises que vous recherchez (le même prompt que **Affiner les résultats**, ci-dessous) |

Plus votre proposition de valeur est claire, mieux l'IA comprend ce qui rend un lead pertinent.

### Profil de l'acheteur idéal

Comment l'IA comprend ce qui fait un bon et un mauvais lead : un **Résumé**, une liste de **Caractéristiques clés** et une liste d'**Anti-patterns**.

### Mots-clés à associer aux profils de leads

Les mots-clés que l'IA recherche dans chaque lead, chacun avec un **Score**. Les mots-clés trouvés apparaissent dans la fiche lead et s'ajoutent à son score. Dans l'application, cette section s'intitule **Mots-clés à associés aux profils de leads**.

### Questions de qualification

Ajoutez jusqu'à **5 questions** importantes pour votre processus de qualification.

**Exemples :**

- « Cette entreprise utilise-t-elle un CRM ? »
- « Recrute-t-elle des commerciaux ? »
- « Opère-t-elle dans le secteur du BTP ? »
- « Son chiffre d'affaires est-il en croissance ? »
- « A-t-elle une présence internationale ? »

L'IA répond à chaque question quand un lead est qualifié, avec **Qualifier** dans la fiche lead ou en masse depuis la barre de sélection. Chaque qualification décompte de votre quota « Leads qualifiés ». Les réponses s'affichent comme :

- **Oui** ou **Probablement** : signal positif
- **Aucune information** : inconnu / incertain
- **Peu probable** ou **Non** : signal négatif

### Résumé IA

Aucun réglage à activer : quand Leadbay dispose d'un résumé IA pour un lead, sa fiche l'affiche, avec **Résumé**, **Cela vaut-il la peine de poursuivre ?**, **Angle d'approche** et **Prochaine étape**, pour suggérer la meilleure manière d'engager la conversation.

### Affiner les résultats

En plus des questions de qualification, les admins peuvent décrire votre lead idéal en texte libre grâce au bouton **Affiner les résultats** de Découvrir (ou au champ **Prompt** ci-dessus). Cela fonctionne comme une consigne de recherche : expliquez à l'IA le type d'entreprises que vous recherchez, et elle ajustera ses recommandations en conséquence.

La consigne textuelle complète vos filtres et questions : les filtres définissent des limites strictes, les questions qualifient chaque lead individuellement, et la consigne textuelle oriente la direction globale des recommandations.

<figure><img src="../../.gitbook/assets/screenshot-taste-profile.png" alt="Affiner les résultats"><figcaption><p>Saisissez une description textuelle pour guider les recommandations IA</p></figcaption></figure>

---

## Impact sur le scoring

Les réponses de qualification influencent le score. Les leads répondant positivement à davantage de questions sont mieux classés. Combiné aux signaux de like/dislike et à l'historique des affaires gagnées, cela crée un système de scoring multicouche.

{% hint style="info" %}
Commencez avec 2-3 questions et affinez au fil du temps. Trop de questions vagues diluent le signal.
{% endhint %}
