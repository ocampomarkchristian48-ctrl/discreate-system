let player=""
let score=0

function speak(text){
document.getElementById("characterText").innerText=text
}

function startGame(){

player=document.getElementById("playerName").value

if(player==""){
alert("Enter your name first")
return
}

speak("Nice to meet you "+player+"! Let's begin the game.")

document.getElementById("startScreen").classList.add("hidden")
document.getElementById("instructionScreen").classList.remove("hidden")

}

function startBagGame(){

speak("Here is the Mystery Bag! Think carefully about probability.")

document.getElementById("instructionScreen").classList.add("hidden")
document.getElementById("bagGame").classList.remove("hidden")

}

function answerBag(correct){

if(correct){
score++
speak("Correct! Great probability thinking.")
}else{
speak("Oops! That answer is not correct.")
}

document.getElementById("bagGame").classList.add("hidden")
document.getElementById("logicGame").classList.remove("hidden")

}

function checkLogic(){

let ana=document.getElementById("ana").value
let ben=document.getElementById("ben").value
let cara=document.getElementById("cara").value

if(
ana=="Teacher" &&
ben=="Engineer" &&
cara=="Doctor"
){
score++
speak("Excellent! You solved the logic puzzle.")
}else{
speak("That combination doesn't match the clues.")
}

document.getElementById("logicGame").classList.add("hidden")

let result="Great job "+player+"! Your score is "+score+"/2"

document.getElementById("resultText").innerText=result
document.getElementById("endScreen").classList.remove("hidden")

}
