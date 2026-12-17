let character = document.getElementById("character");
let block = document.getElementById("block");
let score = 0;
let scoreBoard = document.getElementById("score");
let isPressed = false;

function jump(){
    if (!isPressed){
         character.classList.add("animate");
         isPressed = true;
    setTimeout(function(){
        character.classList.remove("animate");
        isPressed = false;
    },500);
    }
}

document.addEventListener("keydown", function(event) {
    if (event.code === "Space") {
        jump();
    }
});

let scoreInterval = setInterval(function() {
    score++;
    scoreBoard.textContent = "Score: " + (score * 6);
}, 100);

let checkCollision = setInterval(function(){
    let top = parseInt(window.getComputedStyle(character).getPropertyValue("top"));
    let blockLeft = parseInt(window.getComputedStyle(block).getPropertyValue("left"));

    if(blockLeft <= -70){
        changeBlock();
    }

    if(block.className == "big"){
    if(blockLeft < 120 && blockLeft > 0 && top>=300){
        resetGame();
        }
    } else if (block.className == "tall") {
        if(blockLeft < 120 && blockLeft > 0 && top>=270){
        resetGame();
    }
    } else
    if(blockLeft < 120 && blockLeft > 0 && top>=330){
        resetGame();
    }
},10);

function resetGame(){
    block.style.animation = "none";
            block.style.display = "none";

            alert("You suck");

            block.style.display = "block";
            block.style.animation = "blockMove 1s linear infinite";

            score = 0;
}

function changeBlock(){
    const classes = ["small","big","tall"];
    const i = Math.floor(Math.random() * classes.length);

    block.classList.remove(...classes);
    block.classList.add(classes[i]);
}