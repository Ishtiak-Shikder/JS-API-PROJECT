const loadDetails = ()=>{
    fetch('https://openapi.programming-hero.com/api/peddy/pets')
    .then(res => res.json())
    .then(data => showDetails(data.pets))
}


const loadPopup = (id)=>{
   fetch(`https://openapi.programming-hero.com/api/peddy/pet/${id}`)
   .then(res=>res.json())
   .then(data=> displayPopup(data.petData))
}

const displayPopup=(data)=>{
   // console.log(data.breed)
  const popContainer = document.getElementById("popUpDiv")
   popContainer.innerHTML = `
  <img src="${data.image}"/>
   `
   //way-1 
   // document.getElementById("showModal").click()
   
   //way-2
   document.getElementById("popUpModal").newModal()
}


const loadImage = (id)=>{
  fetch(`https://openapi.programming-hero.com/api/peddy/pet/${id}`)
  .then(res=> res.json())
  .then(data=> displayImage(data.petData))
}

const displayImage = (item)=>{
   console.log(item.image)

   // item.forEach(items=>{
      // console.log(items.image)
const newCart = document.getElementById("imgDiv")
   const newDiv = document.createElement("div")
   newDiv.classList = "shadow"
   newDiv.innerHTML = `
     <img class="w-[120px] rounded" src="${item.image}"/>
 
   `
newCart.append(newDiv)
   // })
   
   // newCart.append(newDiv)
}

 loadImage()

 const loadData =async (id)=>{
 const res = await fetch(`https://openapi.programming-hero.com/api/peddy/pet/${id}`)
 const data =await res.json()
 displayData(data.petData)
}

const displayData =(detail)=>{
  const detailDiv = document.getElementById("detailContainer")
  detailDiv.innerHTML = `
  <img class="w-full" src="${detail.image}"/>
  <p class="text-[30px] font-bold">${detail.pet_name}</p>
  <div class="flex gap-10 py-5">
  <div>
   <div class="flex gap-3 py-1">
      <span><i class="fa-solid  fa-cake-candles" style="color: #212121";></i></span>
     <p>${detail.date_of_birth}</p>
     </div>
     <div class="flex gap-3 py-1">
      <span><i class="fa-solid fa-user" style="color: #212121;"></i></span>
     <p>${detail.gender}</p>
     </div>
     <div class="flex gap-3 py-1">
      <span><i class="fa-solid fa-bread-slice" style="color: #212121";></i></span>
     <p>${detail.breed}</p>
     </div>
</div>

     <div>
     <div class="flex gap-3 py-1">
      <span><i class="fa-solid fa-hand-holding-dollar" style="color: #212121";></i></span>
     <p>${detail.price}</p>
     </div>
     <div class="flex gap-3 py-1">
      <span><i class="fa-solid fa-hand-holding-dollar" style="color: #212121";></i></span>
     <p>${detail.vaccinated_status}</p>
     </div>
     </div>
  </div>
  <p class="font-bold text-[#000] text-[20px]">. Details information</p>
  <p class="py-3 text-lg">${detail.pet_details}</p>
  
  `
// way-1
document.getElementById("showModal").click()
//way-2
// document.getElementById("customModal").showModal()
}


const showDetails = (data)=>{
   // console.log(data)
   const cardDetails = document.getElementById("newDiv")
   cardDetails.innerHTML = "";
   if(data.length == 0 ){
      cardDetails.classList.remove("grid")
      cardDetails.innerHTML = `
      <div class="min-h-[400px] w-full bg-gray-200 flex flex-col justify-center mx-auto items-center mt-2">
      <img src="images/error.webp"/>
       <h2 class="py-5 font-bold text-[30px]">No Information available in this category</h2>
       </div>
      `
      return
   }else{
      cardDetails.classList.add("grid")
   }
//    console.log(data)
   data.forEach(item => {
      // console.log(item)
    const newDiv = document.createElement("div")
    newDiv.classList = "card bg-white-100 py-5 px-5 shadow-sm "
    newDiv.innerHTML=`
    <figure class="h-["100px]">
    <img
      src="${item.image}" class="object-cover w-full h-full rounded"
      alt="Shoes" />
  </figure>
  <div class="card-body px-0">
  
    <div>
     <h2 class="font-bold text-lg ">${item.pet_name}</h2>
     <div class="flex gap-3 py-1">
      <span><i class="fa-solid  fa-cake-candles" style="color: #212121";></i></span>
     <p>Birthdate: ${item.date_of_birth}</p>
     </div>
     <div class="flex gap-3 py-1">
      <span><i class="fa-solid fa-user" style="color: #212121;"></i></span>
     <p>Gender: ${item.gender}</p>
     </div>
     <div class="flex gap-3 py-1">
      <span><i class="fa-solid fa-bread-slice" style="color: #212121";></i></span>
     <p>Breed: ${item.breed}</p>
     </div>
     <div class="flex gap-3 py-1">
      <span><i class="fa-solid fa-hand-holding-dollar" style="color: #212121";></i></span>
     <p>price: ${item.price}</p>
     </div>
    
  </div>
    <div class="flex justify-between items-center mt-2 py-2">
    <button onclick="loadPopup(${item.petId})" class="btn hover:border-[#002373] px-4 rounded"><i class="fa-regular fa-thumbs-up"></i></button>
    <button  onclick="loadImage('${item.petId}')" class="btn bg-[#0191b1] hover:bg-[#19b195] text-[#fff] px-4 rounded">Adopt</button>
    <button onclick="loadData('${item.petId}')" class="btn btn-error text-white">Details</button>
    </div>
     
  
  </div>
    `
    cardDetails.append(newDiv)
   });
}

loadDetails()