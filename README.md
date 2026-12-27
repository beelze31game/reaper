<div align="center">

<img src="assets/favicon.png" alt="Emblème REAP // AFTER DARK" width="72" height="72">

# REAP // AFTER DARK 😈

**PARLE. OU TREMBLE.**

*Un peu de charme. Beaucoup de chaos.*

Générateur de punchlines françaises inspiré de l'ambiance sombre et provocatrice de Reaper dans Overwatch. Un projet de fan indépendant, moderne et entièrement statique, conçu pour GitHub Pages.

**500 phrases originales · 5 ambiances · 3 intensités · 100 % gratuit**

</div>

---

## 🥀 Présentation

**REAP // AFTER DARK** transforme les mots en répliques à partager. Que tu cherches une punchline sarcastique pour une discussion, un flirt mystérieux, une phrase dark ou une petite provocation gaming, tu peux choisir ton ambiance et ton intensité avant de laisser le hasard faire le reste.

L'interface reprend une esthétique nocturne : noir profond, nuances bordeaux, rouge néon, masque stylisé original, effets lumineux et transitions fluides. Aucun compte, abonnement, serveur applicatif ni clé API n'est nécessaire.

## ✨ Fonctionnalités

### 🎭 500 punchlines, cinq ambiances

Toutes les phrases sont écrites en français et sont des créations originales, non des répliques officielles du jeu.

| Ambiance | Description | Soft | Spicy | Savage | Total |
| --- | --- | ---: | ---: | ---: | ---: |
| 😈 Provocation | Sarcasme, répartie, ironie et insolence | 34 | 33 | 33 | 100 |
| 🔥 Séduction | Flirt, charme et complicité mystérieuse | 34 | 33 | 33 | 100 |
| 💀 Dark | Silences, ombres et atmosphère nocturne | 34 | 33 | 33 | 100 |
| 🎮 Trash talk | Chambrage gaming, objectifs et situations de match | 34 | 33 | 33 | 100 |
| 🌶️ Double sens | Jeux de mots, allusions et sous-entendus | 34 | 33 | 33 | 100 |
| **Total** | | **170** | **165** | **165** | **500** |

Le mode **Tout** mélange toutes les ambiances. Le mode **Tout** pour l'intensité permet également de mélanger les trois niveaux.

### 🔥 Trois niveaux d'intensité

- **Soft** — des phrases légères, subtiles, malicieuses ou accessibles.
- **Spicy** — davantage d'audace, de charme, de sarcasme ou de tension.
- **Savage** — les formulations les plus affirmées et les plus piquantes du catalogue.

Les filtres d'ambiance et d'intensité sont indépendants : sélectionne une ambiance et un niveau précis, ou utilise le mode Tout. Il existe 15 combinaisons ciblées (5 × 3), ainsi que les sélections mixtes permettant d'élargir la recherche.

### 🔀 Générateur sans répétition par cycle

- Le bouton **Nouvelle punchline** tire une phrase au hasard à partir des filtres actifs.
- Les phrases sont mélangées, puis parcourues sans remise : une phrase déjà tirée ne peut pas réapparaître dans le même cycle de filtres avant que toutes les autres soient découvertes.
- Chaque combinaison de filtres conserve son propre cycle pendant la session. Revenir à une combinaison reprend le cycle là où il s'était arrêté.
- Un nouveau cycle est automatiquement mélangé lorsque le précédent est épuisé.
- Le compteur affiche le nombre de tirages effectués sur le total disponible pour les filtres choisis, ainsi que le nombre de phrases restant à découvrir.

Les cycles sont propres à chaque combinaison de filtres. Une phrase peut donc apparaître dans deux filtres qui se recoupent, et les cycles recommencent au rechargement de la page.

### ❤️ Collection de favoris

- Ajoute ou retire la phrase actuellement affichée avec le bouton en forme de cœur.
- Consulte ta collection depuis le bouton **Favoris**.
- Retrouve la catégorie et l'intensité de chaque phrase enregistrée.
- Copie individuellement tes phrases favorites.
- Exporte toute ta collection dans un fichier texte.
- Supprime un favori ou efface toute la collection après confirmation.

Les favoris sont sauvegardés avec le stockage local du navigateur (`localStorage`). Ils restent disponibles après un rechargement sur le même navigateur et la même adresse de site. Ils ne sont pas synchronisés entre appareils ; si le stockage local est bloqué ou effacé, ils peuvent être perdus ou rester disponibles uniquement pour la session en cours.

