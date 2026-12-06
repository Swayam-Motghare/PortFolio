
let tern = "X";

let scoreX = 0;
let scoreO = 0;

let isWinner = false;
let isTie = false;
let bisComputer = false;
let bisComputerCanPlay = true;
let bIsFstTimePlaying = true;
let isComputerPlaying = true;
let isready = true;

const gameColors = {
    primary: "#604E41",
    accent: "#A66D48",
    background: "#F8F2EC",
    surface: "#EFE7DF",
    text: "#1C1E1E",
    muted: "#7B7066",
    border: "#E6D7C7",
    overlay: "rgba(28, 30, 30, 0.65)"
};

let array = document.getElementsByClassName("box");

let winner = document.getElementById("winner");
let resetBtn = document.getElementById("reset-btn");
let hint = document.getElementById("tern");
let pwc = document.getElementById("pwc-btn");
let playerO = document.getElementById("score-blue");
let playerX = document.getElementById("score-red");
let scoreHead = document.getElementById("score-head");
const loadingScreen = document.getElementById("loading-screen");

let occCells = [];
let availMoves = [];
let indexArray = [];

let plotBase;
let cell;
let randomIndex;
let nextMove;

window.addEventListener("load", () => {
    setTimeout(() => {
        loadingScreen.classList.add("loaded");
        document.body.classList.remove("loading");
    }, 1800);
});


pwc.addEventListener('click', (event) => {
    pwc.classList.toggle('toggle');

    if (bisComputerCanPlay == true) {
        bisComputerCanPlay = false;
        scoreHead.innerHTML = "Player O";
    } else {
        bisComputerCanPlay = true;
        scoreHead.innerHTML = "Computer";
    }
});


function appendCells() {
    availMoves = [];

    for (let i = 0; i < array.length; i++) {
        availMoves.push(array[i].id);
    }
}

appendCells();


function plot(element) {
    plotBase = document.getElementById(element);

    if (plotBase.innerHTML != "") {
        return false;
    }

    plotBase.innerHTML = tern;

    if (tern == "X") {
        plotBase.style.color = gameColors.primary;
    } else {
        plotBase.style.color = gameColors.accent;
    }

    let moveIndex = availMoves.indexOf(element);

    if (moveIndex != -1) {
        availMoves.splice(moveIndex, 1);
    }

    return true;
}


function checkWinner(player) {

    if (
        (array[0].innerHTML == player && array[1].innerHTML == player && array[2].innerHTML == player) ||
        (array[3].innerHTML == player && array[4].innerHTML == player && array[5].innerHTML == player) ||
        (array[6].innerHTML == player && array[7].innerHTML == player && array[8].innerHTML == player) ||
        (array[0].innerHTML == player && array[3].innerHTML == player && array[6].innerHTML == player) ||
        (array[1].innerHTML == player && array[4].innerHTML == player && array[7].innerHTML == player) ||
        (array[2].innerHTML == player && array[5].innerHTML == player && array[8].innerHTML == player) ||
        (array[0].innerHTML == player && array[4].innerHTML == player && array[8].innerHTML == player) ||
        (array[2].innerHTML == player && array[4].innerHTML == player && array[6].innerHTML == player)
    ) {
        winnerAlert(player);
        isWinner = true;
        resetGame(player);
    }

    else if (availMoves.length == 0) {
        isTie = true;
        winner.innerHTML = "It's a Tie!";
        resetGame(player);
    }
}


function changeTern(player) {

    setTimeout(() => {
        isready = true;
    }, 500);

    if (player == "X") {

        tern = "O";

        playerO.classList.add('o-tern');
        hint.classList.add('o-tern');

        hint.innerHTML = `Player ${tern}'s Tern`;

        playerX.classList.remove('X-tern');
        hint.classList.remove('X-tern');

    } else {

        tern = "X";

        playerO.classList.remove('o-tern');
        hint.classList.remove('o-tern');

        hint.innerHTML = `Player ${tern}'s Tern`;

        playerX.classList.add('X-tern');
        hint.classList.add('X-tern');
    }
}


function resetGame() {

    for (let i = 0; i < array.length; i++) {
        array[i].innerHTML = "";
        array[i].style.color = "";
    }

    indexArray = [];
    occCells = [];

    isComputerPlaying = false;
    isWinner = false;
    isTie = false;

    appendCells();
}


