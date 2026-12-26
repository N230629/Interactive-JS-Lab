const gstRate = 5;
let cart = [];
const foodPrices = {
    "Veg Fried Rice": 80,
    "Chicken Biryani": 150,
    "Masala Dosa": 60,
    "Sandwich": 50,
    "Fresh Juice": 40
};
//welcome message
function welcome(){
    alert("Welcome to Campus Canteen! Enjoy your meal.");
}
//functions to demonstrate variable scope
document.getElementById("scopeBtn").addEventListener("click", function() {
    var a = 10;
    let b = 20;
    const c = 30;
    document.getElementById("scopeResult").innerHTML =
        "var value:"+ a + "<br>let value:" + b + 
        "<br>const value:" + c + "<br>var is function scoped, let is block scoped." + "<br>const cannot be reassigned.";
});
//functions to demonstrate function types
document.getElementById("declarationBtn").addEventListener("click", function() {
    function add(a, b) {
        return a + b;
    }
    document.getElementById("functionResult").innerHTML =
        "Function Declaration: " + add(10, 20);
});
document.getElementById("expressionBtn").addEventListener("click", function() {
    let multiply = function(a, b) {
        return a * b;
    };
    document.getElementById("functionResult").innerHTML =
        "Function Expression: " + multiply(5, 4);
});
document.getElementById("arrowBtn").addEventListener("click", function() {
    let square = (n) => n * n;
    document.getElementById("functionResult").innerHTML =
        "Arrow Function: " + square(5);
});
document.getElementById("anonymousBtn").addEventListener("click", function() {
    let message = function() {
        return "Hello! Anonymous Function is working.";
    };
    document.getElementById("functionResult").innerHTML = message();
});
document.getElementById("iifeBtn").addEventListener("click", function() {
    let result = (function() {
        return "IIFE function executed immediately!";
    })();
    document.getElementById("functionResult").innerHTML = result;
});
//functions to demonstrate event handling
let mouseBtn = document.getElementById("mouseBtn");
mouseBtn.addEventListener("click", function() {
    document.getElementById("mouseResult").innerHTML =
        "Mouse button clicked!";
});
mouseBtn.addEventListener("mouseover", function() {
    document.getElementById("mouseResult").innerHTML =
        "Mouse is over the button!";
});
mouseBtn.addEventListener("mouseout", function() {
    document.getElementById("mouseResult").innerHTML =
        "Mouse moved away from the button!";
});
document.getElementById("search").addEventListener("input", function() {
    let value = this.value.toLowerCase();
    let foods = document.querySelectorAll(".food-card");
    foods.forEach(function(food) {
        let name = food.querySelector("h3").innerText.toLowerCase();
        if (name.includes(value)) {
            food.style.display = "block";
        } else {
            food.style.display = "none";
        }
    });
    document.getElementById("searchResult").innerHTML =
        "Searching: " + this.value;
});
document.addEventListener("keydown", function(event) {
    document.getElementById("keyResult").innerHTML =
        "You pressed: " + event.key;
});
document.getElementById("testForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("studentName").value;

    document.getElementById("formResult").innerHTML =
        "Hello " + name + "! Form submitted successfully.";

});
//functions to demonstrate event handling methods
document.getElementById("triggerBtn").onclick = function() {
    document.getElementById("triggerResult").innerHTML =
        "Button clicked using DOM Event Property.";
};
function showMessage() {
    document.getElementById("triggerResult").innerHTML =
        "Event Listener is working!";
}
document.getElementById("triggerBtn").addEventListener("click", showMessage);
document.getElementById("removeBtn").addEventListener("click", function() {
    document.getElementById("triggerBtn").removeEventListener("click", showMessage);
    document.getElementById("triggerResult").innerHTML =
        "Event Listener removed successfully!";
});
document.getElementById("autoAddBtn").addEventListener("click", function() {

    document.querySelector(".addBtn").click();

    document.getElementById("triggerResult").innerHTML =
        "Food added automatically to cart!";

});
document.addEventListener("myEvent", function() {
    document.getElementById("triggerResult").innerHTML =
        "Custom Event triggered successfully!";
});
document.getElementById("customBtn").addEventListener("click", function() {
    let event = new Event("myEvent");
    document.dispatchEvent(event);
});
//functions to demonstrate popup boxes
document.getElementById("alertBtn").addEventListener("click", function() {
    alert("Welcome to Campus Canteen!");
    document.getElementById("popupResult").innerHTML =
        "Alert box displayed successfully.";
});
document.getElementById("confirmBtn").addEventListener("click", function() {
    let answer = confirm("Do you want to continue?");
    if (answer) {
        document.getElementById("popupResult").innerHTML =
            "You clicked OK!";
    } else {
        document.getElementById("popupResult").innerHTML =
            "You clicked Cancel!";
    }
});
document.getElementById("promptBtn").addEventListener("click", function() {
    let name = prompt("Enter your name:");
    if (name != null && name != "") {
        document.getElementById("popupResult").innerHTML =
            "Welcome " + name + "!";
    } else {
        document.getElementById("popupResult").innerHTML =
            "No name entered.";
    }
});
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
        console.log(cart);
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