export type Realm = {
  id: number;
  name: string;
  minXp: number;
  maxXp: number;
  tagline: string;
  color: string;
};

export const REALMS: Realm[] = [
  { id: 1, name: "凡人",   minXp: 0,     maxXp: 100,   tagline: "初入玄門，塵緣未了",         color: "#6b6b7b" },
  { id: 2, name: "煉氣期", minXp: 100,   maxXp: 500,   tagline: "吐納聚氣，始窺門徑",         color: "#52796f" },
  { id: 3, name: "築基期", minXp: 500,   maxXp: 2000,  tagline: "築基固本，五術並進",         color: "#6b4e8e" },
  { id: 4, name: "金丹期", minXp: 2000,  maxXp: 5000,  tagline: "結丹成形，觸類旁通",         color: "#c9a961" },
  { id: 5, name: "元嬰期", minXp: 5000,  maxXp: 12000, tagline: "元嬰出竅，洞察天機",         color: "#d4b876" },
  { id: 6, name: "化神期", minXp: 12000, maxXp: 25000, tagline: "化神返虛，可為人師",         color: "#e6d09a" },
  { id: 7, name: "渡劫期", minXp: 25000, maxXp: 50000, tagline: "天劫在頂，道心如鏡",         color: "#8b6fae" },
  { id: 8, name: "大乘期", minXp: 50000, maxXp: Number.POSITIVE_INFINITY, tagline: "五術真人，名列仙班", color: "#c73e3a" },
];

export function getRealmByXp(xp: number): Realm {
  return REALMS.find((r) => xp >= r.minXp && xp < r.maxXp) ?? REALMS[REALMS.length - 1];
}

export function progressToNextRealm(xp: number) {
  const current = getRealmByXp(xp);
  if (current.id >= REALMS.length) {
    return { percent: 100, remaining: 0, current, next: current };
  }
  const next = REALMS[current.id];
  const range = current.maxXp - current.minXp;
  const gained = xp - current.minXp;
  return {
    percent: Math.min(100, Math.round((gained / range) * 100)),
    remaining: Math.max(0, current.maxXp - xp),
    current,
    next,
  };
}
