# Vingt questions retenues

Les formulations sont conservées sauf les dimensions de la nouvelle image (question 13) et les hypothèses de capacité des paquets (questions 14 et 15), rendues explicites plutôt que présentées comme des moyennes universelles.

## 1. À quoi sert la table ASCII ?

- Origine : Texte 1.
- Fiche : A4a.
- Réponse : À associer un caractère à un code.
- Explication : ASCII fournit une convention commune pour coder et décoder les caractères.
- Calculatrice : non.

## 2. Combien de bits contient un octet ?

- Origine : Texte 2.
- Fiche : A3.
- Réponse : 8 bits.
- Explication : Un octet contient toujours 8 bits.
- Calculatrice : non.

## 3. Qu’est-ce qu’une adresse IP ?

- Origine : Texte 4.
- Fiche : A2 / correction : IP source et destinataire.
- Réponse : Un identifiant d’appareil sur le réseau.
- Explication : L’adresse IP permet d’identifier l’émetteur ou le destinataire.
- Calculatrice : non.

## 4. Quel champ indique l’appareil qui doit recevoir le paquet ?

- Origine : Texte 5.
- Fiche : A2 et A4b.
- Réponse : IP destinataire.
- Explication : La destination indique où le paquet doit arriver.
- Calculatrice : non.

## 5. Que risque-t-il de se passer si l’adresse destinataire est fausse ?

- Origine : Texte 6.
- Fiche : A4b.
- Réponse : Le paquet peut aller au mauvais appareil.
- Explication : Une mauvaise destination empêche l’acheminement vers le bon appareil.
- Calculatrice : non.

## 6. Pourquoi ajoute-t-on un numéro de fragment ?

- Origine : Texte 7.
- Fiche : A4c.
- Réponse : Pour retrouver l’ordre des parties.
- Explication : Les fragments peuvent être reçus dans un ordre différent de l’ordre du message.
- Calculatrice : non.

## 7. Que contient la partie « contenu » du paquet ?

- Origine : Texte 9.
- Fiche : A4c.
- Réponse : Les données utiles à transporter.
- Explication : Ici, le contenu transporte les deux octets du texte.
- Calculatrice : non.

## 8. Quel format convient au court texte envoyé ?

- Origine : Texte 10.
- Fiche : A2.
- Réponse : TXT.
- Explication : TXT correspond à un fichier de texte brut.
- Calculatrice : non.

## 9. Coder les caractères avec ASCII correspond surtout à quelle fonction ?

- Origine : Texte 11.
- Fiche : A4a.
- Réponse : TRAITER.
- Explication : Le programme transforme les caractères en codes : il traite l’information.
- Calculatrice : non.

## 10. Pourquoi une image nécessite-t-elle souvent plusieurs paquets ?

- Origine : Image 3.
- Fiche : C9.
- Réponse : Elle contient généralement beaucoup de données.
- Explication : Quand toutes les données ne tiennent pas dans un paquet, elles sont réparties entre plusieurs paquets.
- Calculatrice : non.

## 11. Quelles sont les trois composantes d’un pixel RVB ?

- Origine : Image 5.
- Fiche : B7.
- Réponse : Rouge, Vert, Bleu.
- Explication : RVB signifie Rouge, Vert, Bleu.
- Calculatrice : non.

## 12. Avec 8 bits pour chaque composante RVB, combien faut-il de bits par pixel coloré ?

- Origine : Image 6.
- Fiche : B7.
- Réponse : 24 bits.
- Explication : 8 + 8 + 8 = 24 bits, soit 3 octets par pixel.
- Calculatrice : non.

## 13. Quel calcul donne la taille brute, en octets, de notre image RVB de 15 × 10 pixels ?

- Origine : Image 7.
- Fiche : C10.
- Réponse : 3 × 15 × 10 = 450 octets.
- Explication : 150 pixels × 3 octets = 450 octets de couleurs, sans les en-têtes des paquets.
- Calculatrice : oui.

## 14. Dans cet exercice, un paquet transporte 1 400 octets de données utiles. Combien faut-il de paquets pour transporter 2 800 octets ?

- Origine : Image 8.
- Fiche : C11a.
- Réponse : 2 paquets.
- Explication : 2 800 ÷ 1 400 = 2 paquets.
- Calculatrice : oui.

## 15. Une image pèse 5 Mo, soit 5 000 000 d’octets. Si chaque paquet transporte au maximum 1 400 octets de données utiles, combien de paquets faut-il envoyer ?

- Origine : Image 9.
- Fiche : C11b.
- Réponse : 3 572 paquets.
- Explication : 5 000 000 ÷ 1 400 ≈ 3 571,4 : il faut arrondir au paquet supérieur, soit environ 3 572 paquets.
- Calculatrice : oui.

## 16. Quelles valeurs RVB donnent du jaune ?

- Origine : Image 11.
- Fiche : B5.
- Réponse : 255, 255, 0.
- Explication : Le jaune mélange le rouge et le vert au maximum, sans bleu.
- Calculatrice : non.

## 17. Quelle couleur obtient-on avec R = 0, V = 255 et B = 255 ?

- Origine : Image 12.
- Fiche : B5.
- Réponse : Cyan.
- Explication : Vert et bleu au maximum donnent du cyan.
- Calculatrice : non.

## 18. Quel code RVB correspond au noir ?

- Origine : Image 13.
- Fiche : B5.
- Réponse : 0, 0, 0.
- Explication : Sans rouge, sans vert et sans bleu, le pixel est noir.
- Calculatrice : non.

## 19. Quel code RVB correspond au blanc ?

- Origine : Image 14.
- Fiche : B5.
- Réponse : 255, 255, 255.
- Explication : Le rouge, le vert et le bleu au maximum donnent du blanc.
- Calculatrice : non.

## 20. Pour obtenir une image plus détaillée, on augmente souvent le nombre de pixels. Sans changer le codage ni la compression, quelle est la conséquence ?

- Origine : Image 17.
- Fiche : C12.
- Réponse : Le fichier contient généralement plus d’octets.
- Explication : Davantage de pixels signifie davantage de valeurs à enregistrer : le fichier contient donc généralement plus d’octets.
- Calculatrice : non.

