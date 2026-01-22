import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { Leaderboard } from './components/Leaderboard';
import { SnakeGame } from './games/Snake/SnakeGame';
import { TetrisGame } from './games/Tetris/TetrisGame';
import { PokerGame } from './games/Poker/PokerGame';
import { Match3Game } from './games/Match3/Match3Game';
import { QuizGame } from './games/Quiz/QuizGame';
import { FlappyGame } from './games/Flappy/FlappyGame';
import { PongGame } from './games/Pong/PongGame';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/game/snake" element={<SnakeGame />} />
        <Route path="/game/tetris" element={<TetrisGame />} />
        <Route path="/game/poker" element={<PokerGame />} />
        <Route path="/game/match3" element={<Match3Game />} />
        <Route path="/game/quiz" element={<QuizGame />} />
        <Route path="/game/flappy" element={<FlappyGame />} />
        <Route path="/game/pong" element={<PongGame />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
