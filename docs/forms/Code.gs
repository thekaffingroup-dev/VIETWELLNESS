/**
 * Việt Well forms: saves each message as a new row in this Google Sheet.
 * Setup steps are in README.md next to this file.
 */
const TABS = {
  newsletter: ['sentAt', 'email', 'language'],
  event: ['sentAt', 'name', 'startDate', 'endDate', 'venue', 'activity', 'link', 'details', 'email', 'language'],
};

/** Run once from the editor to create the tabs. */
function setup() {
  Object.keys(TABS).forEach(getTab);
}

function getTab(form) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let tab = book.getSheetByName(form);
  if (!tab) {
    tab = book.insertSheet(form);
    tab.appendRow(TABS[form]);
    tab.setFrozenRows(1);
  }
  return tab;
}

function doPost(e) {
  try {
    const { secret, form, record } = JSON.parse(e.postData.contents);
    const expected = PropertiesService.getScriptProperties().getProperty('WEBHOOK_SECRET');
    if (!expected || secret !== expected) return reply({ ok: false, error: 'unauthorized' });
    if (!Object.prototype.hasOwnProperty.call(TABS, form)) return reply({ ok: false, error: 'unknown form' });

    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      const tab = getTab(form);
      if (form === 'newsletter' && alreadyListed(tab, record.email)) return reply({ ok: true });
      tab.appendRow(TABS[form].map((field) => plainText(record[field])));
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

function alreadyListed(tab, email) {
  if (tab.getLastRow() < 2) return false;
  const wanted = String(email).toLowerCase();
  return tab.getRange(2, 2, tab.getLastRow() - 1, 1).getValues().some((row) => String(row[0]).toLowerCase() === wanted);
}

/** Stops text that starts like a formula from running in the sheet. */
function plainText(value) {
  const text = String(value || '');
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
