let userinfo = document.querySelector("#userinfo");
let logout = document.querySelector("#logout");
let cart = document.querySelector(".cart");
let hello = document.querySelector(".hello");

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
if (
  localStorage.getItem("Email") &&
  localStorage.getItem("isLoggedIn") === "true"
) {
  //   login.style.display = "none";
  //   register.style.display = "none";
  //   logout.classList.remove("d-none");
  //   cart.classList.remove("d-none");
    hello.classList.remove("d-none");

  userinfo.innerHTML = 
    localStorage.getItem("First_Name") +
    " " +
    localStorage.getItem("Last_Name");
}
let allproductscontainer = document.querySelector(".products");
let cartitems = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  allproductscontainer.innerHTML = ""; // clear previous items
  let cartitems = JSON.parse(localStorage.getItem("cart")) || []; // <-- reload fresh

  cartitems.forEach((item, index) => {
    let html = `<div class="col-md-12 col-lg-6">
      <div class="card mb-3">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="${item.image}" class="card-img-top" rounded-start" alt="..."/>
          </div>
          <div class="col-md-8 d-flex flex-column">
            <div class="card-body">
              <h5 class="card-title">${item.title}</h5>
              <p class="card-text"><span class="fw-bold">Categories:</span> ${
                item.category
              }</p>
              <p class="card-text">
                <span class="fw-bold">Total Price:</span> <span class="price">${
                  item.price * item.quantity
                }</span> $
              </p>
              <div class="d-flex align-items-center mb-3">
                <button type="button" class="btn btn-light me-2 minus">-</button>
                <span class="counter me-2">${item.quantity}</span>
                <button type="button" class="btn btn-light plus">+</button>
                <button class="btn btn-danger remove ms-auto">Remove from Cart</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`;

    allproductscontainer.insertAdjacentHTML("beforeend", html);

    let card = allproductscontainer.lastElementChild;
    let counter = card.querySelector(".counter");
    let minus = card.querySelector(".minus");
    let plus = card.querySelector(".plus");
    let price = card.querySelector(".price");
    let removeBtn = card.querySelector(".remove");

    minus.addEventListener("click", () => {
      if (cartitems[index].quantity > 1) {
        cartitems[index].quantity--;
      } else {
        cartitems.splice(index, 1);
      }
      localStorage.setItem("cart", JSON.stringify(cartitems));
      renderCart(); // re-render after change
      renderNavbarCart();

      updateBadge();
    });

    plus.addEventListener("click", () => {
      cartitems[index].quantity++;
      localStorage.setItem("cart", JSON.stringify(cartitems));
      renderCart(); // re-render after change
      renderNavbarCart();

      updateBadge();
    });

    removeBtn.addEventListener("click", () => {
      cartitems.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cartitems));
      renderCart(); // re-render after removal
      renderNavbarCart();

      updateBadge();
    });
  });
  // calculate total after rendering cart
  let total = cartitems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // update total in DOM
 let totalEl = document.querySelector(".totalprice");
  if (totalEl) {
    totalEl.textContent = total.toFixed(2); // keep 2 decimal places
  }
}

// Call this once on page load
renderCart();
renderNavbarCart();  // ✅ so navbar shows items when page loads
updateBadge();


/////////////////////////////////////////////////////////////
function updateBadge() {
  let cartitems = JSON.parse(localStorage.getItem("cart")) || [];
  let badgecount = cartitems.reduce((total, item) => total + item.quantity, 0);

  const badge = document.querySelector(".badge");
  if (badge) {
    badge.innerHTML = badgecount > 0 ? badgecount : "";
  }
}


