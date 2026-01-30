const menuContainer = document.getElementById("menu-container");

let menuData = [];
let order = {};

// getMenu Function
function getMenu() {
  return fetch(
    "https://raw.githubusercontent.com/saksham-accio/f2_contest_3/main/food.json",
  )
    .then((res) => {
      if (!res.ok) {
        throw new Error("Failed to fetch menu");
      }
      return res.json();
    })
    .then((data) => {
      menuData = data;
      displayMenu(menuData);
      return data;
    });
}

// Display menu items on UI
function displayMenu(items) {
  menuContainer.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "menu-card";

    card.innerHTML = `
  <div class="menu-img">
    <img 
      src="${fixImageUrl(item.imgSrc, item.name)}"
      alt="${item.name}"
      loading="lazy"
    />
  </div>

  <div class="menu-info">
    <div class="menu-text">
      <h3>${item.name}</h3>
      <p>$ ${item.price}</p>
    </div>
    <button class="add-btn">+</button>
  </div>
`;

    menuContainer.appendChild(card);
  });
}

function fixImageUrl(url, name) {
  // Always return a guaranteed working Unsplash image
  return `https://source.unsplash.com/600x400/?${encodeURIComponent(name)}`;
}

// TakeOrder()

function TakeOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const burgers = menuData.filter((item) =>
          item.name.toLowerCase().includes("burger"),
        );

        const randomBurgers = burgers
          .sort(() => 0.5 - Math.random())
          .slice(0, 3);

        order.items = randomBurgers;

        resolve(order);
      } catch (error) {
        reject("Error while taking order");
      }
    }, 2500);
  });
}

//   orderPrep()

function orderPrep(order) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!order.items) {
        reject("No order found");
      }

      order.order_status = true;
      order.paid = false;

      resolve(order);
    }, 1500);
  });
}

//  payOrder()

function payOrder(order) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!order.order_status) {
        reject("Order not prepared");
      }

      order.paid = true;
      resolve(order);
    }, 1000);
  });
}

//    thankyouFnc()

function thankyouFnc(order) {
  if (order.paid === true) {
    alert("🎉 Thank you for ordering with us!");
  }
}

//  Promise Chaining

getMenu()
  .then(() => TakeOrder())
  .then((order) => orderPrep(order))
  .then((order) => payOrder(order))
  .then((order) => thankyouFnc(order))
  .catch((error) => {
    console.error(error);
    alert("Something went wrong. Please try again!");
  });
