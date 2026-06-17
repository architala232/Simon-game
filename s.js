let buttonColors = ["red","blue","green","yellow"];
let gamePattern = [];
let userClickPattern = [];
let started = false;
let level = 0;

document.addEventListener("keydown",function(){
    if(!started){
        document.getElementById("title").textContent = "Level" + level;
        nextSequence();
        started = true;
    }
});
document.querySelectorAll(".btn").forEach(
    btn => {
        btn.addEventListener("click",function(){
            let userChosenColor = this.id;

            userClickPattern.push(userChosenColor);
            animatePress(userChosenColor);
            checkAnswer(userClickPattern.length - 1);

        });
    
});
function checkAnswer(currentLevel){
    if(gamePattern[currentLevel] === userClickPattern[currentLevel]){
        if(userClickPattern.length === gamePattern.length){
            setTimeout(() => nextSequence(),1000);
        }
    }   
    else{
            document.body.classList.add("game-over");
            setTimeout(()=>document.body.classList.remove("game-over"),200);
            document.getElementById("title").textContent = "game over , press any key to restart";
            startOver();
        }
    }
function nextSequence(){
    userClickPattern = [];
    level++;
    document.getElementById("title").textContent = "level" + level;
    let randomNumber = Math.floor(Math.random()*4);
    let randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);
    let btn = document.getElementById(randomChosenColor);
    btn.classList.add("flash");
    setTimeout(() => btn.classList.remove("flash"),100);
}
function animatePress(color){
    let btn = document.getElementById(color)
        btn.classList.add("pressed");
        btn.classList.add("flash");
        setTimeout(() => {btn.classList.remove("pressed");
            btn.classList.remove("flash");},200);
}
function startOver(){
    level = 0;
    gamePattern = [];
    started = false;
}