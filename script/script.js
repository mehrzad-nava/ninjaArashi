const PlayBottom = document.querySelector("#firstStartPage > .PlayBottom");
const mapSliderGallery = document.querySelector("#mapSlider > .gallery");
const mapMoveRightBtn = document.querySelector("#levelSelect > .mapMoveRightBtn");
const mapMoveLeftBtn = document.querySelector("#levelSelect > .mapMoveLeftBtn");
const MainMenuLevels = document.querySelectorAll(".unlocked");
const allClick = document.querySelectorAll(".clickSound");

allClick.forEach((allClick) => {
    allClick.addEventListener("click", () => {
        auAllClick.play();
    });
});

display = (objectName,content) =>{
    objectName.style.display = content;
}

auEvent1.play();
auMenu.volume = 0.7;
levelAudio.pause();
PlayBottom.onclick = () => {
    firstStartPage.className = "hide";
    levelSelect.className = "show";
    auMenu.play();
    auEvent1.pause();

};

var mapSliderposition = 0;

mapRight = () => {
    mapSliderposition = mapSliderposition - 100;
    mapSliderGallery.style.left = mapSliderposition + "%";
};

mapMoveRightBtn.onclick = () => {
    if (mapSliderposition > -300) {
        mapRight();
    }
};

mapLeft = () => {
    mapSliderposition = mapSliderposition + 100;
    mapSliderGallery.style.left = mapSliderposition + "%";
};

mapMoveLeftBtn.onclick = () => {
    if (mapSliderposition < 0) {
        mapLeft();
    }
};

MainMenuLevels.forEach((MainMenuLevels) => {
    MainMenuLevels.addEventListener("click", () => {
        if (MainMenuLevels.className === "unlocked") {
            MainMenuLevels.className = "selected";
            display(playBtn , "block");
        } else if (MainMenuLevels.className === "selected") {
            MainMenuLevels.className = "unlocked";
            display(playBtn , "none");
        }
    });
});

settings.onclick = () => {
    settingsMenu.classList.replace("hide", "show");
    levelSelect.className = "hide";
    display(playBtn , "none");


    MainMenuLevels.forEach((MainMenuLevels) => {
        MainMenuLevels.className = "unlocked";
    });
};

backBtn.onclick = () => {
    settingsMenu.className = "hide";
    levelSelect.className = "show";
};

cond = true;

musicChange.onclick = () => {
    if (cond == true) {
        auMenu.volume = 0;
        cond = false;
        musicChange.innerHTML = "Music: Off";
    } else {
        auMenu.volume = 1;
        cond = true;
        musicChange.innerHTML = "Music: On";
    }
};

// level one

playBtn.addEventListener("click", () => {
    display(mainMenu , "none");
    display(loading , "block");
    auEvent1.pause();
    auMenu.pause();
    auMenu.currentTime = 0;
    setTimeout(() => {
        loading.style.display = "none";
        levelAudio.play();
        levelAudio.volume = 0.5;
        levelContainer.style.display = "block";
        levelOne.style.display = "block";
    }, 100);
});

backToMM.addEventListener("click", () => {
    display(loading , "block");
    display(levelContainer , "block");
    display(levelOne , "none");
    levelAudio.pause();
    pauseMenu.classList.replace("show", "hide");
    setTimeout(() => {
        display( mainMenu, "block");
        display(loading , "none");
        auMenu.play();
    }, 500);
});

pauseBtn.onclick = () =>{
    pauseMenu.classList.replace("hide", "show");
}
resumeBtn.onclick = () =>{
    pauseMenu.classList.replace("show", "hide");
}

