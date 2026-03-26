# Tic-Tac-Toe Game

A classic Tic-Tac-Toe game built with HTML, CSS, and JavaScript. Play against another player in your browser.

## Features

- **Two-Player Gameplay**: Player X and Player O take turns playing
- **Win Detection**: Automatically detects winning patterns and highlights them
- **Tie Detection**: Recognizes when the game results in a tie
- **Visual Feedback**: Winning cells are highlighted in green for Player X and red for Player O
- **Restart Game**: Easy restart button to play again immediately
- **Responsive Design**: Clean, modern UI with a dark theme

## Technologies Used

- **HTML5** - Game structure and layout
- **CSS3** - Styling and animations
- **JavaScript (Vanilla)** - Game logic and interactivity

## How to Play

1. Open `index.html` in your web browser
2. Players alternate turns by clicking on empty cells
3. Player X goes first, followed by Player O
4. The first player to get 3 consecutive marks (horizontal, vertical, or diagonal) wins
5. If all cells are filled with no winner, the game is a tie
6. Click **Restart** at any time to start a new game
7. After a game ends, click **Play Again** to reset and continue playing

## Project Structure

```
tic-tac-toe-game/
├── index.html    # Main HTML file
├── style.css     # Game styling
├── tic.js        # Game logic
├── tt/           # Additional assets folder
└── README.md     # This file
```

## File Descriptions

- **index.html**: Contains the HTML structure with a 3x3 grid of buttons and a winner display section
- **style.css**: Defines the visual appearance including the dark theme, button styling, and layout
- **tic.js**: Implements core game logic including turn management, win condition checking, and game restart functionality

## How to Run

1. Clone or download this repository
2. Navigate to the project directory
3. Open `index.html` in any modern web browser
4. Start playing!

## Game Rules

- Players take turns marking squares
- The first player to get three marks in a row (horizontally, vertically, or diagonally) wins
- If all nine squares are filled and no player has won, the game is a tie
- Players can restart at any time to begin a new match

## Browser Compatibility

This game works in all modern browsers that support:

- HTML5
- CSS3
- ES6 JavaScript

## Future Enhancements

Potential improvements could include:

- Single player mode with AI opponent
- Score tracking across multiple games
- Player name input
- Game difficulty levels
- Sound effects and animations

---

Enjoy playing Tic-Tac-Toe!
