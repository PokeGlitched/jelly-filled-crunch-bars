const juiceBTN = document.getElementById("juiceSWITCH")
const normalBTN = document.getElementById("normalSWITCH")
const crunchBTN = document.getElementById("crunchSWITCH")
let currentStyleSheet = document.getElementByClass("NORMAL")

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