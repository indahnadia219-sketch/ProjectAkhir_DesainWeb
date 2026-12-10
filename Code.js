// Google Apps Script untuk menerima pendaftaran Nexora Academy.
// Buat Google Sheet, salin ID spreadsheet dari URL, lalu isi variabel di bawah.
const SPREADSHEET_ID = "https://script.google.com/macros/s/AKfycbwRWF42TYJQh549uv_TFcTZnU6nZ-jA7bAMdGeJSfTNuyPBmDEC3qMLbWXBY-JELFzXrQ/exec";
const SHEET_NAME = "Pendaftar";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    const required = [
      "kode", "waktu", "nama", "email", "telepon",
      "status", "kursus", "level"
    ];

    required.forEach(function(key) {
      if (!data[key] || String(data[key]).trim() === "") {
        throw new Error("Kolom wajib kosong: " + key);
      }
    });

    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
    }

    const headers = [
      "Waktu Penerimaan",
      "Kode Pendaftaran",
      "Nama Lengkap",
      "Email",
      "Nomor HP",
      "Status Peserta",
      "Pilihan Kursus",
      "Kemampuan Saat Ini",
      "Persetujuan"
    ];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
      sheet.setFrozenRows(1);
    }

    // Awalan apostrof mencegah input pengguna ditafsirkan sebagai formula.
    function safeCell(value) {
      const text = String(value == null ? "" : value);
      return /^[=+\-@]/.test(text) ? "'" + text : text;
    }

    const row = [
      new Date(),
      safeCell(data.kode),
      safeCell(data.nama),
      safeCell(data.email),
      safeCell(data.telepon),
      safeCell(data.status),
      safeCell(data.kursus),
      safeCell(data.level),
      data.persetujuan === true ? "Ya" : "Tidak"
    ];

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: String(error)
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
