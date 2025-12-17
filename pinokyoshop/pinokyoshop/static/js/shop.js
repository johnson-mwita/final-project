document.addEventListener('DOMContentLoaded', function(){
  const input = document.getElementById('shop-search') || document.querySelector('.search-input');
  if(!input) return;
  input.addEventListener('input', function(){
    const q = this.value.trim().toLowerCase();
    document.querySelectorAll('.book-card').forEach(card => {
      const name = (card.dataset.name || card.querySelector('.book-title')?.textContent || '').toLowerCase();
      const desc = (card.dataset.desc || card.querySelector('.card-text')?.textContent || '').toLowerCase();
      const match = q === '' || name.includes(q) || desc.includes(q);
      card.style.display = match ? '' : 'none';
    });
  });
});

// Cart functionality (localStorage)
document.addEventListener('DOMContentLoaded', function(){
  const CART_KEY = 'pinokyo_cart_v1';

  function readCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch(e){ return []; }
  }
  function writeCart(c){ localStorage.setItem(CART_KEY, JSON.stringify(c)); }

  function updateBadge(){
    const badge = document.getElementById('cart-count');
    const items = readCart();
    const total = items.reduce((s,i)=>s + (i.qty||1),0);
    if(badge) badge.textContent = total;
  }

  function addToCart(item){
    const cart = readCart();
    const idx = cart.findIndex(i=>i.id==item.id);
    if(idx>-1) { cart[idx].qty = (cart[idx].qty||1) + 1; }
    else { item.qty = 1; cart.push(item); }
    writeCart(cart); updateBadge();
  }

  function removeFromCart(id){
    let cart = readCart(); cart = cart.filter(i=>i.id!=id); writeCart(cart); updateBadge(); renderCartModal();
  }

  // Attach add-to-cart buttons
  document.querySelectorAll('.add-to-cart').forEach(btn=>{
    btn.addEventListener('click', function(e){
      e.preventDefault();
      const card = this.closest('.book-card') || document;
      const item = {
        id: this.dataset.id || card.dataset.id,
        name: this.dataset.name || card.dataset.name || card.querySelector('.book-title')?.textContent,
        price: parseFloat(this.dataset.price || card.dataset.price || 0),
        image: this.dataset.image || card.dataset.image || ''
      };
      addToCart(item);
      this.classList.add('btn-success');
      setTimeout(()=>this.classList.remove('btn-success'),700);
    });
  });

  // Cart modal render
  function renderCartModal(){
    const container = document.getElementById('cart-modal-body');
    if(!container) return;
    const cart = readCart();
    if(cart.length===0){ container.innerHTML = '<p class="text-muted">Your cart is empty.</p>'; return; }
    let html = '<div class="list-group">';
    cart.forEach(it=>{
      html += `<div class="list-group-item d-flex justify-content-between align-items-center">
        <div>
          <div class="fw-semibold">${escapeHtml(it.name)}</div>
          <small class="text-muted">Ksh. ${Number(it.price).toFixed(2)} x ${it.qty}</small>
        </div>
        <div>
          <button class="btn btn-sm btn-outline-danger remove-from-cart" data-id="${escapeHtml(it.id)}">Remove</button>
        </div>
      </div>`;
    });
    html += '</div>';
    container.innerHTML = html;
    container.querySelectorAll('.remove-from-cart').forEach(b=>b.addEventListener('click', ()=>removeFromCart(b.dataset.id)));
  }

  // Escape helper
  function escapeHtml(s){ return String(s).replace(/[&<>"']/g, function(ch){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[ch]; }); }

  // Open modal hook
  const cartToggle = document.getElementById('cartToggle');
  if(cartToggle){ cartToggle.addEventListener('click', function(){ renderCartModal(); updateBadge(); }); }

  // initialize badge
  updateBadge();
});
