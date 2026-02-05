
const grid=document.getElementById("productGrid");
const modal = document.getElementById("modal");
function renderProducts(list){
    grid.innerHTML="";
    list.forEach(p=>{
        grid.innerHTML+=`
         <div class="bg-white p-4 rounded shadow">
         <img src="${p.image}" class="w-full h-32 object-cover"/>
         <h3 class="font-bold mt-2">${p.name}</h3>
         <p class="text-green-600">${p.price}</p>
         <button onclick="openModal(${p.id})"
            class="mt-2 bg-blue-500 text-white px-3 py-1 rounded"> View </button>
            </div>
            `;
    });
}
renderProducts(products);

document.getElementById("searchInput").addEventListener("input",filter);
document.getElementById("categoryFilter").addEventListener("change",filter);
document.getElementById("priceFilter").addEventListener("change",filter);

function filter(){
    let search=searchInput.value.toLowerCase();
    let category=categoryFilter.value;
    let price=priceFilter.value;

    let filtered =products.filter(p=>{
        let matchSearch=p.name.toLowerCase().includes(search);
        let matchCategory=category==="all"||p.category===category;
        let matchPrice= price==="all"||
        (price==="low"&&p.price<500)||
        (price==="high"&&p.price>500);
        return matchSearch&&matchCategory&&matchPrice;
    })
    renderProducts(filtered)

}

function openModal(id){
    let p=products.find(x=>x.id===id);
    modal.classList.remove("hidden");
    modalImg.src=p.image;
    modalTitle.innerHTML=p.name;
    modalPrice.innerHTML= p.price;
    modalDesc.innerHTML=p.description;
}
function closeModal(){
    modal.classList.add("hidden");
}