# Koom Home — continuité du projet

Le projet complet est conservé dans ce dossier. Une autre IA peut reprendre le travail directement depuis cette copie locale.

## État actuel

- Dernière correction locale : commit `318f27f`.
- Compilation de production validée avec `pnpm exec vinext build`.
- Le panier accepte plusieurs produits et plusieurs variantes.
- Le compte client permet d’ajouter un code cadeau, affiche le solde et permet de payer avec ce solde.
- Le tableau admin possède une gestion complète des produits et un suivi transporteur automatique.
- Le chargement infini de l’administration est corrigé en initialisant le catalogue par petits lots.
- Une erreur de chargement admin affiche désormais un bouton de relance au lieu de tourner indéfiniment.

## Fichiers importants

- `app/admin/AdminDashboard.tsx` : interface administrateur.
- `app/api/admin/route.ts` : données et actions administrateur.
- `app/api/wallet/route.ts` : cartes cadeaux et solde client.
- `app/api/shipping/webhook/route.ts` : statuts automatiques des transporteurs.
- `app/cart.ts` : panier multi-produits local.
- `db/schema.ts` et `drizzle/` : base de données et migrations.
- `app/globals.css` : direction artistique et responsive.

## Prochaine action

La version locale est prête. La publication est la seule étape restante : le connecteur Sites de la dernière session ne voyait plus le projet hébergé. Il faut rétablir l’accès au projet Sites, puis pousser le commit courant, créer une version avec le dossier `dist` et la déployer.

Ne pas supprimer les images existantes ni les changements non suivis sans les vérifier : ils peuvent appartenir au travail produit en cours.
