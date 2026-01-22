import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Check, X } from "lucide-react";
import { useScoreStore } from "../../store/scoreStore";

interface Question {
    question: string;
    options: string[];
    correct: number;
    category: string;
}

const QUESTIONS_EN: Question[] = [
    {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2,
        category: "Geography",
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1,
        category: "Science",
    },
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "22"],
        correct: 1,
        category: "Math",
    },
    {
        question: "Who painted the Mona Lisa?",
        options: ["Van Gogh", "Picasso", "Da Vinci", "Rembrandt"],
        correct: 2,
        category: "Art",
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correct: 3,
        category: "Geography",
    },
    {
        question: "Which programming language is known for web development?",
        options: ["Python", "JavaScript", "C++", "Java"],
        correct: 1,
        category: "Tech",
    },
    {
        question: "How many continents are there?",
        options: ["5", "6", "7", "8"],
        correct: 2,
        category: "Geography",
    },
    {
        question: "What is the speed of light?",
        options: [
            "299,792 km/s",
            "150,000 km/s",
            "500,000 km/s",
            "1,000,000 km/s",
        ],
        correct: 0,
        category: "Science",
    },
    {
        question: 'Who wrote "Romeo and Juliet"?',
        options: ["Dickens", "Shakespeare", "Hemingway", "Tolstoy"],
        correct: 1,
        category: "Literature",
    },
    {
        question: "What is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        correct: 2,
        category: "Math",
    },
    {
        question: "In what year did World War II end?",
        options: ["1943", "1944", "1945", "1946"],
        correct: 2,
        category: "History",
    },
    {
        question: "What is the chemical symbol for gold?",
        options: ["Go", "Au", "Gd", "Ag"],
        correct: 1,
        category: "Science",
    },
    {
        question: "How many keys does a standard piano have?",
        options: ["76", "82", "88", "92"],
        correct: 2,
        category: "Music",
    },
    {
        question: "What is the tallest mountain in the world?",
        options: ["K2", "Kangchenjunga", "Mount Everest", "Lhotse"],
        correct: 2,
        category: "Geography",
    },
    {
        question: "Who developed the theory of relativity?",
        options: ["Newton", "Einstein", "Hawking", "Bohr"],
        correct: 1,
        category: "Science",
    },
    {
        question: "What is the largest mammal in the world?",
        options: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
        correct: 1,
        category: "Biology",
    },
    {
        question: "In which year was the first iPhone released?",
        options: ["2005", "2006", "2007", "2008"],
        correct: 2,
        category: "Tech",
    },
    {
        question: "What is the capital of Japan?",
        options: ["Osaka", "Kyoto", "Tokyo", "Hiroshima"],
        correct: 2,
        category: "Geography",
    },
    {
        question: "How many sides does a hexagon have?",
        options: ["5", "6", "7", "8"],
        correct: 1,
        category: "Math",
    },
    {
        question: 'Who painted "The Starry Night"?',
        options: ["Monet", "Van Gogh", "Picasso", "Dali"],
        correct: 1,
        category: "Art",
    },
    {
        question: "What is the hardest natural substance on Earth?",
        options: ["Gold", "Iron", "Diamond", "Platinum"],
        correct: 2,
        category: "Science",
    },
    {
        question: "How many strings does a standard guitar have?",
        options: ["4", "5", "6", "7"],
        correct: 2,
        category: "Music",
    },
    {
        question: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        correct: 2,
        category: "Geography",
    },
    {
        question: 'Who wrote "1984"?',
        options: ["Huxley", "Orwell", "Bradbury", "Asimov"],
        correct: 1,
        category: "Literature",
    },
    {
        question: "What is the boiling point of water at sea level?",
        options: ["90°C", "95°C", "100°C", "105°C"],
        correct: 2,
        category: "Science",
    },
    {
        question: "How many bones are in the human body?",
        options: ["196", "206", "216", "226"],
        correct: 1,
        category: "Biology",
    },
    {
        question: "What is the largest country by area?",
        options: ["Canada", "China", "USA", "Russia"],
        correct: 3,
        category: "Geography",
    },
    {
        question: "Who invented the telephone?",
        options: ["Edison", "Tesla", "Bell", "Marconi"],
        correct: 2,
        category: "History",
    },
    {
        question: "What is the square root of 144?",
        options: ["10", "11", "12", "13"],
        correct: 2,
        category: "Math",
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        correct: 2,
        category: "Biology",
    },
    {
        question: "What is the currency of Japan?",
        options: ["Yuan", "Won", "Yen", "Ringgit"],
        correct: 2,
        category: "Geography",
    },
    {
        question: 'Who is known as the "Father of Computers"?',
        options: ["Bill Gates", "Steve Jobs", "Charles Babbage", "Alan Turing"],
        correct: 2,
        category: "Tech",
    },
    {
        question: "What is the freezing point of water?",
        options: ["-5°C", "0°C", "5°C", "10°C"],
        correct: 1,
        category: "Science",
    },
    {
        question: "How many players are on a soccer team?",
        options: ["9", "10", "11", "12"],
        correct: 2,
        category: "Sports",
    },
    {
        question: "What is the smallest planet in our solar system?",
        options: ["Mars", "Venus", "Mercury", "Pluto"],
        correct: 2,
        category: "Science",
    },
    {
        question: 'Who painted "The Last Supper"?',
        options: ["Michelangelo", "Da Vinci", "Raphael", "Botticelli"],
        correct: 1,
        category: "Art",
    },
    {
        question: "What is the longest river in the world?",
        options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
        correct: 1,
        category: "Geography",
    },
    {
        question: "How many chambers does the human heart have?",
        options: ["2", "3", "4", "5"],
        correct: 2,
        category: "Biology",
    },
    {
        question: "What year did the Titanic sink?",
        options: ["1910", "1911", "1912", "1913"],
        correct: 2,
        category: "History",
    },
    {
        question: "What is the value of Pi (approximately)?",
        options: ["2.14", "3.14", "4.14", "5.14"],
        correct: 1,
        category: "Math",
    },
];

