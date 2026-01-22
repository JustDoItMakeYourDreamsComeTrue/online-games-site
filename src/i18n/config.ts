import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
    ru: {
        translation: {
            // Header
            "header.title": "ARCADE NEXUS",
            "header.games": "Игры",
            "header.leaderboard": "Таблица лидеров",

            // Home
            "home.hero.title": "Добро пожаловать в Arcade Nexus",
            "home.hero.subtitle":
                "Ваш главный портал классических аркадных игр. Бросьте вызов себе, побейте рекорды и доминируйте в таблице лидеров!",
            "home.features.classic.title": "Классические игры",
            "home.features.classic.desc":
                "Наслаждайтесь вечной аркадной классикой",
            "home.features.leaderboards.title": "Таблицы лидеров",
            "home.features.leaderboards.desc": "Соревнуйтесь за первое место",
            "home.features.autosave.title": "Авто-сохранение",
            "home.features.autosave.desc":
                "Ваш прогресс сохраняется автоматически",

            // Games
            "games.snake.name": "Змейка",
            "games.snake.description":
                "Классическая змейка. Ешьте еду, растите, избегайте стен и себя!",
            "games.snake.controls":
                "Управление: Стрелки / WASD / Мышь / Пробел - Пауза",
            "games.tetris.name": "Тетрис",
            "games.tetris.description":
                "Складывайте падающие блоки, чтобы очищать линии. Главный паззл-вызов!",
            "games.tetris.controls":
                "Управление: Стрелки / WASD / Мышь (движение + клик для поворота) / Пробел - Пауза",
            "games.poker.name": "Покер",
            "games.poker.description":
                "Техасский Холдем. Проверьте свою удачу и стратегию!",
            "games.poker.chips": "Фишки",
            "games.poker.bet": "Ставка",
            "games.poker.dealer": "Дилер",
            "games.poker.yourHand": "Ваша рука",
            "games.poker.placeBet": "Сделать ставку",
            "games.poker.showCards": "Показать карты",
            "games.poker.newHand": "Новая раздача",
            "games.poker.youWin": "Вы выиграли с",
            "games.poker.dealerWins": "Дилер выиграл с",
            "games.poker.push": "Ничья! Оба имеют",
            "games.match3.name": "Три в ряд",
            "games.match3.description":
                "Совмещайте три или более камня, чтобы набрать очки и пройти уровни!",
            "games.match3.hint": "Кликните соседние камни для обмена",
            "games.quiz.name": "Квиз Мастер",
            "games.quiz.description":
                "Проверьте свои знания сложными вопросами из различных тем!",
            "games.flappy.name": "Летающая птица",
            "games.flappy.description":
                "Летите через трубы, не врезаясь. Просто, но затягивает!",
            "games.flappy.controls": "Управление: Мышь / W / Пробел - Лететь",
            "games.pong.name": "Понг",
            "games.pong.description":
                "Классическая аркадная игра. Победите ИИ в этом теннис-вызове!",
            "games.pong.controls":
                "Управление: Стрелки / WASD / Мышь / Пробел - Пауза",
            "games.pong.firstTo5": "Первый до 5 выигрывает!",

            // Common
            "common.playNow": "Играть",
            "common.score": "Счёт",
            "common.yourScore": "Ваш счёт",
            "common.question": "Вопрос",
            "common.moves": "Ходы",
            "common.backToGames": "К играм",
            "common.pause": "Пауза",
            "common.resume": "Продолжить",
            "common.restart": "Заново",
            "common.gameOver": "Игра окончена!",
            "common.enterName": "Введите имя",
            "common.saveScore": "Сохранить счёт",
            "common.difficulty.easy": "Легко",
            "common.difficulty.medium": "Средне",
            "common.difficulty.hard": "Сложно",

            // Leaderboard
            "leaderboard.noScores": "Пока нет результатов. Будьте первым!",
        },
    },
    en: {
        translation: {
            // Header
            "header.title": "ARCADE NEXUS",
            "header.games": "Games",
            "header.leaderboard": "Leaderboard",

            // Home
            "home.hero.title": "Welcome to Arcade Nexus",
            "home.hero.subtitle":
                "Your ultimate destination for classic arcade games. Challenge yourself, beat high scores, and dominate the leaderboard!",
            "home.features.classic.title": "Classic Games",
            "home.features.classic.desc": "Enjoy timeless arcade classics",
            "home.features.leaderboards.title": "Leaderboards",
            "home.features.leaderboards.desc": "Compete for the top spot",
            "home.features.autosave.title": "Auto-Save",
            "home.features.autosave.desc":
                "Your progress is saved automatically",

            // Games
            "games.snake.name": "Snake",
            "games.snake.description":
                "Classic snake game. Eat food, grow longer, avoid walls and yourself!",
            "games.snake.controls":
                "Controls: Arrows / WASD / Mouse / Space - Pause",
            "games.tetris.name": "Tetris",
            "games.tetris.description":
                "Stack falling blocks to clear lines. The ultimate puzzle challenge!",
            "games.tetris.controls":
                "Controls: Arrows / WASD / Mouse (move + click to rotate) / Space - Pause",
            "games.poker.name": "Poker",
            "games.poker.description":
                "Texas Hold'em Poker. Test your luck and strategy skills!",
            "games.poker.chips": "Chips",
            "games.poker.bet": "Bet",
            "games.poker.dealer": "Dealer",
            "games.poker.yourHand": "Your Hand",
            "games.poker.placeBet": "Place Bet",
            "games.poker.showCards": "Show Cards",
            "games.poker.newHand": "New Hand",
            "games.poker.youWin": "You win with",
            "games.poker.dealerWins": "Dealer wins with",
            "games.poker.push": "Push! Both have",
            "games.match3.name": "Match-3",
            "games.match3.description":
                "Match three or more gems to score points and complete levels!",
            "games.match3.hint": "Click adjacent gems to swap",
            "games.quiz.name": "Quiz Master",
            "games.quiz.description":
                "Test your knowledge with challenging questions from various topics!",
            "games.flappy.name": "Flappy Bird",
            "games.flappy.description":
                "Navigate through pipes without crashing. Simple but addictive!",
            "games.flappy.controls": "Controls: Mouse / W / Space - Fly",
            "games.pong.name": "Pong",
            "games.pong.description":
                "Classic arcade game. Defeat the AI in this tennis-style challenge!",
            "games.pong.controls":
                "Controls: Arrows / WASD / Mouse / Space - Pause",
            "games.pong.firstTo5": "First to 5 wins!",

            // Common
            "common.playNow": "Play Now",
            "common.score": "Score",
            "common.yourScore": "Your Score",
            "common.question": "Question",
            "common.moves": "Moves",
            "common.backToGames": "Back to Games",
            "common.pause": "Pause",
            "common.resume": "Resume",
            "common.restart": "Restart",
            "common.gameOver": "Game Over!",
            "common.enterName": "Enter your name",
            "common.saveScore": "Save Score",
            "common.difficulty.easy": "Easy",
            "common.difficulty.medium": "Medium",
            "common.difficulty.hard": "Hard",

            // Leaderboard
            "leaderboard.noScores": "No scores yet. Be the first to play!",
        },
    },
};

i18n.use(initReactI18next).init({
    resources,
    lng: "ru",
    fallbackLng: "ru",
    interpolation: {
        escapeValue: false,
    },
});

export default i18n;
