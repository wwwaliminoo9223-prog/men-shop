// Premium Products Database
const productsDatabase = [
  {
    id: 1,
    name: 'تیشرت پنبه ای پریمیوم',
    category: 'shirts',
    brand: 'prada',
    price: 450000,
    originalPrice: 550000,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop',
    rating: 4.5,
    reviews: 125,
    colors: ['black', 'white', 'blue'],
    sizes: ['xs', 's', 'm', 'l', 'xl', 'xxl'],
    description: 'تیشرت پریمیوم ۱۰۰% پنبه با دوخت فاخر',
    new: true,
    discount: 18
  },
  {
    id: 2,
    name: 'شلوار جین فیت اسلیم',
    category: 'pants',
    brand: 'gucci',
    price: 890000,
    originalPrice: 1100000,
    image: 'img/fitslim.jpeg',
    rating: 4.8,
    reviews: 234,
    colors: ['black', 'blue'],
    sizes: ['s', 'm', 'l', 'xl'],
    description: 'شلوار جین کلاسیک با طراحی مدرن',
    discount: 19
  },
  {
    id: 3,
    name: 'کفش چرم آکسفورد',
    category: 'shoes',
    brand: 'armani',
    price: 1290000,
    originalPrice: 1600000,
    image: 'img/kafsh.jpeg',
    rating: 5,
    reviews: 89,
    colors: ['black', 'brown'],
    sizes: ['s', 'm', 'l', 'xl'],
    description: 'کفش رسمی چرمی ایتالیایی',
    discount: 19
  },
  {
    id: 4,
    name: 'ساعت مچی استیل',
    category: 'accessories',
    brand: 'calvin-klein',
    price: 1990000,
    image: 'img/saat.jpeg',
    rating: 4.6,
    reviews: 156,
    colors: ['black', 'silver'],
    description: 'ساعت استیل ضد زنگ سوئیسی',
    new: true
  },
  {
    id: 5,
    name: 'بلیزر الیاف مخلوط',
    category: 'outerwear',
    brand: 'prada',
    price: 1690000,
    originalPrice: 2100000,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=600&fit=crop',
    rating: 4.7,
    reviews: 92,
    colors: ['black', 'gray', 'blue'],
    sizes: ['s', 'm', 'l', 'xl', 'xxl'],
    description: 'بلیزر پریمیوم برای ظاهر حرفه ای',
    discount: 20
  },
  {
    id: 6,
    name: 'کفش اسنیکر کاژوال',
    category: 'shoes',
    brand: 'gucci',
    price: 890000,
    originalPrice: 1100000,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=600&fit=crop',
    rating: 4.4,
    reviews: 198,
    colors: ['black', 'white', 'red'],
    sizes: ['s', 'm', 'l', 'xl'],
    description: 'کفش راحت برای استفاده روزانه',
    new: true,
    discount: 19
  },
  {
    id: 7,
    name: 'کمربند چرم طبیعی',
    category: 'accessories',
    brand: 'calvin-klein',
    price: 390000,
    image: 'img/kamarband.webp',
    rating: 4.9,
    reviews: 67,
    colors: ['black', 'brown'],
    description: 'کمربند چرم طبیعی با تراشه فلزی',
    new: true
  },
  {
    id: 8,
    name: 'شلوار چینو',
    category: 'pants',
    brand: 'armani',
    price: 690000,
    originalPrice: 850000,
    image: 'img/شلوار-چینو.webp',
    rating: 4.3,
    reviews: 143,
    colors: ['black', 'khaki', 'blue', 'gray'],
    sizes: ['s', 'm', 'l', 'xl', 'xxl'],
    description: 'شلوار چینو راحت و شیک',
    discount: 19
  }
];

let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
let filteredProducts = [...productsDatabase];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(productsDatabase);
  updateCartBadge();
  updateWishlistBadge();
});

// Render Products
function renderProducts(products) {
  const grid = document.getElementById('productsGrid');
  
  if (products.length === 0) {
    grid.innerHTML = '<div class="loading-spinner" style="grid-column: 1 / -1;"><p>محصولی یافت نشد</p></div>';
    return;
  }

  grid.innerHTML = products.map(product => createProductCard(product)).join('');
  
  // Add event listeners
  document.querySelectorAll('.btn-add-cart').forEach((btn, index) => {
    btn.addEventListener('click', () => addToCart(products[index]));
  });

  document.querySelectorAll('.product-wishlist-btn').forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWishlistItem(products[index]);
    });
  });
  
  // Scroll to products section
  setTimeout(() => {
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  }, 100);
}

