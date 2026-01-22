import type { LucideIcon } from "lucide-react";

export interface GameScore {
    id: string;
    gameId: string;
    playerName: string;
    score: number;
    timestamp: number;
}

export interface Game {
    id: string;
    name: string;
    description: string;
    category: string;
    difficulty: "easy" | "medium" | "hard";
    route: string;
    icon: LucideIcon | string;
}

export type GameId =
    | "snake"
    | "tetris"
    | "poker"
    | "match3"
    | "quiz"
    | "flappy"
    | "pong";
