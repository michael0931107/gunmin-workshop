// Apps Script 網頁應用程式網址（試算表 → 擴充功能 → Apps Script → 部署 → 網頁應用程式）
// 重新部署成「新版本」時網址不變；若建立「新的部署作業」才需要改這裡。
var GAS_URL = "https://script.google.com/macros/s/AKfycbw8G8tTB8EwMaqwPl48ae8DcCxnETeLA2YA_aL5nsgqmNm6ECfqeuIi2ZkvaKM7bqs/exec";

// 把報名資料送到 Apps Script 的 doPost，回傳 { success: true } 或 { success: false, error }
function submitToSheet(payload) {
  return fetch(GAS_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  }).then(function (r) { return r.json(); });
}
