import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
    Gamepad2,
    Trophy,
    Save,
    Bird,
    Brain,
    Grid3x3,
    Spade,
    Square,
    Circle,
} from "lucide-react";
import { GameCard } from "./GameCard";
import type { Game } from "../types/game";

export function Home() {
    const { t } = useTranslation();

    // Иконки для игр
    const gameIcons = {
        snake: Circle,
        tetris: Square,
        poker: Spade,
        match3: Grid3x3,
        quiz: Brain,
        flappy: Bird,
        pong: Gamepad2,
    };

    const games: Game[] = [
        {
            id: "snake",
            name: t("games.snake.name"),
            description: t("games.snake.description"),
            category: "Arcade",
            difficulty: "easy",
            route: "/game/snake",
            icon: gameIcons.snake,
        },
        {
            id: "tetris",
            name: t("games.tetris.name"),
            description: t("games.tetris.description"),
            category: "Puzzle",
            difficulty: "medium",
            route: "/game/tetris",
            icon: gameIcons.tetris,
        },
        {
            id: "poker",
            name: t("games.poker.name"),
            description: t("games.poker.description"),
            category: "Card",
            difficulty: "hard",
            route: "/game/poker",
            icon: gameIcons.poker,
        },
        {
            id: "match3",
            name: t("games.match3.name"),
            description: t("games.match3.description"),
            category: "Puzzle",
            difficulty: "easy",
            route: "/game/match3",
            icon: gameIcons.match3,
        },
        {
            id: "quiz",
            name: t("games.quiz.name"),
            description: t("games.quiz.description"),
            category: "Trivia",
            difficulty: "medium",
            route: "/game/quiz",
            icon: gameIcons.quiz,
        },
        {
            id: "flappy",
            name: t("games.flappy.name"),
            description: t("games.flappy.description"),
            category: "Arcade",
            difficulty: "hard",
            route: "/game/flappy",
            icon: gameIcons.flappy,
        },
        {
            id: "pong",
            name: t("games.pong.name"),
            description: t("games.pong.description"),
            category: "Arcade",
            difficulty: "easy",
            route: "/game/pong",
            icon: gameIcons.pong,
        },
    ];

    return (
        <div
            style={{
                minHeight: "calc(100vh - 80px)",
                padding: "2rem",
                maxWidth: "1400px",
                margin: "0 auto",
            }}
        >
            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                    textAlign: "center",
                    marginBottom: "3rem",
                }}
            >
                <h1
                    style={{
                        fontSize: "clamp(2.5rem, 5vw, 4rem)",
                        marginBottom: "1rem",
                        background:
                            "linear-gradient(135deg, var(--accent-primary), var(--accent-tertiary))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        fontWeight: "bold",
                        wordBreak: "break-word",
                    }}
                >
                    {t("home.hero.title")}
                </h1>
                <p
                    style={{
                        fontSize: "clamp(1rem, 2vw, 1.25rem)",
                        color: "var(--text-secondary)",
                        maxWidth: "600px",
                        margin: "0 auto",
                        padding: "0 1rem",
                    }}
                >
                    {t("home.hero.subtitle")}
                </p>
            </motion.div>

            {/* Games Grid */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fill, minmax(min(300px, 100%), 1fr))",
                    gap: "2rem",
                    marginBottom: "3rem",
                }}
            >
                {games.map((game, index) => (
                    <GameCard key={game.id} game={game} index={index} />
                ))}
            </div>

            {/* Features Section */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(min(250px, 100%), 1fr))",
                    gap: "2rem",
                    marginTop: "4rem",
                }}
            >
                {[
                    {
                        Icon: Gamepad2,
                        title: t("home.features.classic.title"),
                        desc: t("home.features.classic.desc"),
                    },
                    {
                        Icon: Trophy,
                        title: t("home.features.leaderboards.title"),
                        desc: t("home.features.leaderboards.desc"),
                    },
                    {
                        Icon: Save,
                        title: t("home.features.autosave.title"),
                        desc: t("home.features.autosave.desc"),
                    },
                ].map((feature, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ y: -5 }}
                        style={{
                            background: "var(--bg-secondary)",
                            padding: "2rem",
                            borderRadius: "12px",
                            textAlign: "center",
                            border: "1px solid var(--border-color)",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                marginBottom: "1rem",
                            }}
                        >
                            <feature.Icon
                                size={48}
                                color="var(--accent-primary)"
                            />
                        </div>
                        <h3
                            style={{
                                fontSize: "1.25rem",
                                marginBottom: "0.5rem",
                                color: "var(--text-primary)",
                                wordBreak: "break-word",
                            }}
                        >
                            {feature.title}
                        </h3>
                        <p
                            style={{
                                color: "var(--text-secondary)",
                                wordBreak: "break-word",
                            }}
                        >
                            {feature.desc}
                        </p>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}