### 📋 Copie et partage

Le bouton de copie place le texte de la punchline dans le presse-papiers, lorsque le navigateur l'autorise.

Le bouton de partage utilise le menu de partage natif sur les navigateurs compatibles ; sinon, il tente de copier la punchline accompagnée de la signature REAP // AFTER DARK. Tu peux ensuite la coller dans Discord, un SMS ou toute autre application.

### 📱 Expérience moderne et responsive

- Interface à deux colonnes sur les grands écrans.
- Mise en page verticale et compacte sur mobile.
- Palette noire et rouge néon, effets de lumière et illustration CSS originale.
- Transition lors du renouvellement d'une phrase.
- Indicateur de progression, badges de catégorie et intensité.
- Contrôles accessibles au clavier, libellés accessibles et prise en compte du réglage système de réduction des animations.

### ⚡ Raccourcis clavier

Lorsque le focus n'est pas placé sur un contrôle interactif :

| Touche | Action |
| --- | --- |
| `Espace` | Générer une nouvelle punchline |
| `C` | Copier la punchline |
| `F` | Ajouter ou retirer la punchline des favoris |

### 🔒 Confidentialité et fonctionnement autonome

- Pas de création de compte.
- Pas de serveur applicatif ni base de données distante.
- Pas de clé API, de bibliothèque JavaScript externe ou de service d'analyse ajouté par le projet.
- Pas d'envoi de tes favoris par le site ; ils sont conservés dans le navigateur.
- Le site peut fonctionner en local, sans connexion, grâce à son catalogue de secours.

GitHub Pages héberge les fichiers statiques ; ses propres conditions et mécanismes d'hébergement restent applicables.

---

## 🚀 Installation sur GitHub Pages

### 1. Créer le dépôt

Crée un dépôt GitHub nommé, par exemple, `reap-after-dark`.

Dans la section **About**, tu peux utiliser cette description :

> 😈 REAP // AFTER DARK — Générateur de 500 punchlines françaises inspirées de Reaper : provocation, séduction, dark, trash talk et double sens. 3 intensités, favoris et partage.

### 2. Importer les fichiers

Décompresse l'archive du site, puis importe son contenu à la racine du dépôt. Le fichier `index.html` doit être directement accessible à la racine, et non à l'intérieur d'un dossier supplémentaire.

Le nouveau favicon est déjà intégré dans `assets/` et déclaré dans le HTML. Il ne nécessite aucune manipulation supplémentaire.

### 3. Activer GitHub Pages

1. Ouvre l'onglet **Settings** de ton dépôt.
2. Sélectionne **Pages** dans le menu.
3. Dans **Build and deployment**, sélectionne **Deploy from a branch**.
4. Choisis la branche `main` et le dossier `/ (root)`.
5. Clique sur **Save**.
6. Attends que GitHub publie le site.

L'adresse habituelle d'un projet est :

```text
https://TON-PSEUDO.github.io/reap-after-dark/
```

Remplace `TON-PSEUDO` et le nom du dépôt par tes propres informations. Pour un dépôt privé, vérifie que ton offre GitHub autorise GitHub Pages.

## 💻 Utiliser le site en local

Il suffit d'ouvrir `index.html` dans un navigateur moderne. Le catalogue JavaScript fourni permet de générer les punchlines sans passer par un serveur.

Pour tester les fichiers exactement comme lorsqu'ils sont hébergés, lance un petit serveur local depuis le dossier du projet :

```bash
python3 -m http.server 8000
```

Puis ouvre `http://localhost:8000` dans ton navigateur.

## 🧰 Technologies

| Technologie | Rôle |
| --- | --- |
| HTML5 | Structure de la page, contrôles et dialogue des favoris |
| CSS3 | Thème, illustration originale, responsive et animations |
| JavaScript | Filtrage, tirage aléatoire, interactions et favoris |
| JSON | Catalogue principal des 500 phrases |
| Web Storage | Sauvegarde locale de l'identifiant des favoris |
| Clipboard / Web Share API | Copie et partage avec solution de secours |
| Python 3 (facultatif) | Régénération du catalogue à partir des sources texte |
| GitHub Pages | Hébergement statique |

Aucune compilation ou installation de dépendances n'est nécessaire pour utiliser le site.

