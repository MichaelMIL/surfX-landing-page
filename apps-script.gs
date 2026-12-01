/**
 * SurfX waitlist: saves landing-page signups to this Google Sheet.
 *
 * Setup (5 minutes):
 *   1. Create a Google Sheet, then Extensions > Apps Script.
 *   2. Replace the default code with this file and save.
 *   3. Deploy > New deployment > type "Web app".
 *      Execute as: Me. Who has access: Anyone.
 *   4. Copy the web app URL (ends in /exec) into CONFIG.endpoint in index.html.
 *   5. Submit a test signup on your live page and check the "Signups" tab.
 *
 * After changing this code, use Deploy > Manage deployments > Edit > New version,
 * otherwise the old code keeps running.
 */

const SHEET_NAME = 'Signups';
const HEADERS = ['Time', 'Type', 'Email', 'Version', 'Level', 'Expected price', 'Top feature',
                 'Brand', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'Referrer', 'Page'];
const FIELDS  = ['type', 'email', 'version', 'level', 'price', 'feature',
                 'brand', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'referrer', 'page'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.website) return ok_();                       // honeypot field filled = bot

    const email = clean_(data.email).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return ok_();
    data.email = email;

    const sheet = getSheet_();
    sheet.appendRow([new Date()].concat(FIELDS.map(f => clean_(data[f]))));
    return ok_();
  } catch (err) {
    console.error(err);
    return ok_();
  } finally {
    lock.releaseLock();
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Trim, cap length, and stop spreadsheet formula injection (=, +, -, @ at the start).
function clean_(value) {
  let s = value == null ? '' : String(value).trim().slice(0, 300);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function ok_() {
  return ContentService.createTextOutput('ok');
}
