const categories = document.getElementById("categoriesContainer");
const plantsContainer = document.getElementById("plantsContainer");
const treeContainer = document.getElementById("treeContainer");
const yourcartContainer = document.getElementById("yourcartContainer");
const addtocartbtn = document.getElementById("addtocartBtn");
const treecard = document.getElementById("treecard");

const modalContainer = document.getElementById("plantsDetailsModal");

const abc = () => {
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => {
      displayTree(data.plants);
    });
};

const loadTreeBycategory = (categoryId) => {
  fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`)
    .then((res) => res.json())
    .then((data) => {
      displayTree(data.plants);
    });
};

let total = 0;
const handleAddToCart = (treeName, treePrice) => {
  const newDiv = document.createElement("div");
  newDiv.classList.add("cart-item", "col-span-2", "bg-white");
  newDiv.innerHTML = `
    <div class="p-5 rounded">
      <p class="font-bold tree-name">${treeName}</p>
      <p class="font-bold tree-price">${treePrice}</p>
    </div>
    <div onclick="removeCard('${treeName}')" class="w-6 h-6 flex justify-center items-center bg-red-600 text-white rounded-full btn">
      <i class="fa-solid fa-xmark font-bold"></i>
    </div>
  `;
  yourcartContainer.appendChild(newDiv);
  total = total + Number(treePrice);
  const totalprice = document.getElementById("total_price");
  totalprice.innerText = total;
};

const removeCard = (treeName) => {
  const cartItems = document.querySelectorAll(".cart-item");
  cartItems.forEach((item) => {
    const name = item.querySelector(".tree-name").innerText;
    if (name === treeName) {
      const price = Number(item.querySelector(".tree-price").innerText);
      item.remove();
      total = total - price;
      const totalprice = document.getElementById("total_price");
      totalprice.innerText = total;
    }
  });
};

const displayTree = (trees) => {
  treeContainer.innerHTML = "";
  trees.forEach((tree) => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-xl shadow-md p-4";
    card.innerHTML = `
      <img src="${tree.image}" alt="${tree.name}" class="rounded-xl py-5 h-48 w-full" />
      <div onclick="loadplantsDetailsModal(${tree.id})" id="tree-card" class="card-body items-center text-center">
        <h2 id="tree" class="card-title text-center">${tree.name}</h2>
        <p>${tree.description}</p>
        <div class="flex gap-30">
          <p class="bg-green-200 rounded-2xl btn">${tree.category}</p>
          <span class="font-bold card-price text-green-700 mt-2"><i class="fa-solid fa-bangladeshi-taka-sign"></i>${tree.price}</span>
        </div>
      </div>
      <div class="m-5">
        <button onclick="handleAddToCart('${tree.name}', '${tree.price}')" class="btn bg-green-700 text-white btn-block rounded-full">Add to Cart</button>
      </div>`;
    treeContainer.appendChild(card);
  });
};

const displayModal = (plant) => {
  console.log(plant)
  const treeDetailsModal = document.getElementById("modal-box");
  treeDetailsModal.innerHTML = `
    <div class="p-6 bg-white rounded-xl shadow-md">
      <img src="${plant.image}" alt="${plant.name}"
       class="rounded-xl mb-4 w-full h-50 object-cover" />
      <h2 class="text-2xl font-bold mb-2">${plant.name}</h2>
      <p class="mb-2">${plant.description}</p>
      <p class="font-semibold">Category: ${plant.category}</p>
      <p class="font-bold mt-2 text-green-700"><i class="fa-solid fa-bangladeshi-taka-sign"></i>${plant.price}</p>
      <form method="dialog">
        <!-- if there is a button in form, it will close the modal -->
        <button class="btn">Close</button>
      </form>
    </div>`;
  modalContainer.showModal();
};

const loadCategories = () => {
  fetch(`https://openapi.programming-hero.com/api/categories`)
    .then((res) => res.json())
    .then((data) => {
      const categories = data.categories;
      plantsContainer.innerHTML += `
        <li onclick="abc()" class="hover:bg-green-700 btn items-center text-center">All Trees</li>`;
      categories.forEach((cat) => {
        plantsContainer.innerHTML += `
          <li onclick="loadTreeBycategory('${cat.id}')" id="${cat.id}" class="hover:bg-green-700 btn grid grid-cols-1">${cat.category_name}</li>`;
      });
    });
};

const loadAllTree = () => {
  fetch(`https://openapi.programming-hero.com/api/plants`)
    .then((res) => res.json())
    .then((data) => {
      displayTree(data.plants);
    });
};

const loadplantsDetailsModal = (Id) => {
  fetch(`https://openapi.programming-hero.com/api/plant/${Id}`)
    .then((res) => res.json())
    .then((data) => {
      displayModal(data.plants);
    });
};

loadAllTree();
loadCategories();



