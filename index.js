let cookieprompt = document.getElementById("cookieprompt")
let formdata = document.getElementById("formdata")
const submit = document.getElementById("submit")
const messagesection = document.getElementById("messagesection")
const btnexit = document.getElementById("btnexit")
setTimeout(function(){

cookieprompt.style.display = "block"



},2500)


formdata.addEventListener("submit", function(e){

e.preventDefault()
let formdataEl = new FormData(formdata)
let name = formdataEl.get("fullname")  
formdata.style.display = "none"
  

messagesection.innerHTML = `
Your Data is safe with us ${name} ..... i Think<br>
<img id = "LoadingGif" src ="Loading Dots Blue.gif" alt ="loading screen">  `




setTimeout(function() {
    
messagesection.innerHTML = `
Oops....Your data got sent to the dark web...better change your Card pin lol<br>
<img id = "LoadingGif2" src ="Error 404.gif" alt ="loading screen">  `

btnexit.disabled = false

}, 3500);


})


btnexit.addEventListener("click", function(){

cookieprompt.style.display = "none"




})