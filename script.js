  const categoriesContainer = document.getElementById('categoriesContainer')
  const plantsContainer = document.getElementById('plantsContainer')
  const treeContainer = document.getElementById('treeContainer')
  const yourcartContainer = document.getElementById('yourcartContainer')
  
  const loadTreeBycategory = (categoryId) =>{
     console.log(categoryId)
     fetch (`https://openapi.programming-hero.com/api/category/${categoryId}`)
     .then ( (res) => res.json())
     .then ( (data) => {
         console.log(data)
         displayTree(data.plants)
     })
    
  }
   const displayTree = (trees) => {
      treeContainer.innerHTML = ""

      trees.forEach(tree => {
         const card = document.createElement("div");
         card.className = "bg-white rounded-xl shadow-md p-4";
         card.innerHTML = `
               <img src="${tree.image}" alt=" ${tree.name}" class="rounded-xl py-5 h-48 w-full" />
                 
                    <div id="tree card" class="card-body items-center text-center">
                      <h2 id="tree" class="card-title">${tree.name}</h2>
                        <p>${tree.description}</p>
                        <div class="flex gap-30">
                        <p class="bg-green-200 rounded-2xl">${tree.category}</p>
                         <span class="font-bold"><i class="fa-solid fa-bangladeshi-taka-sign"></i>${tree.price}</span>
                        </div>
                   </div>
                      <div class="m-5">
                        <button class="btn bg-green-700 text-white btn-block rounded-3xl"> Add to Cart </button>
                      </div> `
                      treeContainer.appendChild(card)
      })
     }
//  displayTree() 
//  loadTreeBycategory()


  const loadCategories = () => {
     fetch (`https://openapi.programming-hero.com/api/categories`)   
       .then ( (res) => res.json())
       .then ( (data) => {
         console.log(data);
          const categories = data.categories
          categories.forEach(cat => {
              console.log(cat)       
                plantsContainer.innerHTML += `
                 <li id="${cat.id}" class="hover:bg-green-700  grid grid-cols-1">${cat.category_name}</li> `
        });
     }) 
      .catch((err) => {
         console.log(err)
      })

     categoriesContainer.addEventListener("click", (e) => {
      const allLi = document.querySelectorAll("li");
      allLi.forEach((li) => {
         li.classList.remove("active");
      });

      if (e.target.localName === "li") {
         // e.target.classList.add("active");
         console.log(e.target)
      //    (e.target.id);
      }
     });
  };
   const  loadAllTree = () =>{
     console.log();

     fetch (`https://openapi.programming-hero.com/api/plants`)
     .then ((res) => res.json())
     .then ( (data) => {
      console.log(data.plants)
      displayTree(data.plants)
     })
      .catch((err) =>{
        console.log(err)
      })
  };
//   const displayTree =(tree) => {
//    console.log(tree)
//    plantsContainer.innerHTML += ``

//      for (let tree of trees) {
//       const btnDiv = document.createElement("div");
//       btnDiv.innerHTML = ` 
//       <button class="btn rounded-2xl bg-green-600 text-white items-center">
//       <i class="fa-solid fa-book"></>tree </button>`
//       plantsContainer.appendChild(btnDiv)
//      }
//   }
loadAllTree()


loadCategories()

let total = 0
const handleAddToCart = (treeName, treePrice) => {
   console.log(treeName, treePrice)
}