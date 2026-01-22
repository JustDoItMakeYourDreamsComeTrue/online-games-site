import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Circle, Square, Triangle, Star, Heart, Diamond } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useScoreStore } from "../../store/scoreStore";
import { GameWrapper } from "../../components/GameWrapper";

const GRID_SIZE = 8;

interface GemType {
    id: number;
    Icon: LucideIcon;
    color: string;
}

const GEM_TYPES: GemType[] = [
    { id: 0, Icon: Circle, color: "#ef4444" }, // ???????
    { id: 1, Icon: Square, color: "#3b82f6" }, // ?????
    { id: 2, Icon: Triangle, color: "#22c55e" }, // ???????
    { id: 3, Icon: Star, color: "#eab308" }, // ??????
    { id: 4, Icon: Heart, color: "#ec4899" }, // ???????
    { id: 5, Icon: Diamond, color: "#a855f7" }, // ??????????
];

type Grid = number[][];

const createInitialGrid = (): Grid => {
    let grid: Grid;
    do {
        grid = Array(GRID_SIZE)
            .fill(null)
            .map(() =>
                Array(GRID_SIZE)
                    .fill(null)
                    .map(() => Math.floor(Math.random() * GEM_TYPES.length)),
            );
    } while (hasMatches(grid));
    return grid;
};

const hasMatches = (grid: Grid): boolean => {
    // Check horizontal matches
    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE - 2; col++) {
            if (
                grid[row][col] === grid[row][col + 1] &&
                grid[row][col] === grid[row][col + 2]
            ) {
                return true;
            }
        }
    }

    // Check vertical matches
    for (let col = 0; col < GRID_SIZE; col++) {
        for (let row = 0; row < GRID_SIZE - 2; row++) {
            if (
                grid[row][col] === grid[row + 1][col] &&
                grid[row][col] === grid[row + 2][col]
            ) {
                return true;
            }
        }
    }

    return false;
};

