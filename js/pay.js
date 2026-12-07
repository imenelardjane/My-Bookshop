window.onload =() =>
    document.getElementById("continueBtn").addEventListener("click", (e)=>{
        e.preventDefault()

        // -- 1 get user input --
        const cardNumber = document.getElementById("CardNumber").value
        const exp_month = document.getElementById("exp_month").value
        const exp_year = document.getElementById("exp_year").value
        const CVV = document.getElementById("CVV").value


        // -- 2 validate input --

        // validate card number (must start with 51-55 and be 16 digits long)
        const cardNumber_reg =/^5[1-5][0-9]{14}$/
        if(!cardNumber.match(cardNumber_reg)){
            alert("Please enter a valid 16-digit Mastercard number (starting with 51-52-53-54-55).")
            reload()
            return(1) // stop execution if card number invalid
        }

        // validate CVV (must be 3 or 4 digits)
        const CVV_reg =/^[0-9]{3,4}$/
        if(!CVV.match(CVV_reg)){
            alert("Please enter a valid 3 or 4-digit security code.")
            reload()
            return(1) // stop execution if cvv invalid
        }

        // validate expiry date
        today = new Date()
        t_m = today.getMonth() // January = 0 , december = 11
        t_y = today.getFullYear() // eg: 2026

        // card expired if : year < 2026 OR year = 2026 but month < current month
        if((exp_year<t_y) || (exp_year==t_y)&&((exp_month<t_m))){
            alert("Your card has expired. Please use a valid card.")
            reload()
            return(1) // stop execution if card expired
        }


        // -- 3 send to api --
        const data = 
       {
        "master_card": cardNumber,
        "exp_year":exp_year,
        "exp_month":exp_month,
        "cvv_code": CVV,
       }

       // sned a POST request to the payment API with the card details
        fetch("https://mudfoot.doc.stu.mmu.ac.uk/node/api/creditcard", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        .then((response) => {
            if (response.status === 200) {
                return response.json();
            } else if(response.status === 400){
                throw "Bad data was sent to the server";
            }else{
                throw "Something went wrong";
            }
        })
        .then((json) => {
            alert(json.message)  // "Thank you for your payment." 
            const l4 = Number(cardNumber) % 10000
            localStorage.setItem("cardNumber", l4) // save last 4 digits to localStorage
            window.open("success.html") // redirect to the success page
        })
        .catch((error) =>{
            alert(error);
        })
    })

