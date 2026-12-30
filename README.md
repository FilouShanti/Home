# Home 6.2 pour Android

[Télécharger Home pour Android](https://github.com/FilouShanti/Home/releases/latest/download/Home.apk)

Version d’essai 6.2.0 pour Android. Utilise le lien ci-dessus pour obtenir directement le fichier signé. Les éléments dans `downloads/transport` sont réservés au processus de publication.

## Installation et mise à jour

Ouvrir Home.apk sur Android 10 ou ultérieur. Si la V6 ou la V6.1 est déjà installée, choisir « Mettre à jour » sans la désinstaller. L’application fonctionne sans Termux. La version d’essai ne comporte aucun contrôle d’achat.

Cette série de test utilise le paquet app.home.pocket.six et le code 60200. Son certificat SHA-256 est 09e885a829dd55265442a45ab2a7c73dcd3b37fdd72c0af75ddbe3123a8df6c2. La clé privée est exclue du code source. Pour toutes les mises à jour de la série 6, conserver ce paquet, signer avec la même clé et augmenter le code de version. Utiliser une identité de publication maîtrisée par le propriétaire pour la distribution commerciale. Revoir la politique et les conditions des connecteurs avant cette distribution.

Les V4 et V5 ont une autre signature et un autre identifiant. Home 6 peut coexister avec elles. Créer une sauvegarde dans l’ancienne version puis sélectionner « Restaurer Home » dans la nouvelle au premier démarrage pour reprendre les données. Conserver l’ancienne version jusqu’à vérification. La restauration remplace les données de l’installation cible. Pour la V3 conserver Termux et le navigateur intacts et importer la sauvegarde JSON compatible. Aucune clé API ni session ne migre.

## Ange gardien

- Le bouton ailé dans la barre du chat ouvre un point local. Le point bleu indique au moins un signal inédit. Le mode discret est actif dès la première utilisation. Le bouton Veille permet de suspendre la fonction et de gérer les autorisations.
- Le passage en revue des fils tourne sur le téléphone lors des modifications, de la réouverture et périodiquement au premier plan. La sélection suit les réglages de mémoire et exclut les fils isolés et les dossiers cloisonnés. La recherche d’une relance potentielle utilise des expressions du dernier message utilisateur daté, une heure à quatorze jours après son envoi. Un échange importé sans date ne déclenche pas ce signal. Les réponses incomplètes des sept derniers jours et les points d’audit ouverts sont signalés. Des alertes peuvent manquer ou rester à tort.
- Pour demander un rappel explicite, ouvrir un fil normal puis Ange gardien → Me rappeler ce fil. Un rappel par fil. À l’échéance, le rappel apparaît dans le panneau. Demain le reporte à 9 h. Masquer le retire du point, sans clore une correction ni supprimer le fil.
- L’accès à l’agenda est facultatif. Seuls les rendez-vous à venir sur 24 h dans les calendriers visibles du téléphone sont proposés. Les journées entières et les évènements annulés ou déclinés sont ignorés. Une correspondance de mots dans les titres peut suggérer un fil. Vérifier ce rapprochement. Préparer remplit le brouillon. Une demande repérée dans un courriel importé depuis cette version peut aussi apparaître pendant les sept jours après importation. Aucune surveillance en direct de Gmail.
- Dans Ange gardien → Veille → IA de la veille, choisir une IA principale et jusqu’à deux autres pour l’audit. Le mode brouillon reste disponible.
- Dans « Faire le point », sélectionner les extraits. Les courriels sont décochés au départ. Après validation, l’IA principale prépare une synthèse. Chaque IA chargée de l’audit reçoit les mêmes extraits et la synthèse, sans les conclusions de l’autre. En cas d’arrêt ou d’échec de la synthèse, aucun audit ne démarre. Ce bouton reste disponible même avec l’initiative activée.
- Pour recevoir un conseil sans intervention, ouvrir Ange gardien → Veille → IA de la veille. Choisir les IA, activer « Prendre l’initiative », enregistrer et autoriser les notifications. Le changement de compte, de clé ou de modèle demande de confirmer à nouveau le choix. L’initiative est désactivée à la première installation et à la restauration. Les clés temporaires ne permettent pas cette fonction.
- Android programme une vérification environ toutes les 30 minutes. Le système peut la reporter ou la suspendre. Les alertes sont limitées à une par jour entre 8 h et 20 h locales. Sur un nouveau signal éligible, au plus une tentative quotidienne de synthèse avec les vérifications choisies, facturée selon les services utilisés. Le même ensemble de signaux déjà traité reste silencieux tant qu’il ne change pas. Si la synthèse recommande de se taire ou si tous les auditeurs le demandent, aucune suggestion IA ne paraît. Un rappel explicite peut tout de même entraîner une alerte locale. Un échec de synthèse peut déclencher une alerte d’indisponibilité.
- Seuls les titres et courts extraits des signaux nouveaux et non masqués sont envoyés, huit au maximum. Les auditeurs reçoivent aussi la proposition à vérifier. Les courriels importés nécessitent un choix séparé. Les rendez-vous des prochaines 24 heures sont inclus quand l’agenda est activé. Aucune pièce, recherche Web ou commande d’action externe. Les alertes sont marquées secrètes sur l’écran verrouillé. Leur texte peut apparaître sur l’appareil déverrouillé et être lu par les applications autorisées à consulter les notifications.
- Le plan et la suggestion sont chiffrés dans les fichiers privés du téléphone. La tâche Android charge un document local isolé, sans interface visible, avec un accès limité aux connexions choisies. Sa réponse s’affiche dans l’ange gardien tant que les sources sont présentes et pendant 24 heures au maximum. « Bien reçu » retire la suggestion. Le bouton Veille permet d’arrêter les prochains passages.
- Aucun achat, publication ou campagne autonome dans cette version.

## Fonctions reprises de la 5.1

- Les réponses Markdown sont affichées avec titres, paragraphes, citations, listes, liens HTTPS, code et tableaux. Les tableaux larges défilent horizontalement. À partir de trois colonnes, utiliser « Lire par ligne ». Les anciens messages bénéficient du même rendu dès qu’ils sont chargés. Le presse-papiers contient un texte simple et une version HTML. L’application de destination choisit la représentation qu’elle accepte.
- Pour demander deux lectures séparées dans un fil existant, joindre une pièce puis écrire « GPT et Claude, vérifiez cette clause ». Sur la confirmation, activer « Avis à l’aveugle » et sélectionner au besoin des pièces plus anciennes proposées. Pour ce tour, seul le texte de la demande, les pièces jointes ou cochées et une consigne d’analyse indépendante sont transmis dans le contexte. Les paramètres propres à chaque fournisseur, dont les outils Web, restent distincts. Aucune anonymisation des documents. Pour confronter les réponses, garder « Fil complet » et reprendre une demande normale après la fin des deux appels.
- Les fiches modifiées conservent leurs anciennes versions consultables. Seule la version courante de la fiche active est indexée. Les fils et les autres documents peuvent toujours contenir une information obsolète. Le statut de document signé reste à valider manuellement.
- « Cloisonner ce dossier » sépare la recherche locale de ses fils de celle des autres dossiers. Les sous-dossiers en héritent, sauf cloisonnement propre. Les fiches globales restent disponibles. La fonctionnalité ne crée pas de clé de chiffrement distincte. Un déplacement modifie le périmètre de recherche.
- Dans Réglages → Mes données, choisir « Sauvegarde chiffrée » pour migrer et « Archive lisible » pour consulter son travail avec d’autres logiciels. Ce second ZIP est **en clair**, y compris les fils isolés. Il contient les fils, points d’audit, fiches et anciennes versions, les pièces binaires conservées et les textes extraits selon les formats. Le fichier Lisez-moi.md indique les pièces manquantes. Les identifiants de connexion sont exclus. Tout secret tapé dans le texte d’un fil reste dans le texte. Protéger ce fichier. Pour restaurer dans Home, utiliser la sauvegarde et conserver séparément sa phrase secrète.

## Premier essai

Installer le paquet Android signé. Commencer à zéro, restaurer une sauvegarde V3, V4 ou V5 en premier, ou choisir quelques fiches. Le bouton Restaurer remplace les conversations et les fiches du téléphone. Les comptes restent séparés. Une importation depuis Sources et imports ajoute des éléments et peut créer des doublons.

Dans Mes IA, activer les fournisseurs un par un. Sur l’écran de consentement ChatGPT, vérifier l’application et le droit d’utiliser le forfait. Revenir dans Home par son icône. Garder la clé personnelle Claude dans un gestionnaire de mots de passe et choisir Conserver sur cet appareil dans Home. Le rappel d’échéance est manuel. Les identifiants restent exclus des sauvegardes. Avant une désinstallation ou un changement de signature, sauvegarder les fils et vérifier le fichier obtenu.

Pour comparer, commencer une question par « GPT et Claude, ». Les appels sont simultanés et les résultats affichés à mesure de leur arrivée. Pour un audit séquentiel, envoyer d’abord une demande à un modèle et ensuite « Claude, audite la dernière réponse sur pièces ». Ouvrir le menu du titre pour suivre manuellement les corrections. Le mode Message seul exclut l’historique, les fiches et les points d’audit pour le tour, mais le tour reste dans son fil. Le contenu d’un fil isolé reste envoyé au modèle que l’on interroge dans ce fil.

## Architecture et frontières des données

- Android 10 ou ultérieur, cible Android 15 (API 35). Un WebView Android System WebView à jour est requis. Extraction de texte des PDF à partir d’Android 15. Aucun OCR local.
- Un seul écran natif. Ressources WebView embarquées avec origine HTTPS interne, script local et politique CSP. Les liens externes s’ouvrent dans un navigateur. Aucun serveur permanent. Un petit récepteur local sur le port 18787 est ouvert uniquement pour le retour de la connexion ChatGPT.
- Le stockage de l’espace, des pièces et des accès utilise des fichiers privés AES-GCM et une clé Android Keystore. Sauvegarde système désactivée. Le code JavaScript embarqué manipule les secrets en mémoire. Un appareil ou un composant WebView compromis pourrait les exposer. Garder l’appareil à jour et verrouillé. Éviter les documents non fiables et vérifier les passages sélectionnés. Cette version ne constitue pas un produit durci ou un gestionnaire de secrets audité.
- Les sauvegardes portables excluent l’état des comptes. Le JSON simple est lisible en clair. Le format protégé utilise le chiffrement authentifié AES-GCM 256 bits et une clé dérivée de la phrase choisie avec PBKDF2-HMAC-SHA256, 600 000 itérations, sel et nonce aléatoires. Conserver la phrase séparément.
- Les requêtes partent du téléphone vers les fournisseurs sélectionnés. Les appels au catalogue et à l’authentification peuvent précéder le premier message. Les contenus sont assemblés localement. Un chat peut inclure pièces anciennes, échanges du fil, points d’audit et extraits d’autres fils. En mode Tous, les fils de dossiers différents peuvent être proposés. Les fiches affectées à un dossier sont réservées à son arborescence. Pour cloisonner, choisir Ce dossier ou isoler les fils concernés. Un extrait repris dans une réponse peut réapparaître dans cette réponse. La suppression d’une fiche ne supprime pas les copies déjà transmises. La recherche Web et la dictée Android peuvent mobiliser des services tiers.
- GPT passe par le protocole public Sign in with ChatGPT, OAuth avec PKCE et validation du jeton d’identité. Les droits et quotas disponibles dépendent du compte. Claude, Gemini, Grok, Kimi, Mistral, DeepSeek et OpenRouter passent par clé API. Le serveur libre doit fournir /models et /chat/completions sous une base HTTPS. Les autres fournisseurs ont des formats distincts. Aucune garantie qu’un modèle affiché soit accessible en génération ou accepte tous les outils.
- Notion demande un secret d’intégration interne en lecture et des pages partagées avec cette intégration. L’application interroge la recherche et la représentation Markdown des pages. L’agenda Android nécessite une permission de lecture à la demande. Les fichiers Drive passent par le sélecteur Android. Pas de synchronisation Gmail ou Drive, ni d’envoi de courriels.
- Le routage par nom est une règle de début de message. Il ne consulte pas une IA tierce pour décider. OpenRouter n’intervient que sur demande. Les tarifs Claude affichés sont des estimations pour certaines familles. Le tableau de bord du fournisseur prévaut.

## Import et mémoire

La recherche combine mots du texte, vecteurs calculés sur l’appareil, emplacement dans le dossier et priorité des fiches épinglées. Au plus six passages sont proposés, d’environ 840 caractères chacun. Depuis la 5.1, la recherche traite tous les passages textuels autorisés par les réglages, y compris au-delà de 1 100. Un bonus lexical tient compte de l’ordre des mots. Les coûts en temps et en mémoire peuvent augmenter sur de grands corpus. Le modèle vectoriel multilingue est le même que dans la V5. Le cache local vit seulement pendant la session, les mises à jour le reconstruisent à la demande à partir des textes. Les vecteurs sont calculés à la demande et mis en cache en mémoire. Ils peuvent être reconstruits à partir des textes. Les conversations restent entières localement dans les limites du prototype. La recherche ne garantit pas de retrouver chaque fait et ne tranche pas entre versions contradictoires.

Les exports de conversations reprennent le texte exploitable de la branche courante de ChatGPT et les messages textuels reconnus de Claude. Les fiches de mémoire reprennent du texte, des fichiers Markdown, des entrées JSON compatibles et certaines activités Gemini. Les dates, ramifications, fichiers et outils des services d’origine ne sont pas reconstitués intégralement. Conserver les originaux. Les importations n’effacent aucune conversation distante.

Limites utiles pour le test sur téléphone

- Import simple de 50 Mo par fichier et 25 Mo extraits pour les archives. Maximum 5 000 éléments proposés. Filtrer au-delà de 80 éléments visibles.
- Importer par client analyse progressivement un fichier jusqu’à 2 Go, sous réserve de mémoire et de disponibilité du fichier. Il attend des tableaux JSON, leurs ZIP reconnus ou un MBOX extrait. Filtre sur les textes, pas sur les images. Il s’arrête vers 8 millions de caractères retenus ou 300 résultats. Les objets JSON de plus de 14 millions de caractères et les gros mails peuvent être ignorés. Les formats MIME complexes restent partiels.
- L’import limite l’espace JSON à 11 millions de caractères sérialisés au total. L’enregistrement courant est plafonné à 16 millions. Les réponses et métadonnées prennent également de la place. Choisir quelques dossiers avant de tenter de reprendre tout l’historique.
- Import texte PDF jusqu’à 13 Mo et environ 200 pages. Joindre l’original à la demande pour un audit de mise en page. Les pièces binaires du contexte d’un appel doivent rester sous 21 Mo et respecter les limites propres au modèle. Une requête longue ou un passage en arrière-plan peut être interrompu. Contrôler la consommation avant de relancer.
- Images et PDF existants ne sont pas indexés automatiquement. Réimporter leur texte depuis Sources et imports pour le rendre consultable dans d’autres fils.

## GitHub Actions

À chaque envoi sur `main`, la publication vérifie la signature de la série 6, l’identifiant Android, le numéro de version et l’intégrité du fichier. Elle publie `Home.apk` et son empreinte SHA-256. Un téléchargement anonyme vérifie ensuite le contenu du lien permanent. Cette version est publique et librement téléchargeable à des fins de test. Le dépôt ne contient aucune clé de signature.

Pour reconstituer l’APK signé et extraire le modèle depuis un nouveau clone, exécuter `bash quality/prepare.sh` avant la compilation Gradle ou les essais locaux. Le script contrôle les empreintes des deux fichiers. GitHub Actions et le script de construction autonome gèrent cette étape.

En l’absence des deux secrets, la publication utilise le paquet déjà signé. Pour une version préparée hors de GitHub, remplacer les fragments de `downloads/transport` par ceux du nouveau paquet en utilisant `split -b 10000000 -d Home.apk downloads/transport/Home.part` depuis la racine, sans laisser de fragment résiduel. Actualiser `downloads/Home.apk.sha256` avec `sha256sum Home.apk` et, si nécessaire, `quality/words.sha256` depuis le dossier assets. Envoyer toutes les modifications dans le même commit. Le numéro de version doit augmenter. Un changement de code seul ne produit alors aucun nouvel APK.

Pour compiler et signer automatiquement les futures révisions directement sur GitHub Actions, renseigner dans le dépôt les deux secrets suivants.

- `HOME_KEYSTORE_B64` contient le PKCS12 existant, converti en base64, alias `home-test`.
- `HOME_SIGNING_PASSWORD` contient son mot de passe.

La clé et son mot de passe sont exclus de ce projet. Ne jamais les mettre dans un commit ou les communiquer en conversation. Protéger la branche et les fichiers du workflow. Toute modification d’un script de compilation par une personne autorisée à écrire sur main pourrait exposer la clé. Un dépôt public de test ne convient pas à la clé de production.

La compilation utilise Java 17 et Gradle 8.11.1. Le workflow annule les passages dépassés, vérifie les sources et les horaires puis lance `assembleRelease`. Il vérifie l’identifiant, le code, la signature, l’alignement et le ZIP avant publication. Le fichier porte toujours le nom `Home.apk`. Après une première publication réussie, son chemin permanent dans le dépôt est `releases/latest/download/Home.apk`.

Le code des futures versions GitHub est 60200 + GITHUB_RUN_NUMBER. Ne pas réinitialiser cette séquence. Après le premier passage GitHub, toute fabrication en dehors de GitHub doit dépasser le dernier code publié. Un nouvel essai du même passage conserve le même numéro. En cas de publication échouée, utiliser un nouveau passage sur la dernière révision de main.

## Construction indépendante

Environnement Linux, JDK 21, Android SDK Platform 35, Build Tools 35 et zip. Le modèle et toutes les ressources sont déjà dans assets. Aucun besoin de Node pour lancer ou compiler l’application. Utiliser un keystore Android personnel préparé hors du projet et garder la même signature pour les mises à jour.

```bash
export ANDROID_HOME="$HOME/Android/Sdk"
export BUILD_TOOLS="$ANDROID_HOME/build-tools/35.0.0"
export ANDROID_JAR="$ANDROID_HOME/platforms/android-35/android.jar"
export KEYSTORE="$HOME/.android/home-personnel.jks"
read -rs -p "Mot de passe du keystore " STOREPASS
export STOREPASS
bash build.sh
unset STOREPASS
```

Le résultat se trouve dans out/Home_6.2.apk. La clé de signature de l’APK d’essai n’est pas incluse. Une recompilation avec une autre signature exigera une réinstallation et la restauration des données, ou un autre identifiant d’application.

## Vérification indépendante

Le test quality/test.cjs utilise Playwright et Chromium dans un environnement isolé. Exécuter depuis la racine après installation locale de Playwright et de son navigateur. Il utilise des comptes fictifs, des requêtes simulées et un magasin temporaire. Il écrit ses images de contrôle dans quality. Il couvre la rotation, le consentement, un échange OAuth simulé signé, le flux de réponse GPT, les deux ordres temporels demande/réponse, les outils Claude, la mémoire, les sauvegardes, les imports et les scopes. Vérifier séparément l’installation, la reprise après interruption, les droits du compte et les frais sur l’appareil cible.

Exécuter aussi `node quality/test5.cjs` depuis la racine du dossier, avec le même environnement. Ce contrôle compare les contenus réellement assemblés côté client pour les appels à l’aveugle, vérifie le retour au fil commun, la recherche cloisonnée, la reprise des fiches, le ZIP, la copie et le rendu sur cinq largeurs d’écran. Le fichier quality/lecture.md sert d’exemple typographique et n’est pas un rapport d’état des fournisseurs.

Lancer aussi « node quality/check-memory.cjs » depuis la racine pour tester sur des données synthétiques les 1 201 fils, les cinq placements, l’ordre des mots, les cloisonnements et le nombre de passages retenus. Ce test ne mesure pas la qualité globale de la mémoire.

Exécuter aussi `node quality/test6.cjs` ainsi que `node quality/test61.cjs` et `node quality/test62.cjs` pour la veille et le choix des IA avec services simulés. Ces contrôles ne valident pas la réception d’une notification sur appareil physique, le planificateur Android ou la connexion à des comptes réels.

## Composants externes

- [Marked](https://github.com/markedjs/marked) 17.0.5 sous licence MIT, copie embarquée dans assets. Le rendu HTML est construit à partir des jetons de syntaxe par reading.js.

- [minishlab/potion-multilingual-128M](https://huggingface.co/minishlab/potion-multilingual-128M). Adaptation avec lexique réduit priorisant les langues en alphabet latin, projection SVD en 128 dimensions et quantification int8 par ligne. Le script de préparation quality/compact_model.py documente la transformation pour la version d’origine utilisée. Les fichiers compactés sont inclus. Ne pas relancer ce script avec des poids ou une disposition de fichier différents.
- [Icônes de LobeHub](https://github.com/lobehub/lobe-icons) et [fflate](https://github.com/101arrowz/fflate). Mentions de licence dans assets/licences.txt. Les marques appartiennent à leurs titulaires.
- [DM Sans](https://github.com/googlefonts/dm-fonts). Licence SIL OFL dans assets/index.html.
- [Connexion ChatGPT](https://developers.openai.com/siwc/token-sharing-open-source), [API Claude](https://platform.claude.com/docs/en/home) et [OpenRouter](https://openrouter.ai/docs). Revoir les modalités avant toute distribution commerciale.
