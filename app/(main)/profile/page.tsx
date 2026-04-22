"use client";

import { useState } from "react";
import { useGameStore } from "@/store/gameStore";
import { RealmBadge } from "@/components/game/RealmBadge";
import { XPBar } from "@/components/game/XPBar";
import { LingshiBadge } from "@/components/game/LingshiBadge";
import { StreakFlame } from "@/components/game/StreakFlame";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { REALMS } from "@/lib/game/realm-thresholds";

export default function ProfilePage() {
  const store = useGameStore();
  const [name, setName] = useState(store.daoName);

  const totalStages = Object.keys(store.stageRecords).length;
  const threeStars = Object.values(store.stageRecords).filter((r) => r.stars === 3).length;

  return (
    <div className="p-4 md:p-8 space-y-8">
      <header>
        <h1 className="font-serif text-3xl font-bold mb-1">煉丹爐</h1>
        <p className="text-ink-400 text-sm">個人修行記錄與設定</p>
      </header>

      <section className="paper-texture rounded-2xl border border-[var(--border)] p-6">
        <div className="flex items-center gap-5">
          <RealmBadge xp={store.totalXp} size="lg" />
          <div className="flex-1">
            <div className="flex items-baseline gap-2 mb-1 flex-wrap">
              <span className="font-serif text-2xl font-bold">{store.daoName}</span>
              <span className="text-sm text-ink-400">·  {store.realmName}</span>
            </div>
            <XPBar xp={store.totalXp} />
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-[var(--border)]">
          <Stat label="累積靈力" value={store.totalXp.toLocaleString()} suffix="XP" />
          <Stat label="連續修行" value={store.daoxinStreak} suffix="日" />
          <Stat label="通關關卡" value={totalStages} suffix="關" />
          <Stat label="三星通關" value={threeStars} suffix="關" />
        </div>
      </section>

      <section>
        <div className="grid md:grid-cols-3 gap-3">
          <Card><CardContent><LingshiBadge amount={store.lingshi} type="lingshi" /></CardContent></Card>
          <Card><CardContent><LingshiBadge amount={store.xianyu} type="xianyu" /></CardContent></Card>
          <Card><CardContent><StreakFlame streak={store.daoxinStreak} shields={store.daoxinShields} /></CardContent></Card>
        </div>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>境界之路</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {REALMS.map((r) => (
              <div
                key={r.id}
                className={`flex items-center justify-between p-2 rounded-md ${
                  store.realm === r.id ? "bg-gold-500/15" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-serif font-bold"
                    style={{
                      backgroundColor: `${r.color}33`,
                      color: r.color,
                    }}
                  >
                    {r.id}
                  </span>
                  <span className="font-serif font-bold">{r.name}</span>
                  <span className="text-xs text-ink-400">{r.tagline}</span>
                </div>
                <span className="text-xs font-mono text-ink-400">
                  {r.minXp.toLocaleString()} XP+
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader><CardTitle>道號設定</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1.5">
              <Label>道號</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} maxLength={20} />
            </div>
            <Button
              variant="gold"
              onClick={() => store.setDaoName(name || "無名散修")}
              disabled={!name || name === store.daoName}
            >
              更新道號
            </Button>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader><CardTitle>危險區</CardTitle></CardHeader>
          <CardContent>
            <Button
              variant="danger"
              onClick={() => {
                if (confirm("確定重置所有本地進度？此操作不可恢復。")) {
                  store.reset();
                }
              }}
            >
              重置本地進度
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function Stat({ label, value, suffix }: { label: string; value: string | number; suffix?: string }) {
  return (
    <div>
      <div className="text-xs text-ink-400">{label}</div>
      <div className="font-serif text-2xl font-bold">
        {value}
        {suffix && <span className="text-sm text-ink-400 ml-1">{suffix}</span>}
      </div>
    </div>
  );
}
