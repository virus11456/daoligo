import type { Chapter, Sect, StageMeta } from "@/lib/content/types";

export const baziSect: Sect = {
  id: "bazi",
  scriptureId: "ming",
  nameZh: "八字入門",
  description: "天干地支、五行生剋、四柱排法的起點。",
  difficulty: 3,
  isPremium: false,
};

export const baziChapters: Chapter[] = [
  {
    id: "bz-ch1",
    sectId: "bazi",
    title: "第一篇・天干地支",
    description: "十天干、十二地支的名與序。",
    order: 1,
    isPremium: false,
  },
];

export const baziStages: StageMeta[] = [
  {
    id: "bz-s1",
    chapterId: "bz-ch1",
    title: "一、十天干",
    stageType: "normal",
    order: 1,
    baseXp: 20,
    baseLingshi: 5,
    questions: [
      {
        id: "bz-s1-q1",
        type: "ordering",
        difficulty: 1,
        prompt: "按順序排列十天干。",
        items: ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"],
        explanation: "十天干順序：甲乙丙丁戊己庚辛壬癸。前五為陽，後五為陰者並非如此——實為單數（甲丙戊庚壬）為陽、雙數（乙丁己辛癸）為陰。",
        tags: ["天干"],
      },
      {
        id: "bz-s1-q2",
        type: "matching",
        difficulty: 2,
        prompt: "將天干對應至其五行。",
        pairs: [
          { left: "甲乙", right: "木" },
          { left: "丙丁", right: "火" },
          { left: "戊己", right: "土" },
          { left: "庚辛", right: "金" },
          { left: "壬癸", right: "水" },
        ],
        explanation: "天干五行：甲乙木、丙丁火、戊己土、庚辛金、壬癸水。每組兩干分陰陽。",
        tags: ["天干", "五行"],
      },
      {
        id: "bz-s1-q3",
        type: "multiple_choice",
        difficulty: 2,
        prompt: "「甲」的陰陽屬性為？",
        options: ["陽木", "陰木", "陽火", "陰火"],
        correctIndex: 0,
        explanation: "甲為陽木，乙為陰木。陽木如大樹、陰木如花草。天干中單數位（甲丙戊庚壬）為陽，雙數位為陰。",
        tags: ["天干", "陰陽"],
      },
      {
        id: "bz-s1-q4",
        type: "fill_blank",
        difficulty: 3,
        prompt: "五行相生：木生 ___ ，火生 ___ ，土生 ___ ，金生 ___ ，水生 ___ 。",
        blanks: ["火", "土", "金", "水", "木"],
        bank: ["木", "火", "土", "金", "水"],
        explanation: "五行相生：木生火（鑽木取火）、火生土（焚木成灰）、土生金（土中藏金）、金生水（金氣凝露）、水生木（水潤生木）。",
        tags: ["五行", "相生"],
      },
    ],
  },
];

export const BAZI_BUNDLE = {
  sect: baziSect,
  chapters: baziChapters,
  stages: baziStages,
};
