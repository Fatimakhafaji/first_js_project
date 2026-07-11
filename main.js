var myCart = document.getElementById('cart');
var myBtn = document.getElementById('showPrice');
var checkoutBtn = document.getElementById('checkoutBtn');
var totalPrice = 0;
var Products = document.querySelectorAll('#products-grid .product-item');

Products.forEach(function(item) {
    item.onclick = function() {
        var productName = item.querySelector('h5').textContent;
        myCart.innerHTML += productName + "<br>";
        totalPrice += +(item.getAttribute('data-price'));
        console.log(totalPrice);
        myBtn.textContent = totalPrice + " $";
    }
});

checkoutBtn.onclick = function() {
    if (totalPrice === 0) {
        alert("Your cart is empty! Please add some products first.");
    } else {
        alert("Order Successful! Total Price: " + totalPrice + " $");
        myCart.innerHTML = "";
        totalPrice = 0;
        myBtn.textContent = "0 $";
    }
};