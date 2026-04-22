import type { Chapter, Sect, StageMeta } from "@/lib/content/types";

export const mianxiangSect: Sect = {
  id: "mianxiang",
  scriptureId: "xiang",
  nameZh: "面相入門",
  description: "三停五嶽、十二宮位的基本辨識。",
  difficulty: 3,
  isPremium: false,
};

export const mianxiangChapters: Chapter[] = [
  {
    id: "mx-ch1",
    sectId: "mianxiang",
    title: "第一篇・三停五嶽",
    description: "面相最基本的格局劃分。",
    order: 1,
    isPremium: false,
  },
];

export const mianxiangStages: StageMeta[] = [
  {
    id: "mx-s1",
    chapterId: "mx-ch1",
    title: "一、三停之分",
    stageType: "normal",
    order: 1,
    baseXp: 20,
    baseLingshi: 5,
    questions: [
      {
        id: "mx-s1-q1",
        type: "multiple_choice",
        difficulty: 2,
        prompt: "面相「上停」指的是？",
        options: [
          "從下巴到鼻尖",
          "從髮際到眉毛",
          "從眉毛到鼻尖",
          "從鼻尖到下巴",
        ],
        correctIndex: 1,
        explanation: "三停劃分：上停（髮際→眉毛）主早年與智慧，中停（眉毛→鼻尖）主中年與意志，下停（鼻尖→下巴）主晚年與情感。",
        tags: ["面相", "三停"],
      },
      {
        id: "mx-s1-q2",
        type: "ordering",
        difficulty: 2,
        prompt: "從上到下排列三停。",
        items: ["上停", "中停", "下停"],
        explanation: "三停自上而下：上停、中停、下停。三停勻稱，則一生運勢平穩。",
        tags: ["面相", "三停"],
      },
      {
        id: "mx-s1-q3",
        type: "matching",
        difficulty: 3,
        prompt: "五嶽對應臉部位置。",
        pairs: [
          { left: "中嶽嵩山", right: "鼻" },
          { left: "東嶽泰山", right: "左顴" },
          { left: "西嶽華山", right: "右顴" },
          { left: "南嶽衡山", right: "額" },
          { left: "北嶽恆山", right: "下巴" },
        ],
        explanation: "五嶽借山勢喻面相：中嶽鼻為尊、南嶽額為明、北嶽頦為厚、東西嶽兩顴為輔。五嶽朝拱則貴。",
        tags: ["面相", "五嶽"],
      },
    ],
  },
];

export const MIANXIANG_BUNDLE = {
  sect: mianxiangSect,
  chapters: mianxiangChapters,
  stages: mianxiangStages,
};
