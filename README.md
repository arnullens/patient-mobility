# 2DHM Mobility – maquette

Maquette cliquable d'un service qui organise le transport et le remboursement des frais des participants aux essais cliniques en Belgique. Toutes les données sont fictives.

**En ligne :** https://arnullens.github.io/patient-mobility/

## Utilisation

- Ouvrir `index.html` (fonctionne aussi hors ligne, sans serveur).
- « Lancer la démonstration » sur l'accueil : 8 étapes, flèches ← → pour avancer, Échap pour fermer.
- Lien direct vers une étape : `#/demo/1` … `#/demo/8`.
- Les applications téléphone (participant, chauffeur) existent en français et en néerlandais (bouton FR / NL).
- Vérification automatique de tous les écrans : `#/check`.

## Modifier le contenu

Les noms, horaires, montants et textes sont dans `data.js`. Le nom du produit est la constante `PRODUCT_NAME` en haut de ce fichier.

Site statique en HTML, CSS et JavaScript, sans compilation ni dépendance.
