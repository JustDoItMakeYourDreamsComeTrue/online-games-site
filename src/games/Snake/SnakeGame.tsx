import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Play, Pause, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { useScoreStore } from "../../store/scoreStore";

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
type Position = { x: number; y: number };

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SPEED = 150;

export function SnakeGame() {
    const { t } = useTranslation();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }]);
    const [food, setFood] = useState<Position>({ x: 15, y: 15 });
    const [direction, setDirection] = useState<Direction>("RIGHT");
    const [gameOver, setGameOver] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [score, setScore] = useState(0);
    const [playerName, setPlayerName] = useState("");
    const [showNameInput, setShowNameInput] = useState(false);
    const addScore = useScoreStore((state) => state.addScore);
    const gameLoopRef = useRef<number | undefined>(undefined);

    const generateFood = (): Position => {
        return {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE),
        };
    };

    const resetGame = () => {
        setSnake([{ x: 10, y: 10 }]);
        setFood(generateFood());
        setDirection("RIGHT");
        setGameOver(false);
        setIsPaused(false);
        setScore(0);
        setShowNameInput(false);
    };

    const saveScore = () => {
        if (playerName.trim()) {
            addScore({ gameId: "snake", playerName: playerName.trim(), score });
            setShowNameInput(false);
        }
    };

    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            if (gameOver) return;
            if (e.key === " ") {
                e.preventDefault();
                setIsPaused((prev) => !prev);
                return;
            }
            if (isPaused) return;

            switch (e.key) {
                case "ArrowUp":
                case "w":
                case "W":
                    if (direction !== "DOWN") setDirection("UP");
                    break;
                case "ArrowDown":
                case "s":
                case "S":
                    if (direction !== "UP") setDirection("DOWN");
                    break;
                case "ArrowLeft":
                case "a":
                case "A":
                    if (direction !== "RIGHT") setDirection("LEFT");
                    break;
                case "ArrowRight":
                case "d":
                case "D":
                    if (direction !== "LEFT") setDirection("RIGHT");
                    break;
            }
        };

        const handleCanvasClick = (e: MouseEvent) => {
            if (gameOver || isPaused) return;
            const canvas = canvasRef.current;
            if (!canvas) return;

            const rect = canvas.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const clickY = e.clientY - rect.top;

            const head = snake[0];
            const headPixelX = head.x * CELL_SIZE + CELL_SIZE / 2;
            const headPixelY = head.y * CELL_SIZE + CELL_SIZE / 2;

            const dx = clickX - headPixelX;
            const dy = clickY - headPixelY;

            // Determine direction based on which axis has larger difference
            if (Math.abs(dx) > Math.abs(dy)) {
                // Horizontal movement
                if (dx > 0 && direction !== "LEFT") setDirection("RIGHT");
                else if (dx < 0 && direction !== "RIGHT") setDirection("LEFT");
            } else {
                // Vertical movement
                if (dy > 0 && direction !== "UP") setDirection("DOWN");
                else if (dy < 0 && direction !== "DOWN") setDirection("UP");
            }
        };

        window.addEventListener("keydown", handleKeyPress);
        const canvas = canvasRef.current;
        if (canvas) {
            canvas.addEventListener("click", handleCanvasClick);
        }

        return () => {
            window.removeEventListener("keydown", handleKeyPress);
            if (canvas) {
                canvas.removeEventListener("click", handleCanvasClick);
            }
        };
    }, [direction, gameOver, isPaused, snake]);

    useEffect(() => {
        if (gameOver || isPaused) return;

        const moveSnake = () => {
            setSnake((prevSnake) => {
                const head = { ...prevSnake[0] };

                switch (direction) {
                    case "UP":
                        head.y -= 1;
                        break;
                    case "DOWN":
                        head.y += 1;
                        break;
                    case "LEFT":
                        head.x -= 1;
                        break;
                    case "RIGHT":
                        head.x += 1;
                        break;
                }

                // Check wall collision
                if (
                    head.x < 0 ||
                    head.x >= GRID_SIZE ||
                    head.y < 0 ||
                    head.y >= GRID_SIZE
                ) {
                    setGameOver(true);
                    setShowNameInput(true);
                    return prevSnake;
                }

                // Check self collision
                if (
                    prevSnake.some(
                        (segment) =>
                            segment.x === head.x && segment.y === head.y,
                    )
                ) {
                    setGameOver(true);
                    setShowNameInput(true);
                    return prevSnake;
                }

                const newSnake = [head, ...prevSnake];

                // Check food collision
                if (head.x === food.x && head.y === food.y) {
                    setFood(generateFood());
                    setScore((prev) => prev + 10);
                } else {
                    newSnake.pop();
                }

                return newSnake;
            });
        };

        gameLoopRef.current = window.setInterval(moveSnake, INITIAL_SPEED);
        return () => window.clearInterval(gameLoopRef.current);
    }, [direction, food, gameOver, isPaused]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Clear canvas
        ctx.fillStyle = "#151932";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw grid
        ctx.strokeStyle = "#1e2139";
        for (let i = 0; i <= GRID_SIZE; i++) {
            ctx.beginPath();
            ctx.moveTo(i * CELL_SIZE, 0);
            ctx.lineTo(i * CELL_SIZE, GRID_SIZE * CELL_SIZE);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(0, i * CELL_SIZE);
            ctx.lineTo(GRID_SIZE * CELL_SIZE, i * CELL_SIZE);
            ctx.stroke();
        }

        // Draw snake
        snake.forEach((segment, index) => {
            ctx.fillStyle = index === 0 ? "#6366f1" : "#8b5cf6";
            ctx.fillRect(
                segment.x * CELL_SIZE,
                segment.y * CELL_SIZE,
                CELL_SIZE - 2,
                CELL_SIZE - 2,
            );
        });

        // Draw food
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(
            food.x * CELL_SIZE,
            food.y * CELL_SIZE,
            CELL_SIZE - 2,
            CELL_SIZE - 2,
        );
    }, [snake, food]);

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
                style={{ marginBottom: "2rem", textAlign: "center" }}
            >
                <h1
                    style={{
                        fontSize: "3rem",
                        marginBottom: "0.5rem",
                        background:
                            "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                    }}
                >
                    {t("games.snake.name")}
                </h1>
                <p style={{ color: "var(--text-secondary)" }}>
                    {t("games.snake.description")}
                </p>
                <p
                    style={{
                        color: "var(--text-muted)",
                        fontSize: "0.875rem",
                        marginTop: "0.5rem",
                    }}
                >
                    {t("games.snake.controls")}
                </p>
            </motion.div>

            <div
                style={{
                    display: "flex",
                    gap: "2rem",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    justifyContent: "center",
                }}
            >
                {/* Game Canvas */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                        background: "var(--bg-secondary)",
                        padding: "1rem",
                        borderRadius: "16px",
                        border: "2px solid var(--border-color)",
                    }}
                >
                    <canvas
                        ref={canvasRef}
                        width={GRID_SIZE * CELL_SIZE}
                        height={GRID_SIZE * CELL_SIZE}
                        style={{ display: "block" }}
                    />
                </motion.div>

                {/* Controls */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={{
                        background: "var(--bg-secondary)",
                        padding: "2rem",
                        borderRadius: "16px",
                        border: "2px solid var(--border-color)",
                        minWidth: "250px",
                    }}
                >
                    <h3 style={{ marginBottom: "1rem", fontSize: "1.5rem" }}>
                        Score: {score}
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
                                Back to Games
                            </button>
                        </Link>

                        <button
                            onClick={() => setIsPaused(!isPaused)}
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
                            onClick={resetGame}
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
                    </div>

                    {gameOver && showNameInput && (
                        <div style={{ marginTop: "2rem" }}>
                            <h4
                                style={{
                                    marginBottom: "1rem",
                                    color: "var(--danger)",
                                }}
                            >
                                {t("common.gameOver")}
                            </h4>
                            <input
                                type="text"
                                value={playerName}
                                onChange={(e) => setPlayerName(e.target.value)}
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
                                onClick={saveScore}
                                disabled={!playerName.trim()}
                                style={{
                                    width: "100%",
                                    padding: "0.75rem",
                                    background: "var(--success)",
                                    color: "white",
                                    borderRadius: "8px",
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
