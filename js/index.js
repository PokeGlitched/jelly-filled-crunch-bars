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
    new jelly("Strawberry", "imgs/strawberryJelly.png", 50, 16, 6, "Sweet, fruity, and just soo refreshing"),
    new jelly("Grape", "imgs/grapeJelly.png", 65, 18, 10, "Eat like a king"),
    new jelly("Coffee", "imgs/coffeeJelly.png", 25, 5, 2, "Kicks you with a bold jolt"),
    new jelly("Caramel", "imgs/caramelJelly.png", 100, 30, 4, "Rich, sweet, sugary goodness"),
    new jelly("Apple", "imgs/appleJelly.png", 50, 12, 8, "Crispy, tart, like Gram's apple pie"),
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

const allQuizQuestions = [
    {
        question: "What's your favorite type of food to eat?",
        answers: [
            {text: "Something fruity", flavor: "Strawberry"},
            {text: "Something royal", flavor: "Grape"},
            {text: "Something energizing", flavor: "Coffee"},
            {text: "Something sweet", flavor: "Caramel"},
            {text: "Something tart", flavor: "Apple"},
        ]
    },
    {
        question: "What's your favorite color of candy or chocolate?",
        answers: [
            {text: "Red", flavor: "Strawberry"},
            {text: "Purple", flavor: "Grape"},
            {text: "Deep brown", flavor: "Coffee"},
            {text: "Light brown", flavor: "Caramel"},
            {text: "Green", flavor: "Apple"},
        ]
    },
    {
        question: "Which type of hangout seems the most fun to you?",
        answers: [
            {text: "A hike through a deep forest", flavor: "Strawberry"},
            {text: "Touring a royal palace", flavor: "Grape"},
            {text: "Simple; grab a drink together", flavor: "Coffee"},
            {text: "Sleepover!", flavor: "Caramel"},
            {text: "Something absolutely random and unplanned", flavor: "Apple"},
        ]
    },
    {
        question: "What is you best character trait?",
        answers: [
            {text: "Joyfulness", flavor: "Strawberry"},
            {text: "Regalness", flavor: "Grape"},
            {text: "My limitless energy!", flavor: "Coffee"},
            {text: "My sweetness", flavor: "Caramel"},
            {text: "Curiousity", flavor: "Apple"},
        ]
    },
    {
        question: "What's your dream job?",
        answers: [
            {text: "A cheerleader", flavor: "Strawberry"},
            {text: "Being a king", flavor: "Grape"},
            {text: "A pep talker", flavor: "Coffee"},
            {text: "A therapist", flavor: "Caramel"},
            {text: "A teacher", flavor: "Apple"},
        ]
    },
]

let currentQuizQuestion = 0
let selectedFlavor = null
let flavorScores = {
    "Strawberry": 0,
    "Grape": 0,
    "Coffee": 0,
    "Caramel": 0,
    "Apple": 0
}

const quizQuestion = document.getElementById("quizQuestion")
const quizAnswers = document.getElementById("quizAnswers")
const quizNext = document.getElementById("quizNext")
const quizResults = document.getElementById("quizResults")
const quizRestart = document.getElementById("quizRestart")

function loadQuiz() {
    let currentQuestion = allQuizQuestions[currentQuizQuestion]
    quizQuestion.textContent = currentQuestion.question

    quizAnswers.innerHTML = ""
    for (let i = 0; i < currentQuestion.answers.length; i++) {
        let answer = currentQuestion.answers[i]

        const answerButton = document.createElement("button")
        answerButton.textContent = answer.text

        quizAnswers.appendChild(answerButton)

        answerButton.addEventListener("click", ()=> {
            selectedFlavor = answer.flavor
            quizAnswers.querySelectorAll("button").forEach(button => {
                button.classList.remove("chosen")
            })
            answerButton.classList.add("chosen")
        })
    }

}

loadQuiz()

