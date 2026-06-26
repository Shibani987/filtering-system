const products = [
  {
    name: 'Pulse Wireless Headphones',
    category: 'Audio',
    price: 129,
    rating: 4.8,
    inStock: true,
    sale: true,
    description: 'Noise-isolating over-ear headphones with a 40 hour battery.',
    color: '#0b7a75',
    mark: 'A'
  },
  {
    name: 'Orbit Desk Lamp',
    category: 'Home',
    price: 74,
    rating: 4.4,
    inStock: true,
    sale: false,
    description: 'Adjustable LED lamp with warm, cool, and focus modes.',
    color: '#8a5d1c',
    mark: 'H'
  },
  {
    name: 'Trail Pack 22L',
    category: 'Travel',
    price: 96,
    rating: 4.6,
    inStock: false,
    sale: true,
    description: 'Weather-resistant day pack with laptop and bottle storage.',
    color: '#345f8a',
    mark: 'T'
  },
  {
    name: 'Focus Mechanical Keyboard',
    category: 'Desk',
    price: 158,
    rating: 4.9,
    inStock: true,
    sale: false,
    description: 'Compact keyboard with tactile switches and quiet stabilizers.',
    color: '#5c6470',
    mark: 'D'
  },
  {
    name: 'Breeze Smart Fan',
    category: 'Home',
    price: 112,
    rating: 4.2,
    inStock: true,
    sale: true,
    description: 'Quiet oscillating fan with timer and remote controls.',
    color: '#4f8175',
    mark: 'H'
  },
  {
    name: 'Metro Sling Bag',
    category: 'Travel',
    price: 49,
    rating: 4.1,
    inStock: true,
    sale: false,
    description: 'Slim everyday carry bag with anti-theft back pocket.',
    color: '#6d567b',
    mark: 'T'
  },
  {
    name: 'Studio Monitor Speakers',
    category: 'Audio',
    price: 225,
    rating: 4.7,
    inStock: false,
    sale: false,
    description: 'Balanced desktop speakers for music, editing, and calls.',
    color: '#914d43',
    mark: 'A'
  },
  {
    name: 'Lift Laptop Stand',
    category: 'Desk',
    price: 58,
    rating: 4.5,
    inStock: true,
    sale: true,
    description: 'Foldable aluminum stand with six height positions.',
    color: '#697854',
    mark: 'D'
  }
];

const state = {
  search: '',
  category: 'All',
  maxPrice: 250,
  minRating: 0,
  inStock: false,
  sale: false,
  sort: 'featured'
};

const productGrid = document.querySelector('#productGrid');
const categoryFilters = document.querySelector('#categoryFilters');
const searchInput = document.querySelector('#searchInput');
const priceRange = document.querySelector('#priceRange');
const priceValue = document.querySelector('#priceValue');
const ratingSelect = document.querySelector('#ratingSelect');
const stockFilter = document.querySelector('#stockFilter');
const saleFilter = document.querySelector('#saleFilter');
const sortSelect = document.querySelector('#sortSelect');
const resetButton = document.querySelector('#resetButton');
const summaryText = document.querySelector('#summaryText');
const activeTags = document.querySelector('#activeTags');
const emptyState = document.querySelector('#emptyState');

const categories = ['All', ...new Set(products.map((product) => product.category))];

categoryFilters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');

  if (!button) {
    return;
  }

  state.category = button.dataset.category;
  render();
});

searchInput.addEventListener('input', (event) => {
  state.search = event.target.value.trim().toLowerCase();
  render();
});

priceRange.addEventListener('input', (event) => {
  state.maxPrice = Number(event.target.value);
  priceValue.textContent = formatPrice(state.maxPrice);
  render();
});

ratingSelect.addEventListener('change', (event) => {
  state.minRating = Number(event.target.value);
  render();
});

stockFilter.addEventListener('change', (event) => {
  state.inStock = event.target.checked;
  render();
});

