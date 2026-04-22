import Link from "next/link";
import { SCRIPTURES } from "@/lib/content/scriptures";

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <section className="relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 pt-20 pb-24 text-center">
          <div className="inline-block mb-6 text-xs font-medium tracking-[0.3em] text-gold-500">
            XIUZHEN ACADEMY · 修真問道
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-b from-ink-800 via-ink-600 to-gold-700 dark:from-paper-100 dark:via-paper-200 dark:to-gold-400 bg-clip-text text-transparent">
              五術修煉
            </span>
            <br />
            <span className="font-brush text-gold-500 text-3xl md:text-4xl">遊戲化學習平台</span>
          </h1>
          <p className="max-w-xl mx-auto text-ink-400 text-lg leading-relaxed mb-10">
            每日十分鐘，從凡人修練成五術通才。<br />
            山、醫、命、相、卜——千年智慧，現代道場。
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/signup"
              className="h-12 px-8 rounded-lg bg-gradient-to-b from-gold-400 to-gold-600 text-ink-900 font-medium hover:brightness-110 inline-flex items-center"
            >
              入門弟子（免費）
            </Link>
            <Link
              href="/login"
              className="h-12 px-8 rounded-lg border border-ink-200 dark:border-ink-600 font-medium hover:bg-paper-200 dark:hover:bg-ink-800 inline-flex items-center"
            >
              已有道號
            </Link>
          </div>
          <div className="mt-16 flex items-center justify-center gap-6 text-2xl md:text-3xl font-serif font-black opacity-80">
            {SCRIPTURES.map((s) => (
              <span
                key={s.id}
                style={{ color: s.color }}
                className="transition-transform hover:scale-110"
              >
                {s.glyph}
              </span>
            ))}
          </div>
          <div className="mt-2 text-xs text-ink-400 tracking-[0.4em]">山　醫　命　相　卜</div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">
        {[
          {
            title: "沉浸式修仙世界觀",
            body: "從凡人到大乘，八大境界貫穿整段修行。每道題都是一次參悟。",
          },
          {
            title: "系統化課程路徑",
            body: "道典 → 宗門 → 篇章 → 關卡，從零到一路徑清晰不迷路。",
          },
          {
            title: "間隔重複記憶",
            body: "SM-2 演算法自動安排複習，學過的不會忘。",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="paper-texture rounded-xl border border-[var(--border)] p-6"
          >
            <div className="font-serif text-lg font-bold mb-2">{f.title}</div>
            <div className="text-sm text-ink-400 leading-relaxed">{f.body}</div>
          </div>
        ))}
      </section>

      <footer className="max-w-5xl mx-auto px-6 py-10 text-center text-xs text-ink-400">
        <div className="font-brush text-base text-gold-500 mb-2">道阻且長，修真問道</div>
        <div>© SIMPLES Marketing Co. · Version 1.0 · April 2026</div>
      </footer>
    </main>
  );
}
