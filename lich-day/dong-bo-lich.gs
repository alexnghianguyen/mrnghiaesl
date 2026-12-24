// Đồng bộ lịch dạy từ Google Calendar sang Class hub, kèm link video buổi học trên Google Drive. Chỉ đọc, không bao giờ sửa lịch hay file.
// Cách cài: mở Class hub > Schedule > "Set up Google Calendar sync". Hai dòng dưới được Class hub tự điền khi bấm "Copy the sync code".
// Mã này chạy trong tài khoản Google của thầy cô, nên không cần và không chứa mật khẩu hay link lịch bí mật.
const PROJECT_ID = '__PROJECT_ID__';
const LICH = ['__LICH__'];

const PHUT = 15, SO_NGAY = 62;
const GOC = 'projects/' + PROJECT_ID + '/databases/(default)/documents';
const API = 'https://firestore.googleapis.com/v1/';
const MEET = /https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}/;
// Hai kiểu link Microsoft Teams: ngắn (/meet/số?p=mã) và dài (/l/meetup-join/...). Phần ?p= là mã vào phòng, thiếu nó thì không vào được.
const TEAMS = /https:\/\/teams\.(?:live\.com|microsoft\.com|cloud\.microsoft)\/(?:meet\/\d+(?:\?p=[A-Za-z0-9]+)?|l\/meetup-join\/[A-Za-z0-9%._~:@-]+\/\d+(?:\?context=[A-Za-z0-9%_-]+)?)/;

// Chạy hàm này một lần sau khi dán mã.
function caiDat() {
  goBo();
  dongBo();
  ScriptApp.newTrigger('dongBo').timeBased().everyMinutes(PHUT).create();
  console.log('Done. The schedule updates about every ' + PHUT + ' minutes.');
}

// Chạy hàm này nếu muốn ngừng đồng bộ.
function goBo() {
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'dongBo') ScriptApp.deleteTrigger(t); });
}

function dongBo() {
  try {
    luu(docLich());
  } catch (e) {
    // Class hub hiện lỗi này ở mục Schedule. Lịch cũ vẫn giữ nguyên.
    try {
      goi(':commit', { writes: [{ update: { name: GOC + '/schedule/full', fields: { err: ma(String(e.message || e).slice(0, 400)), errAt: ma(Date.now()) } }, updateMask: { fieldPaths: ['err', 'errAt'] } }] });
    } catch (e2) {}
    throw e;
  }
  // Lỗi ở phần video không được làm hỏng phần lịch.
  try {
    const dau = khoang().dau;
    ghiVideo({ files: docVideo(dau), from: dau.getTime(), syncedAt: Date.now(), err: '' });
  } catch (e) {
    console.log('Recordings: ' + e.message);
    try { ghiVideo({ err: String(e.message || e).slice(0, 400), errAt: Date.now() }); } catch (e2) {}
  }
}

/* ---------- tìm video buổi học trên Google Drive ---------- */
// Chỉ đọc tên file và chế độ chia sẻ, không đọc nội dung video. Tên file không được chép sang Firebase.
function docVideo(dau) {
  if (typeof Drive === 'undefined') throw new Error('The settings (appsscript.json) are old.');
  const ra = [];
  let trang;
  do {
    const r = Drive.Files.list({ q: "mimeType contains 'video/' and 'me' in owners and trashed = false and createdTime > '" + dau.toISOString() + "'", fields: 'nextPageToken,files(id,name,permissions(type))', pageSize: 100, pageToken: trang });
    (r.files || []).forEach(f => {
      const s = gioVideo(f.name);
      if (s) ra.push({ i: f.id, s: s, c: (String(f.name).match(/^[a-z]{3}-[a-z]{4}-[a-z]{3}(?= )/) || [''])[0], p: (f.permissions || []).some(x => x.type === 'anyone') ? 1 : 0 });
    });
    trang = r.nextPageToken;
  } while (trang);
  return ra.sort((a, b) => a.s - b.s);
}

// Giờ bắt đầu ghi nằm trong tên file Google Meet: "abc-defg-hij (2026-12-23 17:55 GMT+7)" hoặc "Tên buổi - 2026/12/16 17:45 GMT+07:00 - Recording"
function gioVideo(ten) {
  const m = String(ten).match(/(\d{4})[-\/](\d\d)[-\/](\d\d) (\d\d):(\d\d) GMT(?:([+-])(\d{1,2})(?::(\d\d))?)?/);
  if (!m) return 0;
  const lech = (m[6] === '-' ? -1 : 1) * ((+m[7] || 0) * 60 + (+m[8] || 0));
  return Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) - lech * 60000;
}

function ghiVideo(o) {
  goi(':commit', { writes: [{ update: { name: GOC + '/schedule/rec', fields: ma(o).mapValue.fields }, updateMask: { fieldPaths: Object.keys(o) } }] });
}

