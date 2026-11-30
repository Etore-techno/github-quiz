/* Activité 2 : texte ASCII et fusée RVB 6 × 8. Coller tout ce fichier dans Code.gs. */
var A2_CLASSES = ['3e1', '3e2', '3e3', '3e4', '3e5'];
var A2_HEADERS = ['Réception serveur', 'Session', 'Groupe', 'Type', 'Fragment', 'Total', 'IP source', 'IP destinataire', 'Format', 'Octets', 'Pixels', 'Identifiant', 'Données JSON'];
var A2_MESSAGE = 'UN OCTET VOYAGE DANS LE RESEAU';
var A2_IPS = [18,27,36,45,57,68,79,91,104,117,133,149,166,184,207];
var A2_PALETTE = {'.':[[15,29,48],[21,37,58],[28,46,68]],R:[[215,35,55],[245,65,70],[180,20,45]],W:[[255,250,225],[225,235,250],[250,220,185]],C:[[40,175,235],[90,215,255],[25,140,210]],Y:[[255,205,40],[255,230,85],[235,175,15]],O:[[255,135,30],[255,175,65],[230,95,15]]};
var A2_DRAWING = ['..WW..','.WRRW.','.WCCW.','.WCCW.','.WWWW.','RRWWRR','R.YY.R','..OO..'];

/* Fonction visible dans la liste de l'éditeur : pas de soulignement final. */
function installer() {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  if (!book) throw new Error('Ouvrir Apps Script depuis le tableur : Extensions > Apps Script.');
  A2_CLASSES.forEach(function(name) {
    var sheet = book.getSheetByName(name) || book.insertSheet(name);
    if (sheet.getLastRow() === 0) sheet.getRange(1,1,1,A2_HEADERS.length).setValues([A2_HEADERS]);
    else if (JSON.stringify(sheet.getRange(1,1,1,A2_HEADERS.length).getValues()[0]) !== JSON.stringify(A2_HEADERS)) {
      throw new Error('L’onglet '+name+' contient une autre structure. Utiliser un nouveau tableur vide.');
    }
    sheet.setFrozenRows(1);
    sheet.getRange(1,1,1,A2_HEADERS.length).setBackground('#173247').setFontColor('#ffffff').setFontWeight('bold');
    sheet.setColumnWidths(1,A2_HEADERS.length,140);
    sheet.setColumnWidth(1,210);
    sheet.setColumnWidth(10,390);
    sheet.getRange(1,1,sheet.getMaxRows(),A2_HEADERS.length).setVerticalAlignment('middle');
    sheet.getRange(1,10,sheet.getMaxRows(),1).setNumberFormat('@').setWrap(true);
    sheet.hideColumns(12,2);
  });
  PropertiesService.getScriptProperties().setProperty('A2_SPREADSHEET_ID',book.getId());
  console.log('Installation terminée : '+book.getUrl()+'. Les cinq onglets sont prêts.');
}

