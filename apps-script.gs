// 리드 수집 웹앱 (김광훈 AI 퍼포먼스 마케팅 사이트)
var HEAD_LEADS = ['접수시각','구분','이름','연락처','이메일','사이트','문의내용','진단결과','유입페이지','레퍼러','상태'];
var HEAD_EVENTS = ['시각','이벤트','업종','유형','광고비','매체','추적','고민','예상ROAS','예상수수료','점수','기타'];

function setup() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SHEET_ID');
  if (!id) {
    var ss = SpreadsheetApp.create('AI마케팅 리드 수집');
    id = ss.getId();
    props.setProperty('SHEET_ID', id);
    var s1 = ss.getSheets()[0]; s1.setName('리드'); s1.appendRow(HEAD_LEADS); s1.setFrozenRows(1);
    var s2 = ss.insertSheet('진단로그'); s2.appendRow(HEAD_EVENTS); s2.setFrozenRows(1);
  }
  Logger.log('https://docs.google.com/spreadsheets/d/' + id);
  return id;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var d = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
    var now = Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
    var c = function (v) { v = String(v == null ? '' : v).slice(0, 2000); return /^[=+\-@]/.test(v) ? "'" + v : v; };
    if (d.type === 'lead') {
      ss.getSheetByName('리드').appendRow([now, c(d.tag), c(d.name), c(d.phone), c(d.email), c(d.site), c(d.memo), c(d.report), c(d.page), c(d.ref), '신규']);
      try {
        MailApp.sendEmail({
          to: Session.getEffectiveUser().getEmail(),
          subject: '[신규 리드] ' + c(d.name) + ' / ' + c(d.phone),
          body: '접수: ' + now + '\n구분: ' + c(d.tag) + '\n이름: ' + c(d.name) + '\n연락처: ' + c(d.phone) + '\n이메일: ' + c(d.email) + '\n사이트: ' + c(d.site) + '\n문의: ' + c(d.memo) + '\n\n' + c(d.report) + '\n\n시트: https://docs.google.com/spreadsheets/d/' + ss.getId()
        });
      } catch (m) {}
    } else {
      ss.getSheetByName('진단로그').appendRow([now, c(d.type), c(d.ind), c(d.kind), c(d.budget), c(d.media), c(d.track), c(d.pain), c(d.roasMid), c(d.fee), c(d.score), c(d.q)]);
    }
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('err');
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return ContentService.createTextOutput('ok'); }
