# :: vv's room

> 一個極簡風格的個人視覺與音樂檔案館，參考 **Savee / Pinterest / Cosmos** 的排版與輕量化策展邏輯，並加上專屬的 **「音樂推薦」** 與 **「心情色卡」**。

目前為純靜態前端版本（MVP 階段功能已完成），資料暫存於瀏覽器 `localStorage`（已整合 Canvas 前端圖片壓縮突破容量限制），下一步將升級串接 **Supabase** 實現 Google 登入、跨裝置同步與雲端圖庫。

---

## 核心定位（Savee × 私人情緒檔案館）

每一筆收藏都由四個安靜的元素組成：
- **圖片（Image）** — 上傳時透過 Canvas 自動壓縮，維持瀑布流滑順與 `localStorage` 輕量（未來支援下載原圖）
- **文字（Caption）** — 一句歌詞、念頭或當下的隨筆
- **音樂（Song）** — `♪ 歌手 — 歌名`（未來計畫支援選填 Spotify / Apple Music 連結，在 Lightbox 內嵌試聽）
- **心情色卡（Mood Color）** — 既是全站主題色調，也是情緒篩選器與 Boards / Collections 自動分組依據

---

## vv's room 的三大支柱設計

> 手機主要用於**上傳照片與聽歌**，電腦主要用於**沉浸式瀏覽與策展**。

1. **底層資料架構（學 Pinterest）**
   - **圖文分離**：圖片上傳時先壓縮，未來直接丟 Supabase Storage 只存網址；卡片本身只紀錄短短的 JSON（`imageUrl`, `caption`, `song`, `moodColor`, `saved`）。
   - **收藏只記 ID**：按愛心收藏不複製圖片，只把卡片 ID 丟進 `vvs_saved_ids` 陣列，輕巧又好篩選。
2. **特色 A：心情色卡（Mood Filter & Archive）**
   - 不只是一個裝飾，而是全站的篩選器：點頂部的色票（或 `How's your day?` 選完顏色後），可以連動切換整個頁面主色調，也能只篩選出「跟今天同樣色系／情緒」的卡片。
3. **特色 B：音樂推薦（Soundtrack for every mood）**
   - 每張卡片都可以掛一首 `♪ artist — song`（未來可升級成貼上 Spotify / Apple Music 連結，直接內嵌迷你播放器，滑到哪張就能聽那張的歌）。

---

## 設計原則

- **色彩規範**：純白底（`#ffffff`）、純黑主色（`#111111`）、淺灰表面（`#f4f4f4`）。
- **視窗與彈窗**：所有 Modal、Bottom Sheet、Lightbox 與工具列維持純黑白極簡，不加多餘文字或裝飾。
- **操作介面**：優先使用 icon 呈現，兼顧電腦版導覽與手機版底部懸浮 5-icon 膠囊。
- **程式碼維護性**：`index.html` 內所有區塊與邏輯皆以註解編號（`[HTML-1]`～`[HTML-10]`、`[JS-1]`～`[JS-12]`），方便快速搜尋與修改。

---

## 目前專案檔案

```text
vv's room/
├── index.html          # 主畫面與互動邏輯（已編號 [HTML-1]~[HTML-10] 與 [JS-1]~[JS-12]）
├── manifest.json       # PWA 手機主畫面 App 設定
├── css/
│   ├── base.css        # 黑白極簡變數、reset、框架鎖定（box-sizing / overflow-x）與 iOS 防縮放
│   ├── layout.css      # 頂部導覽、瀑布流、手機版 sub-header 與底部懸浮 5-icon 膠囊
│   └── components.css  # 彈窗、六色心情色卡、+ Add 抽屜、愛心鈕、Lightbox、Profile 與換頭貼彈窗
├── js/
│   └── storage.js      # 資料層：統一管理 localStorage（未來接 Supabase 只改這裡）
└── README.md           # 專案說明
