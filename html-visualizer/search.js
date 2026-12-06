// BFS and DFS over tic-tac-toe boards.
// A board here is a flat array of 9 cells: "x", "o" or null.

// All boards you can reach by letting `player` move once
function getNextState(board, player) {
  let state = [];
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      const next = [...board];
      next[i] = player;
      state.push(next);
    }
  }
  return state;
}

// BFS uses a QUEUE (array + head index): first in, first out
export function bfs(startboard) {
  let queue = [startboard];
  let visited = new Set();
  let head = 0;

  while (head < queue.length) {
    const board = queue[head++];
    const key = JSON.stringify(board);

    if (visited.has(key)) continue;
    visited.add(key);

    if (isGameOver(board)) continue;

    const player = getNextPlayer(board);
    queue.push(...getNextState(board, player));
  }

  return visited.size; // number of board states visited
}

// DFS uses a STACK (push + pop): last in, first out
export function dfs(startboard) {
  let stack = [startboard];
  let visited = new Set();

  while (stack.length > 0) {
    const board = stack.pop();
    const key = JSON.stringify(board);

    if (visited.has(key)) continue;
    visited.add(key);

    if (isGameOver(board)) continue;

    const player = getNextPlayer(board);
    stack.push(...getNextState(board, player));
  }

  return visited.size; // number of board states visited
}

// Whose turn is it? If x and o have the same count, it's x
function getNextPlayer(board) {
  const x = board.filter((c) => c === "x").length;
  const o = board.filter((c) => c === "o").length;
  return x === o ? "x" : "o";
}

// Game over = someone has 3 in a row, or the board is full
function isGameOver(board) {
  const wins = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  const winner = wins.some(
    ([a, b, c]) =>
      board[a] != null && board[a] === board[b] && board[b] === board[c],
  );
  return winner || board.every((c) => c !== null);
}