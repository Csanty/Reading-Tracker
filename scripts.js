// document.getElementById("count-el").innerText = 5

// HOW TO INCREMENT A COUNTER
// let lapsCompleted = 0

// function lapsCompletedIncrement (num) {
//     lapsCompleted += num
// }

// lapsCompletedIncrement(3)
// console.log(lapsCompleted)

// INCREMENT FUNCTION GIVEN BY CHATGPT
// let count = 0


// let countEl = document.getElementById('count-el')
// let incrementBtn = document.getElementById('increment-btn')

// function increment () {
//     count += 1
//     console.log(count)
//     countEl.textContent = count;
// }

// incrementBtn.addEventListener('click', increment)

// INCREMENT FUNCTION GIVEN BY SCRIMBA (uses 'onclick = "increment()"' in HTML)
let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")
let count = 0

function increment() {
    count += 1
    countEl.textContent = count
}

function save () {
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}