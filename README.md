# GameHub 🎮

A fun game platform disguised as an educational website, like Blooket or Gimkit!

## What's Included

This is a beginner-friendly game website with:

1. **🎨 Homepage** - Beautiful landing page with all games
2. **📝 Quick Quiz** - Answer trivia questions and earn points
3. **🧠 Memory Match** - Match pairs of symbols
4. **⚡ Speed Clicker** - Click as fast as you can in 10 seconds
5. **🎯 Number Guess** - Guess a secret number
6. **📊 Leaderboard** - See top scores (ready for you to add real scores!)

## How to Use This Locally

1. Download or clone this repository
2. Open `index.html` in your web browser
3. Click "Play Now" on any game to start!

## Files Explained (Simple Version)

- **index.html** - The home page with all the game cards (what you see first)
- **style.css** - Makes everything look pretty (colors, buttons, layout)
- **script.js** - The brain of the games (makes them actually work)

## How to Make This Live on the Internet (Pick One!)

### Option 1: GitHub Pages (FREE & EASY) ⭐ RECOMMENDED
1. Go to your repo settings
2. Find "GitHub Pages" section
3. Set Source to "main" branch
4. Your site will be live at: `https://gruffwhitfield-glitch.github.io/website`

### Option 2: Netlify (FREE & SUPER EASY)
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub repo
4. It automatically deploys and gives you a live link!

### Option 3: Vercel (FREE & FAST)
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import from GitHub
4. Done! Your site is live!

## Next Steps - Ideas to Make it Better

1. **Add More Games** - Copy one of the game functions and create new ones
2. **User Accounts** - Let people create accounts and save scores
3. **Multiplayer Games** - Play with friends in real-time
4. **Real Leaderboard** - Save scores to a database
5. **Customization** - Let users pick themes/colors
6. **Mobile App** - Turn it into a phone app

## Simple Tips for Editing

- **Want to change colors?** Look in `style.css` for codes like `#667eea` (purple)
- **Want to add new quiz questions?** Find the `quizQuestions` array in `script.js`
- **Want to change text?** Everything is in `index.html`
- **Want more games?** Copy the game structure and modify it

## How Each Game Works (ELI5)

### Quick Quiz
- Shows a question
- You click the right answer
- Get 10 points for each correct answer

### Memory Match
- 16 cards flipped upside down
- Click 2 cards to find matching pairs
- Remember where each symbol is!

### Speed Clicker
- Big button in the middle
- Click it as many times as you can in 10 seconds
- Try to beat your high score

### Number Guess
- Computer thinks of a number 1-100
- You guess what it is
- It tells you if you're too high or too low

## Need Help Customizing?

Each file has comments (lines starting with `//` or `/*`) that explain what the code does. Here's what to look at:

1. **Adding a new question?** → `script.js`, find `quizQuestions`
2. **Changing the purple color?** → `style.css`, find `#667eea`
3. **Changing the title?** → `index.html`, find `<h1>`
4. **Making a new game?** → Copy a game function in `script.js`

## Want to Deploy?

When you're ready to show it to friends:

1. Make sure all your changes are saved
2. Go to your GitHub repo
3. Click Settings → Pages
4. Choose `main` branch
5. GitHub will give you a link!

Have fun building! 🚀
