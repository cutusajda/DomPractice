let heading = document.querySelector("h2");
let btn1 = document.querySelector("#inc");
let btn2 = document.querySelector("#dec");
let body = document.querySelector("body");
let main = document.querySelector(".main");

body.style.backgroundColor = "lightblue";
body.style.margin = "0";
body.style.height = "100vh";
body.style.display = "flex";
body.style.justifyContent = "center";
body.style.alignItems = "center";

main.style.backgroundColor = "white"
main.style.display = "flex"
main.style.flexDirection = "column"
main.style.alignItems = "center"
main.style.padding = "50px"



let count = 0
btn1.addEventListener("click", function (){
    count++
    if(count>10){
        window.alert("Count cannot be more than 10");
        count = 10;
    }

heading.innerHTML = count;
});
btn2.addEventListener("click", function (){
    count--;
    if(count<0){
        window.alert("Count cannot be negative");
        count = 0;
    }
    
    heading.innerHTML = count
})

btn1.style.backgroundColor = "lightgreen"
btn1.style.padding = "10px";
btn2.style.backgroundColor = "red";
btn2.style.padding = "10px";
