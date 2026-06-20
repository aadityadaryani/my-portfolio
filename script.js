const backToTop = document.getElementById("backToTop");
const rocket = document.getElementById("rocket");

const hoverMessages = [
    "Future is built.",
    "Keep shipping.",
    "Ideas compound.",
    "Momentum wins.",
    "Stay curious.",
    "Build relentlessly."
];

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 360;

    backToTop.style.background =
        `conic-gradient(
            #00e5ff ${progress}deg,
            #7c3aed ${progress}deg,
            rgba(255,255,255,.08) ${progress}deg
        )`;

    if(scrollTop > 300){
        backToTop.classList.add("active");
    }else{
        backToTop.classList.remove("active");
    }

    if(scrollTop > scrollHeight - 200){
        rocket.textContent = "🏆";
    }else{
        rocket.textContent = "🚀";
    }
});

backToTop.addEventListener("click", () => {

    createBurst();

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});

backToTop.addEventListener("mouseenter", () => {

    const msg =
    hoverMessages[
        Math.floor(
            Math.random() * hoverMessages.length
        )
    ];

    backToTop.setAttribute(
        "title",
        msg
    );
});

/* Particle Burst */

function createBurst(){

    for(let i=0;i<15;i++){

        const particle =
        document.createElement("span");

        particle.style.position = "fixed";
        particle.style.left =
            (window.innerWidth - 70) + "px";

        particle.style.top =
            (window.innerHeight - 70) + "px";

        particle.style.width = "8px";
        particle.style.height = "8px";
        particle.style.borderRadius = "50%";

        particle.style.background =
            Math.random() > 0.5
            ? "#00e5ff"
            : "#7c3aed";

        particle.style.pointerEvents = "none";

        document.body.appendChild(particle);

        const x =
            (Math.random() - 0.5) * 250;

        const y =
            (Math.random() - 0.5) * 250;

        particle.animate(
        [
            {
                transform:"translate(0,0)",
                opacity:1
            },
            {
                transform:
                `translate(${x}px,${y}px)`,
                opacity:0
            }
        ],
        {
            duration:800,
            easing:"ease-out"
        });

        setTimeout(()=>{
            particle.remove();
        },800);
    }
}