function createProductCard(product) {
  const isInWishlist = wishlist.some(item => item.id === product.id);
  const discount = product.discount || Math.round((1 - product.price / (product.originalPrice || product.price)) * 100);
  
  return `
    <div class="product-card">
      <div class="product-image-wrapper">
        <img src="${product.image}" alt="${product.name}" class="product-image">
        ${product.discount ? `<div class="product-badge">${discount}% تخفیف</div>` : ''}
        ${product.new ? `<div class="product-badge new">جدید</div>` : ''}
        <button class="product-wishlist-btn ${isInWishlist ? 'liked' : ''}" title="افزودن به علاقه‌مندی‌ها">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      <div class="product-info">
        <div class="product-category">${getCategoryName(product.category)}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <div class="product-rating-stars">
            ${generateStars(product.rating)}
          </div>
          <span class="product-rating-count">(${product.reviews})</span>
        </div>
        <div class="product-price-section">
          <span class="product-price">${product.price.toLocaleString('fa-IR')} ریال</span>
          ${product.originalPrice ? `<span class="product-original-price">${product.originalPrice.toLocaleString('fa-IR')}</span>` : ''}
          ${product.discount ? `<span class="product-discount">${discount}%</span>` : ''}
        </div>
        <div class="product-actions">
          <button class="btn-add-cart">
            <i class="fas fa-shopping-bag"></i> افزودن به سبد
          </button>
        </div>
      </div>
    </div>
  `;
}

function generateStars(rating) {
  let stars = '';
  for (let i = 0; i < 5; i++) {
    if (i < Math.floor(rating)) {
      stars += '⭐';
    } else if (i < rating) {
      stars += '✨';
    }
  }
  return stars;
}

function getCategoryName(category) {
  const names = {
    'shirts': 'تیشرت',
    'pants': 'شلوار',
    'shoes': 'کفش',
    'accessories': 'اکسسوری',
    'outerwear': 'پالتو'
  };
  return names[category] || category;
}

// Cart Functions
function addToCart(product) {
  const existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
  showNotification(`${product.name} به سبد اضافه شد`);
  updateCartDisplay();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
  updateCartDisplay();
}

function updateQuantity(productId, quantity) {
  const item = cart.find(item => item.id === productId);
  if (item && quantity > 0) {
    item.quantity = quantity;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
  }
}

function updateCartDisplay() {
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  const discountRow = document.getElementById('discountRow');
  const discountAmount = document.getElementById('discountAmount');

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-shopping-bag"></i>
        <p>سبد خریدها خالی است</p>
      </div>
    `;
    cartTotal.textContent = '۰ ریال';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price.toLocaleString('fa-IR')} ریال</div>
        <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
          <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})" style="flex: 1; padding: 4px; border: 1px solid #e2e8f0; border-radius: 4px; cursor: pointer;">−</button>
          <span style="flex: 1; text-align: center;">${item.quantity}</span>
          <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})" style="flex: 1; padding: 4px; border: 1px solid #e2e8f0; border-radius: 4px; cursor: pointer;">+</button>
          <button onclick="removeFromCart(${item.id})" style="flex: 1; padding: 4px; border: 1px solid #e2e8f0; border-radius: 4px; cursor: pointer; color: #dc2626;">حذف</button>
        </div>
      </div>
    </div>
  `).join('');

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotal.textContent = total.toLocaleString('fa-IR') + ' ریال';

  // Show discount if total > 1,000,000
  if (total > 1000000) {
    const discount = Math.floor(total * 0.05);
    discountAmount.textContent = discount.toLocaleString('fa-IR') + ' ریال';
    discountRow.style.display = 'flex';
  } else {
    discountRow.style.display = 'none';
  }
}

// Wishlist Functions
function toggleWishlistItem(product) {
  const index = wishlist.findIndex(item => item.id === product.id);
  
  if (index > -1) {
    wishlist.splice(index, 1);
    showNotification('از علاقه‌مندی‌ها حذف شد');
  } else {
    wishlist.push(product);
    showNotification('به علاقه‌مندی‌ها اضافه شد');
  }
  
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistBadge();
  updateWishlistDisplay();
  renderProducts(filteredProducts);
}

function updateWishlistDisplay() {
  const wishlistItems = document.getElementById('wishlistItems');
  
  if (wishlist.length === 0) {
    wishlistItems.innerHTML = `
      <div class="empty-state">
        <i class="far fa-heart"></i>
        <p>هنوز محصولی اضافه نکردید</p>
      </div>
    `;
    return;
  }

  wishlistItems.innerHTML = wishlist.map(item => `
    <div class="wishlist-item">
      <img src="${item.image}" alt="${item.name}" class="wishlist-item-image">
      <div class="wishlist-item-details">
        <div class="wishlist-item-name">${item.name}</div>
        <div class="wishlist-item-price">${item.price.toLocaleString('fa-IR')} ریال</div>
        <button onclick="addToCart(${JSON.stringify(item).replace(/"/g, '&quot;')})" style="margin-top: 0.5rem; padding: 6px 12px; background: #1e40af; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 0.85rem;">افزودن به سبد</button>
      </div>
    </div>
  `).join('');
}

