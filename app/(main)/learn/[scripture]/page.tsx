import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import { getScripture } from "@/lib/content/scriptures";
import { getSectsByScripture, getChaptersBySect, getStagesByChapter } from "@/lib/content/registry";
import { ScriptureTree } from "./ScriptureTree";

export default async function ScripturePage({
  params,
}: {
  params: Promise<{ scripture: string }>;
}) {
  const { scripture: scriptureId } = await params;
  const scripture = getScripture(scriptureId);
  if (!scripture) notFound();

  const sects = getSectsByScripture(scripture.id);

  if (!scripture.available || sects.length === 0) {
    return (
      <div className="p-8">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1 text-sm text-ink-400 hover:text-gold-500 mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> 返回道場
        </Link>
        <div className="text-center py-20">
          <Lock className="w-12 h-12 mx-auto text-ink-300 mb-4" />
          <div className="font-serif text-2xl font-bold">{scripture.nameZh} · {scripture.nameEn}</div>
          <div className="text-ink-400 mt-2">此道典尚未開啟，且待後續章節</div>
        </div>
      </div>
    );
  }

  const firstSect = sects[0];
  const chapters = getChaptersBySect(firstSect.id).map((ch) => ({
    ...ch,
    stages: getStagesByChapter(ch.id),
  }));

  return (
    <div className="p-4 md:p-8">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1 text-sm text-ink-400 hover:text-gold-500 mb-4"
      >
        <ArrowLeft className="w-4 h-4" /> 返回道場
      </Link>

      <header
        className="rounded-2xl p-6 mb-8 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${scripture.color}22, ${scripture.color}44)`,
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-20 h-20 rounded-xl flex items-center justify-center font-serif font-black text-5xl text-paper-100"
            style={{ background: `linear-gradient(135deg, ${scripture.color}, ${scripture.color}cc)` }}
          >
            {scripture.glyph}
          </div>
          <div>
            <div className="text-xs tracking-[0.3em] text-gold-500">
              {scripture.nameEn.toUpperCase()}
            </div>
            <h1 className="font-serif text-4xl font-black">{scripture.nameZh}</h1>
            <p className="text-sm text-ink-400 mt-1">{scripture.description}</p>
          </div>
        </div>
      </header>

      <section className="mb-8">
        <div className="flex items-baseline gap-2 mb-1">
          <h2 className="font-serif text-xl font-bold">{firstSect.nameZh}</h2>
          <span className="text-xs text-ink-400">{firstSect.description}</span>
        </div>
      </section>

      <ScriptureTree chapters={chapters} scriptureColor={scripture.color} />
    </div>
  );
}
