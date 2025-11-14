let badTeeth = []; // 3 wrong teeth
let gameOver = false;


let gameOverMusic = new Audio("mkb.mp3");
gameOverMusic.loop = true;

function startGame() {
gameOver = false;
gameOverMusic.pause();
gameOverMusic.currentTime = 0;


const teeth = document.querySelectorAll('.tooth');


// RESET COLORS
teeth.forEach(t => t.style.background = 'white');


// PICK 3 WRONG TEETH
badTeeth = [];
while (badTeeth.length < 3) {
let r = Math.floor(Math.random() * 12) + 1;
if (!badTeeth.includes(r)) badTeeth.push(r);
}


// SET CLICK EVENTS
teeth.forEach(t => {
t.onclick = () => clickTooth(t);
});
}


function clickTooth(t) {
if (gameOver) return;


const id = Number(t.getAttribute('data-id'));


if (badTeeth.includes(id)) {
t.style.background = 'red';
gameOver = true;
gameOverMusic.play();
} else {
t.style.background = 'lime';
}
}


document.getElementById('restartBtn').onclick = () => startGame();


startGame();