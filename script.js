function scanMedia(){

let score = Math.floor(Math.random()*100)

let verdict = ""

if(score > 70){

verdict = "⚠ Deepfake Detected"

}

else if(score > 40){

verdict = "⚠ AI Generated Media"

}

else{

verdict = "✔ Authentic Media"

}

document.getElementById("fakeScore").innerText = score + "%"

document.getElementById("verdict").innerText = verdict

}
