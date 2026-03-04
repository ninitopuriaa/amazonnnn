const sliderfilms=document.getElementById("primevideo_10films");
const leftarrow = document.querySelector(".leftarrowtoslide");
const rightarrow = document.querySelector(".rightarrowtoslide");
let scroll=500;

rightarrow.addEventListener("click",()=>{
    sliderfilms.scrollLeft += scroll;
})
leftarrow.addEventListener("click",()=>{
    sliderfilms.scrollLeft -= scroll;
})


const sliderfilms2=document.getElementById("primevideo_10films2");
const leftarrow2 = document.querySelector(".leftarrowtoslide2");
const rightarrow2 = document.querySelector(".rightarrowtoslide2");
let scroll2=500;

rightarrow2.addEventListener("click",()=>{
    sliderfilms2.scrollLeft += scroll2;
})
leftarrow2.addEventListener("click",()=>{
    sliderfilms2.scrollLeft -= scroll2;
})




const sliderfilms3=document.getElementById("primevideo_10films3");
const leftarrow3 = document.querySelector(".leftarrowtoslide3");
const rightarrow3 = document.querySelector(".rightarrowtoslide3");
let scroll3=500;

rightarrow3.addEventListener("click",()=>{
    sliderfilms3.scrollLeft += scroll3;
})
leftarrow3.addEventListener("click",()=>{
    sliderfilms3.scrollLeft -= scroll3;
})





const slidercosts = document.getElementById("primevideobelowscroll");
const leftarrow4 = document.querySelector(".leftarrowtoslide4");
const rightarrow4 = document.querySelector(".rightarrowtoslide4");
let scroll4=500;

rightarrow4.addEventListener("click",()=>{
    slidercosts.scrollLeft += scroll4;
})
leftarrow4.addEventListener("click",()=>{
    slidercosts.scrollLeft -= scroll4;
})





const sliderfilms5=document.getElementById("primevideo_10films4");
const leftarrow5 = document.querySelector(".leftarrowtoslide5");
const rightarrow5 = document.querySelector(".rightarrowtoslide5");
let scroll5=500;

rightarrow5.addEventListener("click",()=>{
    sliderfilms5.scrollLeft += scroll5;
})
leftarrow5.addEventListener("click",()=>{
    sliderfilms5.scrollLeft -= scroll5;
})


const Menubtn = document.querySelector(".primevideo_btnMenu");
 Menubtn.addEventListener("click",()=>{
    Menubtn.classList.add("changetowhite")
 })

