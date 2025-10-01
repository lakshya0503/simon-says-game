let gameseq = [];
let userseq = [];



let Btns = ["yellow", "red", "green", "purple"];

let started = false;
let level = 0;

document.addEventListener("keypress", function () {
  if (!started) {
    console.log("game started");
    started = true;
    levelup();
  }
});

function gameflash(btn) {
  btn.classList.add("gameflash");
  setTimeout(function () {
    btn.classList.remove("gameflash");
  }, 250);
}

function userflash(btn) {
  btn.classList.add("userflash");
  setTimeout(function () {
    btn.classList.remove("userflash");
  }, 250);
}


function levelup() {
    userseq = [];
  level++;
  document.querySelector("h2");
let h2 = document.querySelector("h2");
  h2.innerText = `Level ${level}`;

  let randidx = Math.floor(Math.random() * Btns.length);
  let randcolor = Btns[randidx];
  let randbtn = document.querySelector(`.${randcolor}`);
  gameseq.push(randcolor);
  console.log(gameseq);
  gameflash(randbtn);
} 



function checkans(idx){

    if (userseq[idx] == gameseq[idx]){
        if(userseq.length == gameseq.length){
            setTimeout(levelup , 1000);
        }
         
    } else{

        let h2 = document.querySelector("h2");
        h2.innerText = `GAME OVER!! Your score was ${level} Press any key to start the GAME`;
       document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
document.querySelector("body").style.backgroundColor = "white";
            
        }, 150);

        
        reset();
    }
}

function btnpress(){
    console.log(this);
    let btn = this;
    userflash(btn);

    usercolor = btn.getAttribute("id");
    userseq.push(usercolor);
    
    checkans(userseq.length-1);
}

let allbtns = document.querySelectorAll(".btn");
for (btn of allbtns){
    btn.addEventListener("click" , btnpress); 
}


function reset(){
    started = false;
    gameseq = [];
    userseq = [];
    level = 0;

}