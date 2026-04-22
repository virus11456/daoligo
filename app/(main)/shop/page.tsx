"use client";

import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useGameStore } from "@/store/gameStore";
import { LingshiBadge } from "@/components/game/LingshiBadge";

const ITEMS = [
  {
    id: "revive",
    name: "續命丹",
    description: "關卡中元神歸零時立即回滿，再戰當關",
    currency: "lingshi" as const,
    price: 10,
    icon: "丹",
  },
  {
    id: "hint",
    name: "指路籤",
    description: "當題顯示詳細解析（不扣元神）",
    currency: "lingshi" as const,
    price: 5,
    icon: "籤",
  },
  {
    id: "xp2x",
    name: "聚靈符",
    description: "下一關 XP 加倍獲取（限一次）",
    currency: "lingshi" as const,
    price: 30,
    icon: "符",
  },
];

const MEMBERSHIP = [
  {
    id: "free",
    name: "凡人",
    price: 0,
    bg: "from-ink-600/10 to-transparent",
    highlight: false,
    perks: ["基礎五術入門內容", "每日元神有限", "含廣告"],
  },
  {
    id: "daoyou",
    name: "道友",
    price: 249,
    priceYear: 1990,
    bg: "from-gold-500/20 to-transparent",
    highlight: true,
    perks: ["無限元神", "無廣告", "進階題庫", "每日 3 次續命丹"],
  },
  {
    id: "zhenren",
    name: "真人",
    price: 599,
    priceYear: 4990,
    bg: "from-purple-500/20 to-transparent",
    highlight: false,
    perks: ["道友全部權益", "專家深度課程", "1對1 月度 AMA", "獨家頭像與稱號"],
  },
];

export default function ShopPage() {
  const { lingshi, xianyu, addLingshi } = useGameStore();

  return (
    <div className="p-4 md:p-8 space-y-10">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-serif text-3xl font-bold mb-1">仙門商鋪</h1>
          <p className="text-ink-400 text-sm">修行所需之物，皆可於此求得</p>
        </div>
        <div className="flex gap-2">
          <LingshiBadge amount={lingshi} type="lingshi" />
          <LingshiBadge amount={xianyu} type="xianyu" />
        </div>
      </header>

      <section>
        <h2 className="font-serif text-xl font-bold mb-4">修行道具</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {ITEMS.map((item) => {
            const canAfford = lingshi >= item.price;
            return (
              <Card key={item.id}>
                <CardContent>
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 text-ink-900 font-serif font-black text-2xl flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-serif font-bold">{item.name}</div>
                      <p className="text-xs text-ink-400 leading-relaxed mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
                    <span className="text-gold-500 font-serif font-bold">
                      ◇ {item.price}
                    </span>
                    <Button
                      size="sm"
                      variant={canAfford ? "gold" : "ghost"}
                      disabled={!canAfford}
                      onClick={() => canAfford && addLingshi(-item.price)}
                    >
                      {canAfford ? "兌換" : "不足"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold mb-4">會員方案</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {MEMBERSHIP.map((m) => (
            <div
              key={m.id}
              className={`relative rounded-2xl border p-6 paper-texture overflow-hidden bg-gradient-to-b ${m.bg} ${
                m.highlight ? "border-gold-500" : "border-[var(--border)]"
              }`}
            >
              {m.highlight && (
                <Badge tone="gold" className="absolute top-3 right-3">
                  最受歡迎
                </Badge>
              )}
              <div className="font-serif text-xl font-black mb-1">{m.name}</div>
              <div className="mb-4">
                {m.price === 0 ? (
                  <div className="text-2xl font-serif font-bold">免費</div>
                ) : (
                  <>
                    <div className="text-2xl font-serif font-bold">
                      NT$ {m.price}
                      <span className="text-sm text-ink-400 ml-1">/ 月</span>
                    </div>
                    <div className="text-xs text-ink-400">
                      年繳 NT$ {m.priceYear}（約 8 折）
                    </div>
                  </>
                )}
              </div>
              <ul className="space-y-1.5 text-sm">
                {m.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span className="text-gold-500 shrink-0">◆</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <Button
                variant={m.highlight ? "gold" : "secondary"}
                size="md"
                className="w-full mt-5"
                disabled={m.price === 0}
              >
                {m.price === 0 ? "目前方案" : "立即升級"}
              </Button>
            </div>
          ))}
        </div>
      </section>

      <p className="text-xs text-ink-400 text-center">
        * 商店為展示用介面，需串接金流（TapPay / Stripe / Apple / Google IAP）後方可真實付款
      </p>
    </div>
  );
}
