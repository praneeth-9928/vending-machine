const products = [
  { id: 1, name: "Coca-Cola", price: 40 },
  { id: 2, name: "Lays Chips", price: 20 },
  { id: 3, name: "KitKat", price: 30 },
  { id: 4, name: "Biscuits", price: 25 },
  { id: 5, name: "Juice Box", price: 35 }
];

let total = 0;
const productList = document.getElementById("product-list");
const totalDisplay = document.getElementById("total");

// Render all products
products.forEach((item) => {
  const div = document.createElement("div");
  div.className = "product";
  div.innerHTML = `
    ${item.name} - ₹${item.price}
    <div>
      <button  onclick="addItem(${item.price})">+</button>
      <button onclick="removeItem(${item.price})">-</button>
    </div>
  `;
  productList.appendChild(div);
});

// Add item
function addItem(price) {
  total =total+ price;
  updateTotal();
}

// Remove item
function removeItem(price) {
  if (total >= price) 
    total =total- price;
  updateTotal();
}

// Update total
function updateTotal() {
  totalDisplay.textContent =` Total: ₹${total}`;
  console.log("total :" +total);
}

// Checkout
document.getElementById("checkout").addEventListener("click", () => { if(total>0){
  alert(`Thank you for your purchase! Your total is ₹${total}`);}
  else{alert("You didn't selected any item, Try again later")}
  total = 0;
  updateTotal();
});