quizNext.addEventListener("click", () => {
    if (!selectedFlavor) return

    if (currentQuizQuestion === allQuizQuestions.length - 1) {
        flavorScores[`${selectedFlavor}`] += 1

        selectedFlavor = null
        
        let highestFlavor = "Strawberry"
        for (let flavor in flavorScores) {
            if (flavorScores[flavor] > flavorScores[highestFlavor])
                highestFlavor = flavor
        }
        quizResults.textContent = `YOUR FLAVOR IS ... ${highestFlavor}`
        quizNext.classList.add("hidden")
        quizAnswers.classList.add("hidden")
        quizQuestion.classList.add("hidden")
    } else {
        flavorScores[`${selectedFlavor}`] += 1

        selectedFlavor = null
        
        currentQuizQuestion += 1

        loadQuiz()
    }
    
})

quizRestart.addEventListener("click", () => {
    currentQuizQuestion = 0
    flavorScores = {
    "Strawberry": 0,
    "Grape": 0,
    "Coffee": 0,
    "Caramel": 0,
    "Apple": 0
    }
    loadQuiz()
    quizNext.classList.remove("hidden")
    quizAnswers.classList.remove("hidden")
    quizQuestion.classList.remove("hidden")
})


class crunch {
    constructor(crunch, meter, texture, crumbliness) {
        this.crunch = crunch
        this.meter = meter
        this.texture = texture
        this.crumbliness = crumbliness
    }
}

