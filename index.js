let homeScore = document.getElementById("home-score")
let guestScore = document.getElementById("guest-score")

let home = 0
let guest = 0

function homeOne() {
    home += 1
    homeScore.innerText = home
}

function homeTwo() {
    home += 2
    homeScore.innerText = home
}

function homeThree() {
    home += 3
    homeScore.innerText = home
}

function guestOne() {
    guest += 1
    guestScore.innerText = guest
}

function guestTwo() {
    guest += 2
    guestScore.innerText = guest
}

function guestThree() {
    guest += 3
    guestScore.innerText = guest
}

function newGame() {
    home = 0
    guest = 0
    homeScore.innerText = home
    guestScore.innerText = guest
}