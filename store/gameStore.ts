"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getRealmByXp } from "@/lib/game/realm-thresholds";

type StageRecord = {
  stageId: string;
  bestAccuracy: number;
  stars: 0 | 1 | 2 | 3;
  completedAt: string;
  attempts: number;
};

type GameState = {
  daoName: string;
  avatarSeed: string;
  totalXp: number;
  lingshi: number;
  xianyu: number;
  daoxinStreak: number;
  daoxinShields: number;
  lastActiveDate: string | null;
  stageRecords: Record<string, StageRecord>;
  // srs per question
  srs: Record<string, { ef: number; interval: number; reps: number; nextReview: string }>;
  // derived
  realm: number;
  realmName: string;

  setDaoName: (name: string) => void;
  addXp: (amount: number) => void;
  addLingshi: (amount: number) => void;
  recordStage: (rec: StageRecord) => void;
  touchStreak: () => void;
  reset: () => void;
};

const initialState = {
  daoName: "無名散修",
  avatarSeed: "default",
  totalXp: 0,
  lingshi: 50,
  xianyu: 0,
  daoxinStreak: 0,
  daoxinShields: 0,
  lastActiveDate: null,
  stageRecords: {},
  srs: {},
  realm: 1,
  realmName: "凡人",
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...initialState,

      setDaoName: (name) => set({ daoName: name }),

      addXp: (amount) => {
        const newXp = get().totalXp + amount;
        const realm = getRealmByXp(newXp);
        set({ totalXp: newXp, realm: realm.id, realmName: realm.name });
      },

      addLingshi: (amount) => set({ lingshi: get().lingshi + amount }),

      recordStage: (rec) => {
        const existing = get().stageRecords[rec.stageId];
        const merged: StageRecord = existing
          ? {
              ...existing,
              bestAccuracy: Math.max(existing.bestAccuracy, rec.bestAccuracy),
              stars: Math.max(existing.stars, rec.stars) as 0 | 1 | 2 | 3,
              completedAt: rec.completedAt,
              attempts: existing.attempts + 1,
            }
          : { ...rec, attempts: 1 };
        set({ stageRecords: { ...get().stageRecords, [rec.stageId]: merged } });
      },

      touchStreak: () => {
        const today = new Date().toISOString().slice(0, 10);
        const last = get().lastActiveDate;
        if (last === today) return;
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        let newStreak = get().daoxinStreak;
        let newShields = get().daoxinShields;
        if (last === yesterday) {
          newStreak += 1;
        } else if (last && newShields > 0) {
          newShields -= 1;
          newStreak += 1;
        } else {
          newStreak = 1;
        }
        if (newStreak > 0 && newStreak % 7 === 0) newShields += 1;
        set({ daoxinStreak: newStreak, daoxinShields: newShields, lastActiveDate: today });
      },

      reset: () => set(initialState),
    }),
    { name: "xiuzhen-game-store" },
  ),
);