function a2Book_() {
  var id = PropertiesService.getScriptProperties().getProperty('A2_SPREADSHEET_ID');
  if (!id) throw new Error('Exécuter d’abord la fonction installer dans Apps Script.');
  return SpreadsheetApp.openById(id);
}
function a2Byte_(n) { return n.toString(2).padStart(8,'0'); }
function a2Packet_(kind,group) {
  var p={number:group,total:kind==='text'?15:16,source:'192.168.1.'+A2_IPS[group-1],destination:'192.168.1.240',format:kind==='text'?'TXT':'BMP'};
  if (kind==='text') p.bytes=A2_MESSAGE.slice((group-1)*2,group*2).split('').map(function(c){return a2Byte_(c.charCodeAt(0));});
  else {
    var drawing=A2_DRAWING.join('');
    p.pixels=[(group-1)*3,(group-1)*3+1,(group-1)*3+2];
    p.bytes=[];
    p.pixels.forEach(function(index){A2_PALETTE[drawing[index]][index%3].forEach(function(v){p.bytes.push(a2Byte_(v));});});
  }
  return p;
}
function a2Session_(session) {
  if (!/^[A-Za-z0-9_-]{1,60}$/.test(session||'')) throw new Error('Session invalide.');
  return session;
}
function a2Rows_(sheet) {
  return sheet.getLastRow()<2?[]:sheet.getRange(2,1,sheet.getLastRow()-1,A2_HEADERS.length).getValues();
}
function a2Record_(raw,session) {
  if (!raw || raw.length>10000) throw new Error('Paquet absent ou trop volumineux.');
  var r=JSON.parse(raw);
  if (r.version!==1 || r.session!==session || A2_CLASSES.indexOf(r.classe)<0 || !Number.isInteger(r.group) || r.group<1 || r.group>15 || ['text','image'].indexOf(r.kind)<0) throw new Error('Classe, groupe ou type de paquet invalide.');
  var expected=a2Packet_(r.kind,r.group);
  if (!r.payload || !Object.keys(expected).every(function(k){return JSON.stringify(expected[k])===JSON.stringify(r.payload[k]);})) throw new Error('Le paquet ne correspond pas au fragment attendu.');
  return {version:1,session:session,classe:r.classe,group:r.group,kind:r.kind,payload:expected};
}
function a2Handle_(p) {
  if (!p.action || p.action==='ping') { var book=a2Book_(); return {ok:true,activity:'activite2-fusee-v4',classes:A2_CLASSES,spreadsheet:book.getName()}; }
  var session=a2Session_(p.session),book=a2Book_();
  if (p.action==='submit') {
    var r=a2Record_(p.record,session),sheet=book.getSheetByName(r.classe);
    var id=[session,r.classe,r.group,r.kind==='image'?'image-fusee-v4':r.kind,r.payload.number].map(encodeURIComponent).join('|');
    var lock=LockService.getScriptLock();
    if (!lock.tryLock(25000)) throw new Error('Serveur occupé. Réessayer l’envoi ou cliquer sur Synchroniser.');
    try {
      var existing=a2Rows_(sheet).find(function(row){return row[11]===id;});
      if (existing) return {ok:true,duplicate:true,received:existing[0]};
      r.updated=new Date().toISOString();
      var q=r.payload;
      sheet.getRange(sheet.getLastRow()+1,1,1,A2_HEADERS.length).setValues([[r.updated,session,r.group,r.kind==='text'?'Texte':'Image',q.number,q.total,q.source,q.destination,q.format,q.bytes.join(' '),q.pixels?q.pixels.map(function(i){return i+1;}).join(', '):'',id,JSON.stringify(r)]]);
      SpreadsheetApp.flush();
      return {ok:true,duplicate:false,received:r.updated};
    } finally { lock.releaseLock(); }
  }
  if (p.action==='list' || p.action==='get') {
    if (A2_CLASSES.indexOf(p.classe)<0) throw new Error('Classe invalide.');
    if (p.action==='get' && (!/^(?:[1-9]|1[0-5])$/.test(p.group||''))) throw new Error('Groupe invalide.');
    var records=a2Rows_(book.getSheetByName(p.classe)).filter(function(row){return row[1]===session;}).map(function(row){return JSON.parse(row[12]);});
    if (p.action==='get') records=records.filter(function(r){return r.group===Number(p.group);});
    records.sort(function(a,b){return a.updated.localeCompare(b.updated);});
    return {ok:true,records:records};
  }
  throw new Error('Action inconnue.');
}
function doGet(e) {
  var p=e&&e.parameter?e.parameter:{},callback=p.callback;
  if (callback && !/^a2cb_\d+_\d+$/.test(callback)) return ContentService.createTextOutput(JSON.stringify({ok:false,error:'Callback invalide.'})).setMimeType(ContentService.MimeType.JSON);
  var data;
  try { data=a2Handle_(p); } catch(err) { data={ok:false,error:err.message}; }
  var text=JSON.stringify(data).replace(/</g,'\\u003c');
  return ContentService.createTextOutput(callback?callback+'('+text+');':text).setMimeType(callback?ContentService.MimeType.JAVASCRIPT:ContentService.MimeType.JSON);
}
