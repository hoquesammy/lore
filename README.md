# Lore — démonstrateur famille

Node 24. Installer avec `npm ci`, lancer avec `npm run dev`. Compiler avec `npm run build`. Vercel peut servir le dossier dist, ou utiliser lore comme racine Vite. Conserver le fichier dist/index.html comme secours. Ne jamais publier les métadonnées .vercel.

## Démo
Le mode rapide est actif par défaut. Après 5 secondes, la validation et la livraison sont simulées, la lettre apparaît et la cloche signale la confirmation. Tester avec `node demo.mjs`.

Validation automatique pour les lettres, héros, illustrations et intérêts. Le bureau de démonstration reste accessible séparément par #admin, sans lien depuis le portail famille. Aucun contrôle d’accès réel dans cette simulation.

## Périmètre
Profils fictifs uniquement. Stockage local du navigateur. Démo scénarisée, reconnaissance de mots clés, textes préécrits, portraits prédéfinis, blasons SVG calculés. Quatre branches illustrées détaillées pour Léo et Inès, suites génériques ensuite. Calendrier de démonstration daté de décembre 2026. Abonnements, agents, notes, coût et livraison simulés. Aucun paiement, appel IA ou envoi réel. Pour la production, connecter le moteur narratif et la relecture, les comptes et les services de livraison.

## Vérification
Après compilation, utiliser Chrome et node demo.mjs pour vérifier le parcours automatique.

## Crédits
Illustrations originales produites avec le générateur intégré OpenAI, conditions OpenAI, requêtes dans art-prompts.json et winter-prompts.json. Aucun modèle IA exécuté dans le site. React et Vite MIT, vite-plugin-singlefile MIT, Lucide ISC avec éléments Feather MIT, Nunito et Baloo 2 SIL OFL 1.1. Outils de développement Playwright Core, Sharp, PDF.js Apache 2.0, Prettier et @napi-rs/canvas MIT. Versions dans package-lock.json.

