export type DailyQuestType = "new_stage" | "review" | "accuracy";

export type DailyQuest = {
  id: string;
  type: DailyQuestType;
  title: string;
  description: string;
  target: number;
  current: number;
  xpReward: number;
  lingshiReward: number;
};

export function generateDailyQuests(seed: number): DailyQuest[] {
  // deterministic based on date
  return [
    {
      id: `dq-new-${seed}`,
      type: "new_stage",
      title: "日課：參悟新章",
      description: "完成 1 個新關卡",
      target: 1,
      current: 0,
      xpReward: 20,
      lingshiReward: 5,
    },
    {
      id: `dq-review-${seed}`,
      type: "review",
      title: "溫故：複習舊業",
      description: "完成 1 次複習",
      target: 1,
      current: 0,
      xpReward: 15,
      lingshiReward: 3,
    },
    {
      id: `dq-acc-${seed}`,
      type: "accuracy",
      title: "精進：心無旁騖",
      description: "單關正確率達到 90%",
      target: 90,
      current: 0,
      xpReward: 25,
      lingshiReward: 10,
    },
  ];
}
