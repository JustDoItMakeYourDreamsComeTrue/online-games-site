import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useScoreStore } from "../../store/scoreStore";
import { GameWrapper } from "../../components/GameWrapper";

const ROWS = 20;
const COLS = 10;
const CELL_SIZE = 25;

type Cell = 0 | 1;
type Board = Cell[][];
type Tetromino = number[][];

const TETROMINOES: Tetromino[] = [
    [[1, 1, 1, 1]], // I
    [
        [1, 1],
        [1, 1],
    ], // O
    [
        [1, 1, 1],
        [0, 1, 0],
    ], // T
    [
        [1, 1, 1],
        [1, 0, 0],
    ], // L
    [
        [1, 1, 1],
        [0, 0, 1],
    ], // J
    [
        [1, 1, 0],
        [0, 1, 1],
    ], // S
    [
        [0, 1, 1],
        [1, 1, 0],
    ], // Z
];

const COLORS = [
    "#6366f1",
    "#8b5cf6",
    "#ec4899",
    "#f59e0b",
    "#10b981",
    "#3b82f6",
    "#ef4444",
];

export function TetrisGame() {
    const { t } = useTranslation();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [board, setBoard] = useState<Board>(() =>
        Array(ROWS)
            .fill(null)
            .map(() => Array(COLS).fill(0)),
    );
    const [currentPiece, setCurrentPiece] = useState<Tetromino>(TETROMINOES[0]);
    const [piecePos, setPiecePos] = useState({ x: 4, y: 0 });
    const [pieceColor, setPieceColor] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [score, setScore] = useState(0);
    const [playerName, setPlayerName] = useState("");
    const [showNameInput, setShowNameInput] = useState(false);
    const addScore = useScoreStore((state) => state.addScore);
    const [mouseX, setMouseX] = useState<number | null>(null);

    const createNewPiece = () => {
        const index = Math.floor(Math.random() * TETROMINOES.length);
        setCurrentPiece(TETROMINOES[index]);
        setPiecePos({ x: 4, y: 0 });
        setPieceColor(index);
    };

    const checkCollision = (
        piece: Tetromino,
        pos: { x: number; y: number },
        boardToCheck = board,
    ): boolean => {
        for (let y = 0; y < piece.length; y++) {
            for (let x = 0; x < piece[y].length; x++) {
                if (piece[y][x]) {
                    const newX = pos.x + x;
                    const newY = pos.y + y;
                    if (newX < 0 || newX >= COLS || newY >= ROWS) return true;
                    if (newY >= 0 && boardToCheck[newY][newX]) return true;
                }
            }
        }
        return false;
    };

    const rotatePiece = (piece: Tetromino): Tetromino => {
        return piece[0].map((_, i) => piece.map((row) => row[i]).reverse());
    };

    const mergePiece = () => {
        const newBoard = board.map((row) => [...row]);
        currentPiece.forEach((row, y) => {
            row.forEach((cell, x) => {
                if (cell) {
                    const boardY = piecePos.y + y;
                    const boardX = piecePos.x + x;
                    if (boardY >= 0) {
                        newBoard[boardY][boardX] = 1;
                    }
                }
            });
        });
        return newBoard;
    };

    const clearLines = (
        boardToClear: Board,
    ): { newBoard: Board; linesCleared: number } => {
        const newBoard = boardToClear.filter((row) =>
            row.some((cell) => cell === 0),
        );
        const linesCleared = ROWS - newBoard.length;
        while (newBoard.length < ROWS) {
            newBoard.unshift(Array(COLS).fill(0));
        }
        return { newBoard, linesCleared };
    };

    const moveDown = () => {
        const newPos = { x: piecePos.x, y: piecePos.y + 1 };
        if (!checkCollision(currentPiece, newPos)) {
            setPiecePos(newPos);
        } else {
            const mergedBoard = mergePiece();
            const { newBoard, linesCleared } = clearLines(mergedBoard);
            setBoard(newBoard);
            setScore((prev) => prev + linesCleared * 100 + 10);

            const nextPiece =
                TETROMINOES[Math.floor(Math.random() * TETROMINOES.length)];
            if (checkCollision(nextPiece, { x: 4, y: 0 }, newBoard)) {
                setGameOver(true);
                setShowNameInput(true);
            } else {
                createNewPiece();
            }
        }
    };

    const moveHorizontal = (dir: number) => {
        const newPos = { x: piecePos.x + dir, y: piecePos.y };
        if (!checkCollision(currentPiece, newPos)) {
            setPiecePos(newPos);
        }
    };

    const rotate = () => {
        const rotated = rotatePiece(currentPiece);
        if (!checkCollision(rotated, piecePos)) {
            setCurrentPiece(rotated);
        }
    };

    const resetGame = () => {
        setBoard(
            Array(ROWS)
                .fill(null)
                .map(() => Array(COLS).fill(0)),
        );
        createNewPiece();
        setGameOver(false);
        setIsPaused(false);
        setScore(0);
        setShowNameInput(false);
    };

    const saveScore = () => {
        if (playerName.trim()) {
            addScore({
                gameId: "tetris",
                playerName: playerName.trim(),
                score,
            });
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
                case "ArrowLeft":
                case "a":
                case "A":
                    moveHorizontal(-1);
                    break;
                case "ArrowRight":
                case "d":
                case "D":
                    moveHorizontal(1);
                    break;
                case "ArrowDown":
                case "s":
                case "S":
                    moveDown();
                    break;
                case "ArrowUp":
                case "w":
                case "W":
                    rotate();
                    break;
            }
        };

        const handleMouseMove = (e: MouseEvent) => {
            if (gameOver || isPaused) return;
            const canvas = canvasRef.current;
            if (!canvas) return;
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            setMouseX(x);
        };

        const handleCanvasClick = () => {
            if (gameOver || isPaused) return;
            rotate();
        };

        window.addEventListener("keydown", handleKeyPress);
        const canvas = canvasRef.current;
        if (canvas) {
            canvas.addEventListener("mousemove", handleMouseMove);
            canvas.addEventListener("click", handleCanvasClick);
        }

        return () => {
            window.removeEventListener("keydown", handleKeyPress);
            if (canvas) {
                canvas.removeEventListener("mousemove", handleMouseMove);
                canvas.removeEventListener("click", handleCanvasClick);
            }
        };
    }, [piecePos, currentPiece, gameOver, isPaused]);

    useEffect(() => {
        if (gameOver || isPaused) return;
        const interval = setInterval(moveDown, 500);
        return () => clearInterval(interval);
    }, [piecePos, currentPiece, board, gameOver, isPaused]);

    // Mouse control for horizontal movement - improved
    useEffect(() => {
        if (mouseX === null || gameOver || isPaused) return;

        const pieceCenter =
            (piecePos.x + currentPiece[0].length / 2) * CELL_SIZE;
        const diff = mouseX - pieceCenter;

        if (Math.abs(diff) > CELL_SIZE * 2) {
            const dir = diff > 0 ? 1 : -1;
            const newPos = { x: piecePos.x + dir, y: piecePos.y };
            if (!checkCollision(currentPiece, newPos)) {
                setPiecePos(newPos);
            }
        }
    }, [mouseX, gameOver, isPaused, currentPiece, checkCollision]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.fillStyle = "#151932";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        board.forEach((row, y) => {
            row.forEach((cell, x) => {
                if (cell) {
                    ctx.fillStyle = "#6366f1";
                    ctx.fillRect(
                        x * CELL_SIZE,
                        y * CELL_SIZE,
                        CELL_SIZE - 1,
                        CELL_SIZE - 1,
                    );
                }
            });
        });

        currentPiece.forEach((row, y) => {
            row.forEach((cell, x) => {
                if (cell) {
                    ctx.fillStyle = COLORS[pieceColor];
                    ctx.fillRect(
                        (piecePos.x + x) * CELL_SIZE,
                        (piecePos.y + y) * CELL_SIZE,
                        CELL_SIZE - 1,
                        CELL_SIZE - 1,
                    );
                }
            });
        });

        ctx.strokeStyle = "#1e2139";
        for (let i = 0; i <= ROWS; i++) {
            ctx.beginPath();
            ctx.moveTo(0, i * CELL_SIZE);
            ctx.lineTo(COLS * CELL_SIZE, i * CELL_SIZE);
            ctx.stroke();
        }
        for (let i = 0; i <= COLS; i++) {
            ctx.beginPath();
            ctx.moveTo(i * CELL_SIZE, 0);
            ctx.lineTo(i * CELL_SIZE, ROWS * CELL_SIZE);
            ctx.stroke();
        }
    }, [board, currentPiece, piecePos, pieceColor]);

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
                width={COLS * CELL_SIZE}
                height={ROWS * CELL_SIZE}
                style={{ display: "block" }}
            />
        </motion.div>
    );

    return (
        <GameWrapper
            title={t("games.tetris.name")}
            description={t("games.tetris.description")}
            controls={t("games.tetris.controls")}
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
