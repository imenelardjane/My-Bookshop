window.onload = () => {
    //load last 4 digit stored in localStorage
    const l4 = localStorage.getItem("cardNumber")
    //display confirmation message
    document.getElementById("successMsg").innerHTML = "Your card **** **** **** " + l4 + " has been saved."
}