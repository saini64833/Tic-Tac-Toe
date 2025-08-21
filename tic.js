let columns = document.querySelectorAll(".column");
let start = document.querySelector(".play");
let playAgain = document.querySelector(".winner-section");
let restart = document.querySelector(".play-again");
let name = document.querySelector(".winner-name");
let turn = true; //payer X and player O;
const winpattern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
columns.forEach((column) => {
  column.addEventListener("click", () => {
    console.log("column was clicked");
    if (turn === true) {
      column.innerText = "X";
      turn = false;
    } else {
      column.innerText = "O";
      turn = true;
    }
    column.disabled = true;
    let winer = checkwiner();
    if (winer !== undefined) {
      for (let c of columns) {
        c.disabled = true;
      }
      playAgain.style.display ="flex";
      restart.addEventListener("click", () => {
        for (let c of columns) {
          c.innerText = null;
          c.disabled = false;
          c.style.backgroundColor = "#c6c0c0";
        }
        playAgain.style.display = "none";
      });
      name.innerText = winer;
      for (let pattern of winpattern) {
        a = columns[pattern[0]].innerText;
        b = columns[pattern[1]].innerText;
        c = columns[pattern[2]].innerText;
        if (a === b && b === c) {
          if (a === board[0]) {
            columns[pattern[0]].style.backgroundColor = "Green";
            columns[pattern[1]].style.backgroundColor = "Green";
            columns[pattern[2]].style.backgroundColor = "Green";
          }
          else if(a===board[1]){
            columns[pattern[0]].style.backgroundColor="Red";
            columns[pattern[1]].style.backgroundColor="Red";
            columns[pattern[2]].style.backgroundColor="Red";
          }
        }
      }
    }
  });
  start.addEventListener("click", () => {
    column.innerText = null;
    column.disabled = false;
  });
});
let board = ["X", "O"];
let a, b, c;
const checkwiner = () => {
  for (let pattern of winpattern) {
    a = columns[pattern[0]].innerText;
    b = columns[pattern[1]].innerText;
    c = columns[pattern[2]].innerText;
    if (a === b && b === c) {
      if (a === board[0]) return "playerx won";
      else if (a === board[1]) return "playero won";
    }
  }
  for (let col of columns) {
    if (!col.innerText) {
      return undefined;
    }
  }
  return "Match Tie";
};
