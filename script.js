const categories = document.getElementById("categoriesContainer");
const plantsContainer = document.getElementById("plantsContainer");
const treeContainer = document.getElementById("treeContainer");
const yourcartContainer = document.getElementById("yourcartContainer");
const addtocartbtn = document.getElementById("addtocartBtn");
const treecard = document.getElementById("treecard");
const treeDetailsModal = document.getElementById("plantsDetailsModal")
const modalContainer = document.getElementById ("modalContainer")

const abc=()=>{
       fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      displayTree(data.plants);
    })
}
const loadTreeBycategory = (categoryId) => {
  console.log(categoryId);
  fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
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
               <img src="${tree.image}" alt=" ${tree.name}" class="rounded-xl py-5 h-40 w-full" />
                 
                    <div id="tree card" class="card-body items-center text-center h-55">
                      <h2 onclick="plantsDetailsModal.showModal()" id="tree" class="card-title text-center">${tree.name}</h2>
                        <p>${tree.description}</p>
                        <div class="flex gap-30">
                        <p class="bg-green-200 rounded-2xl btn">${tree.category}</p>
                        <span class="font-bold card-price"><i class="fa-solid fa-bangladeshi-taka-sign"></i>${tree.price}</span
                        </div>
                   </div>
                      <div class="m-5">
                        <button onclick="handleAddToCart('${tree.name}', '${tree.price}')" class="btn bg-green-700 text-white btn-block rounded-full"> Add to Cart </button>
                      </div> `;
    treeContainer.appendChild(card);
  });
};
//  displayTree()
// loadTreeBycategory()

const loadCategories = () => {
  fetch(`https://openapi.programming-hero.com/api/categories`)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      const categories = data.categories;
          plantsContainer.innerHTML += `
                 <li onclick="abc()" class="hover:bg-green-700  btn items-center text-center"> All Trees</li>`;
      categories.forEach((cat) => {
        console.log(cat);
        plantsContainer.innerHTML += `
                 <li onclick="loadTreeBycategory('${cat.id}')" id="${cat.id}" class="hover:bg-green-700 btn grid grid-cols-1">${cat.category_name}</li> `;
      });
    })
    .catch((err) => {
      console.log(err);
    });

  // categoriesContainer.addEventListener("click", (e) => {
  //   const allLi = document.querySelectorAll("li");
  //   allLi.forEach((li) => {
  //     li.classList.remove("active");
  //   });

  //   if (e.target.localName === "li") {
  //     // e.target.classList.add("active");
  //     console.log(e.target);
  //     //    (e.target.id);
  //   }
  // });
};
const loadAllTree = () => {
  console.log();

  fetch(`https://openapi.programming-hero.com/api/plants`)
    .then((res) => res.json())
    .then((data) => {
      console.log(data.plants);
      displayTree(data.plants);
    })
    .catch((err) => {
      console.log(err);
    });
};

const loadPlantsDetailsModal = (Id) => {
  console.log();

  fetch(`https://openapi.programming-hero.com/api/plant/${Id}`)
    .then((res) => res.json())
    .then((data) => {
      console.log(data.Id);
    });
};
const displayPlant = (trees) => {
  treeContainer.innerHTML = "";

  trees.forEach((tree) => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-xl shadow-md p-4";
    card.innerHTML = `
               <img src="${tree.image}" alt=" ${tree.name}" class="rounded-xl py-5 h-40 w-full" />
                 
                    <div id="tree card" class="card-body items-center text-center h-55">
                      <h2 onclick="loadplantsDetailsModal ()" id="tree" class="card-title text-center">${tree.name}</h2>
                        <p>${tree.description}</p>
                        <div class="flex gap-30">
                        <p class="bg-green-200 rounded-2xl">${tree.category}</p>
                         <span class="font-bold"><i class="fa-solid fa-bangladeshi-taka-sign"></i>${tree.price}</span>
                        </div>
                   </div>
                      <div class="m-5">
                        <button onclick="handleAddToCart('${tree.name}', '${tree.price}')" class="btn bg-green-700 text-white btn-block rounded-full"> Add to Cart </button>
                      </div> `;
    treeContainer.appendChild(card);
  });
};

loadAllTree();

loadCategories();
loadPlantDatels()


//  handleAddToCart();
// const removeCard=(btn, event)=>{
//   console.log(btn)
//   return
//   const tree = btn.parentNode;
//   const treeName = tree.querySelector(".card-title").innerText; 
//   const treePrice = Number(tree.querySelector(".card-price").innerText);
//   card = card.filter((tree) => tree. treeName != treeName);
//   total = total - treePrice 

//  displayCard(card);
//  displayTotal(total);

// }