## 📂 Organisation du projet

```text
reap-after-dark/
├── index.html             # Page principale
├── phrases.json           # Catalogue chargé sur le site hébergé
├── assets/
│   ├── style.css          # Apparence et responsive
│   ├── app.js             # Logique du générateur
│   ├── phrases.js         # Catalogue de secours pour le mode local
│   ├── favicon.png        # Icône du site (64 × 64 px)
│   └── favicon.ico        # Icône multi-résolutions
├── tools/
│   ├── build.py           # Générateur JSON + JavaScript
│   ├── provocation.txt
│   ├── seduction.txt
│   ├── dark.txt
│   ├── trash.txt
│   └── doublesens.txt
├── .nojekyll
├── GITHUB-DESCRIPTION.txt # Description et topics du dépôt
└── README.md
```

## 📝 Personnaliser les punchlines

Chaque entrée de `phrases.json` contient quatre propriétés :

```json
{
  "id": "provocation-101",
  "category": "provocation",
  "intensity": "spicy",
  "text": "Mon sourire est une mauvaise nouvelle pour ton ego."
}
```

Les identifiants doivent être uniques. Conserve les identifiants existants autant que possible : ils sont utilisés pour enregistrer les favoris.

**Catégories autorisées :** `provocation`, `seduction`, `dark`, `trash`, `doublesens`.

**Intensités autorisées :** `soft`, `spicy`, `savage`.

### Méthode recommandée : fichiers texte

1. Ouvre le fichier de la catégorie correspondante dans `tools/`.
2. Modifie une phrase sous la section `[Soft]`, `[Spicy]` ou `[Savage]`.
3. Exécute :

```bash
python3 tools/build.py
```

Le script régénère automatiquement `phrases.json` et `assets/phrases.js`. Dans la version initiale, ses assertions imposent exactement 100 phrases par catégorie et 500 textes uniques. Si tu ajoutes des phrases, adapte ces assertions au nouveau total. Les identifiants sont générés selon l'ordre des entrées : évite de réorganiser les phrases existantes si tu souhaites conserver les favoris associés.

### Méthode alternative : modifier le JSON

Édite `phrases.json` directement, puis mets à jour `assets/phrases.js` en lui donnant le même tableau :

```javascript
window.REAP_PHRASES = [ /* contenu du catalogue JSON */ ];
```

Reporte ensuite ces changements dans les fichiers texte si tu souhaites pouvoir relancer le script de génération sans les écraser.

## 🎨 Modifier l'identité visuelle

Les couleurs, tailles, bordures et animations sont définies dans `assets/style.css`. Le début du fichier contient les principales variables CSS, notamment les couleurs de fond, de panneau, de texte et d'accent.

Les nouveaux favicons sont inclus dans `assets/favicon.png` (64 × 64 pixels) et `assets/favicon.ico` (multi-résolutions). Ils sont déjà déclarés dans le fichier HTML. Remplace-les au même emplacement si tu souhaites les personnaliser.

## 🛠️ Dépannage

| Problème | Solution |
| --- | --- |
| Le site affiche une erreur 404 | Vérifie la branche, le dossier de publication et la présence de `index.html` à la racine. |
| Le favicon ne change pas | Remplace `assets/favicon.png`, attends le déploiement puis actualise le cache du navigateur. |
| Le partage natif ne s'ouvre pas | Utilise la copie du texte, certains navigateurs ne prennent pas en charge le partage natif. |
| Les favoris ont disparu | Vérifie que tu utilises la même adresse, le même navigateur et que le stockage local n'a pas été effacé. |
| Les nouvelles phrases n'apparaissent pas en local | Mets également à jour `assets/phrases.js`, puis actualise la page. |

## ⚠️ Mentions et esprit du projet

REAP // AFTER DARK est un **projet de fan non officiel**, sans affiliation ni approbation de Blizzard Entertainment.

Overwatch et Reaper appartiennent à leurs ayants droit. Le catalogue de punchlines, le visuel CSS et l'emblème du projet sont des créations originales ; aucune citation officielle ni illustration propriétaire du jeu n'est intégrée.

Le trash talk est destiné au chambrage bon enfant. Utilise les phrases avec humour, respect et discernement.

---

<div align="center">

**THE DARK SIDE OF WORDS**

*À toi de jouer avec les mots.* 😈

</div>
