// Initialization part 

let gameSeq = [];
let userSeq = [];
let btns=["yellow","red","purple","green"];


let started = false;
let level = 0;
let highScore =0; //  Retrieve stored high score
// let btn=document.querySelectorAll(".btn");
let h2=document.querySelector("h2");

//  Create and show High Score element on webpage
let scoreDisplay = document.createElement("h3");
scoreDisplay.innerText = `🏆 High Score: ${highScore}`;
document.body.appendChild(scoreDisplay);

// Part 1: Start the game on keypress

document.addEventListener("keypress", function () {
    if (started === false) {
        console.log("Game started"); //if you press any key then the game starts
        started = true; // In one keypress the game starts, if press any key again it won't restart
        levelUp();
    }
})

// Part 2: btnFlash and levelUp

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);

}

function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);

}

function levelUp(){
    userSeq=[]; //reset user sequence for next level
    level++;
    h2.innerText=`Level ${level}`;

    let randIdx=Math.floor(Math.random()*4); //random button index
    let randColor=btns[randIdx]; //random button color
    let randBtn=document.querySelector(`.${randColor}`); //random button element
    // console.log(randIdx);
    // console.log(randBtn);
    // console.log(randColor);
    

    //random button flash
    gameFlash(randBtn);

    gameSeq.push(randColor);
    console.log(gameSeq);
}

//Part 3:Button Press

//Main logic for check the Answer
function checkAns(idx){
    // Compare the user's most recent choice with the game sequence
    if (userSeq[idx] === gameSeq[idx]) {
        // If the user has finished the current sequence, go to next level
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
        // else: user is correct so far, wait for more input
    } else {
        //  Update high score if needed
        if (level > highScore) {
            highScore = level;
            scoreDisplay.innerText = `🏆 High Score: ${highScore}`;
        }

        // Wrong answer -> game over and reset
        h2.innerHTML= `Game Over! Your Score is <b>${level}<b> <br> Press any key to Restart`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="";
        },200);
        reset(); // reset state so a new keypress can start the game
    }
}

function btnPress(){
    let btn=this;
    userFlash(btn);
    // console.log(this);

    let userColor=btn.getAttribute("id");
    // console.log(userColor);
    userSeq.push(userColor);
    console.log(userSeq);
    checkAns(userSeq.length-1);
}    
    

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

// Part 4: Game Over and Restart

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}