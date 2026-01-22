import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useScoreStore } from "../../store/scoreStore";
import { GameWrapper } from "../../components/GameWrapper";

const CANVAS_WIDTH = 400;
const CANVAS_HEIGHT = 600;
const BIRD_SIZE = 30;
const PIPE_WIDTH = 60;
const PIPE_GAP = 150;
const GRAVITY = 0.5;
const JUMP_FORCE = -8;

interface Pipe {
    x: number;
    height: number;
}

export function FlappyGame() {
    const { t } = useTranslation();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [birdY, setBirdY] = useState(CANVAS_HEIGHT / 2);
    const [birdVelocity, setBirdVelocity] = useState(0);
    const [pipes, setPipes] = useState<Pipe[]>([
        { x: CANVAS_WIDTH, height: 200 },
    ]);
    const [score, setScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [playerName, setPlayerName] = useState("");
    const [showNameInput, setShowNameInput] = useState(false);
    const addScore = useScoreStore((state) => state.addScore);

    const jump = () => {
        if (!gameOver && !isPaused) {
            setBirdVelocity(JUMP_FORCE);
        }
    };

    const resetGame = () => {
        setBirdY(CANVAS_HEIGHT / 2);
        setBirdVelocity(0);
        setPipes([{ x: CANVAS_WIDTH, height: 200 }]);
        setScore(0);
        setGameOver(false);
        setIsPaused(false);
        setShowNameInput(false);
    };

    const saveScore = () => {
        if (playerName.trim()) {
            addScore({
                gameId: "flappy",
                playerName: playerName.trim(),
                score,
            });
            setShowNameInput(false);
        }
    };

    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            if (e.key === " " || e.key === "w" || e.key === "W") {
                e.preventDefault();
                if (gameOver || isPaused) {
                    setIsPaused(!isPaused);
                } else {
                    jump();
                }
            }
        };

        const handleClick = () => {
            jump();
        };

        window.addEventListener("keydown", handleKeyPress);
        window.addEventListener("click", handleClick);

        return () => {
            window.removeEventListener("keydown", handleKeyPress);
            window.removeEventListener("click", handleClick);
        };
    }, [gameOver, isPaused]);

    useEffect(() => {
        if (gameOver || isPaused) return;

        const gameLoop = setInterval(() => {
            // Update bird position
            setBirdVelocity((prev) => prev + GRAVITY);
            setBirdY((prev) => {
                const newY = prev + birdVelocity;

                // Check ground and ceiling collision
                if (newY <= 0 || newY >= CANVAS_HEIGHT - BIRD_SIZE) {
                    setGameOver(true);
                    setShowNameInput(true);
                    return prev;
                }

                return newY;
            });

            // Update pipes
            setPipes((prevPipes) => {
                const newPipes = prevPipes.map((pipe) => ({
                    ...pipe,
                    x: pipe.x - 3,
                }));

                // Add new pipe
                if (
                    newPipes.length === 0 ||
                    newPipes[newPipes.length - 1].x < CANVAS_WIDTH - 250
                ) {
                    newPipes.push({
                        x: CANVAS_WIDTH,
                        height:
                            Math.random() * (CANVAS_HEIGHT - PIPE_GAP - 100) +
                            50,
                    });
                }

                // Remove off-screen pipes and increment score
                const filtered = newPipes.filter((pipe) => {
                    if (pipe.x + PIPE_WIDTH < 0) {
                        setScore((prev) => prev + 10);
                        return false;
                    }
                    return true;
                });

                // Check collision
                filtered.forEach((pipe) => {
                    const birdX = 50;
                    if (
                        birdX + BIRD_SIZE > pipe.x &&
                        birdX < pipe.x + PIPE_WIDTH &&
                        (birdY < pipe.height ||
                            birdY + BIRD_SIZE > pipe.height + PIPE_GAP)
                    ) {
                        setGameOver(true);
                        setShowNameInput(true);
                    }
                });

                return filtered;
            });
        }, 1000 / 60);

        return () => clearInterval(gameLoop);
    }, [birdY, birdVelocity, gameOver, isPaused]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Sky gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
        gradient.addColorStop(0, "#4A90E2");
        gradient.addColorStop(1, "#87CEEB");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        // Draw pipes
        ctx.fillStyle = "#10b981";
        pipes.forEach((pipe) => {
            // Top pipe
            ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.height);
            // Bottom pipe
            ctx.fillRect(
                pipe.x,
                pipe.height + PIPE_GAP,
                PIPE_WIDTH,
                CANVAS_HEIGHT - pipe.height - PIPE_GAP,
            );

            // Pipe borders
            ctx.strokeStyle = "#059669";
            ctx.lineWidth = 3;
            ctx.strokeRect(pipe.x, 0, PIPE_WIDTH, pipe.height);
            ctx.strokeRect(
                pipe.x,
                pipe.height + PIPE_GAP,
                PIPE_WIDTH,
                CANVAS_HEIGHT - pipe.height - PIPE_GAP,
            );
        });

        // Draw bird
        ctx.fillStyle = "#f59e0b";
        ctx.beginPath();
        ctx.arc(
            50 + BIRD_SIZE / 2,
            birdY + BIRD_SIZE / 2,
            BIRD_SIZE / 2,
            0,
            Math.PI * 2,
        );
        ctx.fill();

        // Bird eye
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(
            50 + BIRD_SIZE / 2 + 5,
            birdY + BIRD_SIZE / 2 - 5,
            5,
            0,
            Math.PI * 2,
        );
        ctx.fill();

        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(
            50 + BIRD_SIZE / 2 + 6,
            birdY + BIRD_SIZE / 2 - 5,
            3,
            0,
            Math.PI * 2,
        );
        ctx.fill();

        // Draw score
        ctx.fillStyle = "white";
        ctx.font = "bold 32px monospace";
        ctx.strokeStyle = "black";
        ctx.lineWidth = 3;
        ctx.strokeText(score.toString(), CANVAS_WIDTH / 2 - 20, 50);
        ctx.fillText(score.toString(), CANVAS_WIDTH / 2 - 20, 50);
    }, [birdY, pipes, score]);

    const gameCanvas = (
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
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
                style={{ display: "block", cursor: "pointer" }}
            />
        </motion.div>
    );

    return (
        <GameWrapper
            title={t("games.flappy.name")}
            description={t("games.flappy.description")}
            controls={t("games.flappy.controls")}
            score={score}
            gameCanvas={gameCanvas}
            isPaused={isPaused}
            gameOver={gameOver}
            onPause={() => setIsPaused(!isPaused)}
            onReset={resetGame}
            showNameInput={showNameInput}
            playerName={playerName}
            onPlayerNameChange={setPlayerName}
            onSaveScore={saveScore}
        />
    );
}
