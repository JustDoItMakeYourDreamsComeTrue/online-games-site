import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GameScore } from "../types/game";

interface ScoreStore {
    scores: GameScore[];
    addScore: (score: Omit<GameScore, "id" | "timestamp">) => void;
    getTopScores: (gameId: string, limit?: number) => GameScore[];
    getPlayerBestScore: (
        gameId: string,
        playerName: string,
    ) => GameScore | undefined;
}

export const useScoreStore = create<ScoreStore>()(
    persist(
        (set, get) => ({
            scores: [],

            addScore: (score) => {
                const newScore: GameScore = {
                    ...score,
                    id: `${Date.now()}-${Math.random()}`,
                    timestamp: Date.now(),
                };

                set((state) => ({
                    scores: [...state.scores, newScore].sort(
                        (a, b) => b.score - a.score,
                    ),
                }));
            },

            getTopScores: (gameId, limit = 10) => {
                return get()
                    .scores.filter((s) => s.gameId === gameId)
                    .slice(0, limit);
            },

            getPlayerBestScore: (gameId, playerName) => {
                return get()
                    .scores.filter(
                        (s) =>
                            s.gameId === gameId && s.playerName === playerName,
                    )
                    .sort((a, b) => b.score - a.score)[0];
            },
        }),
        {
            name: "game-scores-storage",
        },
    ),
);
