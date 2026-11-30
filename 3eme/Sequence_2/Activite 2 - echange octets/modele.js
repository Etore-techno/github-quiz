(function(root,factory){const m=factory();if(typeof module==='object'&&module.exports)module.exports=m;else root.Modele=m;})(typeof globalThis!=='undefined'?globalThis:this,function(){'use strict';
const questions=[
  {
    "q": "À quoi sert la table ASCII ?",
    "c": [
      "À choisir une adresse IP",
      "À associer un caractère à un code",
      "À dessiner un pixel",
      "À mesurer la vitesse du réseau"
    ],
    "a": 1,
    "e": "ASCII fournit une convention commune pour coder et décoder les caractères.",
    "origin": "Texte 1"
  },
  {
    "q": "Combien de bits contient un octet ?",
    "c": [
      "2 bits",
      "4 bits",
      "8 bits",
      "15 bits"
    ],
    "a": 2,
    "e": "Un octet contient toujours 8 bits.",
    "origin": "Texte 2"
  },
  {
    "q": "Qu’est-ce qu’une adresse IP ?",
    "c": [
      "Le nom d’un fichier",
      "Un identifiant d’appareil sur le réseau",
      "Le numéro d’un caractère ASCII",
      "La taille du paquet"
    ],
    "a": 1,
    "e": "L’adresse IP permet d’identifier l’émetteur ou le destinataire.",
    "origin": "Texte 4"
  },
  {
    "q": "Quel champ indique l’appareil qui doit recevoir le paquet ?",
    "c": [
      "IP source",
      "IP destinataire",
      "Format",
      "Contenu"
    ],
    "a": 1,
    "e": "La destination indique où le paquet doit arriver.",
    "origin": "Texte 5"
  },
  {
    "q": "Que risque-t-il de se passer si l’adresse destinataire est fausse ?",
    "c": [
      "Le texte devient une image",
      "Le paquet peut aller au mauvais appareil",
      "L’octet contient 9 bits",
      "Le fichier devient plus petit"
    ],
    "a": 1,
    "e": "Une mauvaise destination empêche l’acheminement vers le bon appareil.",
    "origin": "Texte 6"
  },
  {
    "q": "Pourquoi ajoute-t-on un numéro de fragment ?",
    "c": [
      "Pour choisir la couleur",
      "Pour retrouver l’ordre des parties",
      "Pour agrandir le texte",
      "Pour remplacer les octets"
    ],
    "a": 1,
    "e": "Les fragments peuvent être reçus dans un ordre différent de l’ordre du message.",
    "origin": "Texte 7"
  },
  {
    "q": "Que contient la partie « contenu » du paquet ?",
    "c": [
      "Les données utiles à transporter",
      "Seulement l’adresse IP",
      "Le nom du groupe uniquement",
      "La couleur de l’écran"
    ],
    "a": 0,
    "e": "Ici, le contenu transporte les deux octets du texte.",
    "origin": "Texte 9"
  },
  {
    "q": "Quel format convient au court texte envoyé ?",
    "c": [
      "TXT",
      "PNG",
      "JPEG",
      "MP3"
    ],
    "a": 0,
    "e": "TXT correspond à un fichier de texte brut.",
    "origin": "Texte 10"
  },
  {
    "q": "Coder les caractères avec ASCII correspond surtout à quelle fonction ?",
    "c": [
      "ACQUÉRIR",
      "TRAITER",
      "COMMUNIQUER",
      "ALIMENTER"
    ],
    "a": 1,
    "e": "Le programme transforme les caractères en codes : il traite l’information.",
    "origin": "Texte 11"
  },
  {
    "q": "Pourquoi une image nécessite-t-elle souvent plusieurs paquets ?",
    "c": [
      "Elle contient généralement beaucoup de données",
      "Chaque paquet change la couleur",
      "Une image n’utilise aucun octet",
      "Le professeur possède plusieurs écrans"
    ],
    "a": 0,
    "e": "Quand toutes les données ne tiennent pas dans un paquet, elles sont réparties entre plusieurs paquets.",
    "origin": "Image 3"
  },
  {
    "q": "Quelles sont les trois composantes d’un pixel RVB ?",
    "c": [
      "Rouge, Vert, Bleu",
      "Rouge, Violet, Blanc",
      "Réseau, Valeur, Bit",
      "Rangée, Volume, Bande"
    ],
    "a": 0,
    "e": "RVB signifie Rouge, Vert, Bleu.",
    "origin": "Image 5"
  },
  {
    "q": "Avec 8 bits pour chaque composante RVB, combien faut-il de bits par pixel coloré ?",
    "c": [
      "3 bits",
      "8 bits",
      "16 bits",
      "24 bits"
    ],
    "a": 3,
    "e": "8 + 8 + 8 = 24 bits, soit 3 octets par pixel.",
    "origin": "Image 6"
  },
  {
    "q": "Quel calcul donne la taille brute, en octets, de notre image RVB de 15 × 10 pixels ?",
    "c": [
      "15 × 10 = 150 octets",
      "3 × 15 × 10 = 450 octets",
      "8 × 15 × 10 = 1 200 octets",
      "24 × 15 × 10 = 3 600 octets"
    ],
    "a": 1,
    "e": "150 pixels × 3 octets = 450 octets de couleurs, sans les en-têtes des paquets.",
    "origin": "Image 7",
    "calc": true
  },
  {
    "q": "Dans cet exercice, un paquet transporte 1 400 octets de données utiles. Combien faut-il de paquets pour transporter 2 800 octets ?",
    "c": [
      "1 paquet",
      "2 paquets",
      "14 paquets",
      "1 400 paquets"
    ],
    "a": 1,
    "e": "2 800 ÷ 1 400 = 2 paquets.",
    "origin": "Image 8",
    "calc": true
  },
  {
    "q": "Une image pèse 5 Mo, soit 5 000 000 d’octets. Si chaque paquet transporte au maximum 1 400 octets de données utiles, combien de paquets faut-il envoyer ?",
    "c": [
      "36 paquets",
      "358 paquets",
      "3 572 paquets",
      "35 715 paquets"
    ],
    "a": 2,
    "e": "5 000 000 ÷ 1 400 ≈ 3 571,4 : il faut arrondir au paquet supérieur, soit environ 3 572 paquets.",
    "origin": "Image 9",
    "calc": true
  },
  {
    "q": "Quelles valeurs RVB donnent du jaune ?",
    "c": [
      "255, 255, 0",
      "255, 0, 255",
      "0, 255, 255",
      "0, 0, 0"
    ],
    "a": 0,
    "e": "Le jaune mélange le rouge et le vert au maximum, sans bleu.",
    "origin": "Image 11"
  },
  {
    "q": "Quelle couleur obtient-on avec R = 0, V = 255 et B = 255 ?",
    "c": [
      "Rouge",
      "Jaune",
      "Cyan",
      "Magenta"
    ],
    "a": 2,
    "e": "Vert et bleu au maximum donnent du cyan.",
    "origin": "Image 12"
  },
  {
    "q": "Quel code RVB correspond au noir ?",
    "c": [
      "0, 0, 0",
      "255, 255, 255",
      "255, 0, 0",
      "0, 255, 255"
    ],
    "a": 0,
    "e": "Sans rouge, sans vert et sans bleu, le pixel est noir.",
    "origin": "Image 13"
  },
  {
    "q": "Quel code RVB correspond au blanc ?",
    "c": [
      "255, 255, 255",
      "0, 0, 0",
      "255, 255, 0",
      "0, 0, 255"
    ],
    "a": 0,
    "e": "Le rouge, le vert et le bleu au maximum donnent du blanc.",
    "origin": "Image 14"
  },
  {
    "q": "Pour obtenir une image plus détaillée, on augmente souvent le nombre de pixels. Sans changer le codage ni la compression, quelle est la conséquence ?",
    "c": [
      "Le fichier contient généralement plus d’octets",
      "Le fichier contient généralement moins d’octets",
      "La quantité de données ne change jamais",
      "L’image n’a plus besoin d’être envoyée en paquets"
    ],
    "a": 0,
    "e": "Davantage de pixels signifie davantage de valeurs à enregistrer : le fichier contient donc généralement plus d’octets.",
    "origin": "Image 17"
  }
];
const message='UN OCTET VOYAGE DANS LE RESEAU';
const palette={'.':[[15,29,48],[21,37,58],[28,46,68]],R:[[215,35,55],[245,65,70],[180,20,45]],W:[[255,250,225],[225,235,250],[250,220,185]],C:[[40,175,235],[90,215,255],[25,140,210]],Y:[[255,205,40],[255,230,85],[235,175,15]],O:[[255,135,30],[255,175,65],[230,95,15]]};
const drawing=['..WW..','.WRRW.','.WCCW.','.WCCW.','.WWWW.','RRWWRR','R.YY.R','..OO..'];
const image=drawing.join('').split('').map((c,i)=>palette[c][i%3]);
const imageWidth=6,imageHeight=8,imageFragmentCount=image.length/3;
const ips=[18,27,36,45,57,68,79,91,104,117,133,149,166,184,207].map(n=>'192.168.1.'+n),teacherIP='192.168.1.240';
function byte(n){if(!Number.isInteger(n)||n<0||n>255)throw Error('Valeur attendue entre 0 et 255.');return n.toString(2).padStart(8,'0')}
function rgbBytes(rgb){if(!Array.isArray(rgb)||rgb.length!==3)throw Error('Trois composantes nécessaires.');return rgb.map(byte)}
function groupOK(g){if(!Number.isInteger(g)||g<1||g>15)throw Error('Groupe invalide.');}
function textPart(g){groupOK(g);return message.slice((g-1)*2,g*2)}
function imagePacket(number){if(!Number.isInteger(number)||number<1||number>imageFragmentCount)throw Error('Fragment image invalide.');let start=(number-1)*3,pixels=Array.from({length:3},(_,j)=>{let index=start+j;return {index,x:index%imageWidth+1,y:Math.floor(index/imageWidth)+1,rgb:image[index],bytes:rgbBytes(image[index])}});return {number,total:imageFragmentCount,source:number<=15?ips[number-1]:'192.168.1.'+(220+number),destination:teacherIP,format:'BMP',pixels:pixels.map(p=>p.index),bytes:pixels.flatMap(p=>p.bytes)}}
function pixelsFor(g){groupOK(g);return Array.from({length:3},(_,j)=>{let index=(g-1)*3+j;return {index,x:index%imageWidth+1,y:Math.floor(index/imageWidth)+1,rgb:image[index],bytes:rgbBytes(image[index])}})}
function imagePackets(g){groupOK(g);return [imagePacket(g)]}
function textPacket(g){return {number:g,total:15,source:ips[g-1],destination:teacherIP,format:'TXT',bytes:[...textPart(g)].map(c=>byte(c.charCodeAt(0)))}}
function answer(s,choice,correct){if(s.done||s.wrong.includes(choice)||!Number.isInteger(choice)||choice<0||choice>3)return s;const out={...s,wrong:[...s.wrong],selected:choice};if(choice===correct){out.done=true;out.points=[1,.5,.25][s.wrong.length];}else{out.wrong.push(choice);out.done=out.wrong.length>=3;out.points=0}return out;}
function validateRecord(r){try{if(!r||r.version!==1||typeof r.session!=='string'||r.session.length>60||!/^3e[1-5]$/.test(r.classe))return false;groupOK(r.group);if(r.kind==='text'||r.kind==='image'){const exp=r.kind==='text'?textPacket(r.group):imagePacket(r.group);return !!exp&&Object.keys(exp).every(k=>JSON.stringify(exp[k])===JSON.stringify(r.payload[k]));}if(r.kind==='quiz'){const p=r.payload;if(!p||typeof p.name!=='string'||!p.name.trim()||p.name.length>80||!Array.isArray(p.answers)||p.answers.length!==20||!Array.isArray(p.order)||p.order.length!==20)return false;return p.order.every(o=>Array.isArray(o)&&o.length===4&&new Set(o).size===4&&o.every(x=>Number.isInteger(x)&&x>=0&&x<4))&&p.answers.every((s,i)=>{if(!s||!Array.isArray(s.wrong)||new Set(s.wrong).size!==s.wrong.length||s.wrong.length>3||s.wrong.some(c=>!Number.isInteger(c)||c<0||c>3||c===questions[i].a))return false;if(typeof s.done!=='boolean')return false;if(s.done){let expected=s.wrong.length===3?0:[1,.5,.25][s.wrong.length];return s.points===expected&&(s.wrong.length===3||s.selected===questions[i].a)}return s.points===0&&s.wrong.length<3});}return false}catch(e){return false}}
function recordID(r){return [r.session,r.classe,r.group,r.kind==='image'?'image-fusee-v4':r.kind,r.kind==='quiz'?r.payload.name.trim().toLocaleLowerCase('fr'):r.payload.number].map(encodeURIComponent).join('|')}
function quizScore(p){return p.answers.reduce((sum,s)=>sum+s.points,0)}
function canAdvance(old,r){if(old.kind!=='quiz'||r.kind!=='quiz')return JSON.stringify(old.payload)===JSON.stringify(r.payload);if(JSON.stringify(old.payload.order)!==JSON.stringify(r.payload.order))return false;return old.payload.answers.every((a,i)=>{const b=r.payload.answers[i];if(a.done)return JSON.stringify(a)===JSON.stringify(b);return a.wrong.every((v,j)=>b.wrong[j]===v)})}
return {canAdvance,questions,message,image,palette,imageWidth,imageHeight,imageFragmentCount,ips,teacherIP,byte,rgbBytes,textPart,pixelsFor,imagePacket,imagePackets,textPacket,answer,validateRecord,recordID,quizScore};});
