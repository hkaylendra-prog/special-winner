const menuData = [
  {name:"Pecel", price:15000, category:"makanan", img:"img/pecel.svg"},
  {name:"Soto Betawi", price:20000, category:"makanan", img:"img/soto-betawi.svg"},
  {name:"Soto Makassar", price:20000, category:"makanan", img:"img/soto-makassar.svg"},
  {name:"Soto Ayam", price:18000, category:"makanan", img:"img/soto-ayam.svg"},
  {name:"Chicken Katsu", price:25000, category:"makanan", img:"img/chicken-katsu.svg"},
  {name:"Ayam Kecap", price:22000, category:"makanan", img:"img/ayam-kecap.svg"},
  {name:"Tempe Bacem", price:10000, category:"makanan", img:"img/tempe-bacem.svg"},
  {name:"Telur Balado", price:12000, category:"makanan", img:"img/telur-balado.svg"},
  {name:"Bihun Goreng", price:15000, category:"makanan", img:"img/bihun-goreng.svg"},
  {name:"Rendang", price:30000, category:"makanan", img:"img/rendang.svg"},
  {name:"Gulai", price:25000, category:"makanan", img:"img/gulai.svg"},
  {name:"Tongseng Daging", price:28000, category:"makanan", img:"img/tongseng.svg"},

  {name:"Pisang Goreng", price:10000, category:"cemilan", img:"img/pisang-goreng.svg"},
  {name:"Keripik Singkong", price:8000, category:"cemilan", img:"img/keripik-singkong.svg"},
  {name:"Kue Cubit", price:12000, category:"cemilan", img:"img/kue-cubit.svg"},
  {name:"Cilok", price:7000, category:"cemilan", img:"img/cilok.svg"},
  {name:"Bakwan", price:8000, category:"cemilan", img:"img/bakwan.svg"},
  {name:"Tahu Isi", price:9000, category:"cemilan", img:"img/tahu-isi.svg"},
  {name:"Croffle", price:15000, category:"cemilan", img:"img/croffle.svg"},
  {name:"Martabak Manis", price:20000, category:"cemilan", img:"img/martabak-manis.svg"},
  {name:"Seblak", price:15000, category:"cemilan", img:"img/seblak.svg"},
  {name:"Basreng", price:10000, category:"cemilan", img:"img/basreng.svg"},
  {name:"Corn Dog", price:15000, category:"cemilan", img:"img/corndog.svg"},
  {name:"Cromboloni", price:18000, category:"cemilan", img:"img/cromboloni.svg"},
  {name:"Cireng", price:9000, category:"cemilan", img:"img/cireng.svg"},

  {name:"Es Jeruk", price:8000, category:"minuman", img:"img/es-jeruk.svg"},
  {name:"Es Kelapa Muda", price:12000, category:"minuman", img:"img/es-kelapa.svg"},
  {name:"Teh Tarik", price:10000, category:"minuman", img:"img/teh-tarik.svg"},
  {name:"Es Cincau", price:9000, category:"minuman", img:"img/es-cincau.svg"},
  {name:"Es Campur", price:15000, category:"minuman", img:"img/es-campur.svg"},
  {name:"Jus Buah", price:12000, category:"minuman", img:"img/jus-buah.svg"}
];

let cart = [];

function renderMenu(cat="all", search="") {
  const list = document.getElementById("menuList");
  list.innerHTML = "";
  menuData
    .filter(m => (cat==="all"||m.category===cat) && m.name.toLowerCase().includes(search.toLowerCase()))
    .forEach(m => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `<img src="${m.img}" alt="${m.name}"><h3>${m.name}</h3><div class="price">Rp${m.price}</div><button>+ Keranjang</button>`;
      card.querySelector("button").onclick = () => addToCart(m);
      list.appendChild(card);
    });
}

function addToCart(item) {
  cart.push(item);
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cartCount").innerText = cart.length;
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, i) => {
    total += item.price;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `${item.name} - Rp${item.price} <button onclick="removeCart(${i})">x</button>`;
    cartItems.appendChild(row);
  });
  document.getElementById("cartTotal").innerText = total;
}

function removeCart(i) {
  cart.splice(i,1);
  updateCartCount();
  renderCart();
}

const modal = document.getElementById("cartModal");
document.getElementById("cartBtn").onclick=()=>{renderCart();modal.style.display="block";}
document.querySelector(".close").onclick=()=>modal.style.display="none";

document.getElementById("checkoutBtn").onclick=()=>{
  alert("Pesanan berhasil dibuat! (dummy)");
  cart=[];updateCartCount();renderCart();modal.style.display="none";
};

document.querySelectorAll("#categoryTabs button").forEach(btn=>{
  btn.onclick=()=>{
    document.querySelectorAll("#categoryTabs button").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.cat, document.getElementById("search").value);
  }
});

document.getElementById("search").oninput=(e)=>{
  const cat = document.querySelector("#categoryTabs button.active").dataset.cat;
  renderMenu(cat, e.target.value);
};

renderMenu();