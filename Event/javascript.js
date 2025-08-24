let products = [];

// Add a product from input fields
function addProduct() {
  const name = document.getElementById('productName').value.trim();
  const price = parseFloat(document.getElementById('productPrice').value);
  const category = document.getElementById('productCategory').value.trim();

  if (!name || isNaN(price) || !category) {
    alert('Please fill in all fields.');
    return;
  }

  const product = { name, price, category };
  products.push(product);

  updateFilterOptions();
  displayProducts(products);
  clearInputs();
}

// Update the category dropdown filter based on current products
function updateFilterOptions() {
  const filter = document.getElementById('filterCategory');
  const categories = Array.from(new Set(products.map(p => p.category)));

  // Reset options, keeping the default
  filter.innerHTML = '<option value="">-- Filter by Category --</option>';
  categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    filter.appendChild(opt);
  });
}

// Filter products and re-render display
function filterProducts() {
  const selected = document.getElementById('filterCategory').value;
  if (!selected) {
    displayProducts(products);
  } else {
    const filtered = products.filter(p => p.category === selected);
    displayProducts(filtered);
  }
}

// Render product cards into mainContainer
function displayProducts(list) {
  const container = document.getElementById('mainContainer');
  container.innerHTML = '';

  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <h3>${p.name}</h3>
      <p>Price: ₹${p.price.toFixed(2)}</p>
      <p>Category: ${p.category}</p>
    `;
    container.appendChild(card);
  });
}

// Clear input fields for next entry
function clearInputs() {
  document.getElementById('productName').value = '';
  document.getElementById('productPrice').value = '';
  document.getElementById('productCategory').value = '';
}
