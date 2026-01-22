import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useScoreStore } from "../../store/scoreStore";
import { GameWrapper } from "../../components/GameWrapper";

const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 400;
const PADDLE_WIDTH = 10;
const PADDLE_HEIGHT = 80;
const BALL_SIZE = 10;
const INITIAL_BALL_SPEED = 4;
const MAX_BALL_SPEED = 12;

export function PongGame() {
    const { t } = useTranslation();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [playerY, setPlayerY] = useState(
        CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2,
    );
    const [aiY, setAiY] = useState(CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2);
    const [ballPos, setBallPos] = useState({
        x: CANVAS_WIDTH / 2,
        y: CANVAS_HEIGHT / 2,
    });
    const [ballVel, setBallVel] = useState({
        x: INITIAL_BALL_SPEED,
        y: INITIAL_BALL_SPEED,
    });
    const [score, setScore] = useState(0);
    const [aiScore, setAiScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [playerName, setPlayerName] = useState("");
    const [showNameInput, setShowNameInput] = useState(false);
    const addScore = useScoreStore((state) => state.addScore);
    const keysPressed = useRef<Set<string>>(new Set());
    const mouseYRef = useRef<number | null>(null);
    const rallyCount = useRef(0);

    const resetBall = () => {
        setBallPos({ x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2 });
        const angle = ((Math.random() - 0.5) * Math.PI) / 3;
        const direction = Math.random() > 0.5 ? 1 : -1;
        setBallVel({
            x: Math.cos(angle) * INITIAL_BALL_SPEED * direction,
            y: Math.sin(angle) * INITIAL_BALL_SPEED,
        });
        rallyCount.current = 0;
    };

    const resetGame = () => {
        setScore(0);
        setAiScore(0);
        setPlayerY(CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2);
        setAiY(CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2);
        resetBall();
        setGameOver(false);
        setIsPaused(false);
        setShowNameInput(false);
    };

    const saveScore = () => {
        if (playerName.trim()) {
            addScore({ gameId: "pong", playerName: playerName.trim(), score });
            setShowNameInput(false);
        }
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            keysPressed.current.add(e.key);
            if (e.key === " ") {
                e.preventDefault();
                setIsPaused((prev) => !prev);
            }
        };

        const handleKeyUp = (e: KeyboardEvent) => {
            keysPressed.current.delete(e.key);
        };

        const handleMouseMove = (e: MouseEvent) => {
            const canvas = canvasRef.current;
            if (!canvas) return;

            const rect = canvas.getBoundingClientRect();
            const y = e.clientY - rect.top;
            const clampedY = Math.max(
                0,
                Math.min(CANVAS_HEIGHT - PADDLE_HEIGHT, y - PADDLE_HEIGHT / 2),
            );

            // Store in ref - no state updates, no re-renders
            mouseYRef.current = clampedY;
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);
        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("keyup", handleKeyUp);
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    useEffect(() => {
        if (gameOver || isPaused) return;

        const gameLoop = setInterval(() => {
            // Player movement (keyboard has priority over mouse)
            setPlayerY((prev) => {
                let newY = prev;
                const hasKeyboardInput =
                    keysPressed.current.has("ArrowUp") ||
                    keysPressed.current.has("ArrowDown") ||
                    keysPressed.current.has("w") ||
                    keysPressed.current.has("W") ||
                    keysPressed.current.has("s") ||
                    keysPressed.current.has("S");

                if (hasKeyboardInput) {
                    if (
                        keysPressed.current.has("ArrowUp") ||
                        keysPressed.current.has("w") ||
                        keysPressed.current.has("W")
                    ) {
                        newY -= 7;
                    }
                    if (
                        keysPressed.current.has("ArrowDown") ||
                        keysPressed.current.has("s") ||
                        keysPressed.current.has("S")
                    ) {
                        newY += 7;
                    }
                } else if (mouseYRef.current !== null) {
                    // Direct mouse position - ultra smooth, no interpolation lag
                    newY = mouseYRef.current;
                }

                return Math.max(
                    0,
                    Math.min(CANVAS_HEIGHT - PADDLE_HEIGHT, newY),
                );
            });

            // Improved AI movement with difficulty scaling
            setAiY((prev) => {
                // AI only reacts when ball is moving towards it
                if (ballVel.x > 0) {
                    // Predict where ball will be
                    const timeToReach =
                        (CANVAS_WIDTH - PADDLE_WIDTH - ballPos.x) / ballVel.x;
                    const predictedY = ballPos.y + ballVel.y * timeToReach;
                    const targetY = Math.max(
                        PADDLE_HEIGHT / 2,
                        Math.min(CANVAS_HEIGHT - PADDLE_HEIGHT / 2, predictedY),
                    );
                    const aiTarget = targetY - PADDLE_HEIGHT / 2;

                    // AI speed increases with rally count but has limits
                    const baseSpeed = 4.5;
                    const difficultyBonus = Math.min(
                        rallyCount.current * 0.3,
                        2,
                    );
                    const aiSpeed = baseSpeed + difficultyBonus;

                    // Add some randomness to make AI beatable
                    const error = (Math.random() - 0.5) * 20;
                    const adjustedDiff = aiTarget + error - prev;

                    let newY = prev;
                    if (Math.abs(adjustedDiff) > 5) {
                        newY += adjustedDiff > 0 ? aiSpeed : -aiSpeed;
                    }
                    return Math.max(
                        0,
                        Math.min(CANVAS_HEIGHT - PADDLE_HEIGHT, newY),
                    );
                }

                // Return to center when ball moving away
                const centerY = CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2;
                const returnDiff = centerY - prev;
                let newY = prev;
                if (Math.abs(returnDiff) > 2) {
                    newY += returnDiff > 0 ? 3 : -3;
                }
                return Math.max(
                    0,
                    Math.min(CANVAS_HEIGHT - PADDLE_HEIGHT, newY),
                );
            });

            // Ball movement
            setBallPos((prev) => {
                let newX = prev.x + ballVel.x;
                let newY = prev.y + ballVel.y;
                let newVelX = ballVel.x;
                let newVelY = ballVel.y;

                // Top and bottom collision
                if (newY <= 0 || newY >= CANVAS_HEIGHT - BALL_SIZE) {
                    newVelY = -newVelY;
                    newY = Math.max(
                        0,
                        Math.min(CANVAS_HEIGHT - BALL_SIZE, newY),
                    );
                }

                // Player paddle collision
                if (
                    newX <= PADDLE_WIDTH &&
                    newY + BALL_SIZE >= playerY &&
                    newY <= playerY + PADDLE_HEIGHT &&
                    newVelX < 0
                ) {
                    rallyCount.current++;
                    const paddleCenter = playerY + PADDLE_HEIGHT / 2;
                    const ballCenter = newY + BALL_SIZE / 2;
                    const hitPosition =
                        (ballCenter - paddleCenter) / (PADDLE_HEIGHT / 2);

                    newVelX = Math.min(
                        Math.abs(newVelX) * 1.08,
                        MAX_BALL_SPEED,
                    );
                    newVelY = hitPosition * 6;
                    newX = PADDLE_WIDTH;
                }

                // AI paddle collision
                if (
                    newX >= CANVAS_WIDTH - PADDLE_WIDTH - BALL_SIZE &&
                    newY + BALL_SIZE >= aiY &&
                    newY <= aiY + PADDLE_HEIGHT &&
                    newVelX > 0
                ) {
                    rallyCount.current++;
                    const paddleCenter = aiY + PADDLE_HEIGHT / 2;
                    const ballCenter = newY + BALL_SIZE / 2;
                    const hitPosition =
                        (ballCenter - paddleCenter) / (PADDLE_HEIGHT / 2);

                    newVelX = -Math.min(
                        Math.abs(newVelX) * 1.08,
                        MAX_BALL_SPEED,
                    );
                    newVelY = hitPosition * 6;
                    newX = CANVAS_WIDTH - PADDLE_WIDTH - BALL_SIZE;
                }

                // Score points
                if (newX < 0) {
                    setAiScore((prev) => {
                        const newScore = prev + 1;
                        if (newScore >= 5) {
                            setGameOver(true);
                            setShowNameInput(true);
                        }
                        return newScore;
                    });
                    resetBall();
                    return ballPos;
                }

                if (newX > CANVAS_WIDTH) {
                    setScore((prev) => prev + 10);
                    resetBall();
                    return ballPos;
                }

                setBallVel({ x: newVelX, y: newVelY });
                return { x: newX, y: newY };
            });
        }, 1000 / 60);

        return () => clearInterval(gameLoop);
    }, [ballPos, ballVel, playerY, aiY, score, aiScore, gameOver, isPaused]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.fillStyle = "#151932";
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        // Draw center line
        ctx.strokeStyle = "#2d3250";
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(CANVAS_WIDTH / 2, 0);
        ctx.lineTo(CANVAS_WIDTH / 2, CANVAS_HEIGHT);
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw paddles with glow effect
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#6366f1";
        ctx.fillStyle = "#6366f1";
        ctx.fillRect(0, playerY, PADDLE_WIDTH, PADDLE_HEIGHT);

        ctx.shadowColor = "#ef4444";
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(
            CANVAS_WIDTH - PADDLE_WIDTH,
            aiY,
            PADDLE_WIDTH,
            PADDLE_HEIGHT,
        );

        // Draw ball with glow
        ctx.shadowColor = "#f1f5f9";
        ctx.fillStyle = "#f1f5f9";
        ctx.fillRect(ballPos.x, ballPos.y, BALL_SIZE, BALL_SIZE);
        ctx.shadowBlur = 0;

        // Draw scores
        ctx.fillStyle = "#94a3b8";
        ctx.font = "bold 32px monospace";
        ctx.fillText(score.toString(), CANVAS_WIDTH / 4 - 20, 50);
        ctx.fillText(aiScore.toString(), (3 * CANVAS_WIDTH) / 4 - 20, 50);

        // Draw rally counter
        if (rallyCount.current > 5) {
            ctx.fillStyle = "#22c55e";
            ctx.font = "16px monospace";
            ctx.fillText(
                `Rally: ${rallyCount.current}`,
                CANVAS_WIDTH / 2 - 40,
                CANVAS_HEIGHT - 20,
            );
        }
    }, [playerY, aiY, ballPos, score, aiScore]);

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
                style={{ display: "block", cursor: "none" }}
            />
            <p
                style={{
                    marginTop: "1rem",
                    fontSize: "0.875rem",
                    color: "var(--text-muted)",
                    textAlign: "center",
                }}
            >
                {t("games.pong.controls")}
            </p>
        </motion.div>
    );

    return (
        <GameWrapper
            title={t("games.pong.name")}
            description={t("games.pong.description")}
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
            additionalControls={
                <div
                    style={{
                        marginTop: "1rem",
                        padding: "1rem",
                        background: "var(--bg-tertiary)",
                        borderRadius: "8px",
                        textAlign: "center",
                    }}
                >
                    <p
                        style={{
                            fontSize: "1.2rem",
                            marginBottom: "0.5rem",
                            color: "var(--danger)",
                        }}
                    >
                        AI: {aiScore}
                    </p>
                    <p
                        style={{
                            fontSize: "0.75rem",
                            color: "var(--text-muted)",
                        }}
                    >
                        {t("games.pong.firstTo5")}
                    </p>
                    {rallyCount.current > 10 && (
                        <p
                            style={{
                                fontSize: "0.875rem",
                                color: "var(--success)",
                                marginTop: "0.5rem",
                            }}
                        >
                            Rally: {rallyCount.current}
                        </p>
                    )}
                </div>
            }
        />
    );
}
