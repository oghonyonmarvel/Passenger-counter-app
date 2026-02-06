let count = 0

let countIncrement = document.getElementById("valuenumber")


function increment() {
count += 1
countIncrement.textContent = count
}

function decrement() {
    count -=1
    countIncrement.textContent = count
}

function save() {
    count = 0
    countIncrement.textContent = count
}