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
    var hillPosition = hill.getBoundingClientRect();
    if (e.keyCode == "68") {
        left -= 15;
        leftBg -= 3;

        floor.style.left = left + "px";
        levelOneBg.style.left = leftBg + "px";

        ninjaMoveAnim(1)
        ninjaStopMove(["ninja_stand_right", "ninja_stand_left"], ["ninja_walk_right"])

        var hillPosition = window.getComputedStyle(hill).getPropertyValue("left");
        var floorPosition = window.getComputedStyle(floor).getPropertyValue("left");

        // console.log(window.getComputedStyle(hill).getPropertyValue("left"));
        // console.log(window.getComputedStyle(ninja).getPropertyValue("left"));
        // console.log(window.getComputedStyle(floor).getPropertyValue("left"));
        
        // console.log(`hill left:${hill.getBoundingClientRect().left}`)
        // console.log(`ninja left:${ninja.getBoundingClientRect().left}`)
        // console.log(`ninja bottom:${ninja.getBoundingClientRect().bottom}`)

        // if(hillPosition + floorPosition > 0){
        //     console.log("mmd")
        // }
    } 

    else if (e.keyCode == "65" && left != 0) {
        left += 15;
        leftBg += 3;

        floor.style.left = left + "px";
        levelOneBg.style.left = leftBg + "px";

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
    var hillPosition = hill.getBoundingClientRect();
    if(hillPosition.left <= 900 && hillPosition.left >= 465 ){
        console.log("hello")
        ninja.style.bottom = "320px"
        setTimeout(() => {
            ninja.classList.remove("ninja_jump");
        }, 400);
    }
}

let cooldown = false

ability = (x,y,z) =>{
    if (cooldown == false) {
        x.classList.add(y)
        cooldown = true

        setTimeout(() => {
            x.classList.remove(y);
            cooldown = false
        }, z);
    }
}

ninjaDash = () =>{
    ability(ninja , 'ninja_dash' , 500 )
}

ninjaChangeShape = () =>{
    ability(ninja , 'ninja_changeShape' , 3000 )
}

shurikenThrow = () =>{
    if (cooldown == false) {
        shuriken.classList.add('shuriken_throw')
        cooldown = true
        display(shuriken, 'block')
        auThrow.play()

        setTimeout(() => {
            shuriken.classList.remove("shuriken_throw");
            cooldown = false
            display(shuriken, 'none')
        }, 690);
    }
}

jumpBtn.onclick = function(){
    jumpNinja();
}

dashBtn.onclick = function(){
    ninjaDash();
}

changeShapeBtn.onclick = function() {
    ninjaChangeShape();
}

throwBtn.onclick = function(){
    shurikenThrow();
}