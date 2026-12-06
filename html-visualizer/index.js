import { bfs, dfs } from "./search.js";
let board = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
];

class GameState {
  constructor() {
    this.count = 0;
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    this.whichPlayer = "X";
  }
  reset() {
    this.count = 0;
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    this.whichPlayer = "X";
  }
  makeMove(row, col) {
    if (this.board[row][col] === "") {
      this.board[row][col] = this.whichPlayer;
      this.count++;
      this.whichPlayer = this.whichPlayer === "X" ? "O" : "X";
    }
  }
  checkWinner() {
    const b = this.board;
    for (let i = 0; i < 3; i++) {
      if (b[i][0] && b[i][0] === b[i][1] && b[i][1] === b[i][2]) return b[i][0];
      if (b[0][i] && b[0][i] === b[1][i] && b[1][i] === b[2][i]) return b[0][i];
    }
    if (b[0][0] && b[0][0] === b[1][1] && b[1][1] === b[2][2]) return b[0][0];
    if (b[0][2] && b[0][2] === b[1][1] && b[1][1] === b[2][0]) return b[0][2];
    return null;
  }
  getCurrentPlayer() {
    return this.whichPlayer;
  }
  getBoard() {
    return this.board;
  }
  getCount() {
    return this.count;
  }
}

const startButton = document.getElementsByClassName("strbtn")[0];

let data = null;
let gameOver = false;
let xWins = 0;
let oWins = 0;
let draws = 0;

function startmyGame() {
  return new GameState();
}

startButton.addEventListener("click", function (e) {
  e.stopPropagation();
  console.log("Start button clicked", e);

  data = new GameState();
  gameOver = false;
  showTurn();

  console.log("Game state initialized", data);

  //
});

const htmlboard = document.getElementsByClassName("board")[0];
const statusText = document.getElementById("status");
const restartButton = document.getElementsByClassName("rstbtn")[0];
const scoreText = document.getElementById("scoreboard");
const resetScoresButton = document.getElementsByClassName("resetscores")[0];

function showScores() {
  scoreText.innerHTML = "X: " + xWins + " | O: " + oWins + " | Draws: " + draws;
}

function showTurn(){
  statusText.innerHTML = "Turn: " + data.getCurrentPlayer();
}

function toSearchBoard(board2D) {
  const flat = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const cell = board2D[row][col];
      if (cell === "X") flat.push("x");
      else if (cell === "O") flat.push("o");
      else flat.push(null);
    }
  }
  return flat;
}
// Every way to get 3 in a row, using square numbers 0-8
const winLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

function getWinningLine() {
  const flat = toSearchBoard(data.getBoard());
  for (let i = 0; i < winLines.length; i++) {
    const a = winLines[i][0];
    const b = winLines[i][1];
    const c = winLines[i][2];
    if (flat[a] !== null && flat[a] === flat[b] && flat[b] === flat[c]) {
      return winLines[i];
    }
  }
  return null;
}

// Color the 3 winning squares: pink for X, purple for O
function highlightWin(winner) {
  const line = getWinningLine();
  if (line === null) return;
  const cells = htmlboard.querySelectorAll("td");
  const glowClass = winner === "X" ? "win-x" : "win-o";
  for (let i = 0; i < line.length; i++) {
    cells[line[i]].classList.add(glowClass);
  }
}

console.log("Script loaded");
htmlboard.addEventListener("click", function f(e) {
  if (data === null || gameOver) return;
  if (e.target.innerHTML === "") {
    let row = +e.target.className.split("")[0];
    let col = +e.target.className.split("")[1];

    const player = data.getCurrentPlayer(); 
    e.target.innerHTML = player;           
    data.makeMove(row, col);

    const winner = data.checkWinner();
    if (winner !== null) {
      statusText.innerHTML = winner + " wins";
      gameOver = true;
      highlightWin(winner);
      if (winner === "X") {   
        xWins++;              
      } else {                
        oWins++;              
      }                       
      showScores();          
    } else if (data.getCount() === 9) {
      statusText.innerHTML = "Draw";
      gameOver = true;
      draws++;                
      showScores();           
    } else {
      showTurn();
    }
  }
});

// click to restart
// click to restart
restartButton.addEventListener("click", function () {
  // 1. clear every square on the page
  const cells = htmlboard.querySelectorAll("td");
  for (let i = 0; i < cells.length; i++) {
    cells[i].innerHTML = "";
    cells[i].classList.remove("win-x", "win-o");  }

  // 2. reset the game (or create one if Start was never pressed)
  if (data === null) {
    data = new GameState();
  } else {
    data.reset();
  }

  // 3. allow clicks again
  gameOver = false;

  // 4. clear the message
  showTurn();
});

const bfsButton = document.getElementsByClassName("bfsbtn")[0];
const dfsButton = document.getElementsByClassName("dfsbtn")[0];
const searchText = document.getElementById("searchResult");

bfsButton.addEventListener("click", function () {
  if (data === null) {
    searchText.innerHTML = "Press start first";
    return;
  }
  const count = bfs(toSearchBoard(data.getBoard()));
  searchText.innerHTML = "BFS visited " + count + " states";
});

dfsButton.addEventListener("click", function () {
  if (data === null) {
    searchText.innerHTML = "Press start first";
    return;
  }
  const count = dfs(toSearchBoard(data.getBoard()));
  searchText.innerHTML = "DFS visited " + count + " states";
});

resetScoresButton.addEventListener("click", function () {
  xWins = 0;
  oWins = 0;
  draws = 0;
  showScores();
});