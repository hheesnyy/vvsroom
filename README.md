# vv's room

一個極簡風格的個人視覺與音樂收藏空間，參考 Savee / Cosmos 的排版與操作體驗。
目前為純靜態前端版本，資料先存在瀏覽器的 `localStorage`，之後再視需求接 API 或爬蟲。

---

## 設計原則
- 配色固定：純白底（`#ffffff`）、純黑主色（`#111111`）、淺灰輸入框（`#f4f4f4`）。
- 所有彈窗、抽屜與工具列維持純黑白極簡，不加多餘文字或裝飾。
- 介面優先以 icon 呈現，適合手機與電腦瀏覽。

---

## 專案檔案
```text
vv's room/
├── index.html      # 頁面結構與互動邏輯（原 vvsroom.html）
├── vvsroom.css     # 樣式表與版面變數
├── manifest.json   # 手機主畫面 App 設定
└── README.md       # 專案說明