/**
 * Google Apps Script — Receptor de Confirmaciones de Asistencia (Google Sheets)
 * =============================================================================
 * - Registra 1 fila por cada participante confirmado (5 columnas, sin Cantidad).
 * - Valida duplicados (ignora mayúsculas, espacios extra y tildes) usando LockService
 *   para impedir que la misma persona quede registrada dos veces.
 *
 * Cómo actualizar tu implementación sin cambiar la URL:
 * 1. Pega este código en Extensiones > Apps Script y guarda (Ctrl + S).
 * 2. Haz clic en Implementar > Administrar implementaciones > Editar (lápiz).
 * 3. En "Versión", selecciona "Nueva versión".
 * 4. Confirma que "Quién tiene acceso" siga en "Cualquier persona" y haz clic en Implementar.
 */

var SPREADSHEET_ID = '1IQs2Ct5fy95OxQP3hQwlzN4__Ds8goO23JQ33e2oIsI';

function normalizeName_(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    var spreadsheet =
      SpreadsheetApp.openById(SPREADSHEET_ID) || SpreadsheetApp.getActiveSpreadsheet();
    var sheet = spreadsheet.getSheets()[0];

    // Crea encabezados automáticamente si la planilla está vacía
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Fecha y Hora de Confirmación',
        'Nombre',
        'Apellido',
        'Nombre Completo',
        'Mensaje',
      ]);
      sheet.getRange(1, 1, 1, 5).setFontWeight('bold');
    }

    // Construye un índice con los nombres completos ya confirmados en la planilla
    var existingNames = {};
    var lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      var rows = sheet.getRange(2, 2, lastRow - 1, 3).getValues(); // B: Nombre, C: Apellido, D: Nombre Completo
      rows.forEach(function (row) {
        var colFull = normalizeName_(row[2]);
        var colCombined = normalizeName_(String(row[0] || '') + ' ' + String(row[1] || ''));
        if (colFull) existingNames[colFull] = true;
        if (colCombined) existingNames[colCombined] = true;
      });
    }

    var rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(rawBody);
    var attendees = Array.isArray(data.attendees) ? data.attendees : [];
    var message = data.message ? String(data.message).trim() : '';
    var timestamp = new Date();

    var addedNames = [];
    var duplicateNames = [];
    var seenInBatch = {};

    attendees.forEach(function (person) {
      var firstName = person.firstName ? String(person.firstName).trim() : '';
      var lastName = person.lastName ? String(person.lastName).trim() : '';
      var fullName = (firstName + ' ' + lastName).replace(/\s+/g, ' ').trim();
      var normalized = normalizeName_(fullName);
      if (!normalized) return;

      if (existingNames[normalized] || seenInBatch[normalized]) {
        duplicateNames.push(fullName);
        return;
      }

      seenInBatch[normalized] = true;
      existingNames[normalized] = true;
      addedNames.push(fullName);

      sheet.appendRow([timestamp, firstName, lastName, fullName, message]);
    });

    var status = 'ok';
    if (addedNames.length === 0 && duplicateNames.length > 0) {
      status = 'duplicate';
    } else if (addedNames.length > 0 && duplicateNames.length > 0) {
      status = 'partial';
    }

    return ContentService.createTextOutput(
      JSON.stringify({
        status: status,
        added: addedNames.length,
        addedNames: addedNames,
        duplicates: duplicateNames,
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: String(error) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {
      // Sin lock activo
    }
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: 'ready', service: 'Graduation RSVP Receiver v2 (dedup)' })
  ).setMimeType(ContentService.MimeType.JSON);
}
