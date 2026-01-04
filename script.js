// smooth scrolling 
// ATTACH LOCO SCROLL CSS , ATTACH LOCOMOTIVE MIN JS ,SOME COE FROM LOCO GITHB FOR JS

// gsap
// ATTACH GSAP

// scrollTrigger

const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});


function firstPageAnim(){
    var tl = gsap.timeline();
    tl.from("#nav",{
        y : -10,
        opacity : 0,
        duartion : 1.5,
        ease : Expo.easeInOut
        
    })
    .to(".boundingelem",{
        y : 0,
        duartion : 2,
        delay : 1,
        // ease : Expo.easeInOut,
        ease : "power3.out",
        stagger : 0.2
    })
    .from("#herofooter",{
        y:-10,
        opacity: 0,
        duartion:1.5,
        delay:0.5,
        ease:Expo.easeInOut
    })
}



// jab mouse move ho to hum log skew kar paaye maxmimum skew and minimum skew define kar paye, jab mouse move kare toh chapta ki value badhe , aur jab mouse chalana bad  ho jaye toh chapta ki value hata do

function circleChaptaKaro(){
    // define default scale value
    let xscale = 1;
    let yscale = 1;
    let xprev = 0;
    let yprev = 0;
    window.addEventListener("mousemove",function(dets){
        let xdiff =dets.clientX - xprev;
        let ydiff = dets.clientY - yprev;

        xprev = dets.clientX;
        yprev = dets.clientY;

        xscale = gsap.utils.clamp(0.8,1.2,xdiff);
        yscale = gsap.utils.clamp(0.8,1.2,ydiff);

        circuleMouseFollower(xscale,yscale);
        timeout = setTimeout(function() {
            circle.style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(1,1)`;
        }, 100);
        this.clearTimeout(timeout);

    });
}


function circuleMouseFollower(xscale,yscale){
    window.addEventListener("mousemove",function(dets){
        let circle = document.querySelector("#mini-circle")
        circle.style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale},${yscale})`;

    })
}

circleChaptaKaro();
firstPageAnim();
circuleMouseFollower();


//teeno element ko select karo , uske baad teeno par ek mousemove lagao , jab mousemove ho to ye pata karo ki mouse kaha par hai , jiska matlab hai mouse ki x and y position pata karo , ab mouse ki x y position ke badle us image ko show karo and us image ko move karo , move karte waqt rotate karo, and jaise jaise mouse tez chale waise waise rotation bhi teez ho jaye 

let elem = document.querySelectorAll('.elem');

elem.forEach(function(elem){
    var diffrot = 0 ;
    var rotate = 0;
    elem.addEventListener("mouseleave",function(dets){
        gsap.to(elem.querySelector('img'),{
            opacity : 0,
            ease: Power3,
        });
    })
    elem.addEventListener("mousemove",function(dets){
        let diff = (dets.clientY - elem.getBoundingClientRect().top);
        diffrot = dets.clientX - rotate;
        rotate = dets.clientX
        gsap.to(elem.querySelector('img'),{
            opacity : 1,
            ease: Power3,
            top:diff,
            left:dets.clientX,
            rotate: gsap.utils.clamp(-20,20,diffrot )
        });
       gsap.to(elem.querySelector('video'),{
            opacity : 1,
            ease: Power3,
            top:diff,
            left:dets.clientX,
            rotate: gsap.utils.clamp(-20,20,diffrot )
        });
        elem.addEventListener("mouseleave",function(dets){
        gsap.to(elem.querySelector('video'),{
            opacity : 0,
            ease: Power3,
        });
    })
    })
});