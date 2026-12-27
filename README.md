# REAP // AFTER DARK 🥀

Générateur gratuit et non officiel de punchlines françaises, inspiré d'une atmosphère nocturne, sarcastique et gaming. **500 phrases inédites**, 5 ambiances, 3 intensités.

## Déploiement sur GitHub Pages

1. Décompresse l'archive.
2. Sur GitHub, crée un dépôt (par exemple `reap-after-dark`).
3. Dans le dépôt, importe le **contenu du dossier décompressé** : `index.html`, `phrases.json`, `assets/`, `tools/`, `README.md`, `.nojekyll`. Le fichier `index.html` doit être à la racine du dépôt, pas à l'intérieur d'un dossier supplémentaire.
4. Dans **Settings → Pages**, choisis **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
5. GitHub indiquera l'adresse de ton site (généralement `https://TON-PSEUDO.github.io/reap-after-dark/`).

Si tu utilises un dépôt privé, vérifie que ton offre GitHub autorise Pages pour ce type de dépôt.

## Utilisation locale

Ouvre `index.html` dans un navigateur moderne, sans installation ni serveur. Le catalogue JavaScript inclus permet de jouer aussi hors connexion. Pour tester exactement la version hébergée :

```bash
python3 -m http.server 8000
```

Puis ouvre `http://localhost:8000`. L'intégralité du projet fonctionne sans API ni dépendance externe.

## Fonctionnalités

- 100 phrases dans chacune des 5 ambiances : provocation, séduction, dark, trash talk, double sens.
- 3 intensités dans chaque ambiance : Soft (34), Spicy (33), Savage (33).
- Mode Tout pour mélanger les ambiances et les intensités.
- Tirage mélangé sans répétition avant épuisement du cycle ; un nouveau cycle est ensuite créé. Chaque combinaison de filtres garde son propre cycle pendant la session. Le compteur est relatif à cette combinaison.
- Copie, partage natif si disponible (sinon copie du texte), favoris persistants via `localStorage`, export des favoris en texte.
- Navigation responsive et prise en compte du réglage système de réduction des animations.
- Raccourcis lorsque le focus n'est pas sur un contrôle : Espace (nouvelle phrase), C (copier), F (favori).

Les favoris sont conservés dans le navigateur, sur l'appareil et l'adresse du site utilisés ; ils ne sont pas synchronisés entre appareils. En navigation privée ou si le stockage est bloqué, ils peuvent être temporaires.

## Modifier les punchlines

Le fichier `phrases.json` est le catalogue principal lu sur le site hébergé. Chaque entrée possède un identifiant unique, une catégorie, une intensité et un texte. Exemple :

```json
{
  "id": "provocation-101",
  "category": "provocation",
  "intensity": "spicy",
  "text": "Mon sourire est une mauvaise nouvelle pour ton ego."
}
```

Catégories valides : `provocation`, `seduction`, `dark`, `trash`, `doublesens`. Intensités : `soft`, `spicy`, `savage`. Conserve les identifiants des phrases existantes pour préserver les favoris.

Pour une modification facile des fichiers sources, édite le fichier texte de l'ambiance dans `tools/`, puis exécute :

```bash
python3 tools/build.py
```

Le script reconstruit `phrases.json` et `assets/phrases.js` (catalogue de secours pour l'ouverture directe). Dans cette V1, il vérifie qu'il y a exactement 100 phrases par catégorie, 500 textes uniques ; adapte ces vérifications si tu enrichis le catalogue.

Si tu édites le JSON directement, régénère également le fichier de secours afin que la version locale reflète tes changements : `assets/phrases.js` doit contenir `window.REAP_PHRASES =` suivi du JSON et d'un point-virgule. Ne lance pas le script de génération après une modification manuelle du JSON sans reporter ces changements dans les fichiers texte : il écraserait le JSON.

## Mention

Projet de fan indépendant et non affilié à Blizzard Entertainment. Overwatch et Reaper sont des éléments appartenant à leurs ayants droit. Le texte et l'illustration CSS sont des créations originales ; aucune citation officielle, illustration de jeu ou ressource propriétaire n'est incluse. Aucune collecte de données ni service d'analyse.
