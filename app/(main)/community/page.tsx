"use client";

import { Users, Trophy, Crown, Flame } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const MOCK_LEAGUE = [
  { rank: 1, name: "青玄真人", realm: "元嬰期", xp: 1240, self: false },
  { rank: 2, name: "山海散客", realm: "金丹期", xp: 980, self: false },
  { rank: 3, name: "一葉扁舟", realm: "金丹期", xp: 720, self: false },
  { rank: 4, name: "你的道號", realm: "築基期", xp: 620, self: true },
  { rank: 5, name: "北冥子", realm: "築基期", xp: 580, self: false },
];

const MOCK_FEED = [
  { name: "清風散人", event: "通關【易經入門・一、陰陽初識】★★★", time: "10 分鐘前" },
  { name: "山海散客", event: "晉升至 金丹期", time: "2 小時前" },
  { name: "北冥子", event: "連續修行 30 日", time: "4 小時前" },
];

export default function CommunityPage() {
  return (
    <div className="p-4 md:p-8 space-y-8">
      <header>
        <div className="flex items-center gap-3 mb-1">
          <Users className="w-6 h-6 text-gold-500" />
          <h1 className="font-serif text-3xl font-bold">道友坊</h1>
        </div>
        <p className="text-ink-400 text-sm">與同道中人相互砥礪，見賢思齊</p>
      </header>

      <section>
        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-gold-500" />
              本週試煉場
            </CardTitle>
            <Badge tone="gold">金段・第 12 名前晉升</Badge>
          </CardHeader>
          <CardContent className="p-0 divide-y divide-[var(--border)]">
            {MOCK_LEAGUE.map((p) => (
              <div
                key={p.rank}
                className={`flex items-center gap-3 px-5 py-3 ${
                  p.self ? "bg-gold-500/10" : ""
                }`}
              >
                <div className="w-8 text-center font-serif font-bold">
                  {p.rank === 1 && <Crown className="w-5 h-5 text-gold-500 mx-auto" />}
                  {p.rank > 1 && p.rank}
                </div>
                <div className="flex-1">
                  <div className="font-medium">
                    {p.name}
                    {p.self && <Badge className="ml-2" tone="gold">我</Badge>}
                  </div>
                  <div className="text-xs text-ink-400">{p.realm}</div>
                </div>
                <div className="text-sm font-mono text-gold-500">
                  +{p.xp} XP
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-dansha-500" />
              道友動態
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 divide-y divide-[var(--border)]">
            {MOCK_FEED.map((item, i) => (
              <div key={i} className="px-5 py-3">
                <div className="text-sm">
                  <span className="font-medium text-gold-500">{item.name}</span>
                  <span className="text-ink-400"> {item.event}</span>
                </div>
                <div className="text-xs text-ink-400 mt-0.5">{item.time}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <p className="text-xs text-ink-400 text-center">
        * 動態與排行榜資料於連接 Supabase 後將替換為真實社群資料
      </p>
    </div>
  );
}
