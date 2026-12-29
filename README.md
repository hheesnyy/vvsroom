# vv's room

一個極簡風格的個人視覺與音樂收藏空間，參考 Savee / Cosmos 的排版與操作體驗。  
目前為純靜態前端版本，資料暫存於瀏覽器 `localStorage`，後續再視需求串接 API 或爬蟲。

---

## 設計原則

- **色彩規範**：純白底（`#ffffff`）、純黑主色（`#111111`）、淺灰表面（`#f4f4f4`）。
- **視窗與彈窗**：所有 Modal、Bottom Sheet 與工具列維持純黑白極簡，不加多餘文字或裝飾。
- **操作介面**：優先使用 icon 呈現，兼顧電腦版左側工具列與手機版底部懸浮導覽。

---

## 目前專案檔案

```text
vv's room/
├── index.html      # 頁面結構與互動邏輯（原 vvsroom.html）
├── vvsroom.css     # 樣式表與版面變數
├── manifest.json   # PWA 手機主畫面 App 設定
└── README.md       # 專案說明
```

---

## 預計模組架構（依功能拆檔）

```text
vv's room/
├── index.html          # 主畫面（導覽列、瀑布流、Onboarding、彈窗、底部懸浮膠囊）
├── manifest.json       # PWA 手機主畫面 App 設定
├── css/
│   ├── base.css        # 黑白極簡變數（#ffffff / #111111 / #f4f4f4）、reset
│   ├── layout.css      # 頂部導覽、左側純 icon 工具列、底部懸浮 5-icon 膠囊、瀑布流
│   └── components.css  # Onboarding 全螢幕引導、+ Add 抽屜、Lightbox 燈箱、排版滑桿
└── js/
    ├── storage.js      # 資料層：統一管理 localStorage（未來接 API 只改這裡）
    ├── onboarding.js   # 兩步驟引導（輸入名稱 → How's your day? 六色心情色卡）
    ├── upload.js       # 使用者上傳審美圖（支援本機照片轉 Base64 / 貼圖片網址）
    ├── masonry.js      # 瀑布流渲染、愛心收藏篩選、Columns / Corners 滑桿
    └── app.js          # 啟動入口、導覽切換（Home / Search / Saves / Profile）
```

---

## 一週開發行事曆（12/29 – 1/4）

> 目標：一週內完成純前端架構（暫不接 API），讓使用者可以上傳自己的審美圖片、寫碎片文字與歌名，並存在 `localStorage`。

| 天數 | 日期 | 核心任務 | 當日產出 / 驗收標準 |
| :---: | :---: | :--- | :--- |
| **Day 1** | 12/29 (二) | **拆檔與資料層** | 拆成 `css/` 與 `js/`；寫好 `storage.js`（讀寫 `user`、`mood`、`items`、`savedIds`）。 |
| **Day 2** | 12/30 (三) | **Onboarding + 頂部/底部導覽** | 確認 Savee 風格兩步驟引導頁、左側純 icon 工具列、底部懸浮 5-icon 膠囊都能流暢切換。 |
| **Day 3** | 12/31 (四) | **`+ Add` 上傳抽屜（重點）** | 做出純黑白極簡 Bottom Sheet：支援選本機照片（壓縮後存 `localStorage`）與貼圖片網址，並跳出 `Uploading...` 提示。 |
| **Day 4** | 1/1 (五) | **瀑布流與動態渲染** | 使用者剛上傳的圖片立刻出現在瀑布流最前面；右上角愛心收藏鈕可即時儲存狀態。 |
| **Day 5** | 1/2 (六) | **Lightbox 單圖放大頁** | 點擊任何卡片全螢幕檢視大圖、完整碎片文字、歌名，底部放純黑 `Save` 膠囊與刪除按鈕。 |
| **Day 6** | 1/3 (日) | **搜尋與個人頁（Saves / Boards）** | 搜尋框可即時過濾文字／歌名／色票；個人頁可切換「全部上傳 / 我的收藏」＋即時調整欄數與圓角。 |
| **Day 7** | 1/4 (一) | **手機版微調與部署** | 測試手機加入主畫面（PWA）、清除預設假資料、整理並 Push 上 GitHub Pages。 |

---

## 本機執行

1. 用 **VS Code** 開啟專案資料夾。
2. 安裝 **Live Server** 擴充功能。
3. 對著 `index.html`（或 `vvsroom.html`）按右鍵 → **Open with Live Server**。
