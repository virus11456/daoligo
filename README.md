# 修真問道 · Xiuzhen Academy

> 五術修煉・遊戲化學習平台 —— 山、醫、命、相、卜
>
> 每日十分鐘，從凡人修練成五術通才。

[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org)
[![Supabase](https://img.shields.io/badge/Supabase-backend-3ECF8E.svg)](https://supabase.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6.svg)](https://www.typescriptlang.org)

---

## 快速開始

```bash
# 1. 安裝依賴
npm install

# 2. 複製環境變數
cp .env.local.example .env.local
# → 填入 Supabase URL / anon key（可暫時留空，多數頁面支援 local-only 模式）

# 3. 啟動開發伺服器
npm run dev

# 4. 打開瀏覽器
# → http://localhost:3000
```

**不需要 Supabase 也能跑**：關卡內容全部在 `/content/**/*.ts` 的 seed 檔，
進度用 Zustand + localStorage 保存。登入/註冊頁則需要 Supabase 才能實際送出。

---

## 技術棧

| 類別 | 套件 |
| ---- | ---- |
| 框架 | Next.js 15 (App Router) + React 19 |
| 語言 | TypeScript 5 (strict) |
| 樣式 | Tailwind CSS v4 + 自訂修仙主題 |
| 狀態 | Zustand（含 persist）+ TanStack Query |
| 後端 | Supabase（Auth / Postgres / RLS / Edge Functions） |
| 動效 | Framer Motion, 純 CSS 關鍵動畫 |
| 圖示 | Lucide React |

---

## 目錄結構

```
/app                         Next.js App Router
├── /(auth)/                 未登入路由群組（login / signup）
├── /(main)/                 登入後路由群組（dashboard / learn / review / community / profile / shop）
├── /learn/stage/[id]/       關卡全屏播放器（刻意不在 (main) 群組，無側邊欄）
├── /api/ai-chat/            引靈童子 AI 代理
└── layout.tsx               根 layout（字體、theme）
/components
├── /ui/                     Button / Card / Input / Badge
├── /game/                   XPBar / RealmBadge / StreakFlame / StageNode / ScriptureCard ...
├── /learn/                  StagePlayer / QuestionRenderer / MultipleChoice / Matching ...
└── /layout/                 MainNav
/lib
├── /supabase/               client / server / middleware
├── /game/                   realm-thresholds / xp-calculator / sm2-algorithm / daily-quests
└── /content/                types / scriptures / registry
/store                       Zustand gameStore
/content
├── /bu/yijing.ts            卜術・易經 MVP 關卡
├── /ming/bazi.ts            命術・八字 MVP 關卡
└── /xiang/mianxiang.ts      相術・面相 MVP 關卡
/supabase
├── /migrations/             01 init_schema / 02 rls_policies
├── /functions/complete-stage/  Edge Function 原子化記錄 XP
├── seed.sql                 道典、宗門初始資料
└── config.toml
```

---

## 核心玩法

### 四種題型全支援
- **單選題** – 四選一，含動畫回饋與解析
- **配對題** – 左右兩列點擊配對，每對顯示顏色編碼
- **排序題** – 上下按鈕重排，支援即時檢核
- **填空題** – 詞庫點擊填入，可回退

### 遊戲化機制
- **靈力值 XP** – `calcStageXp()` 根據正確率 / 首通倍率給予
- **八大境界** – 凡人 → 煉氣 → 築基 → 金丹 → 元嬰 → 化神 → 渡劫 → 大乘
- **道心連擊** – `touchStreak()` 含隔日 +1、護盾自動消耗、滿 7 天送護盾
- **元神生命** – 每關 5 點，答錯扣 1，歸零則失敗
- **每日修煉** – `generateDailyQuests()` 依日期產生三個任務
- **SM-2 複習** – `updateSRS()` 簡化版間隔重複

---

## 修仙主題設計語言

| Token | 色值 | 用途 |
| ----- | ---- | ---- |
| `--color-ink-800` 玄墨 | `#1A1A2E` | 主要文字、深色區塊 |
| `--color-gold-500` 暗金 | `#C9A961` | CTA、境界徽章、強調 |
| `--color-purple-500` 紫氣 | `#6B4E8E` | VIP 標識、次要連結 |
| `--color-dansha-500` 丹砂 | `#C73E3A` | 錯誤、扣元神 |
| `--color-qingshan-500` 青山 | `#52796F` | 答對、成功 |
| `--color-paper-100` 宣紙 | `#F5F1E8` | 頁面底色 |

字體分三軌：
- **思源宋體** – 標題與品牌（莊重）
- **思源黑體** – 正文與 UI（可讀）
- **Klee One** – 點綴與引言（手寫感）

動效原則：`animate-qi-spark`（答對靈光）、`animate-flame`（道心搖曳）、
`animate-tremor`（答錯微震）、`animate-ink-bloom`（loading 墨暈）。

---

## Supabase 初始化

```bash
# 裝 CLI
npm install -g supabase

# 連結專案
supabase login
supabase link --project-ref <your-ref>

# 套用 migrations
supabase db push

# 灌種子資料
supabase db seed apply   # 或直接在 SQL Editor 執行 supabase/seed.sql

# 部署 Edge Function
supabase functions deploy complete-stage
```

Schema 覆蓋完整：`profiles`、`scriptures/sects/chapters/stages/questions`、
`user_stage_progress`、`user_question_srs`、`daily_quests`、`events`、
`friendships`、`leagues/league_members`、`purchases`。
全部啟用 RLS，付費章節依 `profiles.membership_tier` 自動過濾。

---

## MVP 範疇 vs 開發規格

本 repo 對應規格中的 **Milestone 1-2**：

✅ 技術基建（Supabase schema、Next.js、UI 元件庫）
✅ 核心玩法引擎（4 題型、XP / 境界 / 靈石、每日任務）
✅ 三條宗門 seed 內容（易經、八字、面相）
✅ 全部六個主要路由 + 關卡播放器
✅ SM-2 記憶演算法 lib
✅ AI 道友 API 代理（需 ANTHROPIC_API_KEY）

⏸ 延後到 Milestone 3+：
- 金流串接（TapPay / Stripe / Apple-Google IAP）
- 道友加好友、實時週賽排行榜
- SRS 與 daily quests 的 Supabase 同步
- 推播、師徒制、成就徽章
- 圖像辨識題、音頻辨識題、情境應用題型

---

## Scripts

```
npm run dev         啟動開發
npm run build       生產建置
npm run start       跑 production build
npm run lint        ESLint
npm run typecheck   tsc --noEmit
```

---

## 授權

© 2026 SIMPLES Marketing Co. All rights reserved.

> 山醫命相卜，五術問蒼生。
> 道阻且長，修真問道。