// Filter Functions
function applyFilters() {
  const categories = Array.from(document.querySelectorAll('.filter-section input[type="checkbox"]:checked'))
    .map(el => el.value)
    .filter(v => ['shirts', 'pants', 'shoes', 'accessories', 'outerwear'].includes(v));
  
  const priceLimit = parseInt(document.getElementById('priceRange').value);
  const colors = Array.from(document.querySelectorAll('.color-filter input[type="checkbox"]:checked')).map(el => el.value);
  const brands = Array.from(document.querySelectorAll('.filter-section input[type="checkbox"]:checked'))
    .map(el => el.value)
    .filter(v => ['prada', 'gucci', 'armani', 'calvin-klein'].includes(v));
  const sizes = Array.from(document.querySelectorAll('.size-filter input[type="checkbox"]:checked')).map(el => el.value);

  filteredProducts = productsDatabase.filter(product => {
    const categoryMatch = categories.length === 0 || categories.includes(product.category);
    const priceMatch = product.price <= priceLimit;
    const colorMatch = colors.length === 0 || colors.some(c => product.colors.includes(c));
    const brandMatch = brands.length === 0 || brands.includes(product.brand);
    const sizeMatch = sizes.length === 0 || sizes.some(s => product.sizes.includes(s));

    return categoryMatch && priceMatch && colorMatch && brandMatch && sizeMatch;
  });

  renderProducts(filteredProducts);
}

function filterByCategory(category) {
  // Clear all filters first
  document.querySelectorAll('.filter-section input[type="checkbox"]').forEach(el => el.checked = false);
  
  const checkbox = document.querySelector(`.filter-section input[value="${category}"]`);
  if (checkbox) {
    checkbox.checked = true;
  }
  
  applyFilters();
}

function filterByBrand(brand) {
  // Clear all filters first
  document.querySelectorAll('.filter-section input[type="checkbox"]').forEach(el => el.checked = false);
  
  // Find and check the brand checkbox
  document.querySelectorAll('.filter-section input[type="checkbox"]').forEach(el => {
    if (el.value === brand) {
      el.checked = true;
    }
  });
  
  applyFilters();
}

function showNewProducts() {
  const newProducts = productsDatabase.filter(p => p.new);
  renderProducts(newProducts);
}

function showAllDiscountedProducts() {
  const discountedProducts = productsDatabase.filter(p => p.discount);
  renderProducts(discountedProducts);
}

function scrollToProducts() {
  document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

function clearFilters() {
  document.querySelectorAll('.filter-section input[type="checkbox"]').forEach(el => el.checked = false);
  document.getElementById('priceRange').value = 5000000;
  updatePriceLabel();
  filteredProducts = [...productsDatabase];
  renderProducts(filteredProducts);
}

function handleSort(sortType) {
  let sorted = [...filteredProducts];
  
  switch(sortType) {
    case 'price-low':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      sorted.sort((a, b) => b.new - a.new);
      break;
  }
  
  renderProducts(sorted);
}

function updatePriceLabel() {
  const value = document.getElementById('priceRange').value;
  document.getElementById('priceLabel').textContent = parseInt(value).toLocaleString('fa-IR');
  applyFilters();
}

// UI Functions
function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('overlay');
  sidebar.classList.toggle('active');
  overlay.classList.toggle('active');
  updateCartDisplay();
}

function toggleWishlist() {
  const sidebar = document.getElementById('wishlistSidebar');
  const overlay = document.getElementById('overlay');
  sidebar.classList.toggle('active');
  overlay.classList.toggle('active');
  updateWishlistDisplay();
}

function toggleFilters() {
  const sidebar = document.getElementById('filtersSidebar');
  const overlay = document.getElementById('overlay');
  sidebar.classList.toggle('active');
  overlay.classList.toggle('active');
}

function toggleMobileMenu() {
  const menu = document.querySelector('.navbar-menu');
  menu.classList.toggle('active');
}

function closeAllSidebars() {
  document.getElementById('cartSidebar').classList.remove('active');
  document.getElementById('wishlistSidebar').classList.remove('active');
  document.getElementById('filtersSidebar').classList.remove('active');
  document.getElementById('overlay').classList.remove('active');
}

function goToCheckout() {
  if (cart.length === 0) {
    alert('سبد خریدها خالی است');
    return;
  }
  window.location.href = '/checkout-premium.html';
}

function updateCartBadge() {
  document.getElementById('cartBadge').textContent = cart.length;
}

function updateWishlistBadge() {
  document.getElementById('wishlistBadge').textContent = wishlist.length;
}

function showNotification(message) {
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    bottom: 20px;
    left: 20px;
    background: linear-gradient(135deg, #1e40af 0%, #0f766e 100%);
    color: white;
    padding: 16px 24px;
    border-radius: 8px;
    z-index: 9999;
    font-weight: 500;
    animation: slideInUp 0.3s ease;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOutDown 0.3s ease forwards';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add animation styles
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes slideInUp {
    from {
      transform: translateY(100px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutDown {
    from {
      transform: translateY(0);
      opacity: 1;
    }
    to {
      transform: translateY(100px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(styleSheet);
