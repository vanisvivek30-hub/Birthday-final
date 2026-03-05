const btn = document.getElementById("cutBtn");
const slice = document.getElementById("slice");
const message = document.getElementById("message");
const flame = document.querySelector(".flame");
const song = document.getElementById("birthdaySong");

btn.addEventListener("click", function(){

    // Show slice animation
    slice.style.display = "block";
    slice.style.transform = "translateX(120px) rotate(20deg)";

    // Blow candle
    flame.style.display = "none";

    // Play music
    if(song){
        song.play();
    }

    // Confetti
    startConfetti();

    // Show message
    setTimeout(() => {
        message.style.display = "block";
    },1000);

});

function startConfetti(){
    for(let i=0;i<80;i++){
        let conf = document.createElement("div");
        conf.style.position="fixed";
        conf.style.width="8px";
        conf.style.heightबाल="8px";
        conf.style.backgroundColor=randomColor();
        conf.style.top="-10px";
        conf.style.left=Math.random()*window.innerWidth+"px";
        conf.style.opacity="0.8";
        conf.style.zIndex="9999";
        conf.style.borderRadius="50%";
        document.body.appendChild(conf);

        let fall = setInterval(()=>{
            conf.style.top=parseInt(conf.style.top)+5+"px";
            if(parseInt(conf.style.top)>window.innerHeight){
                clearInterval(fall);
                conf.remove();
            }
        },30);
    }
}

function randomColor(){
    const colors=["#ff4d94","#ffcc00","#00e6e6","#ff6600","#ffffff"];
    return colors[Math.floor(Math.random()*colors.length)];
}