saleFilter.addEventListener('change', (event) => {
  state.sale = event.target.checked;
  render();
});

sortSelect.addEventListener('change', (event) => {
  state.sort = event.target.value;
  render();
});

resetButton.addEventListener('click', () => {
  state.search = '';
  state.category = 'All';
  state.maxPrice = 250;
  state.minRating = 0;
  state.inStock = false;
  state.sale = false;
  state.sort = 'featured';

  searchInput.value = '';
  priceRange.value = state.maxPrice;
  priceValue.textContent = formatPrice(state.maxPrice);
  ratingSelect.value = '0';
  stockFilter.checked = false;
  saleFilter.checked = false;
  sortSelect.value = 'featured';
  render();
});

function render() {
  renderCategories();

  const filteredProducts = getFilteredProducts();
  renderProducts(filteredProducts);
  renderSummary(filteredProducts.length);
  renderActiveTags();

  emptyState.hidden = filteredProducts.length > 0;
}

function renderCategories() {
  categoryFilters.innerHTML = categories
    .map((category) => {
      const isActive = category === state.category;
      return `<button class="chip ${isActive ? 'is-active' : ''}" type="button" data-category="${category}">${category}</button>`;
    })
    .join('');
}

function getFilteredProducts() {
  return products
    .filter((product) => {
      const searchableText = `${product.name} ${product.category} ${product.description}`.toLowerCase();
      const matchesSearch = !state.search || searchableText.includes(state.search);
      const matchesCategory = state.category === 'All' || product.category === state.category;
      const matchesPrice = product.price <= state.maxPrice;
      const matchesRating = product.rating >= state.minRating;
      const matchesStock = !state.inStock || product.inStock;
      const matchesSale = !state.sale || product.sale;

      return matchesSearch && matchesCategory && matchesPrice && matchesRating && matchesStock && matchesSale;
    })
    .sort(sortProducts);
}

function sortProducts(first, second) {
  if (state.sort === 'price-low') {
    return first.price - second.price;
  }

  if (state.sort === 'price-high') {
    return second.price - first.price;
  }

  if (state.sort === 'rating') {
    return second.rating - first.rating;
  }

  return products.indexOf(first) - products.indexOf(second);
}

function renderProducts(items) {
  productGrid.innerHTML = items
    .map((product) => {
      const stockLabel = product.inStock ? 'In stock' : 'Sold out';
      const saleLabel = product.sale ? '<span class="badge">Sale</span>' : '';

      return `
        <article class="product-card">
          <div class="product-art" style="--card-color: ${product.color};">${product.mark}</div>
          <div class="product-body">
            <div class="product-meta">
              <span class="category">${product.category}</span>
              ${saleLabel}
            </div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-footer">
              <span class="price">${formatPrice(product.price)}</span>
              <span class="rating">${product.rating.toFixed(1)}</span>
            </div>
            <span class="badge ${product.inStock ? '' : 'out'}">${stockLabel}</span>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderSummary(count) {
  const productText = count === 1 ? 'product' : 'products';
  summaryText.textContent = `Showing ${count} ${productText}`;
}

function renderActiveTags() {
  const tags = [];

  if (state.search) {
    tags.push(`Search: ${state.search}`);
  }

  if (state.category !== 'All') {
    tags.push(state.category);
  }

  if (state.maxPrice < 250) {
    tags.push(`Under ${formatPrice(state.maxPrice)}`);
  }

  if (state.minRating > 0) {
    tags.push(`${state.minRating}+ rating`);
  }

  if (state.inStock) {
    tags.push('In stock');
  }

  if (state.sale) {
    tags.push('On sale');
  }

  activeTags.innerHTML = tags.length
    ? tags.map((tag) => `<span class="tag">${tag}</span>`).join('')
    : '<span class="tag">All products</span>';
}

function formatPrice(price) {
  return `$${price}`;
}

render();
