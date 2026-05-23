# ⚡ 終端打字速度監測儀

> 學員每分鐘字數（WPM）即時排行榜系統｜Cyberpunk 科技風格介面

---

## 📋 專案簡介

**終端打字速度監測儀** 是一個以 **Next.js 14** 建構的全端 Web 應用程式，提供學員打字速度（WPM，每分鐘字數）的記錄與即時排行榜功能。

整體介面採用 **Cyberpunk 科技風格**設計，使用螢光青色、粉紅色霓虹燈效果，搭配等寬字型，呈現充滿未來感的系統監控儀表板視覺體驗。

---

## 🚀 主要功能

| 功能 | 說明 |
|------|------|
| 📤 提交成績 | 輸入學員姓名與 WPM 數值，即時上傳至排行榜 |
| 📊 即時排行榜 | 自動依分數由高至低排序，顯示所有學員成績 |
| 🥇 名次標色 | 第 1 名（粉紅）、第 2 名（青色）、第 3 名（綠色）特別標示 |
| ⚡ 即時更新 | 提交後自動重新整理排行榜，無需手動重載頁面 |

---

## 🛠️ 使用技術

- **框架**：[Next.js 14](https://nextjs.org/) (App Router)
- **語言**：TypeScript / TSX
- **樣式**：CSS-in-JS（行內樣式）
- **字型**：[Share Tech Mono](https://fonts.google.com/specimen/Share+Tech+Mono)（Google Fonts）
- **API**：Next.js Route Handlers（RESTful）
- **資料儲存**：伺服器記憶體（重啟後重置）

---

## 📁 專案結構

```
week05/
├── app/
│   ├── layout.tsx          # 全域版面配置
│   ├── page.tsx            # 主頁面（排行榜 UI）
│   └── api/
│       └── scores/
│           └── route.ts    # API 路由（GET / POST）
├── package.json            # 專案設定與相依套件
├── tsconfig.json           # TypeScript 設定
├── .gitignore              # Git 忽略清單
└── README.md               # 專案說明文件（本檔案）
```

---

## 📡 API 端點說明

### `GET /api/scores`
取得依 WPM 分數排序的完整排行榜

**回應範例：**
```json
[
  { "id": "1", "name": "⚡ Alan (Class A)", "score": 105 },
  { "id": "2", "name": "⌨️ Grace (Class B)", "score": 92 }
]
```

---

### `POST /api/scores`
新增一筆學員打字速度紀錄

**請求 Body：**
```json
{
  "name": "學員姓名",
  "score": 85
}
```

**回應範例（成功）：**
```json
{
  "success": true,
  "data": { "id": "1716432000000", "name": "學員姓名", "score": 85 }
}
```

---

## ⚙️ 安裝與執行

### 環境需求
- Node.js `18.x` 以上
- npm `9.x` 以上

### 步驟

```bash
# 1. 複製專案
git clone https://github.com/s10741115-bit/week05-20260523.git
cd week05-20260523

# 2. 安裝相依套件
npm install

# 3. 啟動開發伺服器
npm run dev
```

開啟瀏覽器，前往 [http://localhost:3000](http://localhost:3000) 即可看到介面。

---

## 📌 注意事項

> ⚠️ **資料儲存說明**：本專案使用伺服器記憶體儲存排行榜資料，**伺服器重啟後資料將會重置**。若需要持久化儲存，可考慮整合資料庫（如 SQLite、PostgreSQL）。

---

## 👨‍💻 開發者

- **學號**：s10741115
- **課程**：Web 應用程式開發 Week 05
- **提交日期**：2026-05-23

---

*// 安全加密協定已啟用 ● 核心版本 V.2.46*
