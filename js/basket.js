let basket = JSON.parse(sessionStorage.getItem("basket")) || [];


// add items to basket
//attach event listeners to all add buttons
document.querySelectorAll(".add-to-basket").forEach(button =>{
    button.addEventListener("click", (e)=>{
        const title = button.getAttribute("data-title");
        const price = parseFloat(button.getAttribute("data-price"));//parseFloat turn a string to a floating number 

        //check if already in basket 
        const exists = basket.find(item => item.title === title);
        if(exists){
            alert(title + " is already in your basket.")
            return;
        }

        //if not add to basket
        else{
        basket.push({title, price});
        sessionStorage.setItem("basket", JSON.stringify(basket));
        alert(title + " has been added to your basket")
        }
    });
});

// calculate the total price
function totalPrice(){
let total = 0;
for(let i=0; i<basket.length; i++){
    total += basket[i].price;
}
return total;
}

//display the order summary
function displayOrderSummary(){
    
    const book_list = document.getElementById("book_list");
    const total_price = document.getElementById("total_price");

    if(basket.length === 0){
        book_list.innerHTML = "<p> Your basket is empty. <p>";
        total_price.innerHTML = "";
    }
    else{
        let summary = " ";
        basket.forEach((item)=>{
            summary += "<p>"+ item.title + " : £ " + item.price.toFixed(2) + "<button class='remove-from-basket' data-title='"+ item.title+ "' data-price='"+item.price+ "'>Remove Item</button></p>";
        })
        book_list.innerHTML = summary;
        total_price.innerHTML = "Total to Pay: £" + totalPrice().toFixed(2);
    }
// remove items 
    // attach event listeners to all remove buttons
document.querySelectorAll(".remove-from-basket").forEach(button =>{
    button.addEventListener("click", (e)=>{
        const title = button.getAttribute("data-title");
        const price = parseFloat(button.getAttribute("data-price"));

        removeFromBasket({title, price});
    });
});
}

    // remove function
function removeFromBasket({title, price}){
    const itemIndex = basket.findIndex(item => item.title === title && item.price === price); // find the index of the item to remove

    basket.splice(itemIndex, 1); // remove item from array

    sessionStorage.setItem("basket", JSON.stringify(basket)); //update the sessionStoage

    alert(title + " has been removed from your basket.");

    displayOrderSummary();
}
