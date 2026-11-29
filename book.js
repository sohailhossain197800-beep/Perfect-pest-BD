document.addEventListener("DOMContentLoaded", function() {
  
  // 1. Service Prices Mapping
  const servicePrices = {
    "Cockroach Cleaning": 1500,
    "Ant Cleaning": 1000,
    "Termite Cleaning": 2000,
    "Bed Bug Control": 1800,
    "General Cleaning": 1500
  };

  // 2. Session Storage
  let cart = JSON.parse(sessionStorage.getItem('pestControlCart')) || [];

  // 3. URL parameters check
  const urlParams = new URLSearchParams(window.location.search);
  const newService = urlParams.get('service');
  const urlPrice = parseInt(urlParams.get('price'));

  // 4. URL-e notun service thakle cart-e add kora
  if (newService) {
    const price = servicePrices[newService] || urlPrice || 1000;
    
    // Duplicate service avoid kora
    const exists = cart.find(item => item.name.toLowerCase() === newService.toLowerCase());
    
    if (!exists) {
      cart.push({ name: newService, price: price });
      sessionStorage.setItem('pestControlCart', JSON.stringify(cart));
    }

    // *** IMPORTANT: URL theke ?service=... parameter completely muche fela ***
    // Jar karone reload dile URL empty hoye jabe ebong Cart-o khali hoye jabe!
    const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
    window.history.replaceState({path: cleanUrl}, '', cleanUrl);
  }

  // 5. Order ID Manage kora
  let orderID = sessionStorage.getItem('pestOrderID');
  if (!orderID) {
    orderID = "#ORD-" + Math.floor(100000 + Math.random() * 900000);
    sessionStorage.setItem('pestOrderID', orderID);
  }
  const orderIdElem = document.getElementById('order-id');
  if(orderIdElem) orderIdElem.innerText = orderID;

  // 6. Service List Render and Bin Icon Event Add
  function renderCart() {
    const container = document.getElementById('service-list-container');
    if (!container) return;
    
    container.innerHTML = '';
    let totalPrice = 0;

    if (cart.length === 0) {
      container.innerHTML = `<div style="text-align: center; color: #888; padding: 15px; font-size: 14px;">Kono service select kora nei</div>`;
    } else {
      cart.forEach((item, index) => {
        totalPrice += item.price;

        const itemHTML = `
          <div class="summary-item" style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #f0f0f0; padding: 10px 0;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <div class="item-img" style="background: #f5f5f5; padding: 6px; border-radius: 6px; display: flex;">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              </div>
              <div class="item-details">
                <h4 style="margin: 0; font-size: 15px; color: #333;">${item.name}</h4>
                <span style="font-size: 12px; color: #777;">QTY: 1</span>
              </div>
            </div>
            
            <div style="display: flex; align-items: center; gap: 12px;">
              <span style="font-weight: bold; font-size: 15px; color: #111;">৳${item.price.toLocaleString()}</span>
              <!-- Bin / Trash Icon Button -->
              <button class="delete-btn" data-index="${index}" title="Remove Service" style="background: none; border: none; cursor: pointer; color: #e74c3c; padding: 4px; display: flex; align-items: center;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  <line x1="10" y1="11" x2="10" y2="17"></line>
                  <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
              </button>
            </div>
          </div>
        `;
        container.innerHTML += itemHTML;
      });
    }

    // Total Update
    const formattedTotal = `৳${totalPrice.toLocaleString()}`;
    const serviceChargeElem = document.getElementById('service-charge');
    const orderTotalElem = document.getElementById('order-total');
    if (serviceChargeElem) serviceChargeElem.innerText = formattedTotal;
    if (orderTotalElem) orderTotalElem.innerText = formattedTotal;

    // Delete Button Listener
    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const itemIndex = this.getAttribute('data-index');
        deleteService(itemIndex);
      });
    });
  }

  // 7. Delete Function
  function deleteService(index) {
    cart.splice(index, 1);
    sessionStorage.setItem('pestControlCart', JSON.stringify(cart));
    renderCart();
  }

  // First Render
  renderCart();

  // 8. Form Submit Event
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
      e.preventDefault();

      if (cart.length === 0) {
        alert("Doya kore ontoto ekti service select korun!");
        return;
      }

      const btn = document.getElementById('btnText');
      btn.innerText = "অর্ডার প্রসেস হচ্ছে...";
      btn.disabled = true;

      const serviceNamesList = cart.map(i => i.name).join(", ");
      const formattedTotal = document.getElementById('order-total').innerText;

      const templateParams = {
        order_id: orderID,
        service_name: serviceNamesList,
        service_price: formattedTotal,
        user_name: document.getElementById('name').value,
        user_phone: document.getElementById('phone').value,
        user_address: document.getElementById('address').value
      };

      emailjs.send('service_i4tvfyc', 'template_697wt55', templateParams)
        .then(function() {
          sessionStorage.removeItem('pestControlCart');
          sessionStorage.removeItem('pestOrderID');

          bookingForm.style.display = 'none';
          document.querySelector('.order-summary-card').style.display = 'none';
          document.querySelector('.add-more-container').style.display = 'none';
          document.getElementById('successMessage').style.display = 'block';
        }, function(error) {
          console.error("EmailJS Error:", error);
          alert('Error Details: ' + JSON.stringify(error));
          btn.innerText = "অর্ডার কনফার্ম করুন";
          btn.disabled = false;
        });
    });
  }

});