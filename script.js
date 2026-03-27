const productForm = document.getElementById("product-form");
const nameInput = document.getElementById("name");
const categoryInput = document.getElementById("category");
const priceInput = document.getElementById("price");

const productList = document.getElementById("product-list");
const totalItemsElement = document.getElementById("total-items");
const totalValueElement = document.getElementById("total-value");
const averagePriceElement = document.getElementById("average-price");
const messageElement = document.getElementById("message");

const products = [];

function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function showMessage(text, type) {
  messageElement.textContent = text;
  messageElement.className = `message ${type}`;

  setTimeout(() => {
    messageElement.textContent = "";
    messageElement.className = "message";
  }, 2500);
}

function calculateMetrics() {
  const totalItems = products.length;

  const totalValue = products.reduce((sum, product) => {
    return sum + product.price;
  }, 0);

  const averagePrice = totalItems > 0 ? totalValue / totalItems : 0;

  totalItemsElement.textContent = totalItems;
  totalValueElement.textContent = formatCurrency(totalValue);
  averagePriceElement.textContent = formatCurrency(averagePrice);
}

function removeProduct(productId) {
  const productIndex = products.findIndex((product) => product.id === productId);

  if (productIndex !== -1) {
    products.splice(productIndex, 1);
    renderProducts();
    calculateMetrics();
    showMessage("Produto removido com sucesso.", "success");
  }
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.classList.add("product-card");

  const info = document.createElement("div");
  info.classList.add("product-info");

  const title = document.createElement("h3");
  title.textContent = product.name;

  const meta = document.createElement("p");
  meta.classList.add("product-meta");
  meta.textContent = `Categoria: ${product.category}`;

  const price = document.createElement("span");
  price.classList.add("product-price");
  price.textContent = formatCurrency(product.price);

  info.appendChild(title);
  info.appendChild(meta);
  info.appendChild(price);

  const deleteButton = document.createElement("button");
  deleteButton.classList.add("btn-delete");
  deleteButton.textContent = "Remover";
  deleteButton.addEventListener("click", () => {
    removeProduct(product.id);
  });

  card.appendChild(info);
  card.appendChild(deleteButton);

  return card;
}

function renderProducts() {
  productList.innerHTML = "";

  if (products.length === 0) {
    productList.innerHTML = '<p class="empty-state">Nenhum produto cadastrado ainda.</p>';
    return;
  }

  products.forEach((product) => {
    const productCard = createProductCard(product);
    productList.appendChild(productCard);
  });
}

function validateInputs(name, category, price) {
  if (!name || !category || price === "") {
    showMessage("Preencha todos os campos.", "error");
    return false;
  }

  if (Number(price) <= 0 || Number.isNaN(Number(price))) {
    showMessage("Informe um preço válido maior que zero.", "error");
    return false;
  }

  return true;
}

productForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const category = categoryInput.value.trim();
  const price = priceInput.value.trim();

  const isValid = validateInputs(name, category, price);

  if (!isValid) {
    return;
  }

  const newProduct = {
    id: Date.now(),
    name: name,
    category: category,
    price: Number(price)
  };

  products.push(newProduct);

  renderProducts();
  calculateMetrics();

  productForm.reset();
  nameInput.focus();

  showMessage("Produto adicionado com sucesso.", "success");
});

renderProducts();
calculateMetrics();