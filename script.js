const gstRate = 5;
let cart = [];
const foodPrices = {
    "Veg Fried Rice": 80,
    "Chicken Biryani": 150,
    "Masala Dosa": 60,
    "Sandwich": 50,
    "Fresh Juice": 40
};
document.querySelectorAll(".addBtn").forEach(function(button) {
    button.addEventListener("click", function() {
        let name = this.getAttribute("data-name");
        let item = cart.find(function(food) {
            return food.name === name;
        });
        if (item) {
            item.quantity++;
        } else {
            cart.push({
                name: name,
                price: foodPrices[name],
                quantity: 1
            });
        }
        displayCart();
    });
});
function displayCart() {
    let total = 0;
    let cartHTML = "";
    cart.forEach(function(item, index) {
        let subtotal = item.price * item.quantity;
        total += subtotal;
        cartHTML += `
            <div>
                <p>${item.name}</p>
                <p>Price: ₹${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Subtotal: ₹${subtotal}</p>

                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });
    document.getElementById("cart").innerHTML =
        cartHTML || "Your cart is empty";
    let gst = total * gstRate / 100;
    const calculateDiscount = amount => amount * 0.10;
    let discount = calculateDiscount(total);
    let finalAmount = total + gst - discount;
    document.getElementById("total").innerHTML =
        "Total: ₹" + total;
    document.getElementById("gst").innerHTML =
        "GST: ₹" + gst.toFixed(2);
    document.getElementById("discount").innerHTML =
        "Discount: ₹" + discount.toFixed(2);
    document.getElementById("finalTotal").innerHTML =
        "Final Amount: ₹" + finalAmount.toFixed(2);
}

function changeQuantity(index, value) {
    cart[index].quantity += value;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    displayCart();
}
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

document.getElementById("orderBtn").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    let name = prompt("Enter your name:");
    if (name === null || name.trim() === "") {
        alert("Please enter your name.");
        return;
    }
    let confirmOrder = confirm(
        "Hello " + name + ", " +
        document.getElementById("finalTotal").innerText +
        ". Confirm your order?"
    );
    if (confirmOrder) {
        alert("Order placed successfully! Thank you " + name);
        cart = [];
        displayCart();
    } else {
        alert("Order cancelled!");
    }
});
(function() {
    displayCart();
})();