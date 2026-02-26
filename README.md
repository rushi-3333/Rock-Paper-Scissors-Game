# Rock Paper Scissors Game

A simple, modern web game where you play Rock-Paper-Scissors against the computer. Built with HTML, CSS, and JavaScript.

## How to Run

1. Open the project folder and double-click **RPS.html** to open it in your default browser, **or**
2. Use a local server (e.g. Live Server in VS Code, or `python -m http.server` in the project folder) and open the URL shown (e.g. `http://localhost:5500/RPS.html`).

No build step or installation required.

## Features

- **Play vs computer** – Choose Rock, Paper, or Scissors with the three circular buttons.
- **Keyboard shortcuts** – Press **R** (rock), **P** (paper), or **S** (scissors) to play.
- **Auto Play** – Start automatic rounds every second.
- **Stop** – Stop the Auto Play mode.
- **Reset Score** – Clear wins, losses, and ties.
- **Score persistence** – Your score is saved in the browser (localStorage) and stays after you close the tab.

## How to Play

- **Rock** beats Scissors, loses to Paper.  
- **Paper** beats Rock, loses to Scissors.  
- **Scissors** beats Paper, loses to Rock.  

Click a move (or use the keyboard), then check the result and updated score in the card below the buttons.

## Project Structure

```
RPS Game/
├── RPS.html          # Main page
├── RPS.js            # Game logic, score, auto play
├── rps.css           # Styles (or RPS.css)
├── rock-emoji.png    # Rock button icon
├── paper-emoji.png   # Paper button icon
├── scissors-emoji.png# Scissors button icon
└── README.md         # This file
```

## Technologies

- HTML5  
- CSS3  
- Vanilla JavaScript (no frameworks)
