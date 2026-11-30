# Activité 2 — Conception et plan de réalisation

Objectif : fusionner les activités texte et image, préparer un quiz indépendant de 20 questions et une fiche Draw corrigée avant le quiz.

Choix retenus à partir de la demande : fichiers HTML/JS locaux sans dépendance réseau ; base 1920 × 1080 ajustée à la fenêtre ; quinze groupes ; trois étapes texte conservées ; exploration RVB ; robot de 15 × 10 pixels, dix pixels par groupe, cinq paquets de deux pixels (six octets utiles). Le codage est du RVB brut sur 24 bits, et non du PNG compressé. Un message de 30 caractères assure deux caractères pour chacun des quinze groupes.

Quiz : sélection fixe de vingt questions, quatre choix mélangés et mémorisés ; 1 / 0,5 / 0,25 / 0 point ; les choix erronés sont désactivés ; l'état est enregistré à chaque validation ; identification classe/groupe/nom ; aides ASCII, bits, RVB et unités ; calculatrice pour les calculs. La note est consultable et exportable, sans prétendre sécuriser un examen avec du JavaScript local.

Réception : une page professeur montre le texte, les paquets image, la reconstitution et les résultats. Les données absentes restent absentes. En mode local, partage sous la même origine ; export/import JSON pour les postes séparés et les fichiers ouverts directement. L'import est validé et n'efface pas les autres données. Le script Google Apps Script fourni permettra ultérieurement un enregistrement centralisé ; son déploiement réel reste à vérifier avec l'enseignant.

Documents : fiche élève et corrigé, ODG et PDF, A4 portrait, Arial 12 (entête 13), marges 1,2 cm, interligne 1,1 ; objets et textes éditables. Fiche de trois pages pour conserver des espaces d'écriture utiles.

## Réalisation
- [ ] Données communes, codage RGB, découpage, barème et tests des cas limites.
- [ ] Interface élève à cinq étapes, sauvegarde/reprise, copie des codes.
- [ ] Quiz séparé, aides consultables et résultats.
- [ ] Réception professeur, import/export et préparation Apps Script.
- [ ] Fiche élève et corrigé Draw/PDF ; cohérence avec les vingt questions.
- [ ] Tests fonctionnels, contrôle visuel et livraison de l'ensemble.

## Vérifications prioritaires
Groupes 1 et 15 ; trois mauvaises réponses puis rechargement ; absence de double comptage après renvoi ; paquet altéré ou classe différente à l'import ; les paquets manquants ne doivent jamais révéler l'image ; saturation et erreur du stockage affichées ; reprise locale et sauvegarde distante distinguées.
