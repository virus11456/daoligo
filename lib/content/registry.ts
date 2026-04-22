import type { Chapter, Sect, StageMeta, ScriptureId } from "./types";
import { YIJING_BUNDLE } from "@/content/bu/yijing";
import { BAZI_BUNDLE } from "@/content/ming/bazi";
import { MIANXIANG_BUNDLE } from "@/content/xiang/mianxiang";

const BUNDLES = [YIJING_BUNDLE, BAZI_BUNDLE, MIANXIANG_BUNDLE];

export function getSectsByScripture(scriptureId: ScriptureId): Sect[] {
  return BUNDLES.map((b) => b.sect).filter((s) => s.scriptureId === scriptureId);
}

export function getSect(sectId: string): Sect | undefined {
  return BUNDLES.map((b) => b.sect).find((s) => s.id === sectId);
}

export function getChaptersBySect(sectId: string): Chapter[] {
  const bundle = BUNDLES.find((b) => b.sect.id === sectId);
  return bundle ? bundle.chapters : [];
}

export function getStagesByChapter(chapterId: string): StageMeta[] {
  for (const bundle of BUNDLES) {
    const matches = bundle.stages.filter((s) => s.chapterId === chapterId);
    if (matches.length > 0) return matches.sort((a, b) => a.order - b.order);
  }
  return [];
}

export function getStagesBySect(sectId: string): StageMeta[] {
  const bundle = BUNDLES.find((b) => b.sect.id === sectId);
  return bundle ? [...bundle.stages].sort((a, b) => a.order - b.order) : [];
}

export function getStage(stageId: string): StageMeta | undefined {
  for (const bundle of BUNDLES) {
    const s = bundle.stages.find((x) => x.id === stageId);
    if (s) return s;
  }
  return undefined;
}

export function getScriptureStageCount(scriptureId: ScriptureId): number {
  return BUNDLES
    .filter((b) => b.sect.scriptureId === scriptureId)
    .reduce((acc, b) => acc + b.stages.length, 0);
}

export function getScriptureStageIds(scriptureId: ScriptureId): string[] {
  return BUNDLES
    .filter((b) => b.sect.scriptureId === scriptureId)
    .flatMap((b) => b.stages.map((s) => s.id));
}