/* ---------- đọc Google Calendar ---------- */
function khoang() {
  const nay = new Date();
  nay.setHours(0, 0, 0, 0);
  const dau = new Date(nay);
  dau.setDate(1);
  dau.setDate(1 - (dau.getDay() + 6) % 7);
  const cuoi = new Date(nay);
  cuoi.setDate(cuoi.getDate() + SO_NGAY);
  return { nay: nay, dau: dau, cuoi: cuoi };
}
function docLich() {
  const ds = [];
  let trang;
  do {
    const r = Calendar.CalendarList.list({ maxResults: 250, pageToken: trang });
    ds.push(...(r.items || []));
    trang = r.nextPageToken;
  } while (trang);
  const ten = c => String(c.summaryOverride || c.summary || '').trim();
  const chon = LICH.map(n => {
    const c = ds.find(x => ten(x) === n.trim());
    if (!c) throw new Error('No calendar named "' + n + '". Your calendars: ' + ds.map(ten).join(', '));
    return c;
  });
  // từ thứ Hai của tuần có ngày 1 tháng này, để xem được cả tuần và cả tháng
  const dau = khoang().dau, cuoi = khoang().cuoi, ev = [];
  chon.forEach(c => {
    let p;
    do {
      const r = Calendar.Events.list(c.id, { timeMin: dau.toISOString(), timeMax: cuoi.toISOString(), singleEvents: true, orderBy: 'startTime', maxResults: 250, pageToken: p });
      (r.items || []).forEach(e => {
        if (e.status === 'cancelled' || !e.start || !e.start.dateTime || !e.end || !e.end.dateTime) return; // bỏ buổi đã huỷ và sự kiện cả ngày
        ev.push({ t: String(e.summary || '(không có tên)').trim(), cal: ten(c), s: Date.parse(e.start.dateTime), e: Date.parse(e.end.dateTime), j: linkVaoLop(e) });
      });
      p = r.nextPageToken;
    } while (p);
  });
  return ev.sort((a, b) => a.s - b.s);
}

// Chỉ lấy đúng đường link Google Meet, nếu không có thì link Teams. Phần mô tả còn lại (có thể chứa mật khẩu, ghi chú riêng) không được lưu.
function linkVaoLop(e) {
  const cho = [e.hangoutLink].concat(((e.conferenceData || {}).entryPoints || []).map(x => x.uri), e.location, e.description).map(x => String(x || ''));
  const tim = mau => (cho.map(x => x.match(mau)).find(Boolean) || [''])[0];
  return tim(MEET) || tim(TEAMS);
}

/* ---------- ghi vào Firebase ---------- */
// Phải giống hàm calKey trong Class hub: không phân biệt hoa thường, nhưng có phân biệt dấu ("Lan" khác "Lân").
function khoa(t) { return String(t).normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase(); }

function luu(ev) {
  for (let lan = 1; ; lan++) {
    try { return luuMotLan(ev); } catch (e) {
      // thầy cô vừa đổi phần ghép lớp cùng lúc: đọc lại rồi ghi lại
      if (lan >= 3 || !/ABORTED|409/.test(String(e.message))) throw e;
      Utilities.sleep(1000 * lan);
    }
  }
}

function luuMotLan(ev) {
  // danh sách bản lịch của học sinh, rồi đọc lại nội dung cùng bảng ghép trong một giao dịch
  const ds = (goi('/lessons?pageSize=300').documents || []).map(d => d.name);
  const tx = goi(':beginTransaction', { options: { readWrite: {} } }).transaction;
  const cu = {};
  let ghep = {};
  goi(':batchGet', { documents: [GOC + '/schedule/map'].concat(ds), transaction: tx }).forEach(r => {
    if (!r.found) return;
    const o = giai({ mapValue: r.found }), id = r.found.name.split('/').pop();
    if (r.found.name === GOC + '/schedule/map') ghep = o.map || {}; else cu[id] = o.items || [];
  });
  const moi = {};
  Object.keys(cu).forEach(u => { moi[u] = []; });
  const k = khoang();
  ev.forEach(x => {
    if (x.e <= k.nay.getTime()) return; // học sinh chỉ cần các buổi từ hôm nay
    const u = ghep[khoa(x.t)];
    if (u && u !== '-') (moi[u] = moi[u] || []).push({ s: x.s, e: x.e, j: x.j });
  });
  const ghi = (duong, o) => ({ update: { name: GOC + duong, fields: ma(o).mapValue.fields } });
  const chuoi = l => JSON.stringify(l.map(x => [x.s, x.e, x.j]));
  const writes = [ghi('/schedule/full', { events: ev, syncedAt: Date.now(), every: PHUT, from: k.dau.getTime(), to: k.cuoi.getTime() })];
  Object.keys(moi).forEach(u => { if (!cu[u] || chuoi(cu[u]) !== chuoi(moi[u])) writes.push(ghi('/lessons/' + u, { items: moi[u] })); });
  goi(':commit', { writes: writes, transaction: tx });
  console.log('Lessons synced: ' + ev.length);
}

function goi(duong, body) {
  const r = UrlFetchApp.fetch(API + GOC + duong, {
    method: body ? 'post' : 'get', contentType: 'application/json', payload: body ? JSON.stringify(body) : undefined, muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'X-Goog-User-Project': PROJECT_ID },
  });
  if (r.getResponseCode() !== 200) throw new Error('Firebase error ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 300));
  return JSON.parse(r.getContentText());
}

// đổi qua lại giữa giá trị thường và kiểu dữ liệu của Firestore
function ma(v) {
  if (typeof v === 'number') return { integerValue: String(v) };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(ma) } };
  if (v && typeof v === 'object') return { mapValue: { fields: Object.fromEntries(Object.entries(v).map(([k, x]) => [k, ma(x)])) } };
  return { stringValue: String(v == null ? '' : v) };
}
function giai(v) {
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(giai);
  if ('mapValue' in v) return Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, giai(x)]));
  return 'stringValue' in v ? v.stringValue : null;
}
