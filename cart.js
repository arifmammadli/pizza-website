const pizzas = document.querySelector(".pizzas");
const cart = JSON.parse(localStorage.getItem("cartList"));

cart.forEach(item => {
    if (!item) return;
    pizzas.innerHTML += `
        <div class="pizza">
        <img src="${item.img}" alt="${item.name}"
                 onerror="this.onerror=null; this.src='noImage.png';">
                    <h3>${item.name}</h3>

                    <div>
                        <span>${item.price}</span>

                    </div>
                    </div>
    `;
});
