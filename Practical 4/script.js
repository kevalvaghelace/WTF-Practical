// Select HTML elements using DOM methods
const message = document.getElementById("message");
const cartList = document.getElementById("cartList");
const count = document.getElementById("count");
const totalText = document.getElementById("total");
const search = document.querySelector("#search");
const cards = document.getElementsByClassName("card");
const allButtons = document.getElementsByTagName("button");
let total = 0, items = 0;

// Change page theme
document.getElementById("themeBtn").addEventListener("click", function () {
  document.body.classList.toggle("dark");
  message.textContent = "Theme changed successfully!";
});

// Add products dynamically to the cart
document.querySelectorAll(".addBtn").forEach(function (button) {
  button.addEventListener("click", function () {
    let name = this.dataset.name;
    let price = Number(this.dataset.price);
    let empty = document.getElementById("empty");

    let li = document.createElement("li");
    li.textContent = name + " - ₹" + price;
    let remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.className = "remove";
    remove.addEventListener("click", function () {
      li.remove();
      total -= price; items--;
      updateCart();
      if (items === 0) {
        let blank = document.createElement("li");
        blank.id = "empty";
        blank.textContent = "Your cart is empty. Add a product!";
        cartList.appendChild(blank);
      }
    });
    li.appendChild(remove);
    if (empty) {
      empty.replaceWith(li); // Replace the empty-cart message
    } else {
      cartList.appendChild(li); // Append a new cart item
    }
    total += price; items++;
    updateCart();
    message.textContent = name + " added to your cart!";
  });
});

function updateCart() {
  count.textContent = "(" + items + ")";
  totalText.textContent = "Total: ₹" + total;
}

// Search products when the user types or presses a key
search.addEventListener("keydown", function () {
  message.textContent = "Searching...";
});
search.addEventListener("keyup", function () {
  let word = search.value.toLowerCase();
  document.querySelectorAll(".card").forEach(function (card) {
    card.style.display = card.textContent.toLowerCase().includes(word) ? "block" : "none";
  });
});

// Filter products when dropdown value changes
document.getElementById("category").addEventListener("change", function () {
  for (let card of cards) {
    card.style.display = this.value === "all" || card.dataset.category === this.value ? "block" : "none";
  }
  message.textContent = "Showing: " + this.options[this.selectedIndex].text;
});

// Mouse events and double-click favourite feature
document.querySelectorAll(".card").forEach(function (card) {
  card.addEventListener("mouseover", function () { this.style.transform = "translateY(-5px)"; });
  card.addEventListener("mouseout", function () { this.style.transform = "translateY(0)"; });
  card.querySelector("img").addEventListener("dblclick", function () {
    card.classList.toggle("fav");
    message.textContent = card.classList.contains("fav") ? "Added to favourites!" : "Removed from favourites.";
  });
});

// Image preview
document.querySelectorAll(".productImg").forEach(function (img) {
  img.addEventListener("click", function () {
    document.getElementById("bigImage").src = this.src;
    document.getElementById("preview").classList.add("show");
  });
});
document.getElementById("closePreview").addEventListener("click", function () {
  document.getElementById("preview").classList.remove("show");
});

// Demonstrate changing an existing DOM element's content
document.querySelector("#products h2").textContent = "Popular products";
