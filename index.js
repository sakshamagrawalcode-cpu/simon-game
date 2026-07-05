let gamePattern=[];
let userPattern=[];
let sound;
let level=0;
let rr=0;
let isGameOn=false;
let colors=["red","blue","green","yellow"];
$(document).keydown(function(){
    
   if(level==0){
    nextSequence();}
     

    
});

function nextSequence(){
    level++;
     $("h1").text("Level "+level)
    let rendomNo=Math.floor(Math.random()*4);
    let rendomColor=colors[rendomNo];
    gamePattern.push(rendomColor);
    console.log("game pattern: "+gamePattern);

    sound=new Audio("./sounds/"+rendomColor+".mp3")
    sound.play();
    $("#"+rendomColor).fadeOut(100).fadeIn(100);
    isGameOn=true;
    
}


for(let i=0;i<4;i++){
    $("#"+colors[i]).click(function(i){
      if(isGameOn){
        
        // isGameOn=false;
    if(userPattern.length==0){
         rr=0;
    }
    if(userPattern.length<level){
        userPattern.push($(this).attr('id'));
        sound=new Audio("./sounds/"+$(this).attr('id')+".mp3")
        sound.play();
        animatePress($(this).attr('id'));
            console.log("i : "+rr);
            console.log("userpattern : "+userPattern);
            console.log("gamepattern : "+gamePattern);
            console.log("user rth : "+userPattern[rr]);
            console.log("game rth: "+gamePattern[rr]);
        if(userPattern[rr]!=gamePattern[rr]){
             console.log("trigerd");
                gameOver()
        }
        rr++;
}
    if(userPattern.length==level&&level>0){
          if(checkAnswer(i)){setTimeout(() => {
        nextSequence();
        }, 100);}
    }
        // isGameOn=false;
    

    }

    });
   
     
}
function playSound(name){
    let rendomNo=Math.floor(Math.random()*4);
    let rendomColor=colors[rendomNo];
    gamePattern.push(rendomColor);
    sound=new Audio("./sounds/"+rendomColor+".mp3")
    sound.play();
    $("#"+rendomColor).fadeOut(100).fadeIn(100);
}
function animatePress(currentColor){
    $("#"+currentColor).addClass("pressed");
    setTimeout(() => {
         $("#"+currentColor).removeClass("pressed");
    }, 100);
}
function checkAnswer(i){
    if(gamePattern.at(-1)==userPattern.at(-1)){
       console.log("sucess")
        userPattern.length=0;
       return true;

    }
    else{
        gameOver();
       return false;
    }
}
function gameOver(){
    console.log(userPattern);
    console.log(gamePattern);
      userPattern.length=0;
         gamePattern.length=0;
       console.log("wrong");
       $("body").addClass("game-over");
        $("h1").text("Game Over, Press Any Key to Restart");
       setTimeout(() => {
        $("body").removeClass("game-over");
        }, 1000);
       level=0;
}
