# Passage à Google Sheets — à faire après les essais locaux

Les pages restent en mode navigateur tant que `BACKEND_URL` est vide. Aucun compte ni tableur n’a été créé ou modifié automatiquement.

1. Créer un tableur dédié, puis ouvrir **Extensions > Apps Script** depuis ce tableur.
2. Remplacer le contenu de `Code.gs` par celui du fichier fourni. Ajouter un deuxième fichier de script nommé `Modele` et y copier `Modele.gs`. Enregistrer les deux fichiers.
3. Sélectionner **installer** (sans underscore final) dans la liste des fonctions et l’exécuter. Autoriser l’accès au tableur si nécessaire. L’onglet **Activite2** apparaît. Relancer installer ne supprime pas les données existantes.
4. Relever dans le journal d’exécution la **clé professeur**, à conserver pour soi. Elle sera saisie sur la page professeur ; elle ne doit pas être mise dans les fichiers élèves.
5. **Déployer > Nouveau déploiement > Application Web**. Exécuter en tant que propriétaire. Pour une utilisation par les élèves sans connexion Google, choisir l’accès « Tout le monde » si ce choix est autorisé par le compte. Si l’administrateur du compte bloque cet accès, le déploiement devra être adapté avec lui.
6. Copier l’URL du déploiement se terminant par `/exec` dans `BACKEND_URL`, dans `collectif-config.js`. Conserver `SESSION:'session1'` pour une même campagne de travail ; choisir une autre valeur (lettres, chiffres, tirets) pour recommencer sans supprimer les anciennes données.
7. Déposer les fichiers web dans le même dossier sur votre hébergement habituel (par exemple GitHub Pages). La page professeur doit utiliser la même configuration que les pages élèves.
8. Ouvrir la page professeur, choisir la classe, puis cliquer sur **Clé professeur** et saisir la clé.

## Vérification réelle indispensable avant une séance

- Depuis deux ordinateurs différents, envoyer les fragments de deux groupes : vérifier les deux lignes et la reconstitution côté professeur.
- Renvoyer le même paquet : le nombre de lignes ne doit pas augmenter.
- Répondre faux à une question, recharger puis reprendre : l’essai reste consommé. Reprendre avec la même classe, le même groupe et exactement le même nom depuis l’autre ordinateur.
- Terminer un quiz : vérifier la note dans le tableur et dans l’export CSV.
- Couper la connexion après le démarrage : un message doit signaler la copie locale conservée. Revenir en ligne et cliquer sur **Synchroniser**. Ne pas effacer le stockage avant cette synchronisation.
- Les tests automatisés fournis vérifient la logique du serveur avec des services simulés. Ils ne remplacent pas ces essais sur votre déploiement réel : autorisations Google, restrictions du réseau du collège et quotas ne sont pas vérifiables hors de votre compte.

## Notes de fonctionnement

La clé professeur protège la consultation de la liste complète. L’identité élève (classe/groupe/nom) sert à retrouver une progression ; ce n’est pas une authentification forte. Le barème et les données sont vérifiés à l’enregistrement, mais ce dispositif pédagogique ne constitue pas une plateforme d’examen sécurisée. Pour une note individuelle, chaque élève doit utiliser sa propre identité.

La page professeur interroge le serveur au maximum toutes les 15 secondes quand elle est visible. Les envois sont enregistrés sous un identifiant stable ; les doublons ne créent pas de nouvelles lignes. Le verrou Apps Script évite les écritures concurrentes incohérentes. Le score ne peut pas revenir à un état antérieur qui effacerait des essais.

Les fichiers exportés en mode navigateur restent des sauvegardes locales. Leur import sur la page professeur ne les téléverse pas automatiquement vers Google Sheets. Pour une vraie séance connectée, faire démarrer les élèves avec la configuration distante après sa validation.

Documentation officielle consultée :
- https://developers.google.com/apps-script/guides/web
- https://developers.google.com/apps-script/manifest/web-app-api-executable
