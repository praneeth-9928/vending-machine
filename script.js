document.addEventListener("DOMContentLoaded", function() {
    let cart = {};
    const products = document.querySelectorAll(".two");
    const cartContainer = document.querySelector(".nine");

    const cartDisplay = document.createElement("div");
    cartDisplay.style.textAlign = "center";
    cartDisplay.style.marginTop = "15px";
    cartContainer.insertBefore(cartDisplay, document.querySelector(".seven"));

    const paymentSection = document.createElement("div");
    paymentSection.style.textAlign = "center";
    paymentSection.style.marginTop = "20px";
    paymentSection.style.display = "none";
    cartContainer.appendChild(paymentSection);

    const paymentText = document.createElement("h3");
    paymentText.textContent = "Select Payment Method:";
    paymentSection.appendChild(paymentText);

    paymentSection.appendChild(gpayBtn);
    paymentSection.appendChild(cashBtn);

    function updateCartDisplay() {
        cartDisplay.innerHTML = "";
        let totalItems = 0;
        let totalCost = 0;

        for (let item in cart) {
            if (cart[item].quantity > 0) {
                const itemDiv = document.createElement("p");
                const cost = cart[item].quantity * cart[item].price;
                itemDiv.textContent = `${item} — ${cart[item].quantity} × $${cart[item].price} = $${cost}`;
                cartDisplay.appendChild(itemDiv);
                totalItems += cart[item].quantity;
                totalCost += cost;
            }
        }

        if (totalItems === 0) {
            cartDisplay.innerHTML = "<p>No items in cart</p>";
            paymentSection.style.display = "none";
        } else {
            const totalP = document.createElement("h3");
            totalP.textContent = `Total: $${totalCost}`;
            cartDisplay.appendChild(totalP);
        }
    }

    products.forEach((product) => {
        const nameElement = product.querySelector("h3");
        if (!nameElement) return;

        let name = nameElement.textContent.split(":")[0].trim();
        let price = parseFloat(nameElement.textContent.split("$")[1]);
        let stockElement = product.querySelectorAll("h3")[1];
        let stock = parseInt(stockElement.textContent.split(":")[1]);

        const plusBtn = product.querySelectorAll(".six")[0];
        const minusBtn = product.querySelectorAll(".six")[1];

        cart[name] = { quantity: 0, price: price, stock: stock, stockElement: stockElement };

        plusBtn.addEventListener("click", function() {
            if (cart[name].quantity < cart[name].stock) {
                cart[name].quantity++;
                cart[name].stock--;
                cart[name].stockElement.textContent = `Stocks : ${cart[name].stock}`;
            } else {
                alert(`${name} is out of stock!`);
            }
            updateCartDisplay();
        });

        minusBtn.addEventListener("click", function() {
            if (cart[name].quantity > 0) {
                cart[name].quantity--;
                cart[name].stock++;
                cart[name].stockElement.textContent = `Stocks : ${cart[name].stock}`;
            } else {
                alert(`No ${name} in cart to remove.`);
            }
            updateCartDisplay();
        });
    });

    const viewCartBtn = document.querySelector(".seven");
    viewCartBtn.addEventListener("click", function() {
        let hasItems = Object.values(cart).some(item => item.quantity > 0);

        if (!hasItems) {
            alert("Your cart is empty!");
            paymentSection.style.display = "none";
            return;
        }

        paymentSection.style.display = "block";
        updateCartDisplay();
    });

    gpayBtn.addEventListener("click", () => {
        alert("Payment successful via GPay!");
        resetCart();
    });

    cashBtn.addEventListener("click", () => {
        alert("Please insert cash to complete your purchase!");
        resetCart();
    });

    function resetCart() {
        for (let item in cart) {
            cart[item].quantity = 0;
        }
        updateCartDisplay();
        paymentSection.style.display = "none";
    }

    updateCartDisplay();
});


    const gpayBtn = document.createElement("button");
    gpayBtn.textContent = "Pay with GPay";
    gpayBtn.style.backgroundColor = "#00A86B";
    gpayBtn.style.color = "white";
    gpayBtn.style.border = "none";
    gpayBtn.style.padding = "10px 20px";
    gpayBtn.style.margin = "5px";
    gpayBtn.style.borderRadius = "8px";
    gpayBtn.style.cursor = "pointer";


    const cashBtn = document.createElement("button");
    cashBtn.textContent = "Pay with Cash";
    cashBtn.style.backgroundColor = "#D4AF37"; 
    cashBtn.style.color = "black";
    cashBtn.style.border = "none";
    cashBtn.style.padding = "10px 20px";
    cashBtn.style.margin = "5px";
    cashBtn.style.borderRadius = "8px";
    cashBtn.style.cursor = "pointer";

