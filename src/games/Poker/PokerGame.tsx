import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useScoreStore } from "../../store/scoreStore";

const SUITS = ["♥", "♦", "♣", "♠"];
const RANKS = [
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "J",
    "Q",
    "K",
    "A",
];

interface Card {
    suit: string;
    rank: string;
}

const createDeck = (): Card[] => {
    const deck: Card[] = [];
    for (const suit of SUITS) {
        for (const rank of RANKS) {
            deck.push({ suit, rank });
        }
    }
    return deck.sort(() => Math.random() - 0.5);
};

const evaluateHand = (cards: Card[]): { name: string; value: number } => {
    if (cards.length !== 5) return { name: "Invalid Hand", value: -1 };

    const ranks = cards.map((c) => RANKS.indexOf(c.rank));
    const suits = cards.map((c) => c.suit);

    // Count occurrences of each rank
    const rankCounts = ranks.reduce(
        (acc, rank) => {
            acc[rank] = (acc[rank] || 0) + 1;
            return acc;
        },
        {} as Record<number, number>,
    );

    const counts = Object.values(rankCounts).sort((a, b) => b - a);

    // Check for flush: all 5 cards must have the same suit
    const uniqueSuits = new Set(suits);
    const isFlush = uniqueSuits.size === 1;

    // Check for straight: all cards in sequence
    const sortedRanks = [...ranks].sort((a, b) => a - b);
    const isStraight = sortedRanks.every((r, i) => {
        if (i === 0) return true;
        return r === sortedRanks[i - 1] + 1;
    });

    // Special case: A-2-3-4-5 straight (Wheel)
    const isWheel =
        sortedRanks[0] === 0 &&
        sortedRanks[1] === 1 &&
        sortedRanks[2] === 2 &&
        sortedRanks[3] === 3 &&
        sortedRanks[4] === 12;
    const isStraightFinal = isStraight || isWheel;

    // Evaluate hand
    if (isStraightFinal && isFlush) return { name: "Straight Flush", value: 8 };
    if (counts[0] === 4) return { name: "Four of a Kind", value: 7 };
    if (counts[0] === 3 && counts[1] === 2)
        return { name: "Full House", value: 6 };
    if (isFlush) return { name: "Flush", value: 5 };
    if (isStraightFinal) return { name: "Straight", value: 4 };
    if (counts[0] === 3) return { name: "Three of a Kind", value: 3 };
    if (counts[0] === 2 && counts[1] === 2)
        return { name: "Two Pair", value: 2 };
    if (counts[0] === 2) return { name: "One Pair", value: 1 };
    return { name: "High Card", value: 0 };
};

