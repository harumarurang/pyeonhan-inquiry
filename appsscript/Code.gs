// 편한 홈케어 · 편한케어 고객 문의 접수 페이지
// 고객이 남긴 문의를 Google Form '편한 홈케어 · 편한케어 고객 문의 접수'에 저장합니다.
var FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLSe5AHiCh7sdJbPGYlu2IEh30qmM9GvCUD66Fsl9QHVWJSxuyw/formResponse';
var PAGE_FILE_ID = '1WDTUpzYmuqSF7Kcc5DPnUirlLLOMKWpI';
var ENTRY = {
  name: 'entry.247504756',
  phone: 'entry.1084788544',
  service: 'entry.895907356',
  area: 'entry.1247727417',
  detail: 'entry.2012769902',
  date: 'entry.602351238',
  memo: 'entry.1838760262'
};

function doGet() {
  var html = DriveApp.getFileById(PAGE_FILE_ID).getBlob().getDataAsString();
  return HtmlService.createHtmlOutput(html)
    .setTitle('편한 홈케어 · 편한케어 | 고객 문의 접수')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
}

function submitInquiry(p) {
  p = p || {};
  var payload = {};
  Object.keys(ENTRY).forEach(function (k) {
    payload[ENTRY[k]] = String(p[k] == null ? '' : p[k]).slice(0, 1000);
  });
  var res = UrlFetchApp.fetch(FORM_ACTION, {
    method: 'post',
    payload: payload,
    muteHttpExceptions: true,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' }
  });
  return { ok: res.getResponseCode() === 200 };
}
