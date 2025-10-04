const container = document.getElementById("container");
const Delete = document.getElementById("delete");

function makeGrid() {
  let number = parseInt(prompt("Input grid size (max 100)", 16));
  if (number > 100) return 16;

  createGrid(number);
}

function createGrid(size) {
  container.innerHTML = "";

  for (let i = 1; i <= size; i++) {
    const row = document.createElement("div");
    container.appendChild(row);
    row.classList.add("rows");

    for (let j = 1; j <= size; j++) {
      const col = document.createElement("div");
      row.appendChild(col);
      col.classList.add("col");
      col.addEventListener("mouseover", () => {
        col.style.backgroundColor = random_rgba();
        increment(col);
      });
      col.addEventListener("mouseover", increment);
      Delete.addEventListener("click", function () {
        const allCol = document.querySelectorAll(".col");
        allCol.forEach((col) => {
          col.style.backgroundColor = "";
          col.style.opacity = 0.1;
        });
      });
    }
  }
}

let max = 1;
function random_rgba() {
  if (max % 2 == 0) {
    let o = Math.round,
      r = Math.random,
      s = 255;
    return (
      "rgba(" +
      o(r() * s) +
      "," +
      o(r() * s) +
      "," +
      o(r() * s) +
      "," +
      r().toFixed(1) +
      ")"
    );
  } else {
    return "rgb(255, 113, 113)";
  }
}

function increment(col) {
  const current = parseFloat(window.getComputedStyle(col).opacity);
  const opacity = Math.min(current + 0.1, 1);
  col.style.opacity = opacity;
}

createGrid(16);
