let total = 0;

function addCart(food, price){

total += price;

document.getElementById("total").innerHTML = total;

alert(food + " added to cart!");
}