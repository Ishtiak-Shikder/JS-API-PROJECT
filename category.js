const loadCategory =async ()=>{
  const res = await fetch('https://openapi.programming-hero.com/api/peddy/categories');
  const data = await res.json();
  displayCategory(data.categories)
}

const newDetails=(category)=>{
  fetch(`https://openapi.programming-hero.com/api/peddy/category/${category}`)
  .then(res => res.json())
  .then(category => showDetails(category.data))
}
// newDetails()

const displayCategory = (data)=>{
   const cardDiv = document.getElementById("categoryDiv")
   
     data.forEach(data => {
        const newDiv = document.createElement("div")
        
        // newDiv.classList = "card bg-base-100 shadow-sm"
        newDiv.innerHTML = `
        <button id="cardButton" onclick= "newDetails('${data.category}')" class="btn shadow-sm gap- text-black px-16 rounded-xxl border-2 border-transparent hover:border-[#0E7A81] hover:bg-[#a6dbdf89]" ><img class="w-8" src="${data.category_icon}"/> <h2 class=" text-lg text-black font-bold">${data.category}</h2></button>
        `
        
        
    cardDiv.append(newDiv)
     });
}
loadCategory()


// {
//       "id": 1,
//       "category": "Cat",
//       "category_icon": "https://i.ibb.co.com/N7dM2K1/cat.png"
//     },