const crunchFlavors = [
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


const questionsCrunch = document.getElementById("questionsCrunch")
const answersCrunch = document.getElementById("answersCrunch")
const nextCrunchQuiz = document.getElementById("nextCrunchQuiz")
const crunchResults = document.getElementById("crunchResults")
const perfectScore = document.getElementById("perfectScore")
const restartCrunchQ = document.getElementById("restartCrunchQ")

let currentQuestionIndex = 0
let score = 0
let truthiness

const allCrunchQuestions = [
    {
        question: "Which crunch has the highest crumbl-o-meter?",
        answers: [
            {text: "Granola", truthiness: "true"},
            {text: "Preztel", truthiness: "false"},
            {text: "Rice Krispy", truthiness: "false"},
            {text: "Cornflakes", truthiness: "false"},
            {text: "Almond", truthiness: "false"},
        ]
    },
    {
        question: "Which crunch is part of a partnership with Bellogg? (Hint: B => K)",
        answers: [
            {text: "Granola", truthiness: "false"},
            {text: "Preztel", truthiness: "false"},
            {text: "Rice Krispy", truthiness: "true"},
            {text: "Cornflakes", truthiness: "false"},
            {text: "Almond", truthiness: "false"},
        ]
    },
    {
        question: "Which crunch is the best morning snack?",
        answers: [
            {text: "Granola", truthiness: "false"},
            {text: "Preztel", truthiness: "false"},
            {text: "Rice Krispy", truthiness: "false"},
            {text: "Cornflakes", truthiness: "true"},
            {text: "Almond", truthiness: "false"},
        ]
    },
    {
        question: "Which crunch was the 2026 best-seller? (Hint: starts with A)",
        answers: [
            {text: "Granola", truthiness: "false"},
            {text: "Preztel", truthiness: "false"},
            {text: "Rice Krispy", truthiness: "false"},
            {text: "Cornflakes", truthiness: "false"},
            {text: "Almond", truthiness: "true"},
        ]
    },
    {
        question: "Which crunch has the most salt?",
        answers: [
            {text: "Granola", truthiness: "false"},
            {text: "Preztel", truthiness: "true"},
            {text: "Rice Krispy", truthiness: "false"},
            {text: "Cornflakes", truthiness: "false"},
            {text: "Almond", truthiness: "false"},
        ]
    },
]

function loadGuess() {
    let currentQuestion = allCrunchQuestions[currentQuestionIndex]
    questionsCrunch.textContent = currentQuestion.question

    answersCrunch.innerHTML = ""
    for (let i = 0; i < currentQuestion.answers.length; i++) {
        let answer = currentQuestion.answers[i]

        const answerButton = document.createElement("button")
        answerButton.textContent = answer.text

        answersCrunch.appendChild(answerButton)

        answerButton.addEventListener("click", ()=> {
            truthiness = answer.truthiness
            answersCrunch.querySelectorAll("button").forEach(button => {
                button.classList.remove("chosen")
            })
            answerButton.classList.add("chosen")
        })
    }
}

nextCrunchQuiz.addEventListener("click", () => {
    if (!truthiness) return

    if (currentQuestionIndex === allCrunchQuestions.length - 1) {
        if (truthiness === "true") score++
        truthiness = null
        
        if (score === 5) perfectScore.classList.remove("hidden")
        crunchResults.textContent = `You got ${score} out of 5 answers right!`
        nextCrunchQuiz.classList.add("hidden")
        questionsCrunch.classList.add("hidden")
        answersCrunch.classList.add("hidden")
    } else {
        if (truthiness === "true") score++
        truthiness = null
        
        currentQuestionIndex += 1

        loadGuess()
    }
    
})

restartCrunchQ.addEventListener("click", () => {
    currentQuestionIndex = 0
    score = 0
    loadGuess()
    nextCrunchQuiz.classList.remove("hidden")
    answersCrunch.classList.remove("hidden")
    questionsCrunch.classList.remove("hidden")
    crunchResults.textContent = "You got ... (finish quiz once!) out of 5 answers right!"
})

loadGuess()

const orderTable = document.getElementById("orderTable")
const price = 1.50
const totalBarsP = document.getElementById("totalBars")
const cartSubtotal = document.getElementById("cartSubtotal")

function updateCart() {
    let totalBars = 0
    let subtotal = 0
    for (let i = 1; i < orderTable.rows.length; i++) {
        let lineQuantity = orderTable.rows[i].cells[2].querySelector("input").value
        let linePrice = lineQuantity * price
        orderTable.rows[i].cells[4].querySelector("p").textContent = `$${linePrice.toFixed(2)}`
        subtotal += linePrice
    }
    totalBars = subtotal / price
    totalBarsP.textContent = `${totalBars.toFixed(0)} bars in cart`
    cartSubtotal.textContent = `Subtotal: $${subtotal.toFixed(2)}`
}

function addBar() {
    let newRow = orderTable.insertRow()
    for (let i = 0; i < 6; i++) {
            let newCell = newRow.insertCell()
            if (i === 0) {
                let jellyOptions = document.createElement("select")
                for (let j = 0; j < jellyFlavors.length; j++) {
                    let currentJelly = jellyFlavors[j].flavor
                    let currentOption = document.createElement("option")
                    currentOption.textContent = currentJelly
                    jellyOptions.appendChild(currentOption)
                }
                newCell.appendChild(jellyOptions)
            } else if (i === 1) {
                let crunchOptions = document.createElement("select")
                for (let j = 0; j < crunchFlavors.length; j++) {
                    let currentCrunch = crunchFlavors[j].crunch
                    let currentOption = document.createElement("option")
                    currentOption.textContent = currentCrunch
                    crunchOptions.appendChild(currentOption)   
                }
                newCell.appendChild(crunchOptions)
            } else if (i === 2) {
                let input = document.createElement("input")
                input.max = 24
                input.min = 1
                input.type = "number"
                input.placeholder = "#?"
                input.addEventListener("input", updateCart)
                newCell.appendChild(input)
            } else if (i === 3) {
                let priceText = document.createElement("p")
                priceText.textContent = `$${price.toFixed(2)} per bar`
                newCell.appendChild(priceText)
            } else if (i === 4) {
                let subtotalText = document.createElement("p")
                subtotalText.textContent = `$0.00`
                newCell.appendChild(subtotalText)
            } else if (i === 5) {
                let delBTN = document.createElement("button")
                delBTN.textContent = "Remove Row?"
                delBTN.addEventListener("click", () => {
                    newRow.remove()
                    updateCart()
                })
                newCell.appendChild(delBTN)
            }
        }
    updateCart()
}

addBar()

const addRow = document.getElementById("addRow")

addRow.addEventListener("click", addBar)

const finishOrder = document.getElementById("finishOrder")
const orderConfirmation = document.getElementById("orderConfirmation")

finishOrder.addEventListener("click", () => {
    let orderDetails = []
    let totalBars = 0
    let subtotal = 0
    orderConfirmation.innerHTML = ''
    for (let i = 1; i < orderTable.rows.length; i++) {
        let rowDetails = {
            jelly: orderTable.rows[i].cells[0].querySelector("select").value,
            crunch: orderTable.rows[i].cells[1].querySelector("select").value,
            quantity: orderTable.rows[i].cells[2].querySelector("input").value
        }
        if (!rowDetails.quantity) continue
        orderDetails.push(rowDetails)
    }
    if (orderDetails.length = 0) {
        orderConfirmation.textContent = "Sorry, but this order is invalid. Make sure to place a valid amount of bars in the cart, and try again!"
        return
    }
    for (let i = 0; i < orderDetails.length; i++){
        let quantity = Number(orderDetails[i].quantity)
        totalBars += quantity
    }
    subtotal = totalBars * price
    
    let header = document.createElement("h1")
    header.textContent = "Your Order Has Been Received!"
    orderConfirmation.appendChild(header)
    let customer = document.createElement("p")
    customer.textContent = "CUSTOMER RECEIPT"
    orderConfirmation.appendChild(customer)
    let id = document.createElement("p")
    let ID = `JFC-${Math.floor(Math.random() * 1000000)}`
    id.textContent = `Your Order ID is: ${ID}`
    orderConfirmation.appendChild(id)
    for (let i = 0; i < orderDetails.length; i++) {
        let currentBar = document.createElement("p")
        if (!orderDetails[i].quantity) continue
        currentBar.textContent = `Jelly: ${orderDetails[i].jelly}, Crunch: ${orderDetails[i].crunch}, Quantity: ${orderDetails[i].quantity}`
        orderConfirmation.appendChild(currentBar)
    }
    let conformationStats = document.createElement("p")
    conformationStats.style.whiteSpace = 'pre-line'
    conformationStats.textContent = `
    Total Bars: ${totalBars}
    TOTAL: $${subtotal.toFixed(2)}

    Thank you for shopping with us! :)
    `
    orderConfirmation.appendChild(conformationStats)
    console.log(orderDetails)
    let orderSummary = {
        id: ID,
        totalBars: totalBars,
        subtotal: subtotal,
        items: orderDetails
    }
    orderHistory.push(orderSummary)
    localStorage.setItem("orderHistory", JSON.stringify(orderHistory))
    displayOrderHistory()
    let printBTN = document.createElement("button")
    printBTN.textContent = "Print Reciept?"
    printBTN.id = "printBTN"
    printBTN.addEventListener("click", () => {
        window.print()
    })
    orderConfirmation.appendChild(printBTN)
    while (orderTable.rows.length > 1) {
        orderTable.deleteRow(-1)
    }
    addBar()
})

const orderIDInput = document.getElementById("orderInputID")
const trackOrder = document.getElementById("trackOrder")
const trackingResults = document.getElementById("trackingResults")

trackOrder.addEventListener("click", () => {
    let ID = orderIDInput.value
    trackingResults.style.whiteSpace = 'pre-line'
    trackingResults.textContent = `
    Your Order Details
    ID: ${ID}
    Product: Jelly-Filled Crunch Bars
    Order Position: Factory, Being Made
    Order Fufillment Time: 3-5 Non-Business Days (Note: Orders do not go down in time on non-business days.) 
    `
})

let savedHistory = localStorage.getItem("orderHistory")
const previousOrders = document.getElementById("orderHistory")
let orderHistory

if (savedHistory) {
    orderHistory = JSON.parse(savedHistory)
} else {
    orderHistory = []
}

function displayOrderHistory() {
    previousOrders.innerHTML = ""
    if (orderHistory == null) {
        previousOrders.textContent = "No historical orders yet - place the first one today!"
        return
    } else {
        for (let i = 0; i < orderHistory.length; i++) {
        let currentHistOrder = orderHistory[i]
        let currentLine = document.createElement("div")
        let currentHeader = document.createElement("h1")
        currentHeader.textContent = currentHistOrder.id
        currentLine.appendChild(currentHeader)
        let line1 = document.createElement("p")
        line1.textContent = `Total Bars: ${currentHistOrder.totalBars}. Subtotal: $${currentHistOrder.subtotal.toFixed(2)}`
        currentLine.appendChild(line1)
        for (let j = 0; j < currentHistOrder.items.length; j++) {
            let currentItemP = document.createElement("p")
            let currentItem = currentHistOrder.items[j]
            currentItemP.textContent = `Jelly: ${currentItem.jelly}, Crunch: ${currentItem.crunch}, Quantity: ${currentItem.quantity}`
            currentLine.appendChild(currentItemP)
        }
        previousOrders.appendChild(currentLine)
    }
    }
}

displayOrderHistory()