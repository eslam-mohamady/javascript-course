// lesson-20/app.js — الـ state
let products = [];
let cart = [];

// ===== نجيب المنتجات من الإنترنت =====
// API تجريبي: fakestoreapi.com/products
let status = document.getElementById("status");

async function loadProducts() {
  try {
    status.textContent = "جاري تحميل المنتجات...";
    let response = await fetch("https://fakestoreapi.com/products");
    products = await response.json();
    status.textContent = "";
    renderProducts(products);
  } catch (err) {
    status.textContent = "مشكلة في التحميل، حاول تاني";
  }
}

loadProducts();
// شغل الصفحة من Live Server: المنتجات جاية من سيرفر حقيقي

// ===== نرسم المنتجات =====
let productsGrid = document.getElementById("productsGrid");

function renderProducts(list) {
  productsGrid.innerHTML = "";
  list.forEach(product => {
    let card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${product.image}" style="width:100px">
      <h3>${product.title}</h3>
      <p>${product.price} دولار</p>
      <button data-id="${product.id}">ضيف للسلة</button>
    `;
    productsGrid.append(card);
  });
}
// شبكة منتجات حقيقية بصورها وأسعارها مرسومة بأيدينا

// ===== البحث الفوري =====
// renderProducts بقت بتاخد قائمة: renderProducts(list) وبتلف على list
let search = document.getElementById("search");

search.addEventListener("input", e => {
  let term = e.target.value.trim().toLowerCase();
  renderProducts(products.filter(p =>
    p.title.toLowerCase().includes(term)
  ));
});
// القايمة بتتغربل مع كل حرف
// filter و includes و input event: تلات أصدقاء قدامى = بحث حقيقي

// ===== نضيف للسلة =====
productsGrid.addEventListener("click", e => {
  if (e.target.tagName === "BUTTON") {
    let id = Number(e.target.dataset.id);
    let product = products.find(p => p.id === id);
    if (product) {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price
      });
      renderCart();
    }
  }
});
// زي ما اتعودنا: غير الـ state الأول وبعدين ارسم

// ===== نرسم السلة والإجمالي =====
let cartBox = document.getElementById("cartBox");

function renderCart() {
  cartBox.innerHTML = "";
  if (cart.length === 0) {
    cartBox.textContent = "السلة فاضية";
    return;
  }
  let ul = document.createElement("ul");
  cart.forEach(item => {
    let li = document.createElement("li");
    li.innerHTML = `${item.title} — ${item.price}$
      <button data-id="${item.id}">x</button>`;
    ul.append(li);
  });
  cartBox.append(ul);
  let total = cart.reduce((sum, item) => sum + item.price, 0);
  let totalP = document.createElement("p");
  totalP.textContent = `الإجمالي: ${total.toFixed(2)}$`;
  cartBox.append(totalP);
}
// reduce صديقنا القديم بيحاسب على السلة

// ===== نمسح من السلة =====
cartBox.addEventListener("click", e => {
  if (e.target.tagName === "BUTTON") {
    let id = Number(e.target.dataset.id);
    cart = cart.filter(item => item.id !== id);
    renderCart();
  }
});
// نفس نمط مشروع المهام بالظبط:
// state بتتغير و render بترسم
// المفاهيم بتتعاد، والتطبيقات بتكبر

// ===== لو عندك Laravel API شغال =====
// بدل رابط الـ fake store برابط localhost بتاعك:
//   fetch("http://localhost:8000/api/products")
// وتجيب منتجات من قاعدة بياناتك إنت
// رسالة حمرا فيها CORS في الـ console؟
//   السيرفر رافض طلبات من عنوان تاني
//   بتتصلح من إعدادات الـ CORS في Laravel (كورس الـ APIs)
// frontend من صنع إيدك + backend من صنع إيدك = لحظة تستاهل تحتفل
