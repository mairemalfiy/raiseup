let scrolltotop = document.querySelector(".scroll-to-top")
scrolltotop.addEventListener("click", function () {
    window.scrollTo(0, 0)

})
window.addEventListener("scroll", function () {
    console.log(window.scrollY);
    if (window.scrollY >= 150) {
        // scrolltotop.style.display = "block";
        scrolltotop.classList.add("show")

    } else {
        // scrolltotop.style.display = "none";
        scrolltotop.classList.remove("show")
    }
})
let say = function (name)  {
    console.log("sayhi", name);

}
let sayHi =(name) =>


//let sayHi = name => console.log("sayhi ",name);

//sayHi("Ahmed");

seTimeout(() => {
    comsole.log
}

)





setTimeout(() => {
    console.log(1);
},5000)
 
setTimeout(() => {
    console.log(2);
},10000)

setTimeout(() => {
    console.log(3);
},2000)

setTimeout(() => {
    console.log(4);
},1000)