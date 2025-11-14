let main = document.querySelector(".main");
let child = document.querySelector(".child");
let btn = document.querySelector("button");
let h1 = document.querySelector("h1")


btn.addEventListener("click", function (){
    let teams = [
        {
        team:"MI",
        primaryColor:"blue",
        secondaryColor:"Gold",
        fullname:"Mumbai Indians",
        trophies:5,
        captain:"Rohit Sharma"
     },
     {
        team:"CSK",
        primaryColor:"yellow",
        secondaryColor:"Blue",
        fullname:"Chennai Super Kings",
        trophies:4,
        captain:"MS Dhoni"
     },
     {
        team:"KKR",
        primaryColor:"purple",
        secondaryColor:"Gold",
        fullname:"Kolkata Knight Riders",
        trophies:2,
        captain:"Shubman Gill"
     },
     {
        team:"RCB",
        primaryColor:"Red",
        secondaryColor:"Black",
        fullname:"Royal Challengers Bangalore",
        trophies:0,
        captain:"Faf du Plessis"
     },
     {
        team:"SRH",
        primaryColor:"Orange",
        secondaryColor:"black",
        fullname:"Sunrisers Hyderabad",
        trophies:1,
        captain:"Aiden Markram"
     },
     {
        team:"LSG",
        primaryColor:"green",
        secondaryColor:"white",
        fullname:"Lucknow Super Giants",
        trophies:0,
        captain:"KL Rahul"
     },
     {
        team:"RR",
        primaryColor:"pink",
        secondaryColor:"blue",
        fullname:"Rajasthan Royals",
        trophies:1,
        captain:"Sanju Samson"
     },
     {
        team:"DC",
        primaryColor:"blue",
        secondaryColor:"red",   
        fullname:"Delhi Capitals",
        trophies:0,
        captain:"Rishabh Pant"
     },
     {
        team:"PBKS",
        primaryColor:"red",
        secondaryColor:"white",
        fullname:"Punjab Kings",
        trophies:0,
        captain:"Shikhar Dhawan"

     },
     {
        team:"GT",
        primaryColor:"blue",
        secondaryColor:"yellow",    
        fullname:"Gujarat Titans",
        trophies:1,
        captain:"Hardik Pandya"

     }

]
let random = Math.floor(Math.random()*teams.length);

h1.innerHTML = teams[random].team;
h1.innerHTML += `<br>${teams[random].fullname}`;
h1.innerHTML += `<br>Trophies Won : ${teams[random].trophies}`
h1.innerHTML += `<br>Captain :${teams[random].captain}`
main.style.backgroundColor = teams[random].primaryColor;
child.style.backgroundColor = teams[random].secondaryColor;


})
