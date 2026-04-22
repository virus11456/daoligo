import type { Scripture } from "./types";

export const SCRIPTURES: Scripture[] = [
  {
    id: "shan",
    nameZh: "山",
    nameEn: "Shan",
    glyph: "山",
    description: "煉氣築基・丹道 —— 內丹、導引、冥想、食療、風水",
    color: "#52796f",
    difficulty: 2,
    available: false,
  },
  {
    id: "yi",
    nameZh: "醫",
    nameEn: "Yi",
    glyph: "醫",
    description: "靈醫之術・百草經 —— 經絡、穴位、體質、節氣養生",
    color: "#6b998c",
    difficulty: 3,
    available: false,
  },
  {
    id: "ming",
    nameZh: "命",
    nameEn: "Ming",
    glyph: "命",
    description: "觀命之術・定數閣 —— 八字、紫微、天干地支、大運流年",
    color: "#c9a961",
    difficulty: 4,
    available: true,
  },
  {
    id: "xiang",
    nameZh: "相",
    nameEn: "Xiang",
    glyph: "相",
    description: "慧眼觀相・明鑑堂 —— 面相、手相、體相、風水堪輿",
    color: "#6b4e8e",
    difficulty: 3,
    available: true,
  },
  {
    id: "bu",
    nameZh: "卜",
    nameEn: "Bu",
    glyph: "卜",
    description: "卜筮之道・問天閣 —— 易經、六爻、梅花易數",
    color: "#c73e3a",
    difficulty: 5,
    available: true,
  },
];

export function getScripture(id: string): Scripture | undefined {
  return SCRIPTURES.find((s) => s.id === id);
}
