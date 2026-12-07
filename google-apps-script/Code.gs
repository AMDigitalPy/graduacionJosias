/**
 * Google Apps Script — Receptor de Confirmaciones de Asistencia (Google Sheets)
 * =============================================================================
 * Cada participante confirmado se registra en su propia fila con Cantidad = 1,
 * de modo que al sumar la columna "Cantidad" (=SUMA(F2:F)) el total siempre es exacto.
 *
 * Cómo actualizar tu implementación sin cambiar la URL:
 * 1. Pega este código en Extensiones > Apps Script y guarda (Ctrl + S).
 * 2. Haz clic en Implementar > Administrar implementaciones > Editar (lápiz).
 * 3. En "Versión", selecciona "Nueva versión".
 * 4. Confirma que "Quién tiene acceso" siga en "Cualquier persona" y haz clic en Implementar.
 */

var SPREADSHEET_ID = '1oEqtaxlBh1P8Z247T65b9dWiw9lgVa4iDWjko3ykpI4';

function doPost(e) {
  try {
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
        'Cantidad',
        'Invitación / Grupo',
        'Cupo Asignado',
      ]);
      sheet.getRange(1, 1, 1, 8).setFontWeight('bold');
    }

    var rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(rawBody);
    var attendees = Array.isArray(data.attendees) ? data.attendees : [];
    var message = data.message ? String(data.message).trim() : '';
    var allowedGuests = data.allowedGuests ? Number(data.allowedGuests) : attendees.length;
    var guestLabel = data.guestLabel ? String(data.guestLabel).trim() : '';
    var timestamp = new Date();

    var primaryName = '';
    if (attendees.length > 0) {
      var first = attendees[0];
      primaryName = (
        (first.firstName ? String(first.firstName).trim() : '') +
        ' ' +
        (first.lastName ? String(first.lastName).trim() : '')
      ).trim();
    }

    var groupName = guestLabel || primaryName;
    var addedCount = 0;

    attendees.forEach(function (person) {
      var firstName = person.firstName ? String(person.firstName).trim() : '';
      var lastName = person.lastName ? String(person.lastName).trim() : '';
      if (!firstName && !lastName) return;

      addedCount += 1;
      sheet.appendRow([
        timestamp,
        firstName,
        lastName,
        (firstName + ' ' + lastName).trim(),
        message,
        1, // Siempre 1 por persona confirmada para que =SUMA() sea exacto
        groupName,
        allowedGuests,
      ]);
    });

    return ContentService.createTextOutput(
      JSON.stringify({ status: 'ok', added: addedCount })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: String(error) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: 'ready', service: 'Graduation RSVP Receiver' })
  ).setMimeType(ContentService.MimeType.JSON);
}
