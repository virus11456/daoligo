"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useGameStore } from "@/store/gameStore";
import { getStage } from "@/lib/content/registry";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { RefreshCw, Sparkles } from "lucide-react";

export default function ReviewPage() {
  const stageRecords = useGameStore((s) => s.stageRecords);

  const dueStages = useMemo(() => {
    return Object.values(stageRecords)
      .map((r) => ({ record: r, stage: getStage(r.stageId) }))
      .filter((x) => x.stage)
      .sort((a, b) => a.record.bestAccuracy - b.record.bestAccuracy);
  }, [stageRecords]);

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center gap-3 mb-2">
        <RefreshCw className="w-6 h-6 text-gold-500" />
        <h1 className="font-serif text-3xl font-bold">溫故知新</h1>
      </div>
      <p className="text-ink-400 mb-8">
        間隔重複機制挑選最該複習的關卡。溫故足七日，道心自然穩。
      </p>

      {dueStages.length === 0 ? (
        <Card>
          <CardContent className="text-center py-16">
            <Sparkles className="w-10 h-10 mx-auto text-gold-500 mb-3" />
            <div className="font-serif text-xl font-bold mb-1">尚無可複習關卡</div>
            <p className="text-sm text-ink-400 mb-6">
              先去完成一些新關卡吧。
            </p>
            <Link href="/learn/bu">
              <Button variant="gold">前往修煉</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {dueStages.map(({ record, stage }) => (
            <Link key={record.stageId} href={`/learn/stage/${record.stageId}`}>
              <Card className="hover:-translate-y-0.5 hover:shadow-lg transition-all cursor-pointer">
                <CardContent>
                  <div className="flex items-start justify-between mb-2">
                    <div className="font-serif font-bold">{stage!.title}</div>
                    <span className="text-xs text-ink-400">
                      {Math.round(record.bestAccuracy * 100)}% · {record.stars}★
                    </span>
                  </div>
                  <p className="text-xs text-ink-400">
                    已挑戰 {record.attempts} 次 · 最後通關：
                    {new Date(record.completedAt).toLocaleDateString("zh-TW")}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
