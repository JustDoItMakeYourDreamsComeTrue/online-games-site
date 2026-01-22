import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Play, Pause, RotateCcw } from "lucide-react";

interface GameWrapperProps {
    title: string;
    description: string;
    controls?: string;
    score: number;
    gameCanvas: ReactNode;
    isPaused: boolean;
    gameOver: boolean;
    onPause: () => void;
    onReset: () => void;
    showNameInput?: boolean;
    playerName?: string;
    onPlayerNameChange?: (name: string) => void;
    onSaveScore?: () => void;
    additionalControls?: ReactNode;
}

export function GameWrapper({
    title,
    description,
    controls,
    score,
    gameCanvas,
    isPaused,
    gameOver,
    onPause,
    onReset,
    showNameInput,
    playerName = "",
    onPlayerNameChange,
    onSaveScore,
    additionalControls,
}: GameWrapperProps) {
    const { t } = useTranslation();

    return (
        <div
            style={{
                minHeight: "calc(100vh - 80px)",
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                    marginBottom: "2rem",
                    textAlign: "center",
                    maxWidth: "800px",
                }}
            >
                <h1
                    style={{
                        fontSize: "clamp(2rem, 5vw, 3rem)",
                        marginBottom: "0.5rem",
                        background:
                            "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        wordBreak: "break-word",
                    }}
                >
                    {title}
                </h1>
                <p
                    style={{
                        color: "var(--text-secondary)",
                        wordBreak: "break-word",
                    }}
                >
                    {description}
                </p>
                {controls && (
                    <p
                        style={{
                            color: "var(--text-muted)",
                            fontSize: "0.875rem",
                            marginTop: "0.5rem",
                            wordBreak: "break-word",
                        }}
                    >
                        {controls}
                    </p>
                )}
            </motion.div>

            <div
                style={{
                    display: "flex",
                    gap: "2rem",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    width: "100%",
                    maxWidth: "1400px",
                }}
            >
                {gameCanvas}

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={{
                        background: "var(--bg-secondary)",
                        padding: "2rem",
                        borderRadius: "16px",
                        border: "2px solid var(--border-color)",
                        minWidth: "min(250px, 100%)",
                        flex: "0 0 auto",
                    }}
                >
                    <h3
                        style={{
                            marginBottom: "1rem",
                            fontSize: "1.5rem",
                            wordBreak: "break-word",
                        }}
                    >
                        {t("common.score")}: {score}
                    </h3>

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "1rem",
                        }}
                    >
                        <Link to="/" style={{ textDecoration: "none" }}>
                            <button
                                style={{
                                    width: "100%",
                                    padding: "0.75rem",
                                    background: "var(--bg-tertiary)",
                                    color: "var(--text-primary)",
                                    borderRadius: "8px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "0.5rem",
                                }}
                            >
                                <ArrowLeft size={20} />
                                {t("common.backToGames")}
                            </button>
                        </Link>

                        <button
                            onClick={onPause}
                            disabled={gameOver}
                            style={{
                                width: "100%",
                                padding: "0.75rem",
                                background: "var(--accent-primary)",
                                color: "white",
                                borderRadius: "8px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "0.5rem",
                                opacity: gameOver ? 0.5 : 1,
                                cursor: gameOver ? "not-allowed" : "pointer",
                            }}
                        >
                            {isPaused ? (
                                <Play size={20} />
                            ) : (
                                <Pause size={20} />
                            )}
                            {isPaused ? t("common.resume") : t("common.pause")}
                        </button>

                        <button
                            onClick={onReset}
                            style={{
                                width: "100%",
                                padding: "0.75rem",
                                background: "var(--accent-secondary)",
                                color: "white",
                                borderRadius: "8px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "0.5rem",
                            }}
                        >
                            <RotateCcw size={20} />
                            {t("common.restart")}
                        </button>

                        {additionalControls}
                    </div>

                    {gameOver &&
                        showNameInput &&
                        onPlayerNameChange &&
                        onSaveScore && (
                            <div style={{ marginTop: "2rem" }}>
                                <h4
                                    style={{
                                        marginBottom: "1rem",
                                        color: "var(--danger)",
                                        wordBreak: "break-word",
                                    }}
                                >
                                    {t("common.gameOver")}
                                </h4>
                                <input
                                    type="text"
                                    value={playerName}
                                    onChange={(e) =>
                                        onPlayerNameChange(e.target.value)
                                    }
                                    placeholder={t("common.enterName")}
                                    style={{
                                        width: "100%",
                                        padding: "0.75rem",
                                        background: "var(--bg-tertiary)",
                                        border: "1px solid var(--border-color)",
                                        borderRadius: "8px",
                                        color: "var(--text-primary)",
                                        marginBottom: "0.5rem",
                                    }}
                                />
                                <button
                                    onClick={onSaveScore}
                                    disabled={!playerName.trim()}
                                    style={{
                                        width: "100%",
                                        padding: "0.75rem",
                                        background: "var(--success)",
                                        color: "white",
                                        borderRadius: "8px",
                                        opacity: !playerName.trim() ? 0.5 : 1,
                                        cursor: !playerName.trim()
                                            ? "not-allowed"
                                            : "pointer",
                                    }}
                                >
                                    {t("common.saveScore")}
                                </button>
                            </div>
                        )}
                </motion.div>
            </div>
        </div>
    );
}
