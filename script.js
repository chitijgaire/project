//function to create bike box element
const createBikeBox = (bike) => `
<div class="bike-box">
                <img src="${bike.image}" alt="" class="box-img" />
                 <div class="title-price">
                    <div class="title-data">
                        <h2>${bike.name}</h2>
                        <p>${bike.type}</p>
                    </div>
                   <h3 class="bike-price">$${bike.price}<span>/hour</span></h3>
                 </div>
                 <a href="#" class="book-btn">book Bikes</a>
                 <span class="tag">${bike.tag}</span>
              </div>
  
  



//Menu
let menu = document.querySelector(".menu-icon");
menu.onclick = () => {
  menu.classList.toggle("move")
}
