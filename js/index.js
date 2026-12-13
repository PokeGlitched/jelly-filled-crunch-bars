class jelly {
    constructor(flavor, image, calories, sugar, juiceIndex, description) {
        this.flavor = flavor
        this.image = image
        this.calories = calories
        this.sugar = sugar
        this.juiceIndex = juiceIndex
        this.description = description
    }
    imageCheck() {
        if (this.image === null) {
this.image = "imgs/placeholder.png"
        }
    }
    
}

const jellyFlavors = [
    new jelly("Strawberry", null, 50, 16, 6, "Sweet, fruity, and just soo refreshing"),
    new jelly("Grape", null, 65, 18, 10, "Eat like a king"),
    new jelly("Coffee", null, 25, 5, 2, "Kicks you with a bold jolt"),
    new jelly("Caramel", null, 100, 30, 4, "Rich, sweet, sugary goodness"),
    new jelly("Apple", null, 50, 12, 8, "Crispy, tart, like Gram's apple pie"),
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
const currentDescription = document.getElementById("juiceDescription")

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
    currentDescription.textContent = currentJelly.description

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

const quizQuestions = [
    {
        question: "What's your favorite flavor to eat?",
        answers: [
            {text: "Something fruity", flavor: "Strawberry"},
            {text: "Something royal", flavor: "Grape"},
            {text: "Something energizing", flavor: "Coffee"},
            {text: "Something sweet", flavor: "Caramel"},
            {text: "Something tart", flavor: "Apple"},
        ]
    },
]


class crunch {
    constructor(crunch, meter, texture, crumbliness) {
        this.crunch = crunch
        this.meter = meter
        this.texture = texture
        this.crumbliness = crumbliness
    }
}

crunchFlavors = [
    new crunch("Granola", 10, "Rough", "Very"),
    new crunch("Preztel", 4, "Salty", "Very"),
    new crunch("Rice Krispy", 2, "Airy", "Very"),
    new crunch("Cornflakes", 8, "Toasted", "Very"),
    new crunch("Almond", 6, "Roasted", "Very"),
]

const crunchTable = document.getElementById("crunchTable")

function loadTable() {
    for (let i = 0; i < crunchFlavors.length; i++) {
        let currentCrunch = crunchFlavors[i]
        let newRow = crunchTable.insertRow()
        for (let j = 0; j < 4; j++) {
            let newCell = newRow.insertCell()
            if (j === 0) {
                newCell.textContent = currentCrunch.crunch
            } else if (j === 1) {
                newCell.textContent = currentCrunch.meter
            } else if (j === 2) {
                newCell.textContent = currentCrunch.texture
            } else if (j === 3) {
                newCell.textContent = currentCrunch.crumbliness
            }
        }
    }
}

loadTable()


let questionsCrunch = document.getElementById("questionsCrunch")
let answersCrunch = document.getElementById("answersCrunch")
let nextCrunchQuiz = document.getElementById("nextCrunchQuiz")
let crunchResults = document.getElementById("crunchResults")
let perfectScore = document.getElementById("perfectScore")