const QUESTIONS_RU: Question[] = [
    {
        question: "Какая столица Франции?",
        options: ["Лондон", "Берлин", "Париж", "Мадрид"],
        correct: 2,
        category: "География",
    },
    {
        question: "Какую планету называют Красной?",
        options: ["Венера", "Марс", "Юпитер", "Сатурн"],
        correct: 1,
        category: "Наука",
    },
    {
        question: "Сколько будет 2 + 2?",
        options: ["3", "4", "5", "22"],
        correct: 1,
        category: "Математика",
    },
    {
        question: "Кто написал Мону Лизу?",
        options: ["Ван Гог", "Пикассо", "Да Винчи", "Рембрандт"],
        correct: 2,
        category: "Искусство",
    },
    {
        question: "Какой самый большой океан на Земле?",
        options: ["Атлантический", "Индийский", "Северный Ледовитый", "Тихий"],
        correct: 3,
        category: "География",
    },
    {
        question: "Какой язык программирования известен для веб-разработки?",
        options: ["Python", "JavaScript", "C++", "Java"],
        correct: 1,
        category: "Технологии",
    },
    {
        question: "Сколько континентов на Земле?",
        options: ["5", "6", "7", "8"],
        correct: 2,
        category: "География",
    },
    {
        question: "Какая скорость света?",
        options: [
            "299,792 км/с",
            "150,000 км/с",
            "500,000 км/с",
            "1,000,000 км/с",
        ],
        correct: 0,
        category: "Наука",
    },
    {
        question: 'Кто написал "Ромео и Джульетту"?',
        options: ["Диккенс", "Шекспир", "Хемингуэй", "Толстой"],
        correct: 1,
        category: "Литература",
    },
    {
        question: "Какое наименьшее простое число?",
        options: ["0", "1", "2", "3"],
        correct: 2,
        category: "Математика",
    },
    {
        question: "В каком году закончилась Вторая мировая война?",
        options: ["1943", "1944", "1945", "1946"],
        correct: 2,
        category: "История",
    },
    {
        question: "Какой химический символ у золота?",
        options: ["Go", "Au", "Gd", "Ag"],
        correct: 1,
        category: "Наука",
    },
    {
        question: "Сколько клавиш у стандартного пианино?",
        options: ["76", "82", "88", "92"],
        correct: 2,
        category: "Музыка",
    },
    {
        question: "Какая самая высокая гора в мире?",
        options: ["К2", "Канченджанга", "Эверест", "Лхоцзе"],
        correct: 2,
        category: "География",
    },
    {
        question: "Кто разработал теорию относительности?",
        options: ["Ньютон", "Эйнштейн", "Хокинг", "Бор"],
        correct: 1,
        category: "Наука",
    },
    {
        question: "Какое самое большое млекопитающее?",
        options: ["Африканский слон", "Синий кит", "Жираф", "Белый медведь"],
        correct: 1,
        category: "Биология",
    },
    {
        question: "В каком году вышел первый iPhone?",
        options: ["2005", "2006", "2007", "2008"],
        correct: 2,
        category: "Технологии",
    },
    {
        question: "Какая столица Японии?",
        options: ["Осака", "Киото", "Токио", "Хиросима"],
        correct: 2,
        category: "География",
    },
    {
        question: "Сколько сторон у шестиугольника?",
        options: ["5", "6", "7", "8"],
        correct: 1,
        category: "Математика",
    },
    {
        question: 'Кто написал "Звёздную ночь"?',
        options: ["Моне", "Ван Гог", "Пикассо", "Дали"],
        correct: 1,
        category: "Искусство",
    },
    {
        question: "Какое самое твёрдое природное вещество?",
        options: ["Золото", "Железо", "Алмаз", "Платина"],
        correct: 2,
        category: "Наука",
    },
    {
        question: "Сколько струн у стандартной гитары?",
        options: ["4", "5", "6", "7"],
        correct: 2,
        category: "Музыка",
    },
    {
        question: "Какая столица Австралии?",
        options: ["Сидней", "Мельбурн", "Канберра", "Брисбен"],
        correct: 2,
        category: "География",
    },
    {
        question: 'Кто написал "1984"?',
        options: ["Хаксли", "Оруэлл", "Брэдбери", "Азимов"],
        correct: 1,
        category: "Литература",
    },
    {
        question: "Какая температура кипения воды на уровне моря?",
        options: ["90°C", "95°C", "100°C", "105°C"],
        correct: 2,
        category: "Наука",
    },
    {
        question: "Сколько костей в теле человека?",
        options: ["196", "206", "216", "226"],
        correct: 1,
        category: "Биология",
    },
    {
        question: "Какая самая большая страна по площади?",
        options: ["Канада", "Китай", "США", "Россия"],
        correct: 3,
        category: "География",
    },
    {
        question: "Кто изобрёл телефон?",
        options: ["Эдисон", "Тесла", "Белл", "Маркони"],
        correct: 2,
        category: "История",
    },
    {
        question: "Какой квадратный корень из 144?",
        options: ["10", "11", "12", "13"],
        correct: 2,
        category: "Математика",
    },
    {
        question: "Какой газ поглощают растения из атмосферы?",
        options: ["Кислород", "Азот", "Углекислый газ", "Водород"],
        correct: 2,
        category: "Биология",
    },
    {
        question: "Какая валюта в Японии?",
        options: ["Юань", "Вона", "Иена", "Ринггит"],
        correct: 2,
        category: "География",
    },
    {
        question: 'Кого называют "Отцом компьютеров"?',
        options: ["Билл Гейтс", "Стив Джобс", "Чарльз Бэббидж", "Алан Тьюринг"],
        correct: 2,
        category: "Технологии",
    },
    {
        question: "Какая температура замерзания воды?",
        options: ["-5°C", "0°C", "5°C", "10°C"],
        correct: 1,
        category: "Наука",
    },
    {
        question: "Сколько игроков в футбольной команде?",
        options: ["9", "10", "11", "12"],
        correct: 2,
        category: "Спорт",
    },
    {
        question: "Какая самая маленькая планета Солнечной системы?",
        options: ["Марс", "Венера", "Меркурий", "Плутон"],
        correct: 2,
        category: "Наука",
    },
    {
        question: 'Кто написал "Тайную вечерю"?',
        options: ["Микеланджело", "Да Винчи", "Рафаэль", "Боттичелли"],
        correct: 1,
        category: "Искусство",
    },
    {
        question: "Какая самая длинная река в мире?",
        options: ["Амазонка", "Нил", "Янцзы", "Миссисипи"],
        correct: 1,
        category: "География",
    },
    {
        question: "Сколько камер в сердце человека?",
        options: ["2", "3", "4", "5"],
        correct: 2,
        category: "Биология",
    },
    {
        question: "В каком году затонул Титаник?",
        options: ["1910", "1911", "1912", "1913"],
        correct: 2,
        category: "История",
    },
    {
        question: "Чему равно число Пи (примерно)?",
        options: ["2.14", "3.14", "4.14", "5.14"],
        correct: 1,
        category: "Математика",
    },
];

