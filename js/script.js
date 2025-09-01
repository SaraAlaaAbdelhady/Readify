let login = document.querySelector("#login");
let register = document.querySelector("#register");
let userinfo = document.querySelector("#userinfo");
let logout = document.querySelector("#logout");
let cart = document.querySelector(".cart");
let hello = document.querySelector(".hello");

function isLoggedIn() {
  return (
    localStorage.getItem("Email") &&
    localStorage.getItem("isLoggedIn") === "true"
  );
}
if (isLoggedIn()) {
  login.style.display = "none";
  register.style.display = "none";
  userinfo.classList.remove("d-none");
  hello.classList.remove("d-none");

  logout.classList.remove("d-none");
  cart.classList.remove("d-none");

  userinfo.innerHTML =
    localStorage.getItem("First_Name") +
    " " +
    localStorage.getItem("Last_Name");
}

//////////////////////////////////////

let allproducts = document.querySelector(".products");
let products = [
  {
    id: 1,
    image: "images/glass1.jpg",
    title: "Oversized Clear Square Glasses",
    price: 100,
    category: "Glasses",
  },

  {
    id: 2,
    image: "images/glass2.jpg",
    title: "Casual Style Glasses",
    price: 80,
    category: "Glasses",
  },
  {
    id: 3,
    image: "images/glass3.jpg",
    title: " Large Frame Square Anti-Blue Glasses ",
    price: 110,
    category: "Glasses",
  },
  {
    id: 4,
    image: "images/ring1.jpg",
    title: "Pack 11 Vintage Silver Rings",
    price: 120,
    category: "Rings",
  },
  {
    id: 5,
    image: "images/ring2.jpg",
    title: "Vintagelotus gemstone ring",
    price: 110,
    category: "Rings",
  },
  {
    id: 6,
    image: "images/ring3.jpg",
    title: "12PCS Gold Stackable Rings Set ",
    price: 110,
    category: "Rings",
  },
  {
    id: 7,
    image: "images/clip1.jpg",
    title: "12PCS Gold Stackable Rings Set ",
    price: 110,
    category: "Clips",
  },
  {
    id: 8,
    image: "images/clip2.jpg",
    title: "12PCS Gold Star Clips Set ",
    price: 110,
    category: "Clips",
  },
  {
    id: 9,
    image: "images/clip3.jpg",
    title: "6pcs Metal Butterfly Hair Clip ",
    price: 110,
    category: "Clips",
  },
];
function drawItems() {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  let y = products.map((item) => {
    let isFav = favorites.includes(item.id) ? "red" : ""; // set color if favorited

    return `  
    <div class="col-12 col-md-6 col-lg-4">
            <div class="card text-center h-100 ">
              <img src="${item.image}" class="card-img-top" alt="..." />
              <div class="card-body d-flex flex-column ">
                <h5 class="card-title">${item.title} </h5>
                <p class="card-text"><span class="fw-bold">Price</span>: ${item.price} $</p>
                <p class="card-text"><span class="fw-bold">Categories :</span> ${item.category}</p>
              <div class="mt-auto">
                <i class="fa-solid fa-heart me-3 favourite" data-id="${item.id}" ></i>
                 <button class="btn btn-primary  cartbtn" onclick="AddToCart(${item.id})" >Add to Cart</button>
                 </div>
                </div>
            </div>
          </div>
          `;
  });
  allproducts.innerHTML = y.join("");
}
drawItems();

//////////////////////////////////////////////

function check() {
  if (localStorage.getItem("Email")) {
    window.location = "cartsproducts.html";
    //    console.log("ddd");
  } else {
    window.location = "login.html";
    //    console.log("d2d");
  }
}

let cartcontainer = document.querySelector(".cart-items");
let cartcontainerparent = document.querySelector(".cartcontainer");
let badge = document.querySelector(".badge");
let badgecount = 0;
let choosenItem;
let cartitems = JSON.parse(localStorage.getItem("cart")) || [];

function AddToCart(id) {
  if (!isLoggedIn()) {
    setTimeout(() => {
      window.location = "login.html";
    }, 1500);
    return; // ⛔ stop execution if not logged in
  }

  let choosenItem = products.find((item) => item.id === id);
  let existingItem = cartitems.find((item) => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    choosenItem.quantity = 1;
    cartitems.push(choosenItem);
  }

  localStorage.setItem("cart", JSON.stringify(cartitems));
  renderCart();
}

