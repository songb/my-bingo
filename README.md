<div align="center">

# 🎯 Soc Ops

### Break the ice, make connections, have fun!

**A modern social bingo game designed for in-person mixers, team events, and networking gatherings.**

Find people who match the questions, mark off squares, and race to get **5 in a row**! 

---

[🚀 Quick Start](#-quick-start) • [✨ Features](#-features) • [🎮 How to Play](#-how-to-play) • [🛠️ Tech Stack](#️-tech-stack) • [🤝 Contributing](#-contributing)

---

</div>

## ✨ Features

🎲 **Dynamic Game Board** – Every game generates a unique 5×5 bingo board  
💾 **Auto-Save Progress** – Your game state persists automatically  
📱 **Mobile-Friendly** – Fully responsive design for phones and tablets  
🎨 **Modern UI** – Built with React 19, TypeScript, and Tailwind CSS v4  
⚡ **Lightning Fast** – Powered by Vite for instant development and builds  
🎉 **Celebration Animations** – Fun victory animations when you get BINGO!  

## 🎮 How to Play

1. **Start a Game** – Click "Start Game" to generate your unique bingo board
2. **Mingle & Match** – Walk around and find people who match each square's description
3. **Mark Squares** – Tap a square when you find someone matching that description
4. **Get BINGO!** – Connect 5 squares in a row (horizontal, vertical, or diagonal)
5. **Celebrate** – Enjoy your victory and start a new game!

💡 **Pro Tip**: The center square is a FREE SPACE to help you get started!

## 🚀 Quick Start

### Prerequisites

- [Node.js 22](https://nodejs.org/) or higher

### Installation & Development

```bash
# Clone the repository
git clone https://github.com/songb/my-bingo.git
cd my-bingo

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser and start playing!

### Production Build

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

## 🛠️ Tech Stack

This project showcases modern web development practices:

- **[React 19](https://react.dev/)** – Latest React with enhanced performance
- **[TypeScript](https://www.typescriptlang.org/)** – Type-safe code for better DX
- **[Vite](https://vitejs.dev/)** – Next-generation frontend tooling
- **[Tailwind CSS v4](https://tailwindcss.com/)** – Utility-first CSS framework
- **[Vitest](https://vitest.dev/)** – Fast unit testing powered by Vite

## 🎨 Customization

Want to personalize the game for your event?

- **Add Questions**: Edit `src/data/questions.ts` to customize bingo prompts
- **Styling**: Modify Tailwind theme in `src/index.css`
- **Game Logic**: Adjust board size and rules in `src/utils/bingoLogic.ts`

👉 **[See the Lab Guide](.lab/GUIDE.md)** for detailed customization instructions.

## 🚢 Deployment

This project is configured for automatic deployment to GitHub Pages:

- Push to `main` branch to trigger automatic deployment
- Your game will be live at `https://[username].github.io/my-bingo/`

## 🤝 Contributing

We welcome contributions! Please see:

- [Contributing Guidelines](CONTRIBUTING.md) for details on our code of conduct and development process
- [Code of Conduct](CODE_OF_CONDUCT.md) for community guidelines
- [Security Policy](SECURITY.md) for reporting vulnerabilities

## 📝 License

This project is licensed under the [MIT License](LICENSE).

## 💬 Support

Need help? Check out our [Support Guide](SUPPORT.md) for ways to get assistance.

---

<div align="center">

**Built with ❤️ for bringing people together**

⭐ Star this repo if you found it helpful!

</div>