export function QuizGame() {
    const { t, i18n } = useTranslation();
    const QUESTIONS = i18n.language === "ru" ? QUESTIONS_RU : QUESTIONS_EN;
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [showResult, setShowResult] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [playerName, setPlayerName] = useState("");
    const [showNameInput, setShowNameInput] = useState(false);
    const addScore = useScoreStore((state) => state.addScore);

    // Shuffle and select 15 random questions on mount or language change
    useEffect(() => {
        const shuffled = [...QUESTIONS]
            .sort(() => Math.random() - 0.5)
            .slice(0, 15);
        setQuestions(shuffled);
        setCurrentQuestion(0);
        setScore(0);
        setSelectedAnswer(null);
        setShowResult(false);
        setGameOver(false);
    }, [i18n.language]);

    const handleAnswer = (index: number) => {
        if (selectedAnswer !== null || questions.length === 0) return;

        setSelectedAnswer(index);
        setShowResult(true);

        if (index === questions[currentQuestion].correct) {
            setScore((prev) => prev + 10);
        }

        setTimeout(() => {
            if (currentQuestion < questions.length - 1) {
                setCurrentQuestion((prev) => prev + 1);
                setSelectedAnswer(null);
                setShowResult(false);
            } else {
                setGameOver(true);
                setShowNameInput(true);
            }
        }, 1500);
    };

    const resetGame = () => {
        const shuffled = [...QUESTIONS]
            .sort(() => Math.random() - 0.5)
            .slice(0, 15);
        setQuestions(shuffled);
        setCurrentQuestion(0);
        setScore(0);
        setSelectedAnswer(null);
        setShowResult(false);
        setGameOver(false);
        setShowNameInput(false);
    };

    const saveScore = () => {
        if (playerName.trim()) {
            addScore({ gameId: "quiz", playerName: playerName.trim(), score });
            setShowNameInput(false);
        }
    };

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
                Quiz Master
            </motion.h1>

            <div
                style={{
                    display: "flex",
                    gap: "2rem",
                    maxWidth: "800px",
                    width: "100%",
                }}
            >
                {!gameOver ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={{
                            flex: 1,
                            background: "var(--bg-secondary)",
                            padding: "2rem",
                            borderRadius: "16px",
                            border: "2px solid var(--border-color)",
                        }}
                    >
                        <div style={{ marginBottom: "2rem" }}>
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    marginBottom: "1rem",
                                    color: "var(--text-secondary)",
                                }}
                            >
                                <span>
                                    {t("common.question")} {currentQuestion + 1}
                                    /{questions.length}
                                </span>
                                <span>
                                    {t("common.score")}: {score}
                                </span>
                            </div>

                            <div
                                style={{
                                    height: "8px",
                                    background: "var(--bg-tertiary)",
                                    borderRadius: "4px",
                                    overflow: "hidden",
                                }}
                            >
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{
                                        width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                                    }}
                                    style={{
                                        height: "100%",
                                        background:
                                            "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
                                    }}
                                />
                            </div>
                        </div>

                        {questions.length > 0 && (
                            <>
                                <h2
                                    style={{
                                        fontSize: "1.5rem",
                                        marginBottom: "2rem",
                                        color: "var(--text-primary)",
                                    }}
                                >
                                    {questions[currentQuestion].question}
                                </h2>

                                <div
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "1rem",
                                    }}
                                >
                                    {questions[currentQuestion].options.map(
                                        (option, index) => {
                                            const isSelected =
                                                selectedAnswer === index;
                                            const isCorrect =
                                                index ===
                                                questions[currentQuestion]
                                                    .correct;
                                            const showCorrect =
                                                showResult && isCorrect;
                                            const showWrong =
                                                showResult &&
                                                isSelected &&
                                                !isCorrect;

                                            return (
                                                <motion.button
                                                    key={index}
                                                    whileHover={
                                                        selectedAnswer === null
                                                            ? { scale: 1.02 }
                                                            : {}
                                                    }
                                                    whileTap={
                                                        selectedAnswer === null
                                                            ? { scale: 0.98 }
                                                            : {}
                                                    }
                                                    onClick={() =>
                                                        handleAnswer(index)
                                                    }
                                                    disabled={
                                                        selectedAnswer !== null
                                                    }
                                                    style={{
                                                        padding: "1rem",
                                                        background: showCorrect
                                                            ? "var(--success)"
                                                            : showWrong
                                                              ? "var(--danger)"
                                                              : "var(--bg-tertiary)",
                                                        color: "white",
                                                        borderRadius: "8px",
                                                        fontSize: "1rem",
                                                        textAlign: "left",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent:
                                                            "space-between",
                                                        border: isSelected
                                                            ? "2px solid white"
                                                            : "none",
                                                    }}
                                                >
                                                    <span>{option}</span>
                                                    {showCorrect && (
                                                        <Check size={24} />
                                                    )}
                                                    {showWrong && (
                                                        <X size={24} />
                                                    )}
                                                </motion.button>
                                            );
                                        },
                                    )}
                                </div>
                            </>
                        )}

                        <Link
                            to="/"
                            style={{
                                textDecoration: "none",
                                display: "block",
                                marginTop: "2rem",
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
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={{
                            flex: 1,
                            background: "var(--bg-secondary)",
                            padding: "3rem",
                            borderRadius: "16px",
                            border: "2px solid var(--border-color)",
                            textAlign: "center",
                        }}
                    >
                        <h2
                            style={{
                                fontSize: "2.5rem",
                                marginBottom: "1rem",
                                color: "var(--accent-primary)",
                            }}
                        >
                            Quiz Complete!
                        </h2>
                        <p
                            style={{
                                fontSize: "1.5rem",
                                marginBottom: "2rem",
                                color: "var(--text-secondary)",
                            }}
                        >
                            {t("common.yourScore")}: {score} /{" "}
                            {QUESTIONS.length * 10}
                        </p>

                        {showNameInput ? (
                            <div>
                                <input
                                    type="text"
                                    value={playerName}
                                    onChange={(e) =>
                                        setPlayerName(e.target.value)
                                    }
                                    placeholder={t("common.enterName")}
                                    style={{
                                        width: "100%",
                                        padding: "1rem",
                                        background: "var(--bg-tertiary)",
                                        border: "1px solid var(--border-color)",
                                        borderRadius: "8px",
                                        color: "var(--text-primary)",
                                        marginBottom: "1rem",
                                        fontSize: "1rem",
                                    }}
                                />
                                <button
                                    onClick={saveScore}
                                    disabled={!playerName.trim()}
                                    style={{
                                        width: "100%",
                                        padding: "1rem",
                                        background: "var(--success)",
                                        color: "white",
                                        borderRadius: "8px",
                                        fontSize: "1rem",
                                        marginBottom: "1rem",
                                    }}
                                >
                                    Save Score
                                </button>
                            </div>
                        ) : null}

                        <button
                            onClick={resetGame}
                            style={{
                                width: "100%",
                                padding: "1rem",
                                background: "var(--accent-primary)",
                                color: "white",
                                borderRadius: "8px",
                                fontSize: "1rem",
                                marginBottom: "1rem",
                            }}
                        >
                            Play Again
                        </button>

                        <Link
                            to="/"
                            style={{ textDecoration: "none", display: "block" }}
                        >
                            <button
                                style={{
                                    width: "100%",
                                    padding: "1rem",
                                    background: "var(--bg-tertiary)",
                                    color: "var(--text-primary)",
                                    borderRadius: "8px",
                                    fontSize: "1rem",
                                }}
                            >
                                Back to Games
                            </button>
                        </Link>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
