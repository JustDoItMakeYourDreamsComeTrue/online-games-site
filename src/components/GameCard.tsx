import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import type { Game } from "../types/game";
import type { LucideIcon } from "lucide-react";
import { Star, TrendingUp } from "lucide-react";

interface GameCardProps {
    game: Game;
    index: number;
}

export function GameCard({ game, index }: GameCardProps) {
    const { t } = useTranslation();

    const difficultyColors = {
        easy: "#10b981",
        medium: "#f59e0b",
        hard: "#ef4444",
    };

    const IconComponent =
        typeof game.icon !== "string" ? (game.icon as LucideIcon) : null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
        >
            <Link to={game.route} style={{ textDecoration: "none" }}>
                <div
                    style={{
                        background: "var(--bg-secondary)",
                        borderRadius: "16px",
                        overflow: "hidden",
                        border: "2px solid var(--border-color)",
                        transition: "all 0.3s ease",
                        cursor: "pointer",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    {/* Game Icon/Image Placeholder */}
                    <div
                        style={{
                            height: "200px",
                            background: `linear-gradient(135deg, ${difficultyColors[game.difficulty]}33, var(--accent-primary)33)`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            position: "relative",
                            flexShrink: 0,
                        }}
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 20,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            {IconComponent ? (
                                <IconComponent
                                    size={80}
                                    color="var(--accent-primary)"
                                    strokeWidth={1.5}
                                />
                            ) : (
                                <span style={{ fontSize: "4rem" }}>
                                    {typeof game.icon === "string"
                                        ? game.icon
                                        : ""}
                                </span>
                            )}
                        </motion.div>

                        <div
                            style={{
                                position: "absolute",
                                top: "1rem",
                                right: "1rem",
                                padding: "0.5rem 1rem",
                                background: difficultyColors[game.difficulty],
                                borderRadius: "20px",
                                fontSize: "0.75rem",
                                fontWeight: "bold",
                                textTransform: "uppercase",
                            }}
                        >
                            {t(`common.difficulty.${game.difficulty}`)}
                        </div>
                    </div>

                    {/* Game Info */}
                    <div
                        style={{
                            padding: "1.5rem",
                            display: "flex",
                            flexDirection: "column",
                            flexGrow: 1,
                        }}
                    >
                        <h3
                            style={{
                                fontSize: "1.5rem",
                                marginBottom: "0.5rem",
                                color: "var(--text-primary)",
                                wordBreak: "break-word",
                            }}
                        >
                            {game.name}
                        </h3>

                        <p
                            style={{
                                color: "var(--text-secondary)",
                                marginBottom: "1rem",
                                fontSize: "0.95rem",
                                wordBreak: "break-word",
                                flexGrow: 1,
                            }}
                        >
                            {game.description}
                        </p>

                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: "1rem",
                                flexWrap: "wrap",
                            }}
                        >
                            <span
                                style={{
                                    color: "var(--text-muted)",
                                    fontSize: "0.875rem",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                }}
                            >
                                <Star size={16} color="var(--accent-primary)" />
                                {game.category}
                            </span>

                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                style={{
                                    padding: "0.5rem 1rem",
                                    background: "var(--accent-primary)",
                                    color: "white",
                                    borderRadius: "8px",
                                    fontSize: "0.875rem",
                                    fontWeight: "bold",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                    whiteSpace: "nowrap",
                                }}
                            >
                                <TrendingUp size={16} />
                                {t("common.playNow")}
                            </motion.button>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
