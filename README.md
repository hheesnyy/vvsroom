# :: vv's room

> 一個極簡風格的個人視覺與音樂檔案館，參考 **Savee / Pinterest / Cosmos** 的排版與輕量化策展邏輯，並加上專屬的 **「音樂推薦」** 與 **「心情色卡」**。

目前為純靜態前端版本，資料暫存於瀏覽器 `localStorage`（接下來先加入 Canvas 圖片壓縮突破容量限制），未來將升級串接 **Supabase** 實現跨裝置同步與雲端圖庫。

---

## 核心定位（Savee × 私人情緒檔案館）

每一筆收藏都由四個安靜的元素組成：
- **圖片（Image）** — 瀏覽時載入壓縮版縮圖，維持瀑布流滑順，有需要才載入原圖
- **文字（Caption）** — 一句歌詞、念頭或當下的隨筆
- **音樂（Song）** — `♪ 歌手 — 歌名`（未來計畫支援選填 Spotify / Apple Music 連結，在詳情頁內嵌試聽）
- **心情色卡（Mood Color）** — 既是全站主題色調，也是情緒篩選器

---

## 參考 Pinterest 的底層設計原則

- **圖文分離：** 圖片本體存在壓縮層或雲端倉庫（Storage），資料庫只存輕量化的網址與文字資料。
- **ID 收藏機制：** 按愛心收藏不複製圖片，只把該張卡片的 ID 存進 `savedIds`。
- **色卡即篩選器：** `How's your day?` 六色心情色卡連動頂部標題色，未來也作為篩選標籤使用。

---

## 設計原則

- **色彩規範**：純白底（`#ffffff`）、純黑主色（`#111111`）、淺灰表面（`#f4f4f4`）。
- **視窗與彈窗**：所有 Modal、Bottom Sheet 與工具列維持純黑白極簡，不加多餘文字或裝飾。
- **操作介面**：優先使用 icon 呈現，兼顧電腦版導覽與手機版底部懸浮 5-icon 膠囊。

---

## 目前專案檔案

```text
vv's room/
├── index.html          # 主畫面（導覽列、瀑布流、Onboarding、心情色卡、+ Add 抽屜、底部懸浮膠囊）
├── manifest.json       # PWA 手機主畫面 App 設定
├── css/
│   ├── base.css        # 黑白極簡變數（#ffffff / #111111 / #f4f4f4）、reset
│   ├── layout.css      # 頂部導覽、瀑布流、手機版底部懸浮 5-icon 膠囊
│   └── components.css  # Onboarding 彈窗、How's your day? 色卡、+ Add 底部抽屜樣式
├── js/
│   └── storage.js      # 資料層：統一管理 localStorage（未來接 Supabase 只改這裡）
└── README.md           # 專案說明
```

---

## 預計完整模組架構（依功能拆檔）

```text
vv's room/
├── index.html          # 主畫面結構與掛載點
├── manifest.json       # PWA 手機主畫面 App 設定
├── css/
│   ├── base.css        # 基礎變數與 reset
│   ├── layout.css      # 導覽與瀑布流版面
│   └── components.css  # Onboarding、+ Add 抽屜、Lightbox 燈箱、排版滑桿
└── js/
    ├── storage.js      # 資料層：統一管理 localStorage / 未來無痛切換 Supabase
    ├── onboarding.js   # 兩步驟引導（輸入名稱 → How's your day? 六色心情色卡）
    ├── upload.js       # 使用者上傳審美圖（Canvas 壓縮轉 Base64 / 貼圖片網址 / 未來上傳雲端）
    ├── masonry.js      # 瀑布流渲染、愛心收藏篩選（ID 紀錄）、Columns / Corners 滑桿
    └── app.js          # 啟動入口、導覽切換（Home / Search / Saves / Profile）
```

---

## 一週開發行事曆（12/29 – 1/4）

> 目標：一週內完成純前端架構（暫不接 API），讓使用者可以順暢上傳多張審美圖片、寫碎片文字與歌名，並完整保存在 `localStorage`。

| 天數 | 日期 | 核心任務 | 當日產出 / 驗收標準 |
| :---: | :---: | :--- | :--- |
| **Day 1** | 12/29 (二) | **拆檔與資料層** | ✅ 拆成 `css/` 與 `js/`；完成 `storage.js`（讀寫 `user`、`mood`、`items`、`savedIds`）。 |
| **Day 2** | 12/30 (三) | **Onboarding + 頂部/底部導覽** | ✅ 完成兩步驟引導頁（登入 → 六色心情色卡）、頂部導覽與底部懸浮 5-icon 膠囊。 |
| **Day 3** | 12/31 (四) | **`+ Add` 上傳抽屜 + 圖片壓縮（重點）** | ✅ 完成純黑白極簡 Bottom Sheet；下一步補上 **Canvas 圖片壓縮**，突破 `localStorage` 5MB 上限（可存 30～50 張）。 |
| **Day 4** | 1/1 (五) | **瀑布流與動態渲染** | 使用者上傳的圖片即時出現在瀑布流最前面；補上右上角 **愛心收藏鈕（只存 ID）** 與 **刪除按鈕**。 |
| **Day 5** | 1/2 (六) | **Lightbox 單圖放大頁** | 點擊任何卡片全螢幕檢視大圖、完整碎片文字、歌名，底部放純黑 `Save` 膠囊與刪除按鈕。 |
| **Day 6** | 1/3 (日) | **搜尋與心情色卡篩選（Saves / Boards）** | 搜尋框可即時過濾文字／歌名／色票；個人頁可切換「全部上傳 / 我的收藏」＋即時調整欄數與圓角。 |
| **Day 7** | 1/4 (一) | **手機版微調與部署** | 微調手機版 `sub-header` 與 RWD、測試加入主畫面（PWA）、清除預設假資料並 Push 上 GitHub Pages。 |

---

## 寒假進階藍圖（v2.0 雲端同步版）

- [ ] **升級雲端架構（Supabase）**：將 `js/storage.js` 內部改接 Supabase Storage（圖片倉庫）＋ Database（只存網址與文字）＋ Auth（Google / Apple 登入），實現手機與電腦跨裝置同步。
- [ ] **音樂推薦升級**：卡片詳情頁新增選填的 **Spotify / Apple Music 連結欄位**，點開 Lightbox 才載入迷你播放器，保持瀑布流輕量滑順。
- [ ] **下載原圖機制**：參考 Pinterest，瀏覽時顯示壓縮縮圖，點開「下載原圖」才抓取雲端高畫質檔案。

---

## 部署與本機執行

- **線上預覽（GitHub Pages）：** `https://hheesnyy.github.io/vvsroom/`
- **程式碼倉庫：** `https://github.com/hheesnyy/vvsroom`
- **本機執行：**
  1. 用 **VS Code** 開啟專案資料夾。
  2. 安裝 **Live Server** 擴充功能。
  3. 對著 `index.html` 按右鍵 → **Open with Live Server**。