////////////////////////////////////////////
function renderCart() {
  cartcontainer.innerHTML = ""; // clear old

  cartitems.forEach((item) => {
    cartcontainer.innerHTML += `
      <div class="card mb-3" data-id="${item.id}">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="${item.image}" class="img-fluid rounded-start" alt="..."/>
          </div>
          <div class="col-md-8">
            <div class="card-body p-1">
              <p class="card-title fs-6">${item.title}</p>
              <div class="d-flex justify-content-center mb-3">
                <button type="button" class="btn btn-light me-2 minus">-</button>
                <span class="counter me-2">${item.quantity}</span>
                <button type="button" class="btn btn-light plus">+</button>
              </div>
              <p class="card-text fs-6">
                <small class="text-muted">
                  <span class="fw-bold">Total Price :</span>
                  <span class="fw-bold price">${
                    item.price * item.quantity
                  }</span> $
                </small>
              </p>
            </div>  
          </div>
        </div>
      </div>`;
  });

  // attach events to plus/minus
  document
    .querySelectorAll(".plus")
    .forEach((btn) => btn.addEventListener("click", updateQuantity));
  document
    .querySelectorAll(".minus")
    .forEach((btn) => btn.addEventListener("click", updateQuantity));

  // update badge count
  let totalItems = cartitems.reduce((sum, item) => sum + item.quantity, 0);
  badge.innerHTML = totalItems;

  // show / hide container
  cartcontainerparent.style.display = cartitems.length ? "block" : "none";
}
///////////////////////////////////////////////////////////
function updateQuantity(e) {
  let card = e.target.closest(".card");
  let id = parseInt(card.getAttribute("data-id")); // ✅ fixed
  let item = cartitems.find((i) => i.id === id);

  if (e.target.classList.contains("plus")) {
    item.quantity++;
  } else if (e.target.classList.contains("minus")) {
    item.quantity--;
    if (item.quantity <= 0) {
      cartitems = cartitems.filter((i) => i.id !== id);
    }
  }

  localStorage.setItem("cart", JSON.stringify(cartitems));
  renderCart(); // ✅ re-render cart after update
}
//////////////////////////////////////////////////

let input = document.querySelector(".letter");
let searchbtn = document.querySelector(".searchbtn");
let searchtype = document.querySelector("select ");
let itemfound = [];
function inputkeyupsearch() {
  let keyword = input.value.trim().toLowerCase();

  if (searchtype.value === "name") {
    itemfound = products.filter((item) =>
      item.title.toLowerCase().includes(keyword)
    );
  } else if (searchtype.value === "category") {
    itemfound = products.filter((item) =>
      item.category.toLowerCase().includes(keyword)
    );
  }
  if (itemfound.length === 0) {
    allproducts.innerHTML = "No Products Found";
    return;
  }
  let foundhtml = itemfound.map((item) => {
    return `  <div class="col-12 col-md-6 col-lg-4">
            <div class="card text-center">
              <img src="${item.image}" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title">${item.title} </h5>
                <p class="card-text"><span class="fw-bold">Price</span>: ${item.price} $</p>
                               <p class="card-text"><span class="fw-bold">Categories :</span> ${item.category}</p>

                <i class="fa-solid fa-heart me-3 "></i>
                 <button class="btn btn-primary cartbtn" onclick="AddToCart(${item.id})" >Add to Cart</button>
                </div>
            </div>
          </div>
          `;
  });

  allproducts.innerHTML = foundhtml.join("");
}

input.addEventListener("keyup", inputkeyupsearch);

searchbtn.addEventListener("click", function (e) {
  e.preventDefault();
  inputkeyupsearch();
});

////////////////////////////////////////

logout.addEventListener("click", function () {
  localStorage.setItem("isLoggedIn", "false"); // only change status
  login.style.display = "block";
  register.style.display = "block";
userinfo.classList.add("d-none");
hello.classList.add("d-none");
  logout.classList.remove("d-block");
  cart.classList.remove("d-block");
  setTimeout(() => {
    window.location = "login.html";
  }, 2000);
});
/////////////////////////////////////////////////
let carticon = document.querySelector(".cart");
carticon.addEventListener("click", function (event) {
  event.stopPropagation();

  cartcontainerparent.classList.toggle("d-none");
});

//////////////////////////////////////////
let viewallproductsbtn = document.querySelector(
  ".cartcontainer .viewallproducts"
);

viewallproductsbtn.addEventListener("click", function gotoDetails(e) {
  e.preventDefault();
  window.location = "cartsproducts.html";
});

/////////////////////////////////////
allproducts.addEventListener("click", function (e) {
  
  if (e.target.classList.contains("favourite")) {
      if (!isLoggedIn()) {
        setTimeout(() => {
          window.location = "login.html";
        }, 500);
        return;
      }
    const itemId = parseInt(e.target.dataset.id); // We'll add data-id to <i>

    // get existing favorites from localStorage
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.includes(itemId)) {
      // Remove from favorites
      favorites = favorites.filter((id) => id !== itemId);
      e.target.style.color = "";
    } else {
      // Add to favorites
      favorites.push(itemId);
      e.target.style.color = "red";
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
  }
});

renderCart();

function loadFavoriteHearts() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  document.querySelectorAll(".favourite").forEach((heart) => {
    const itemId = parseInt(heart.dataset.id);
    if (favorites.includes(itemId)) {
      heart.style.color = "red";
    } else {
      heart.style.color = "";
    }
  });
}
