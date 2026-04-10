document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     MENU MOBILE
  ========================== */
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");

  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  }


  /* =========================
     PRODUTOS (BANCO LOCAL)
  ========================== */
const products = [

  /* =========================
     PERIFÉRICOS
  ========================== */
  {
    id: 1,
    name: "Mouse Gamer RGB",
    price: 149.90,
    category: "Periféricos",
    description: "Mouse gamer com iluminação RGB e alta precisão.",
    images: ["img/image.png", "img/image2.jpg", "img/image3.png"]
  },
  {
    id: 2,
    name: "Teclado Mecânico",
    price: 249.90,
    category: "Periféricos",
    description: "Teclado mecânico com switches azuis e iluminação LED.",
    images: ["img/image2.jpg", "img/image3.png", "img/image.png"]
  },
  {
    id: 3,
    name: "Headset Gamer",
    price: 199.90,
    category: "Periféricos",
    description: "Headset com som surround e microfone ajustável.",
    images: ["img/image3.png", "img/image.png", "img/image2.jpg"]
  },
  {
    id: 4,
    name: "Mousepad XXL",
    price: 89.90,
    category: "Periféricos",
    description: "Mousepad grande com superfície speed e base antiderrapante.",
    images: ["img/image.png", "img/image3.png", "img/image2.jpg"]
  },

  /* =========================
     HARDWARE
  ========================== */
  {
    id: 5,
    name: "SSD 480GB",
    price: 269.90,
    category: "Hardware",
    description: "SSD rápido para melhorar desempenho do sistema.",
    images: ["img/image2.jpg", "img/image.png", "img/image3.png"]
  },
  {
    id: 6,
    name: "Memória RAM 16GB",
    price: 329.90,
    category: "Hardware",
    description: "Memória DDR4 16GB para alto desempenho.",
    images: ["img/image3.png", "img/image2.jpg", "img/image.png"]
  },
  {
    id: 7,
    name: "Placa de Vídeo GTX",
    price: 1899.90,
    category: "Hardware",
    description: "Placa de vídeo potente para jogos em alta qualidade.",
    images: ["img/image.png", "img/image2.jpg", "img/image3.png"]
  },
  {
    id: 8,
    name: "Fonte 600W 80 Plus",
    price: 399.90,
    category: "Hardware",
    description: "Fonte de alimentação com certificação 80 Plus.",
    images: ["img/image2.jpg", "img/image3.png", "img/image.png"]
  },

  /* =========================
     MONITORES
  ========================== */
  {
    id: 9,
    name: "Monitor 24\" 75Hz",
    price: 799.90,
    category: "Monitores",
    description: "Monitor Full HD ideal para trabalho e jogos leves.",
    images: ["img/image3.png", "img/image.png", "img/image2.jpg"]
  },
  {
    id: 10,
    name: "Monitor Gamer 27\" 144Hz",
    price: 1299.90,
    category: "Monitores",
    description: "Monitor 27 polegadas com alta taxa de atualização.",
    images: ["img/image.png", "img/image3.png", "img/image2.jpg"]
  },
  {
    id: 11,
    name: "Monitor Ultrawide 29\"",
    price: 1599.90,
    category: "Monitores",
    description: "Monitor ultrawide para produtividade e imersão.",
    images: ["img/image2.jpg", "img/image.png", "img/image3.png"]
  },
  {
    id: 12,
    name: "Monitor 4K 32\"",
    price: 2499.90,
    category: "Monitores",
    description: "Monitor 4K com cores vibrantes e alta definição.",
    images: ["img/image3.png", "img/image2.jpg", "img/image.png"]
  }

];


  /* =========================
     CARRINHO
  ========================== */
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function updateCartCount() {
    const cartCount = document.getElementById("cart-count");
    if (cartCount) {
      cartCount.innerText = cart.length;
    }
  }

  function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    cart.push(product);
    saveCart();
    updateCartCount();
  }

  updateCartCount();


  /* =========================
     LISTAGEM (HOME)
  ========================== */
  const productsContainer = document.getElementById("products");
  const searchInput = document.getElementById("searchInput");
  const categoryButtons = document.querySelectorAll(".categories button");

  let currentCategory = "all";

function renderProducts(list) {
  productsContainer.innerHTML = "";

  list.forEach(product => {

    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <div class="product-card">
        <img src="${product.images[0]}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="category">${product.category}</p>
        <strong class="price">R$ ${product.price.toFixed(2)}</strong>

        <button class="add-btn">
          Adicionar ao Carrinho
        </button>
      </div>
    `;


    const button = div.querySelector(".add-btn");

    button.addEventListener("click", (e) => {
      e.stopPropagation(); // evita abrir a página
      addToCart(product.id);
    });

    // 👉 Clique no card para abrir página
    div.querySelector(".product-card").addEventListener("click", () => {
      window.location.href = `product.html?id=${product.id}`;
    });

    productsContainer.appendChild(div);
  });
}

  function applyFilters() {
    if (!searchInput) return;

    const searchValue = searchInput.value.toLowerCase();

    const filtered = products.filter(product => {
      const matchName = product.name.toLowerCase().includes(searchValue);
      const matchCategory =
        currentCategory === "all" || product.category === currentCategory;

      return matchName && matchCategory;
    });

    renderProducts(filtered);
  }

  if (categoryButtons.length > 0) {
    categoryButtons.forEach(button => {
      button.addEventListener("click", () => {
        categoryButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        currentCategory = button.dataset.category;
        applyFilters();
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  if (productsContainer) {
    renderProducts(products);
  }


  /* =========================
     PÁGINA DE PRODUTO
  ========================== */
  function getProductIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return Number(params.get("id"));
  }

  function renderProduct() {
    const container = document.getElementById("product-details");
    if (!container) return;

    const id = getProductIdFromURL();
    const product = products.find(p => p.id === id);

    if (!product) {
      container.innerHTML = "<p>Produto não encontrado.</p>";
      return;
    }

    container.innerHTML = `
      <div class="product-layout">
        
        <div class="gallery">
          <img class="main-image" src="${product.images[0]}" id="mainImage">

          <div class="thumbs">
            ${product.images.map(img => `
              <img src="${img}" class="thumb">
            `).join("")}
          </div>
        </div>

        <div class="product-info">
          <h1>${product.name}</h1>
          <p class="product-description">${product.description}</p>
          <h2>R$ ${product.price.toFixed(2)}</h2>

          <button id="addToCartBtn">
            Adicionar ao Carrinho
          </button>
        </div>

      </div>
    `;

    // Trocar imagem principal
    const mainImage = document.getElementById("mainImage");
    const thumbs = container.querySelectorAll(".thumb");

    thumbs.forEach(thumb => {
      thumb.addEventListener("click", () => {
        mainImage.src = thumb.src;
      });
    });

    // Botão carrinho
    document
      .getElementById("addToCartBtn")
      .addEventListener("click", () => addToCart(product.id));
  }

  renderProduct();

});
const mainImage = document.getElementById("mainImage");
const thumbs = document.querySelectorAll(".thumb");

thumbs.forEach(thumb => {
  thumb.addEventListener("click", () => {
    mainImage.src = thumb.src;
  });
});