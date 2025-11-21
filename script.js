var img = document.querySelector("img");
let options = document.querySelector("#options");
let main = document.querySelector("main");

let yes = document.querySelector("#yes");
let no = document.querySelector("#no");

yes.addEventListener("click", function () {
    options.style.display = "none";
    const msg = document.createElement("h3");
    msg.innerHTML = "Wow Babe, Let's Bang! 💋";
    msg.style.fontSize = "20px";
    main.appendChild(msg);
    document.body.style.backgroundImage = 'url(https://i.pinimg.com/originals/3f/91/67/3f9167e151db60876fe35893df10367f.gif)';
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
})

no.addEventListener("mouseenter", function () {
    const randomX = Math.random() * (window.innerWidth - no.offsetWidth);
    const randomY = Math.random() * (window.innerHeight - no.offsetHeight);

    no.style.position = 'absolute'
    no.style.left = randomX+"px"
    no.style.top = randomY+"px"
});
