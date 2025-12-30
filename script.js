let turn = "X";

function play(cell) {
    if (cell.textContent === "") {
        cell.textContent = turn;
        turn = turn === "X" ? "O" : "X";
        document.getElementById("status").textContent = "Turn: " + turn;
    }
}
