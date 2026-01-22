import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useScoreStore } from "../store/scoreStore";
import { Trophy, Medal, Award, Clock } from "lucide-react";
import { formatScore, formatTime } from "../utils/helpers";

export function Leaderboard() {
    const { t } = useTranslation();
    const [selectedGame, setSelectedGame] = useState("snake");
    const getTopScores = useScoreStore((state) => state.getTopScores);
    const topScores = getTopScores(selectedGame, 10);

    const GAMES = [
        { id: "snake", name: t("games.snake.name") },
        { id: "tetris", name: t("games.tetris.name") },
        { id: "poker", name: t("games.poker.name") },
        { id: "match3", name: t("games.match3.name") },
        { id: "quiz", name: t("games.quiz.name") },
        { id: "flappy", name: t("games.flappy.name") },
        { id: "pong", name: t("games.pong.name") },
    ];

    const getRankIcon = (index: number) => {
        if (index === 0) return <Trophy size={24} color="#FFD700" />;
        if (index === 1) return <Medal size={24} color="#C0C0C0" />;
        if (index === 2) return <Award size={24} color="#CD7F32" />;
        return (
            <span
                style={{
                    width: "24px",
                    textAlign: "center",
                    display: "inline-block",
                }}
            >
                {index + 1}
            </span>
        );
    };

    return (
        <div
            style={{
                minHeight: "calc(100vh - 80px)",
                padding: "2rem",
                maxWidth: "1200px",
                margin: "0 auto",
            }}
        >
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                    fontSize: "clamp(2rem, 5vw, 3rem)",
                    marginBottom: "2rem",
                    textAlign: "center",
                    background:
                        "linear-gradient(135deg, var(--accent-primary), var(--accent-tertiary))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    wordBreak: "break-word",
                }}
            >
                {t("header.leaderboard")}
            </motion.h1>

            {/* Game Selector */}
            <div
                style={{
                    display: "flex",
                    gap: "1rem",
                    marginBottom: "2rem",
                    flexWrap: "wrap",
                    justifyContent: "center",
                }}
            >
                {GAMES.map((game) => (
                    <motion.button
                        key={game.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedGame(game.id)}
                        style={{
                            padding: "0.75rem 1.5rem",
                            background:
                                selectedGame === game.id
                                    ? "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))"
                                    : "var(--bg-secondary)",
                            color: "white",
                            borderRadius: "8px",
                            fontSize: "1rem",
                            fontWeight:
                                selectedGame === game.id ? "bold" : "normal",
                            border:
                                selectedGame === game.id
                                    ? "none"
                                    : "2px solid var(--border-color)",
                        }}
                    >
                        {game.name}
                    </motion.button>
                ))}
            </div>

            {/* Scores Table */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={{
                    background: "var(--bg-secondary)",
                    borderRadius: "16px",
                    padding: "2rem",
                    border: "2px solid var(--border-color)",
                    overflow: "hidden",
                }}
            >
                {topScores.length === 0 ? (
                    <p
                        style={{
                            textAlign: "center",
                            color: "var(--text-secondary)",
                            padding: "2rem",
                            wordBreak: "break-word",
                        }}
                    >
                        {t("leaderboard.noScores")}
                    </p>
                ) : (
                    <div>
                        {topScores.map((score, index) => (
                            <motion.div
                                key={score.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    padding: "1rem",
                                    marginBottom: "0.5rem",
                                    background:
                                        index < 3
                                            ? "var(--bg-tertiary)"
                                            : "transparent",
                                    borderRadius: "8px",
                                    border:
                                        index < 3
                                            ? "1px solid var(--accent-primary)"
                                            : "1px solid transparent",
                                    flexWrap: "wrap",
                                    gap: "1rem",
                                }}
                            >
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "1rem",
                                        flex: "1 1 200px",
                                        minWidth: 0,
                                    }}
                                >
                                    {getRankIcon(index)}
                                    <span
                                        style={{
                                            fontSize: "1.2rem",
                                            fontWeight:
                                                index < 3 ? "bold" : "normal",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {score.playerName}
                                    </span>
                                </div>

                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "2rem",
                                        flexWrap: "wrap",
                                    }}
                                >
                                    <span
                                        style={{
                                            fontSize: "1.5rem",
                                            fontWeight: "bold",
                                            color: "var(--accent-primary)",
                                            fontFamily: "monospace",
                                        }}
                                    >
                                        {formatScore(score.score)}
                                    </span>

                                    <span
                                        style={{
                                            fontSize: "0.875rem",
                                            color: "var(--text-muted)",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "0.5rem",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        <Clock size={16} />
                                        {formatTime(score.timestamp)}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </motion.div>
        </div>
    );
}
