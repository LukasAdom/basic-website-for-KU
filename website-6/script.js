let character = document.getElementById("character");
let block = document.getElementById("block");

function jump(){
    character.classList.add("animate");
    setTimeout(function(){
        character.classList.remove("animate");

    },500);

}

let checkCollision = setInterval(function(){
    let top = parseInt(window.getComputedStyle(character).getPropertyValue("top"));

},10);