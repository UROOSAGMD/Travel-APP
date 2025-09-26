
let storeData = []

let gatData = ()=>{
  fetch("https://68bfcab29c70953d96f08462.mockapi.io/StoreApp")
    .then(res => res.json())
    .then(res =>{
        // console.log(res.carts)
        storeData = res;
        StoreApp(storeData)
    })
     .catch(err=> console.log(err))
}
let card = document.getElementById("container")
let StoreApp = (storeData)=>{
  card.innerHTML=" ";
storeData.forEach(stor => {
   console.log(stor); 
   
     card.innerHTML +=`
      <div class="col-md-4 mb-4 d-flex justify-content-center">
        <div class="card border border-3 border-primary" style="width: 22rem;">
          <img src="${stor.imgUrl}" class="card-img-top" alt="...">
          <div class="card-body text-center">
            <h5 class="card-title">${stor.name}</h5>
            <p class="card-text">${stor.desc}</p>
            <a href="#" class="btn btn-primary">Go somewhere</a>
          </div>
        </div>
      </div>
    `
});
}
gatData()

function filterByCountry(country) {
  if (country.toLowerCase() === "all country") {
    StoreApp(storeData); // sab dikhado
  } else {
    let filtered = storeData.filter(item =>
      item.country.toLowerCase() === country.toLowerCase()
    );
    StoreApp(filtered);
  }
}

document.querySelectorAll(".dropdown-item").forEach(item => {
  item.addEventListener("click", function () {
    let country = this.textContent.trim();
    filterByCountry(country);
  });
});

// ✅ Search filter
let searchInput = document.querySelector("input[type='search']");
let searchForm = document.querySelector("form");

searchForm.addEventListener("submit", function (e) {
  e.preventDefault();
  let searchValue = searchInput.value.trim().toLowerCase();

  if (searchValue === "all") {
    StoreApp(storeData); // sab dikhado
  } else {
    let filtered = storeData.filter(item =>
      item.country.toLowerCase().includes(searchValue)
    );
    StoreApp(filtered);
  }
});
  
 

 