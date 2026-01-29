let gameseq=[];
let userseq=[];
let btns=["yellow","red","purple","green"]; 

let started = false;
let level = 0;

let h2 =document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false)
    {
        console.log("Game is started");
        started=true;
        levelup();
    }
});
function Gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250)
}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250)
}
function levelup(){
    userseq=[];
    level++;
    h2.innerText=`level ${level}`;

    let ranIndx = Math.floor(Math.random()*3);
    let randcolor= btns[ranIndx];
    let randbtn=document.querySelector(`.${randcolor}`);
    gameseq.push(randcolor);
    Gameflash(randbtn);
}

function checkans(idx){
    if(gameseq[idx]===userseq[idx]){
        if(userseq.length==gameseq.length){
            setTimeout(levelup,1000);
        }
    }else{
        h2.innerHTML=`Game over! your Score was <b>${level}</b> <br> Press any key to Start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
        },150);

        reset();
    }
} 

function btnpress(){
console.log(this);
let btn = this;
userflash(btn);

userColor= btn.getAttribute("id");
userseq.push(userColor);

checkans(userseq.length-1);
}
let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnpress)
}

function reset(){
    started=false;
    userseq=[];
    gameseq=[];
    level=0;
}
