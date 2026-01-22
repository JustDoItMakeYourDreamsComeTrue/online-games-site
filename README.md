#  Arcade Nexus - Online Games Site

Modern online arcade games website built with React 19.2, TypeScript, and Framer Motion.

##  Features

- **7 Classic Games**: Snake, Tetris, Pong, Flappy Bird, Match-3, Quiz, and Poker
- **Dark Gaming Theme**: Modern, sleek design optimized for gaming
- **Leaderboard System**: Track high scores across all games
- **Responsive Design**: Plays great on desktop and mobile
- **Smooth Animations**: Powered by Framer Motion
- **Local Storage**: Your scores are saved automatically
- **No Backend Required**: Runs entirely in the browser

##  Available Games

1. **Snake** - Classic snake game with smooth controls
2. **Tetris** - Stack blocks and clear lines
3. **Pong** - Play against AI in this classic arcade game
4. **Flappy Bird** - Navigate through pipes
5. **Match-3** - Match gems to score points
6. **Quiz Master** - Test your knowledge
7. **Poker** - Texas Hold'em style poker

##  Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/online-games-site.git

# Navigate to project directory
cd online-games-site

# Install dependencies
npm install

# Start development server
npm run dev
```

### Building for Production

```bash
# Build the project
npm run build

# Preview the build
npm run preview
```

##  Deployment to GitHub Pages

This project is configured for easy deployment to GitHub Pages:

```bash
# Deploy to GitHub Pages
npm run deploy
```

Or use GitHub Actions (already configured in `.github/workflows/deploy.yml`):

1. Push your code to GitHub
2. GitHub Actions will automatically build and deploy to GitHub Pages
3. Your site will be available at `https://YOUR_USERNAME.github.io/online-games-site/`

##  Tech Stack

- **React 19.2** - Latest React with modern hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Framer Motion** - Smooth animations
- **Zustand** - State management for scores
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icon library

##  Project Structure

```
online-games-site/
 src/
    components/       # Reusable components
       Header.tsx
       Home.tsx
       GameCard.tsx
       GameWrapper.tsx
       Leaderboard.tsx
    games/            # Game implementations
       Snake/
       Tetris/
       Pong/
       Flappy/
       Match3/
       Quiz/
       Poker/
    store/            # State management
       scoreStore.ts
    types/            # TypeScript types
       game.ts
    utils/            # Helper functions
       helpers.ts
    App.tsx           # Main app component
    main.tsx          # Entry point
    index.css         # Global styles
 public/               # Static assets
 package.json
```

##  Customization

### Changing the Base Path

If you want to deploy to a different path, update `vite.config.ts`:

```typescript
export default defineConfig({
  base: '/your-custom-path/',
})
```

### Adding New Games

1. Create a new folder in `src/games/YourGame/`
2. Implement your game component
3. Add the game to `src/components/Home.tsx`
4. Add a route in `src/App.tsx`

### Modifying Theme Colors

Edit CSS variables in `src/index.css`:

```css
:root {
  --bg-primary: #0a0e27;
  --accent-primary: #6366f1;
  /* ... more variables */
}
```

##  License

MIT License - feel free to use this project for learning or your own games site!

##  Contributing

Contributions are welcome! Feel free to:

- Add new games
- Improve existing games
- Fix bugs
- Enhance UI/UX
- Add features

##  Controls

### Snake
- Arrow Keys: Move
- Space: Pause

### Tetris
- Arrow Keys: Move/Rotate
- Space: Pause

### Pong
- Arrow Up/Down: Move paddle
- Space: Pause

### Flappy Bird
- Click or Space: Fly

### Match-3
- Click: Select and swap adjacent gems

### Quiz
- Click: Select answer

### Poker
- Click: Place bets and show cards

##  Acknowledgments

- Built with React 19.2
- Icons from Lucide React
- Animations by Framer Motion
- Inspired by classic arcade games

---

Made with  by [Your Name]
