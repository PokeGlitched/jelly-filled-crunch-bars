class jelly {
    constructor(flavor, image, calories, sugar, juiceIndex) {
        this.flavor = flavor
        this.image = image
        this.calories = calories
        this.sugar = sugar
        this.juiceIndex = juiceIndex
    }
}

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

juicePrevBTN.addEventListener("click", () => {

})

juiceNextBTN.addEventListener("click", () => {

})