function winnerAlert(player) {

    winner.innerHTML = "Player " + player + " Wins!";
    winner.style.color = gameColors.text;
    winner.style.backgroundColor = gameColors.overlay;
    winner.style.display = "flex";
    winner.style.justifyContent = "center";
    winner.style.alignItems = "center";
    winner.style.zIndex = "1000";

    if (player == "X") {

        scoreX++;

        document.getElementById("score-x").innerHTML = scoreX;

    } else {

        scoreO++;

        document.getElementById("score-o").innerHTML = scoreO;
    }

    setTimeout(() => {

        winner.style.display = "none";
        winner.style.backgroundColor = "transparent";
        winner.style.zIndex = "-1000";

    }, 2000);
}


function resetBtnClick() {

    resetGame(tern);

    winner.style.display = "none";
    winner.style.backgroundColor = "transparent";
    winner.style.zIndex = "-1000";
}


function simulateAi() {

    let turn = "O";

    for (let i = 0; i < availMoves.length; i++) {

        let move = availMoves[i];

        array[move].innerHTML = turn;

        if (
            (array[0].innerHTML == turn && array[1].innerHTML == turn && array[2].innerHTML == turn) ||
            (array[3].innerHTML == turn && array[4].innerHTML == turn && array[5].innerHTML == turn) ||
            (array[6].innerHTML == turn && array[7].innerHTML == turn && array[8].innerHTML == turn) ||
            (array[0].innerHTML == turn && array[3].innerHTML == turn && array[6].innerHTML == turn) ||
            (array[1].innerHTML == turn && array[4].innerHTML == turn && array[7].innerHTML == turn) ||
            (array[2].innerHTML == turn && array[5].innerHTML == turn && array[8].innerHTML == turn) ||
            (array[0].innerHTML == turn && array[4].innerHTML == turn && array[8].innerHTML == turn) ||
            (array[2].innerHTML == turn && array[4].innerHTML == turn && array[6].innerHTML == turn)
        ) {

            nextMove = move;
            array[move].innerHTML = "";

            return;
        }

        array[move].innerHTML = "";
    }

    turn = "X";

    for (let i = 0; i < availMoves.length; i++) {

        let move = availMoves[i];

        array[move].innerHTML = turn;

        if (
            (array[0].innerHTML == turn && array[1].innerHTML == turn && array[2].innerHTML == turn) ||
            (array[3].innerHTML == turn && array[4].innerHTML == turn && array[5].innerHTML == turn) ||
            (array[6].innerHTML == turn && array[7].innerHTML == turn && array[8].innerHTML == turn) ||
            (array[0].innerHTML == turn && array[3].innerHTML == turn && array[6].innerHTML == turn) ||
            (array[1].innerHTML == turn && array[4].innerHTML == turn && array[7].innerHTML == turn) ||
            (array[2].innerHTML == turn && array[5].innerHTML == turn && array[8].innerHTML == turn) ||
            (array[0].innerHTML == turn && array[4].innerHTML == turn && array[8].innerHTML == turn) ||
            (array[2].innerHTML == turn && array[4].innerHTML == turn && array[6].innerHTML == turn)
        ) {

            nextMove = move;
            array[move].innerHTML = "";

            return;
        }

        array[move].innerHTML = "";
    }

    let randomIndex = generateRandomIndex();

    nextMove = availMoves[randomIndex];
}


function computerPlayer() {

    if (isWinner == false) {

        if (bIsFstTimePlaying == false) {

            bIsFstTimePlaying = true;
            bisComputer = false;

            let move = generateRandomIndex();

            randomMove(move);

        } else {

            bisComputer = false;

            simulateAi();

            gameTimeline(nextMove);
        }
    }
}


function generateRandomIndex() {

    if (availMoves.length == 0) {
        return;
    }

    randomIndex = Math.floor(Math.random() * availMoves.length);

    indexArray.push(randomIndex);

    return randomIndex;
}


function randomMove(cell) {

    let move = availMoves[cell];

    gameTimeline(move);
}


function playTurn(cell) {

    if (bisComputerCanPlay == true) {
        bisComputer = true;
    }

    if (isready) {

        gameTimeline(cell);

        isready = false;

        return;
    }
}


function gameTimeline(cell) {

    let moveMade = plot(cell);

    console.log(moveMade);

    if (!moveMade) {
        return;
    }

    checkWinner(tern);

    if (isWinner == false && isTie == false) {

        occCells.push(cell);

        changeTern(tern);

        if (bisComputer == true) {

            setTimeout(() => {
                computerPlayer();
            }, 1000);
        }
    }
}
