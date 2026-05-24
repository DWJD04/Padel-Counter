let saveEl = document.getElementById("save-el")
let score1El = document.getElementById("score1-el")
let score2El = document.getElementById("score2-el")

let p1Index = 0
let p2Index = 0
const pointValues = [0, 15, 30, 40, "Game"]

function increment1() {
    if (p1Index < pointValues.length - 1) {
        p1Index++
        score1El.textContent = pointValues[p1Index]
    }
}

function increment2() {
    if (p2Index < pointValues.length - 1) {
        p2Index++
        score2El.textContent = pointValues[p2Index]
    }
}

function save() {
    let scoreStr = pointValues[p1Index] + " - " + pointValues[p2Index] + " | "
    saveEl.textContent += scoreStr
    
    // Reset for the next game
    p1Index = 0
    p2Index = 0
    score1El.textContent = pointValues[p1Index]
    score2El.textContent = pointValues[p2Index]
}
