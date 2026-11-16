/* Google Apps Script — Activité 1 : Formes et conversions d'énergie */

const CLASSES = ["5e1", "5e2", "5e3", "5e4", "5e5"];
const HEADERS = [
  "Nom",
  "Prénom",
  "Note finale /20",
  "Points en cours /20",
  "Question en cours",
  "État",
  "Identifiant activité",
  "Sauvegarde JSON",
  "Dernière sauvegarde"
];

function initialiserFeuilles() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  CLASSES.forEach((className) => {
    let sheet = spreadsheet.getSheetByName(className);
    if (!sheet) sheet = spreadsheet.insertSheet(className);
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#d9e2f3");
    sheet.autoResizeColumns(1, HEADERS.length);
    sheet.setColumnWidth(8, 260);
  });
}

function doGet(e) {
  try {
    const action = String(e.parameter.action || "");
    const payload = JSON.parse(e.parameter.payload || "{}");
    let result;
    if (action === "load") result = loadProgress(payload);
    else if (action === "save") result = saveProgress(payload);
    else result = { ok: false, error: "Action inconnue." };
    return sendJsonp(e, result);
  } catch (error) {
    return sendJsonp(e, { ok: false, error: String(error) });
  }
}

function sendJsonp(e, value) {
  const callback = String(e.parameter.callback || "");
  const json = JSON.stringify(value);
  if (/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput(`${callback}(${json});`)
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

function getClassSheet(className) {
  if (!CLASSES.includes(className)) throw new Error("Classe non autorisée.");
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(className);
  if (!sheet) throw new Error("Onglet introuvable : lancez d’abord initialiserFeuilles.");
  return sheet;
}

function progressSessionKey(progress) {
  const identity = progress.identity || {};
  const students = Array.isArray(identity.students) ? identity.students : [];
  if (!identity.className || students.length < 1 || students.length > 2) throw new Error("Identification invalide.");
  const clean = (value) => String(value || "").trim();
  students.forEach((student) => {
    if (!clean(student.lastName) || !clean(student.firstName)) throw new Error("Nom ou prénom manquant.");
  });
  return students
    .map((student) => `${clean(student.lastName).toLowerCase()}|${clean(student.firstName).toLowerCase()}`)
    .sort()
    .join("__");
}

function loadProgress(payload) {
  const identity = payload.identity || {};
  const className = String(identity.className || "");
  const sessionKey = String(payload.sessionKey || "");
  if (!sessionKey) throw new Error("Identifiant d’activité manquant.");
  const sheet = getClassSheet(className);
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { ok: true, progress: null };
  const identifiers = sheet.getRange(2, 7, lastRow - 1, 1).getValues().flat();
  const rowOffset = identifiers.findIndex((value) => String(value) === sessionKey);
  if (rowOffset < 0) return { ok: true, progress: null };
  const rawProgress = sheet.getRange(rowOffset + 2, 8).getValue();
  return { ok: true, progress: rawProgress ? JSON.parse(rawProgress) : null };
}

function saveProgress(progress) {
  const identity = progress.identity || {};
  const className = String(identity.className || "");
  const students = identity.students || [];
  const sessionKey = progressSessionKey(progress);
  const sheet = getClassSheet(className);
  const timestamp = Number(progress.updatedAt) || Date.now();
  const finalNote = progress.finished ? Math.round((Number(progress.score) || 0) * 10) / 10 : "";
  const points = Math.round((Number(progress.score) || 0) * 10) / 10;
  const question = Math.min((Number(progress.stepIndex) || 0) + 1, 16);
  const state = progress.finished ? "Terminé" : "En cours";
  const json = JSON.stringify(progress);
  const lastRow = sheet.getLastRow();
  const existingRows = lastRow < 2 ? [] : sheet.getRange(2, 1, lastRow - 1, 7).getValues();
  const previousRowIndex = existingRows.findIndex((row) => String(row[6]) === sessionKey);
  if (previousRowIndex >= 0) {
    const previousJson = sheet.getRange(previousRowIndex + 2, 8).getValue();
    if (previousJson) {
      const previousProgress = JSON.parse(previousJson);
      if (Number(previousProgress.updatedAt) > timestamp) return { ok: true, ignored: true };
    }
  }
  students.forEach((student) => {
    const rowIndex = existingRows.findIndex((row) => String(row[6]) === sessionKey && String(row[0]).toLowerCase() === String(student.lastName).trim().toLowerCase() && String(row[1]).toLowerCase() === String(student.firstName).trim().toLowerCase());
    const row = [student.lastName.trim(), student.firstName.trim(), finalNote, points, question, state, sessionKey, json, new Date(timestamp)];
    if (rowIndex >= 0) sheet.getRange(rowIndex + 2, 1, 1, row.length).setValues([row]);
    else sheet.appendRow(row);
  });
  return { ok: true };
}