export function Match3Game() {
    const { t } = useTranslation();
    const [grid, setGrid] = useState<Grid>(createInitialGrid());
    const [selected, setSelected] = useState<[number, number] | null>(null);
    const [score, setScore] = useState(0);
    const [moves, setMoves] = useState(30);
    const [gameOver, setGameOver] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [playerName, setPlayerName] = useState("");
    const [showNameInput, setShowNameInput] = useState(false);
    const [animating, setAnimating] = useState(false);
    const [fallingGems, setFallingGems] = useState<Set<string>>(new Set());
    const addScore = useScoreStore((state) => state.addScore);

    const findMatches = useCallback((gridToCheck: Grid): Set<string> => {
        const matches = new Set<string>();

        // Check horizontal matches (3 or more)
        for (let row = 0; row < GRID_SIZE; row++) {
            for (let col = 0; col < GRID_SIZE - 2; col++) {
                const gemType = gridToCheck[row][col];
                if (gemType === -1) continue;

                let matchLength = 1;
                for (
                    let k = col + 1;
                    k < GRID_SIZE && gridToCheck[row][k] === gemType;
                    k++
                ) {
                    matchLength++;
                }

                if (matchLength >= 3) {
                    for (let k = 0; k < matchLength; k++) {
                        matches.add(`${row},${col + k}`);
                    }
                }
            }
        }

        // Check vertical matches (3 or more)
        for (let col = 0; col < GRID_SIZE; col++) {
            for (let row = 0; row < GRID_SIZE - 2; row++) {
                const gemType = gridToCheck[row][col];
                if (gemType === -1) continue;

                let matchLength = 1;
                for (
                    let k = row + 1;
                    k < GRID_SIZE && gridToCheck[k][col] === gemType;
                    k++
                ) {
                    matchLength++;
                }

                if (matchLength >= 3) {
                    for (let k = 0; k < matchLength; k++) {
                        matches.add(`${row + k},${col}`);
                    }
                }
            }
        }

        return matches;
    }, []);

    const removeMatchesAndDrop = useCallback(
        (gridToUpdate: Grid): { newGrid: Grid; matchCount: number } => {
            const matches = findMatches(gridToUpdate);
            if (matches.size === 0) {
                return { newGrid: gridToUpdate, matchCount: 0 };
            }

            // Track falling gems
            const falling = new Set<string>();

            // Remove matches
            const newGrid = gridToUpdate.map((row, r) =>
                row.map((cell, c) => (matches.has(`${r},${c}`) ? -1 : cell)),
            );

            // Drop gems
            for (let col = 0; col < GRID_SIZE; col++) {
                let emptyRow = GRID_SIZE - 1;
                for (let row = GRID_SIZE - 1; row >= 0; row--) {
                    if (newGrid[row][col] !== -1) {
                        if (emptyRow !== row) {
                            falling.add(`${emptyRow},${col}`);
                        }
                        newGrid[emptyRow][col] = newGrid[row][col];
                        if (emptyRow !== row) {
                            newGrid[row][col] = -1;
                        }
                        emptyRow--;
                    }
                }

                // Fill empty spaces with new gems
                for (let row = 0; row <= emptyRow; row++) {
                    newGrid[row][col] = Math.floor(
                        Math.random() * GEM_TYPES.length,
                    );
                    falling.add(`${row},${col}`);
                }
            }

            setFallingGems(falling);
            setTimeout(() => setFallingGems(new Set()), 400);

            return { newGrid, matchCount: matches.size };
        },
        [findMatches],
    );

    const processMatches = useCallback(() => {
        setAnimating(true);

        setGrid((prevGrid) => {
            let currentGrid = prevGrid.map((row) => [...row]);
            let totalMatches = 0;

            // Keep removing matches until no more matches exist
            let iterations = 0;
            const maxIterations = 10;

            while (iterations < maxIterations) {
                const { newGrid, matchCount } =
                    removeMatchesAndDrop(currentGrid);
                if (matchCount === 0) break;

                totalMatches += matchCount;
                currentGrid = newGrid;
                iterations++;
            }

            if (totalMatches > 0) {
                setScore((prev) => prev + totalMatches * 10);
            }

            return currentGrid;
        });

        setTimeout(() => setAnimating(false), 300);
    }, [removeMatchesAndDrop]);

    const handleGemClick = (row: number, col: number) => {
        if (gameOver || isPaused || animating || moves <= 0) return;

        if (!selected) {
            setSelected([row, col]);
            return;
        }

        const [selectedRow, selectedCol] = selected;

        // Check if gems are adjacent
        const isAdjacent =
            (Math.abs(row - selectedRow) === 1 && col === selectedCol) ||
            (Math.abs(col - selectedCol) === 1 && row === selectedRow);

        if (!isAdjacent) {
            setSelected([row, col]);
            return;
        }

        // Swap gems
        const newGrid = grid.map((r) => [...r]);
        [newGrid[row][col], newGrid[selectedRow][selectedCol]] = [
            newGrid[selectedRow][selectedCol],
            newGrid[row][col],
        ];

        // Check if swap creates matches
        const matches = findMatches(newGrid);
        if (matches.size > 0) {
            setGrid(newGrid);
            setMoves((prev) => prev - 1);
            setSelected(null);

            // Process matches after a short delay
            setTimeout(() => processMatches(), 200);

            if (moves - 1 <= 0) {
                setGameOver(true);
                setShowNameInput(true);
            }
        } else {
            // Swap back if no matches
            setSelected(null);
        }
    };

    const resetGame = () => {
        setGrid(createInitialGrid());
        setScore(0);
        setMoves(30);
        setGameOver(false);
        setIsPaused(false);
        setShowNameInput(false);
        setSelected(null);
    };

    const saveScore = () => {
        if (playerName.trim()) {
            addScore({
                gameId: "match3",
                playerName: playerName.trim(),
                score,
            });
            setShowNameInput(false);
        }
    };

    // Check for matches on mount
    useEffect(() => {
        const matches = findMatches(grid);
        if (matches.size > 0) {
            processMatches();
        }
    }, []);

    return (
        <GameWrapper
            title={t("games.match3.name")}
            description={t("games.match3.description")}
            score={score}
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
                        padding: "1rem",
                        background: "var(--bg-tertiary)",
                        borderRadius: "8px",
                        textAlign: "center",
                    }}
                >
                    <p style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>
                        {t("common.moves")}: {moves}
                    </p>
                    <p
                        style={{
                            fontSize: "0.875rem",
                            color: "var(--text-muted)",
                        }}
                    >
                        {t("games.match3.hint")}
                    </p>
                </div>
            }
            gameCanvas={
                <div
                    style={{
                        background: "var(--bg-secondary)",
                        padding: "1rem",
                        borderRadius: "16px",
                        border: "2px solid var(--border-color)",
                    }}
                >
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: `repeat(${GRID_SIZE}, 70px)`,
                            gridTemplateRows: `repeat(${GRID_SIZE}, 70px)`,
                            gap: "8px",
                            background: "var(--bg-tertiary)",
                            padding: "16px",
                            borderRadius: "12px",
                        }}
                    >
                        {grid.map((row, rowIndex) =>
                            row.map((gemTypeId, colIndex) => {
                                const gem = GEM_TYPES[gemTypeId];
                                const isSelected =
                                    selected &&
                                    selected[0] === rowIndex &&
                                    selected[1] === colIndex;

                                const isFalling = fallingGems.has(
                                    `${rowIndex},${colIndex}`,
                                );

                                return (
                                    <motion.div
                                        key={`${rowIndex}-${colIndex}`}
                                        initial={{
                                            scale: 0,
                                            opacity: 0,
                                            y: -100,
                                        }}
                                        animate={{
                                            scale: isSelected ? 1.2 : 1,
                                            opacity: 1,
                                            y: isFalling ? [0, -15, 0] : 0,
                                        }}
                                        whileHover={{ scale: 1.15, y: -5 }}
                                        whileTap={{ scale: 0.85 }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 400,
                                            damping: 25,
                                        }}
                                        onClick={() =>
                                            handleGemClick(rowIndex, colIndex)
                                        }
                                        style={{
                                            width: "70px",
                                            height: "70px",
                                            background: isSelected
                                                ? "radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, rgba(139, 92, 246, 0.1) 100%)"
                                                : "rgba(30, 41, 59, 0.5)",
                                            backdropFilter: "blur(10px)",
                                            borderRadius: "50%",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            cursor:
                                                gameOver ||
                                                isPaused ||
                                                animating
                                                    ? "not-allowed"
                                                    : "pointer",
                                            border: isSelected
                                                ? "4px solid var(--accent-secondary)"
                                                : "3px solid rgba(100, 116, 139, 0.3)",
                                            boxShadow: isSelected
                                                ? "0 8px 32px rgba(99, 102, 241, 0.6), 0 0 40px rgba(99, 102, 241, 0.4), inset 0 0 20px rgba(139, 92, 246, 0.3)"
                                                : "0 4px 12px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.1)",
                                            position: "relative",
                                            overflow: "visible",
                                        }}
                                    >
                                        {/* Glow ring for selected */}
                                        {isSelected && (
                                            <motion.div
                                                animate={{
                                                    scale: [1, 1.3, 1],
                                                    opacity: [0.5, 0.8, 0.5],
                                                }}
                                                transition={{
                                                    duration: 1.5,
                                                    repeat: Infinity,
                                                }}
                                                style={{
                                                    position: "absolute",
                                                    width: "100%",
                                                    height: "100%",
                                                    borderRadius: "50%",
                                                    border: "2px solid var(--accent-primary)",
                                                    pointerEvents: "none",
                                                }}
                                            />
                                        )}

                                        {/* Icon container */}
                                        <motion.div
                                            animate={{
                                                rotate: animating
                                                    ? [0, 360]
                                                    : isSelected
                                                      ? [0, -15, 15, -10, 10, 0]
                                                      : 0,
                                                scale: animating
                                                    ? [1, 1.3, 0.8, 1]
                                                    : isSelected
                                                      ? 1.1
                                                      : 1,
                                            }}
                                            transition={{
                                                duration: animating ? 0.6 : 0.5,
                                            }}
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                            }}
                                        >
                                            <gem.Icon
                                                size={42}
                                                color={gem.color}
                                                strokeWidth={3}
                                                fill={gem.color}
                                                style={{
                                                    filter: isSelected
                                                        ? `drop-shadow(0 0 12px ${gem.color}) drop-shadow(0 0 20px ${gem.color})`
                                                        : `drop-shadow(0 2px 4px rgba(0,0,0,0.4))`,
                                                }}
                                            />
                                        </motion.div>
                                    </motion.div>
                                );
                            }),
                        )}
                    </div>
                </div>
            }
        />
    );
}
