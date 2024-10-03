let ninja = document.getElementById("ninja");
let hill = document.querySelectorAll(".hill")[0];

let left = 0;

let leftBg = 0

ninjaMoveAnim = (num) =>{
    ninja.style.transform = `scaleX(${num})`;
}

ninjaStopMove = (removeVar, addVar) =>{
    ninja.classList.remove(`${removeVar}`);
    ninja.classList.add(`${addVar}`);
}

document.onkeydown = (e) => {
    e = e || window.event;

    if (e.keyCode == "68") {
        left -= 15;
        leftBg -= 3;

        floor.style.left = left + "px";
        levelOneBg.style.left = leftBg + "px";

        ninjaMoveAnim(1)
        ninjaStopMove(["ninja_stand_right", "ninja_stand_left"], ["ninja_walk_right"])
    } else if (e.keyCode == "65" && left != 0) {
        left += 15;
        leftBg += 3;

        floor.style.left = left + "px";
        levelOneBg.style.left = leftBg + "px";

        ninjaMoveAnim(-1)
        ninjaStopMove(["ninja_stand_right", "ninja_stand_left"], ["ninja_walk_right"])
    }
    else if (e.keyCode == "65") {
        ninjaMoveAnim(-1)
        ninjaStopMove(["ninja_stand_right", "ninja_stand_left"], ["ninja_walk_right"])
    }
};

document.onkeyup = (e) => {
    if (e.keyCode == "68" || e.keyCode == "65") {
        ninjaStopMove(["ninja_walk_right"], ["ninja_stand_right"])
    }
};

jumpNinja = () =>{
    if (ninja.classList !="ninja_jump"){

        ninja.classList.add("ninja_jump");

        setTimeout(() => {
            ninja.classList.remove("ninja_jump");
        }, 800);
    }

    else if (ninja.classList = "ninja_jump"){
        ninja.style.bottom = Math.floor(ninja.getBoundingClientRect().bottom) + 150 + "px";
    }
    
}

cooldown = false

ninjaDash = () =>{
    if (cooldown == false) {
        ninja.classList.add('ninja_dash')
        cooldown = true
        floor.style.left += -350 + 'px'

        setTimeout(() => {
            ninja.classList.remove("ninja_dash");
            cooldown = false
        }, 600);
    }

}

// window.addEventListener("keydown", (e) => {
//     if(e.keyCode == 32){
//         jumpNinja();
//     }
// })

jumpBtn.onclick = function(){
    jumpNinja();
<<<<<<< HEAD
}

dashBtn.onclick = function(){
    ninjaDash();
=======
    console.log(`hill:${hill.getBoundingClientRect().left}`)
    console.log(`ninja:${ninja.getBoundingClientRect().left}`)
    console.log(`ninjaJP:${ninja.getBoundingClientRect().bottom}`)
>>>>>>> 44cc5b603c2908ade7e3069563bc9b7af4c631f8
}