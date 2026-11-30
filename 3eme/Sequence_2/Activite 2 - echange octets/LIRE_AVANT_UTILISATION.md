# Activité 2 — Des octets en réseau

## Ouvrir les fichiers

Décompresser toute l’archive. Garder les fichiers HTML, JavaScript et CSS ensemble.

- **activite_02.html** : activité élève, cinq étapes.
- **quiz_activite_02.html** : quiz indépendant de vingt questions, après correction de la fiche.
- **professeur_activite_02.html** : réception du texte, de l’image et des résultats.
- **documents/** : fiche élève et corrigé en ODG et PDF (3 pages A4), image du robot et répartition des pixels.
- **google-sheets/** : scripts et guide à utiliser plus tard, après validation locale.

Un double-clic ouvre chaque page dans le navigateur. Pour garantir le partage automatique des données entre les trois pages sur un même ordinateur, les ouvrir via une même adresse HTTP (votre hébergement habituel ou un serveur local). Avec VS Code, l’extension Live Server peut servir ce dossier. Si Python est déjà installé sous Windows, ouvrir un terminal dans le dossier et exécuter `py -m http.server 8000`, puis ouvrir `http://localhost:8000`.

Les règles de stockage des fichiers ouverts en `file://` varient selon le navigateur. Les boutons **Exporter mes envois**, **Exporter mon résultat** et **Importer des envois / résultats** permettent de réunir les données même lorsque les pages ne partagent pas leur stockage. Chaque export contient la session, la classe et le groupe ; les données d’autres classes restent séparées. Les imports erronés sont refusés avant écriture.

## Déroulement proposé

1. Distribuer la fiche élève. Attribuer les groupes 1 à 15, comme dans les fichiers d’origine.
2. Faire les trois étapes texte et compléter la partie A. Le texte initial est conservé : 30 caractères, deux par groupe, quinze paquets.
3. Explorer le mélangeur RVB et compléter la partie B. Les élèves doivent tester au moins trois couleurs et coder eux-mêmes R=64, V=128, B=255.
4. Envoyer les pixels, compléter la partie C, observer la page professeur. Chaque groupe a dix pixels, répartis dans cinq paquets de deux pixels. Les codes sont copiables pour éviter les répétitions de saisie.
5. Corriger collectivement la fiche, puis ouvrir le quiz. Les liens ne constituent pas un verrou d’accès : donner la consigne de ne pas commencer avant la correction.
6. Exporter les notes en CSV depuis la page professeur. Pour une note individuelle, utiliser un nom individuel ; un nom de binôme produit un résultat commun.

L’image fait **15 × 10 = 150 pixels**. RVB sur 24 bits : **450 octets utiles**, **75 paquets de 6 octets**. La représentation envoyée est du **RVB brut**, pas un fichier PNG : l’image PNG fournie est uniquement une représentation de référence. Les en-têtes et les positions sont des métadonnées pédagogiques et ne sont pas comptés dans les 450 octets.

Les paquets sont placés à partir de leurs numéros et des positions annoncées ; leurs octets sont réellement décodés pour dessiner les couleurs. Les paquets manquants ne sont pas inventés. Si moins de quinze groupes participent, répartir les numéros restants pour compléter l’image ; l’activité conserve la structure initiale à quinze groupes.

## Sauvegarde et reprise

Les réponses sont enregistrées au fil de la validation. Reprendre avec la même classe, le même groupe et le même nom. Le quiz conserve l’ordre mélangé des choix, les essais et la note ; un rafraîchissement ne redonne pas de points. Trois erreurs donnent zéro et affichent l’explication. Les aides ne consomment pas d’essai.

En mode navigateur, aucune donnée ne circule spontanément entre plusieurs ordinateurs. Exporter régulièrement les données si elles doivent être conservées. Changer de navigateur, effacer ses données, utiliser une fenêtre privée ou déplacer l’origine du site peut rendre une sauvegarde locale inaccessible.

Pour une nouvelle campagne d’essais sans supprimer l’ancienne, changer `SESSION` dans `collectif-config.js` (par exemple `test2`). Les exports doivent correspondre à la même session pour être importés.

## Quiz : sélection et cohérence pédagogique

Le fichier `docs/questions-et-fiche.md` donne les vingt questions, la réponse attendue, l’origine dans les quiz précédents et la partie correspondante de la fiche. Aucun exercice de codage d’une image monochrome n’est conservé. Le noir et le blanc restent naturellement présents parmi les couleurs obtenues par mélange RVB.

Les aides comprennent RVB libre, ASCII, poids des bits, unités et nombre de paquets. La calculatrice apparaît aux questions 13, 14 et 15. Barème : 1 point au premier essai, 0,5 au deuxième, 0,25 au troisième ; maximum 20 points.

## Vérifications réalisées et limite du mode connecté

Les tests se lancent avec `node --test tests/*.test.cjs`. Ils vérifient le codage, la couverture des pixels, le barème, la reprise des essais, les doublons, la séparation des classes et le rejet des imports invalides. Le serveur Apps Script est contrôlé avec des services simulés.

Les documents ont été ouverts et convertis avec LibreOffice Draw ; les PDF ont été contrôlés visuellement. Les écrans et un parcours élève ont été vérifiés dans Chrome.

La connexion à votre vrai Google Sheets n’a pas été déployée : le dossier fourni prépare cette étape et contient une procédure de vérification sur deux postes. Ne basculer la classe qu’après ces essais.

Si deux ordinateurs modifient simultanément le même quiz et créent deux suites d’essais incompatibles, l’état déjà accepté par Google Sheets devient la référence lors de la reprise. La copie locale divergente est conservée techniquement comme sauvegarde de conflit, sans pouvoir effacer les essais enregistrés sur le serveur.
