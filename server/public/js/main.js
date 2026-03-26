// ===== LUXEGEMS MAIN JS =====

// Toast notifications
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '&#10003;' : '&#10007;'}</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Cart management with localStorage
const Cart = {
  getItems() {
    return JSON.parse(localStorage.getItem('luxegems_cart') || '[]');
  },

  saveItems(items) {
    localStorage.setItem('luxegems_cart', JSON.stringify(items));
    this.updateBadge();
  },

  addItem(product) {
    const items = this.getItems();
    const existing = items.find(item => item._id === product._id);
    if (existing) {
      existing.quantity = (existing.quantity || 1) + 1;
    } else {
      items.push({ ...product, quantity: 1 });
    }
    this.saveItems(items);
    showToast(`${product.name} added to cart`);
  },

  removeItem(productId) {
    let items = this.getItems();
    items = items.filter(item => item._id !== productId);
    this.saveItems(items);
  },

  updateQuantity(productId, quantity) {
    const items = this.getItems();
    const item = items.find(i => i._id === productId);
    if (item) {
      item.quantity = Math.max(1, quantity);
    }
    this.saveItems(items);
  },

  getTotal() {
    return this.getItems().reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  },

  getCount() {
    return this.getItems().reduce((count, item) => count + (item.quantity || 1), 0);
  },

  clear() {
    localStorage.removeItem('luxegems_cart');
    this.updateBadge();
  },

  updateBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const count = this.getCount();
    badges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    });
  }
};

// Initialize cart badge on load
document.addEventListener('DOMContentLoaded', () => {
  Cart.updateBadge();
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
});

// Mobile menu toggle
function toggleMobileMenu() {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks) {
    navLinks.classList.toggle('active');
  }
}

// Add to cart from product cards
function addToCart(id, name, price, image) {
  Cart.addItem({ _id: id, name, price, image });
}

// Search handler
function handleSearch(event) {
  event.preventDefault();
  const form = event.target;
  const input = form.querySelector('input');
  const query = input.value.trim();
  if (query) {
    window.location.href = `/search?q=${encodeURIComponent(query)}`;
  }
}

// Image preview for add product
function previewImage(input) {
  const preview = document.querySelector('.image-preview');
  const img = preview ? preview.querySelector('img') : null;
  if (!preview || !img) return;
  
  const url = input.value.trim();
  if (url) {
    img.src = url;
    preview.classList.add('show');
    img.onerror = () => {
      preview.classList.remove('show');
    };
  } else {
    preview.classList.remove('show');
  }
}
