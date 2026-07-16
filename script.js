
// ===========================
// MOBILE MENU
// ===========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// ===========================
// CLOSE MENU AFTER CLICK
// ===========================

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });

});

// ===========================
// NAVBAR SCROLL EFFECT
// ===========================

const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY>50){

        navbar.style.background="rgba(16,12,40,.95)";
        navbar.style.boxShadow="0 10px 25px rgba(0,0,0,.3)";

    }

    else{

        navbar.style.background="rgba(18,15,45,.55)";
        navbar.style.boxShadow="none";

    }

});

// ===========================
// ACTIVE NAV LINK
// ===========================

const sections=document.querySelectorAll("section");
const navItems=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-120;

        const sectionHeight=section.clientHeight;

        if(pageYOffset>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navItems.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});

// ===========================
// SCROLL REVEAL
// ===========================

const observer=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{threshold:.2});

document.querySelectorAll("section").forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});

// ===========================
// CONTACT FORM
// ===========================

const form=document.querySelector("form");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("✅ Thank you! Your message has been sent successfully.");

    form.reset();

});

// ===========================
// BACK TO TOP BUTTON
// ===========================

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.className="top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.style.display="flex";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ===========================
// TYPEWRITER EFFECT
// ===========================

const text=document.querySelector(".text h2");

const words=[
    "Web Developer",
    "Frontend Developer",
    "Java Programmer",
    "UI Designer"
];

let wordIndex=0;
let charIndex=0;
let deleting=false;

function typeEffect(){

    const currentWord=words[wordIndex];

    if(!deleting){

        text.textContent=currentWord.substring(0,charIndex++);

        if(charIndex>currentWord.length){

            deleting=true;

            setTimeout(typeEffect,1200);

            return;

        }

    }

    else{

        text.textContent=currentWord.substring(0,charIndex--);

        if(charIndex<0){

            deleting=false;

            wordIndex++;

            if(wordIndex>=words.length){

                wordIndex=0;

            }

        }

    }

    setTimeout(typeEffect,deleting?60:120);

}

typeEffect();

// ===========================
// IMAGE FLOAT EFFECT
// ===========================

const image=document.querySelector(".image img");

window.addEventListener("mousemove",(e)=>{

    const x=(window.innerWidth/2-e.pageX)/40;

    const y=(window.innerHeight/2-e.pageY)/40;

    image.style.transform=
    `translate(${x}px,${y}px)`;

});

// ===========================
// CURRENT YEAR
// ===========================

document.querySelector("footer p").innerHTML=

`© ${new Date().getFullYear()} Sandigari Shravani | All Rights Reserved`;