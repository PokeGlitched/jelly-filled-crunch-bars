    class jelly {
    constructor(flavor, image, calories, sugar, juiceIndex) {
        this.flavor = flavor
        this.image = image
        this.calories = calories
        this.sugar = sugar
        this.juiceIndex = juiceIndex
    }
    imageCheck() {
        if (this.image === null) {
this.image = "imgs/placeholder.png"
        }
    }
    
}

const jellyFlavors = [
    new jelly("Strawberry", null, 50, 16, 6),
    new jelly("Grape", null, 65, 18, 10),
    new jelly("Coffee", null, 25, 5, 2),
    new jelly("Caramel", null, 100, 30, 4),
    new jelly("Apple", null, 50, 12, 8),
]

const juiceBTN = document.getElementById("juiceSWITCH")
const normalBTN = document.getElementById("normalSWITCH")
const crunchBTN = document.getElementById("crunchSWITCH")
let currentStyleSheet = document.getElementById("NORMAL")

juiceBTN.addEventListener("click", () => {
    let currentStyle = "css/juicy.css"
    currentStyleSheet.href = currentStyle
})

normalBTN.addEventListener("click", () => {
    let currentStyle = "css/normal.css"
    currentStyleSheet.href = currentStyle
})

crunchBTN.addEventListener("click", () => {
    let currentStyle = "css/crunchy.css"
    currentStyleSheet.href = currentStyle
})

const juicePrevBTN = document.getElementById("prevJuice")
const juiceNextBTN = document.getElementById("nextJuice")

const currentJuice = document.getElementById("currentJuice")
const currentJuiceImage = document.getElementById("imageJuice")

let currentJuiceIndex = 0
let currentJelly = jellyFlavors[currentJuiceIndex]

const currentJuiceFlavorNF = document.getElementById("currentJuiceTable")
const currentJuiceCalories = document.getElementById("currentJuiceCalories")
const currentJuiceSugar = document.getElementById("currentJuiceSugar")
const currentJuiceIndexNF = document.getElementById("currentJuiceIndex")

function loadCarousel() {
    jellyFlavors[currentJuiceIndex].imageCheck()
    currentJuice.textContent = currentJelly.flavor
    currentJuiceImage.src = currentJelly.image

    currentJuiceIndexNF.textContent = currentJelly.juiceIndex
    currentJuiceFlavorNF.textContent = currentJelly.flavor
    currentJuiceCalories.textContent = currentJelly.calories
    currentJuiceSugar.textContent = currentJelly.sugar
}

loadCarousel()

juicePrevBTN.addEventListener("click", () => {
    currentJuiceIndex -= 1
    if (currentJuiceIndex < 0) {
        currentJuiceIndex = jellyFlavors.length - 1
    }
    currentJelly = jellyFlavors[currentJuiceIndex]
    loadCarousel()
})

juiceNextBTN.addEventListener("click", () => {
    currentJuiceIndex += 1
    if (currentJuiceIndex >= jellyFlavors.length) {
        currentJuiceIndex = 0
    }
    currentJelly = jellyFlavors[currentJuiceIndex]
    loadCarousel()
})
