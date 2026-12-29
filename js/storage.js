// js/storage.js
// 統一管理 vv's room 的 localStorage 資料層

const KEYS = {
  USER: 'vvs_user',         // 使用者資訊 { name }
  MOOD: 'vvs_mood',         // 今日心情 { id, label, color }
  ITEMS: 'vvs_items',       // 審美卡片陣列 [{ id, image, text, song, moodColor, createdAt }]
  SAVED: 'vvs_saved_ids',   // 已收藏（愛心）的卡片 id 陣列
};

export const Storage = {
  // ── 基礎讀寫工具 ──
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.error('讀取失敗:', key, e);
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('儲存失敗（可能是圖片太大超過容量）:', key, e);
      return false;
    }
  },

  // ── 使用者 ──
  getUser() {
    return this.get(KEYS.USER, null);
  },
  setUser(user) {
    return this.set(KEYS.USER, user);
  },

  // ── 今日心情色票 ──
  getMood() {
    return this.get(KEYS.MOOD, null);
  },
  setMood(mood) {
    return this.set(KEYS.MOOD, mood);
  },

  // ── 審美卡片（圖 × 文 × 歌） ──
  getItems() {
    return this.get(KEYS.ITEMS, []);
  },
  addItem(item) {
    const items = this.getItems();
    const newItem = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...item,
    };
    items.unshift(newItem); // 新的放在最前面
    this.set(KEYS.ITEMS, items);
    return newItem;
  },
  deleteItem(id) {
    const items = this.getItems().filter((item) => item.id !== id);
    this.set(KEYS.ITEMS, items);
    // 同時移除收藏紀錄
    const saved = this.getSavedIds().filter((savedId) => savedId !== id);
    this.set(KEYS.SAVED, saved);
  },

  // ── 愛心收藏 ──
  getSavedIds() {
    return this.get(KEYS.SAVED, []);
  },
  toggleSave(id) {
    const saved = this.getSavedIds();
    const exists = saved.includes(id);
    const updated = exists
      ? saved.filter((savedId) => savedId !== id)
      : [...saved, id];
    this.set(KEYS.SAVED, updated);
    return !exists; // 回傳最新是否已收藏
  },
  isSaved(id) {
    return this.getSavedIds().includes(id);
  },
};