export function PokerGame() {
    const { t } = useTranslation();
    const [deck, setDeck] = useState<Card[]>(createDeck());
    const [playerHand, setPlayerHand] = useState<Card[]>(deck.slice(0, 5));
    const [dealerHand, setDealerHand] = useState<Card[]>(deck.slice(5, 10));
    const [score, setScore] = useState(100);
    const [bet, setBet] = useState(10);
    const [result, setResult] = useState<string>("");
    const [showHands, setShowHands] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [playerName, setPlayerName] = useState("");
    const [showNameInput, setShowNameInput] = useState(false);
    const addScore = useScoreStore((state) => state.addScore);

    const dealNewHand = () => {
        const newDeck = createDeck();
        setDeck(newDeck);
        setPlayerHand(newDeck.slice(0, 5));
        setDealerHand(newDeck.slice(5, 10));
        setShowHands(false);
        setResult("");
    };

    const placeBet = (amount: number) => {
        if (score < amount) return;
        setBet(amount);
    };

    const showdown = () => {
        setShowHands(true);
        const playerEval = evaluateHand(playerHand);
        const dealerEval = evaluateHand(dealerHand);

        let newScore = score;
        let resultText = "";

        if (playerEval.value > dealerEval.value) {
            newScore += bet;
            resultText = `${t("games.poker.youWin")} ${playerEval.name}! +${bet}`;
        } else if (playerEval.value < dealerEval.value) {
            newScore -= bet;
            resultText = `${t("games.poker.dealerWins")} ${dealerEval.name}! -${bet}`;
        } else {
            resultText = `${t("games.poker.push")} ${playerEval.name}`;
        }

        setScore(newScore);
        setResult(resultText);

        if (newScore <= 0) {
            setGameOver(true);
            setShowNameInput(true);
        }
    };

    const resetGame = () => {
        setScore(100);
        setBet(10);
        dealNewHand();
        setGameOver(false);
        setShowNameInput(false);
    };

    const saveScore = () => {
        if (playerName.trim()) {
            addScore({ gameId: "poker", playerName: playerName.trim(), score });
            setShowNameInput(false);
        }
    };

    const CardComponent = ({
        card,
        hidden,
    }: {
        card: Card;
        hidden?: boolean;
    }) => (
        <motion.div
            whileHover={{ scale: 1.05 }}
            style={{
                width: "80px",
                height: "110px",
                background: hidden ? "var(--accent-primary)" : "white",
                borderRadius: "8px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.5rem",
                fontWeight: "bold",
                color: hidden
                    ? "white"
                    : card.suit === "♥" || card.suit === "♦"
                      ? "#ef4444"
                      : "black",
                border: "2px solid var(--border-color)",
                boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
            }}
        >
            {!hidden && (
                <>
                    <div>{card.rank}</div>
                    <div style={{ fontSize: "2rem" }}>{card.suit}</div>
                </>
            )}
            {hidden && <div style={{ fontSize: "3rem" }}></div>}
        </motion.div>
    );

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
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                    fontSize: "3rem",
                    marginBottom: "2rem",
                    background:
                        "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                }}
            >
                {t("games.poker.name")}
            </motion.h1>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                    background: "var(--bg-secondary)",
                    padding: "2rem",
                    borderRadius: "16px",
                    border: "2px solid var(--border-color)",
                    maxWidth: "800px",
                    width: "100%",
                }}
            >
                {/* Score Display */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "2rem",
                        padding: "1rem",
                        background: "var(--bg-tertiary)",
                        borderRadius: "8px",
                    }}
                >
                    <span style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                        {t("games.poker.chips")}: {score}
                    </span>
                    <span style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                        {t("games.poker.bet")}: {bet}
                    </span>
                </div>

                {/* Dealer Hand */}
                <div style={{ marginBottom: "2rem" }}>
                    <h3 style={{ marginBottom: "1rem" }}>
                        {t("games.poker.dealer")}
                    </h3>
                    <div
                        style={{
                            display: "flex",
                            gap: "0.5rem",
                            justifyContent: "center",
                        }}
                    >
                        {dealerHand.map((card, i) => (
                            <CardComponent
                                key={i}
                                card={card}
                                hidden={!showHands}
                            />
                        ))}
                    </div>
                    {showHands && (
                        <p
                            style={{
                                marginTop: "0.5rem",
                                textAlign: "center",
                                color: "var(--text-secondary)",
                            }}
                        >
                            {evaluateHand(dealerHand).name}
                        </p>
                    )}
                </div>

                {/* Player Hand */}
                <div style={{ marginBottom: "2rem" }}>
                    <h3 style={{ marginBottom: "1rem" }}>
                        {t("games.poker.yourHand")}
                    </h3>
                    <div
                        style={{
                            display: "flex",
                            gap: "0.5rem",
                            justifyContent: "center",
                        }}
                    >
                        {playerHand.map((card, i) => (
                            <CardComponent key={i} card={card} />
                        ))}
                    </div>
                    <p
                        style={{
                            marginTop: "0.5rem",
                            textAlign: "center",
                            color: "var(--accent-primary)",
                            fontWeight: "bold",
                        }}
                    >
                        {evaluateHand(playerHand).name}
                    </p>
                </div>

                {/* Result */}
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{
                            padding: "1rem",
                            background: "var(--accent-primary)",
                            borderRadius: "8px",
                            textAlign: "center",
                            fontSize: "1.25rem",
                            fontWeight: "bold",
                            marginBottom: "1rem",
                        }}
                    >
                        {result}
                    </motion.div>
                )}

                {/* Betting Controls */}
                {!showHands && (
                    <div style={{ marginBottom: "1rem" }}>
                        <h4 style={{ marginBottom: "0.5rem" }}>
                            {t("games.poker.placeBet")}:
                        </h4>
                        <div
                            style={{
                                display: "flex",
                                gap: "0.5rem",
                                flexWrap: "wrap",
                            }}
                        >
                            {[10, 20, 50, 100].map((amount) => (
                                <button
                                    key={amount}
                                    onClick={() => placeBet(amount)}
                                    disabled={score < amount}
                                    style={{
                                        padding: "0.75rem 1.5rem",
                                        background:
                                            bet === amount
                                                ? "var(--accent-primary)"
                                                : "var(--bg-tertiary)",
                                        color: "white",
                                        borderRadius: "8px",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {amount}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Action Buttons */}
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                    {!showHands ? (
                        <button
                            onClick={showdown}
                            disabled={gameOver}
                            style={{
                                flex: 1,
                                padding: "1rem",
                                background: "var(--success)",
                                color: "white",
                                borderRadius: "8px",
                                fontSize: "1rem",
                                fontWeight: "bold",
                            }}
                        >
                            Show Cards
                        </button>
                    ) : (
                        <button
                            onClick={dealNewHand}
                            disabled={gameOver}
                            style={{
                                flex: 1,
                                padding: "1rem",
                                background: "var(--accent-secondary)",
                                color: "white",
                                borderRadius: "8px",
                                fontSize: "1rem",
                                fontWeight: "bold",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "0.5rem",
                            }}
                        >
                            <RotateCcw size={20} />
                            {t("games.poker.newHand")}
                        </button>
                    )}

                    <button
                        onClick={resetGame}
                        style={{
                            flex: 1,
                            padding: "1rem",
                            background: "var(--bg-tertiary)",
                            color: "var(--text-primary)",
                            borderRadius: "8px",
                            fontSize: "1rem",
                        }}
                    >
                        {t("common.restart")}
                    </button>
                </div>

                <Link
                    to="/"
                    style={{
                        textDecoration: "none",
                        display: "block",
                        marginTop: "1rem",
                    }}
                >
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

                {/* Save Score Modal */}
                {gameOver && showNameInput && (
                    <div
                        style={{
                            marginTop: "2rem",
                            padding: "1rem",
                            background: "var(--bg-tertiary)",
                            borderRadius: "8px",
                        }}
                    >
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
                                background: "var(--bg-secondary)",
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
    );
}
