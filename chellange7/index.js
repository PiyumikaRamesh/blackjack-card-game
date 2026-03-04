let fighters = ["🐉", "🐥", "🐊","💩", "🦍", "🐢", "🐩", "🦀", "🐝", "🤖", "🐘", "🐸", "🕷","🐆", "🦕", "🦁"]

let stageEl = document.getElementById("stage")
let fightButton = document.getElementById("fightButton")

fightButton.addEventListener("click", function() {
    
    let firstNumber = Math.floor(Math.random()* fighters.length)
    let secondtNumber = Math.floor(Math.random()* fighters.length)

    stageEl.textContent = `${fighters[firstNumber]} vs ${fighters[secondtNumber]}`

   
})


