/**
 * Mellman4RF contacts list: when "Messaged on Facebook" is checked on the
 * "Petition signers" tab, add that person to Sheet1 so their Endorsement and
 * Yard sign answers can be tracked there.
 *
 * Install once: in the spreadsheet, Extensions > Apps Script, replace the
 * contents of Code.gs with this file, and click Save. Nothing else to set up;
 * onEdit runs automatically whenever someone edits the sheet.
 *
 * What it does when a box in "Messaged on Facebook" is checked:
 *   - skips people whose Status is already "On contacts list", and unreadable names
 *   - adds a row at the bottom of Sheet1, formatted like the row above it:
 *       First Name, Last Name, Address, City "RF", POC "Nate Mellman",
 *       Contacted "Facebook msg", Endorsement and Yard sign as unchecked
 *       checkboxes, and the row above's other formulas (Full name, Contact,
 *       Notes / Comments)
 *   - fills "Name on contacts list" on the Petition signers row when the name
 *     added to Sheet1 differs (e.g. a middle initial was dropped), so that row's
 *     Status switches to "On contacts list"
 * Unchecking the box does nothing; delete the Sheet1 row by hand if needed.
 */

var SIGNERS_TAB = 'Petition signers';
var CONTACTS_TAB = 'Sheet1';
var POC_NAME = 'Nate Mellman';

// Petition signers columns (1-based)
var S_NAME = 1, S_ADDRESS = 2, S_STATUS = 3, S_CONTACT_NAME = 4, S_MESSAGED = 8;

// Sheet1 columns (1-based)
var C_FIRST = 1, C_LAST = 2, C_FULL = 3, C_ENDORSE = 4, C_YARD = 5,
    C_ADDRESS = 11, C_CITY = 12, C_POC = 16, C_CONTACTED = 23;

function onEdit(e) {
  var range = e && e.range;
  if (!range) return;
  var sheet = range.getSheet();
  if (sheet.getName() !== SIGNERS_TAB) return;
  if (range.getColumn() > S_MESSAGED || range.getLastColumn() < S_MESSAGED) return;

  var lock = LockService.getDocumentLock();
  if (!lock.tryLock(10000)) return;
  try {
    for (var row = range.getRow(); row <= range.getLastRow(); row++) {
      if (row < 2) continue;
      if (sheet.getRange(row, S_MESSAGED).getValue() !== true) continue;
      addToContacts_(sheet, row);
    }
  } finally {
    lock.releaseLock();
  }
}

function addToContacts_(signers, row) {
  var values = signers.getRange(row, 1, 1, S_MESSAGED).getValues()[0];
  var status = values[S_STATUS - 1];
  if (status !== 'Not yet contacted') return;  // already on Sheet1, or name unreadable

  var parts = splitName_(values[S_NAME - 1]);
  if (!parts) return;

  var contacts = signers.getParent().getSheetByName(CONTACTS_TAB);
  var fullName = parts.first + ' ' + parts.last;
  if (alreadyListed_(contacts, fullName)) {
    linkName_(signers, row, values[S_NAME - 1], fullName);
    return;
  }

  var templateRow = lastFilledRow_(contacts);
  var newRow = templateRow + 1;
  if (newRow > contacts.getMaxRows()) contacts.insertRowAfter(contacts.getMaxRows());
  var width = contacts.getLastColumn();
  var template = contacts.getRange(templateRow, 1, 1, width);
  var target = contacts.getRange(newRow, 1, 1, width);

  // Same look, checkboxes and dropdowns as the row above
  template.copyTo(target, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
  target.setDataValidations(template.getDataValidations());

  // Same formulas as the row above (relative references shift to the new row);
  // everything else starts blank, with checkboxes unchecked
  var formulas = template.getFormulasR1C1()[0];
  var validations = template.getDataValidations()[0];
  // Endorsement and Yard sign are always checkboxes on these rows, to tick by hand
  var checkbox = SpreadsheetApp.newDataValidation().requireCheckbox().build();
  [C_ENDORSE, C_YARD].forEach(function (col) {
    formulas[col - 1] = '';
    validations[col - 1] = checkbox;
    target.getCell(1, col).setDataValidation(checkbox);
  });
  var out = [];
  for (var c = 0; c < width; c++) {
    if (formulas[c]) { out.push(null); continue; }
    var v = validations[c];
    var isCheckbox = v && v.getCriteriaType() === SpreadsheetApp.DataValidationCriteria.CHECKBOX;
    out.push(isCheckbox ? false : '');
  }
  out[C_FIRST - 1] = parts.first;
  out[C_LAST - 1] = parts.last;
  out[C_ADDRESS - 1] = values[S_ADDRESS - 1];
  out[C_CITY - 1] = 'RF';
  out[C_POC - 1] = POC_NAME;
  out[C_CONTACTED - 1] = 'Facebook msg';
  if (!formulas[C_FULL - 1]) out[C_FULL - 1] = fullName;

  for (var col = 0; col < width; col++) {
    var cell = target.getCell(1, col + 1);
    if (formulas[col]) cell.setFormulaR1C1(formulas[col]);
    else cell.setValue(out[col]);
  }

  linkName_(signers, row, values[S_NAME - 1], fullName);
}

// "Andrew S. Kohn" -> Andrew / Kohn; "J. Joseph Baker Jr." -> Joseph / Baker; "H. Palmer" -> H. / Palmer
function splitName_(name) {
  name = String(name || '').trim();
  if (!name || name.charAt(0) === '(' || name.indexOf('(') !== -1) return null;
  var words = name.split(/\s+/).filter(function (w) { return !/^(jr|sr|ii|iii|iv)\.?$/i.test(w); });
  // Drop initials ("S.") unless that would leave fewer than two words ("H. Palmer" stays as is)
  var noInitials = words.filter(function (w) { return !/^[A-Za-z]\.?$/.test(w); });
  if (noInitials.length >= 2) words = noInitials;
  if (words.length < 2) return null;
  var lastStart = words.length - 1;
  var prefixes = ['st', 'st.', 'saint', 'van', 'von', 'de', 'del', 'della', 'der', 'di', 'da', 'du', 'la', 'le'];
  while (lastStart > 1 && prefixes.indexOf(words[lastStart - 1].toLowerCase()) !== -1) lastStart--;
  return { first: words.slice(0, lastStart).join(' '), last: words.slice(lastStart).join(' ') };
}

function lastFilledRow_(contacts) {
  var names = contacts.getRange(1, C_FIRST, contacts.getMaxRows(), C_FULL).getDisplayValues();
  for (var r = names.length - 1; r >= 0; r--) {
    if (String(names[r][0]).trim() || String(names[r][2]).trim()) return r + 1;
  }
  return 1;
}

function alreadyListed_(contacts, fullName) {
  var norm = function (x) { return String(x).replace(/\s+/g, ' ').trim().toLowerCase(); };
  var want = norm(fullName);
  var rows = contacts.getRange(2, C_FIRST, Math.max(contacts.getLastRow() - 1, 1), C_FULL).getDisplayValues();
  for (var r = 0; r < rows.length; r++) {
    // Check First + Last as well as Full name, since a just-added row's formula may not have recalculated yet
    if (norm(rows[r][0] + ' ' + rows[r][1]) === want || norm(rows[r][2]) === want) return true;
  }
  return false;
}

function linkName_(signers, row, petitionName, fullName) {
  var cell = signers.getRange(row, S_CONTACT_NAME);
  if (!cell.getValue() && petitionName.replace(/\s+/g, ' ').trim() !== fullName) cell.setValue(fullName);
}
