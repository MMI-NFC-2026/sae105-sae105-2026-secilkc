# Portfolio — SAÉ 105, Les Grands Prés

## Mon positionnement

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| AC14.01 · Environnement de développement | Fait avec aide | `README.md` (dépôt et URL du site), [un commit à citer] |
| AC14.02 · Pages statiques, balisage sémantique | Fait avec aide | `gaia.html` lignes 46 (`figure`) et 55 (`dl`) |
| AC14.03 · Pages à partir de données, interactions | Pas abordé | Pas de génération à partir de données ; les filtres de `animaux.html` (ligne 43) ne filtrent pas encore |
| AC14.04 · Mise en ligne | Fait avec aide | https://lucent-bublanina-fc400a.netlify.app |

## Une trace : le poids des images

**Situation** : cette semaine, sur les pages avec des photos, j’ai allégé les images du site.

**Argumentation** : les photos sources allaient jusqu’à 1600 px, bien plus que la taille affichée. Je les ai redimensionnées (480, 600 ou 800 px) et converties en WebP : les 12 images utilisées sont passées de 684 ko à 232 ko. J’ai gardé `width` et `height` pour éviter que la page saute, et ajouté `loading="lazy"` plus bas dans la page. La prochaine fois, je préparerais ces tailles dès le début et j’essaierais `srcset`.

**Composante essentielle** : la sobriété numérique.