/**
 * มื้อพอดี – รับข้อมูลสถิติจากแอปลง Google Sheets
 * ติดตั้ง: เปิด Google Sheet "มื้อพอดี – ข้อมูลผู้ใช้" → ส่วนขยาย → Apps Script → วางโค้ดนี้แทนของเดิม
 * → บันทึก → การทำให้ใช้งานได้ → การทำให้ใช้งานได้รายการใหม่ → ประเภท: เว็บแอป
 *   ดำเนินการในฐานะ: ฉัน · ผู้ที่มีสิทธิ์เข้าถึง: ทุกคน → ทำให้ใช้งานได้ → อนุญาตสิทธิ์ → คัดลอก URL (ลงท้าย /exec)
 */
const WRITE_KEY = "mpd-write-2026";            // ต้องตรงกับ DATA_WRITE_KEY ใน app.js
const READ_KEY  = "ตั้งรหัสลับของคุณ";              // รหัสสำหรับแดชบอร์ดผู้ดูแล (เก็บเป็นความลับ)
const SHEET = "events";
const EVENTS = ["สมัครสมาชิก","เข้าสู่ระบบ","เข้าใช้งาน","บันทึก BMI","ประเมินความเสี่ยง","บันทึกมื้อ","บันทึกน้ำตาล","ชำระแพ็กเกจ","ติดตั้งแอป"];

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.k !== WRITE_KEY || EVENTS.indexOf(d.event) < 0) return out({ ok: false });
    const c = v => String(v == null ? "" : v).slice(0, 120).replace(/^[=+\-@]/, "'$&");
    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    SpreadsheetApp.getActive().getSheetByName(SHEET)
      .appendRow([new Date(), c(d.event), c(d.no), c(d.age), c(d.plan), c(d.conds), c(d.value), c(d.device), c(d.created)]);
    lock.releaseLock();
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false });
  }
}

function doGet(e) {
  if (!e.parameter || e.parameter.key !== READ_KEY) return out({ error: "bad key" });
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const n = sh.getLastRow();
  if (n < 2) return out({ rows: [] });
  const start = Math.max(2, n - 9999);
  const fmt = (v, p) => v instanceof Date ? Utilities.formatDate(v, "Asia/Bangkok", p) : String(v);
  const rows = sh.getRange(start, 1, n - start + 1, 9).getValues().map(r => {
    r[0] = fmt(r[0], "yyyy-MM-dd'T'HH:mm:ss");
    r[8] = fmt(r[8], "yyyy-MM-dd");
    return r.map(String);
  });
  return out({ rows: rows });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