//////////////////////////////////////////////////////
function renderNavbarCart() {
  const navbarCartContainer = document.querySelector(".cart-items");
  navbarCartContainer.innerHTML = ""; // clear previous items

  let cartitems = JSON.parse(localStorage.getItem("cart")) || [];

  cartitems.forEach((item,index) => {
    const html = `

    <div class="card mb-3">
      <div class="row g-0">
        <div class="col-md-4">
          <img
            src="${item.image}"
            class="img-fluid rounded-start"
            alt="..."
          />
         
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
              <span class="fw-bold ">Total Price :</span>
              <span class="fw-bold price"> $${
                item.price * item.quantity
              } </span>
             $</small
            >
          </p>
          </div>  
        </div>
      </div>
    </div> 
    `;
    navbarCartContainer.insertAdjacentHTML("beforeend", html);
    let card = navbarCartContainer.lastElementChild;
    let minus = card.querySelector(".minus");
    let plus = card.querySelector(".plus");

    minus.addEventListener("click", () => {
      if (cartitems[index].quantity > 1) {
        cartitems[index].quantity--;
      } else {
        cartitems.splice(index, 1);
      }
      localStorage.setItem("cart", JSON.stringify(cartitems));
      renderCart(); // update main cart page
      renderNavbarCart(); // update dropdown cart
      updateBadge(); // update badge
    });

    plus.addEventListener("click", () => {
      cartitems[index].quantity++;
      localStorage.setItem("cart", JSON.stringify(cartitems));
      renderCart();
      renderNavbarCart();
      updateBadge();
    });

  });
  
}
renderNavbarCart();
///////////////////////////////////////////////
// ✅ Toggle cart dropdown in navbar
let cartIcon = document.querySelector(".cart");
let cartContainer = document.querySelector(".cartcontainer");

cartIcon.addEventListener("click", (e) => {
  e.preventDefault(); // stop the link from refreshing
  cartContainer.classList.toggle("d-none"); // show/hide cart content
});
//////////////////////////////////
// --- helpers: always store favorites as an array of numeric IDs ---
function getFavoriteIds() {
  let raw = JSON.parse(localStorage.getItem("favorites")) || [];
  let ids = raw
    .map(f => (f && typeof f === "object" ? f.id : parseInt(f, 10)))
    .filter(n => Number.isFinite(n));
  ids = [...new Set(ids)]; // dedupe
  localStorage.setItem("favorites", JSON.stringify(ids)); // normalize storage
  return ids;
}

// --- render the favorites section ---
function renderFavorites() {
  const favoriteContainer = document.querySelector(".favorite-items");
  if (!favoriteContainer) return;

  const favIds = getFavoriteIds();
  const favProducts = products.filter(p => favIds.includes(p.id));

  favoriteContainer.innerHTML = "";

  if (favProducts.length === 0) {
    favoriteContainer.innerHTML = `
      <div class="col-12">
        <p class="text-center text-muted fs-5">No favorite products yet ❤️</p>
      </div>
    `;
    return;
  }

  favoriteContainer.innerHTML = favProducts.map(item => `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card text-center mb-3">
        <img src="${item.image}" class="card-img-top" alt="${item.title}" />
        <div class="card-body">
          <h5 class="card-title">${item.title}</h5>
          <p class="card-text"><span class="fw-bold">Price:</span> ${item.price} $</p>
          <p class="card-text"><span class="fw-bold">Category:</span> ${item.category}</p>
          <i class="fa-solid fa-heart favorite-icon text-danger fs-4" data-id="${item.id}" style="cursor:pointer;" title="Remove from favorites"></i>
        </div>
      </div>
    </div>
  `).join("");
}

// --- one-time event delegation for removing from favorites ---
document.addEventListener("click", (e) => {
  const icon = e.target.closest(".favorite-icon");
  if (!icon) return;

  const favId = parseInt(icon.dataset.id, 10);
  let ids = getFavoriteIds().filter(id => id !== favId);
  localStorage.setItem("favorites", JSON.stringify(ids));
  renderFavorites(); // refresh list after removal
});

// call it (you already call renderCart/renderNavbarCart/updateBadge)
renderFavorites();

