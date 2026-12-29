# 沿途小館 · Wayside HK

[打開小館](https://ruiling-smartbear.github.io/wayside-hk/) ｜ [攀岩畫室](https://ruiling-smartbear.github.io/wayside-hk/studio.html)

一間可以把藏品寄給朋友的小館。從攀岩牆上沾過鎂粉的一顆岩點，到香港巴士上層第一排望出去的街道。

左右滑動或按方向鍵換畫。點畫面寫一句，按分享送出 1440 × 1800 PNG。瀏覽器不支援分享檔案時會下載圖片。照片與寄語只在本機處理，重新整理會清除。

## 第一輯

101 張卡，包括《石頭》、九款巴士與小巴、香港街景與港鐵、街牌及路面字、各地列車、機隊和六座城市的地鐵站名習作。圖畫為藝術演繹，並非實時交通指引、個人行程紀錄或官方版本。

## 增補館藏

直接開啟 index.html，或在本目錄執行 `python3 -m http.server 8000`。無需安裝依賴。主分支由 GitHub Pages 發佈。

* collection.js 收錄港格系列的向量圖。street.js 示範如何增加街牌和站名。條目依次填入分類、名稱、包含 viewBox 與 xmlns 的自足 SVG、介紹段落陣列、參考網址。另在 app.js 為新分類加一句預設寄語。
* 新圖請用自繪路徑，勿嵌入遠端圖像或腳本。投稿請附地點、觀察細節、資料來源和授權。歡迎在 Issues 提名下一站，或提交 Pull Request。
* 測試窄屏與桌面、換圖、打開介紹、輸入短句及存圖。下一輯計劃補充舊式街牌、屋邨巴士站和隧道入口。
* 石頭原作見 [Hold Dear](https://github.com/ruiling-smartbear/shitou-cards)。stone.js 繪製首頁攀岩圖，studio.html 是獨立完整版畫室。

原創程式與插畫採用 MIT。Caveat 與 Ma Shan Zheng 各按隨附 OFL 授權。第三方商標及名稱歸各自權利人所有，僅供辨識。
