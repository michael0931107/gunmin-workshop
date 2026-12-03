# 韓國 YG 舞蹈訓練師 GUNMIN WORKSHOP 報名網站

GitHub Pages 版本，內容搬自試算表「韓國YG舞蹈訓練師Gunmin workshop報名表」裡的 Apps Script 網站。

| 頁面 | 檔案 | 寫入工作表 |
|---|---|---|
| 一般學員報名 | `index.html` | 一般生報名名單 |
| 團員班專屬報名 | `crew.html` | 團員班報名名單 |

送出的報名資料會傳到 Apps Script 的 `doPost`，再交給原本的 `submitWorkshop` 寫進試算表。Apps Script 的網址設定在 `config.js`。

在 Apps Script 修改程式後，請用「部署 → 管理部署作業 → 編輯 → 建立新版本」重新部署，這樣網址不會變，`config.js` 也不用改。
