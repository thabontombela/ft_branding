document.addEventListener('DOMContentLoaded', () => {
  // --- STATE ---
  const state = {
    selectedProduct: 'mug-only', // 'mug-only' or 'mug-goodies'
    selectedTheme: 'pink', // 'pink' or 'blue'
    customName: 'BELLA',
    quantity: 1,
    prices: {
      'mug-only': 75,
      'mug-goodies': 130
    },
    contactPerson: 'fabian' // 'fabian' or 'tasslyn'
  };

  // --- DOM ELEMENTS ---
  
  // Customizer Controls
  const optionMugOnly = document.getElementById('opt-mug-only');
  const optionMugGoodies = document.getElementById('opt-mug-goodies');
  
  const stylePink = document.getElementById('style-pink');
  const styleBlue = document.getElementById('style-blue');
  
  const inputName = document.getElementById('custom-name-input');
  const charCount = document.getElementById('char-count');
  
  const btnDecQty = document.getElementById('qty-dec');
  const btnIncQty = document.getElementById('qty-inc');
  const labelQty = document.getElementById('qty-value');
  
  // Customizer Mug Preview Elements
  const mugPrint = document.getElementById('mug-print-preview');
  const mugPrintText = document.getElementById('mug-preview-text');
  const mugPrintSvgs = document.getElementById('mug-preview-svgs');
  
  // Checkout Pricing breakdown
  const summaryProductLabel = document.getElementById('summary-product-label');
  const summaryProductPrice = document.getElementById('summary-product-price');
  const summaryQtyLabel = document.getElementById('summary-qty-label');
  const summarySubtotal = document.getElementById('summary-subtotal');
  const summaryTotal = document.getElementById('summary-total');
  
  // Order Form Sync
  const orderProductSelect = document.getElementById('order-product');
  const orderThemeSelect = document.getElementById('order-theme');
  const orderQtyInput = document.getElementById('order-qty');
  const orderPrintTextInput = document.getElementById('order-print-text');
  
  // Order Form Contacts
  const contactCardFabian = document.getElementById('contact-fabian');
  const contactCardTasslyn = document.getElementById('contact-tasslyn');
  
  // Form submission
  const orderForm = document.getElementById('whatsapp-order-form');
  
  // Mobile Nav Toggles
  const menuOpenBtn = document.getElementById('menu-open-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

  // --- SVG Icons Helper ---
  // Returns SVG bunny and carrot shapes based on the theme
  const getThemeSVGs = (theme) => {
    const pinkSVG = `
      <!-- Rabbit SVG 1 -->
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 22v-6a2 2 0 0 0-4 0v6"></path>
        <path d="M18 22v-6a2 2 0 0 0-4 0v6"></path>
        <path d="M12 10a4 4 0 0 0-4-4c-2 0-3 1.5-3 3.5c0 3 2.5 5.5 5 6.5"></path>
        <path d="M12 10a4 4 0 0 1 4-4c2 0 3 1.5 3 3.5c0 3-2.5 5.5-5 6.5"></path>
        <path d="M12 10v6"></path>
        <circle cx="12" cy="7" r="1"></circle>
      </svg>
      <!-- Carrot SVG -->
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18.5 5.5a3.53 3.53 0 0 1 0 5L10 19l-5 0 0-5 8.5-8.5a3.53 3.53 0 0 1 5 0z"></path>
        <path d="M14 8l2 2"></path>
        <path d="M18.5 5.5c.5-.5 1.5-1.5 2-1.5s0 1.5-1 2.5"></path>
      </svg>
    `;
    const blueSVG = `
      <!-- Rabbit SVG 2 -->
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 22v-6a2 2 0 0 0-4 0v6"></path>
        <path d="M18 22v-6a2 2 0 0 0-4 0v6"></path>
        <path d="M12 10a4 4 0 0 0-4-4c-2 0-3 1.5-3 3.5c0 3 2.5 5.5 5 6.5"></path>
        <path d="M12 10a4 4 0 0 1 4-4c2 0 3 1.5 3 3.5c0 3-2.5 5.5-5 6.5"></path>
        <path d="M12 10v6"></path>
        <circle cx="12" cy="7" r="1"></circle>
      </svg>
      <!-- Easter Egg SVG -->
      <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2C7.03 2 3 7.03 3 12c0 4.97 4.03 10 9 10s9-5.03 9-10c0-4.97-4.03-10-9-10z"></path>
        <path d="M3 12h18"></path>
        <path d="M8 7.5a18.3 18.3 0 0 0 8 0"></path>
        <path d="M8 16.5a18.3 18.3 0 0 1 8 0"></path>
      </svg>
    `;
    return theme === 'pink' ? pinkSVG : blueSVG;
  };

  // --- FUNCTIONS ---

  // Toggle mobile navigation menu
  const toggleMobileNav = (open) => {
    if (open) {
      mobileNav.classList.add('active');
      document.body.style.overflow = 'hidden';
    } else {
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  // Update State & Render
  const updateUI = () => {
    // 1. Update Customizer Package Buttons
    if (state.selectedProduct === 'mug-only') {
      optionMugOnly.classList.add('active');
      optionMugGoodies.classList.remove('active');
      summaryProductLabel.textContent = 'Custom Easter Mug';
    } else {
      optionMugOnly.classList.remove('active');
      optionMugGoodies.classList.add('active');
      summaryProductLabel.textContent = 'Custom Easter Mug + Goodies';
    }

    // 2. Update Customizer Style Selection
    if (state.selectedTheme === 'pink') {
      stylePink.classList.add('active');
      styleBlue.classList.remove('active');
      mugPrint.className = 'mug-print theme-pink-bg';
    } else {
      stylePink.classList.remove('active');
      styleBlue.classList.add('active');
      mugPrint.className = 'mug-print theme-blue-bg';
    }

    // 3. Update Preview SVG Graphics
    mugPrintSvgs.innerHTML = getThemeSVGs(state.selectedTheme);

    // 4. Update Name Preview
    const displayedName = state.customName.trim() || 'YOUR NAME';
    mugPrintText.textContent = displayedName;
    
    // Auto-adjust font size based on name length to prevent overflow in preview
    if (displayedName.length > 8) {
      mugPrintText.style.fontSize = '1.2rem';
    } else if (displayedName.length > 5) {
      mugPrintText.style.fontSize = '1.5rem';
    } else {
      mugPrintText.style.fontSize = '1.8rem';
    }

    // 5. Update Qty displays
    labelQty.textContent = state.quantity;

    // 6. Calculate Pricing
    const unitPrice = state.prices[state.selectedProduct];
    const totalAmount = unitPrice * state.quantity;

    summaryProductPrice.textContent = `R${unitPrice}`;
    summaryQtyLabel.textContent = `${state.quantity}x`;
    summarySubtotal.textContent = `R${totalAmount}`;
    summaryTotal.textContent = `R${totalAmount}`;

    // 7. Synchronize with Checkout Form inputs
    orderProductSelect.value = state.selectedProduct;
    orderThemeSelect.value = state.selectedTheme;
    orderQtyInput.value = state.quantity;
    orderPrintTextInput.value = state.customName;

    // 8. Update Contact selection cards
    if (state.contactPerson === 'fabian') {
      contactCardFabian.classList.add('active');
      contactCardTasslyn.classList.remove('active');
    } else {
      contactCardFabian.classList.remove('active');
      contactCardTasslyn.classList.add('active');
    }
  };

  // --- EVENT LISTENERS ---

  // Mobile Menu Toggles
  menuOpenBtn.addEventListener('click', () => toggleMobileNav(true));
  menuCloseBtn.addEventListener('click', () => toggleMobileNav(false));
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => toggleMobileNav(false));
  });

  // Package Options Click
  optionMugOnly.addEventListener('click', () => {
    state.selectedProduct = 'mug-only';
    updateUI();
  });
  optionMugGoodies.addEventListener('click', () => {
    state.selectedProduct = 'mug-goodies';
    updateUI();
  });

  // Style options Click
  stylePink.addEventListener('click', () => {
    state.selectedTheme = 'pink';
    if (state.customName === 'KAINE') {
      state.customName = 'BELLA';
      inputName.value = 'BELLA';
    }
    updateUI();
  });
  styleBlue.addEventListener('click', () => {
    state.selectedTheme = 'blue';
    if (state.customName === 'BELLA') {
      state.customName = 'KAINE';
      inputName.value = 'KAINE';
    }
    updateUI();
  });

  // Custom Name Input
  inputName.addEventListener('input', (e) => {
    // Sanitize input to caps, alphanumeric, space
    let value = e.target.value.toUpperCase();
    value = value.replace(/[^A-Z0-9 ]/g, ''); // filter non-alphanumeric
    
    // Max length 12
    if (value.length > 12) {
      value = value.substring(0, 12);
    }
    
    e.target.value = value;
    state.customName = value;
    charCount.textContent = `${value.length}/12`;
    updateUI();
  });

  // Quantity Increments
  btnDecQty.addEventListener('click', () => {
    if (state.quantity > 1) {
      state.quantity--;
      updateUI();
    }
  });
  btnIncQty.addEventListener('click', () => {
    state.quantity++;
    updateUI();
  });

  // Sync Form dropdowns back to state
  orderProductSelect.addEventListener('change', (e) => {
    state.selectedProduct = e.target.value;
    updateUI();
  });

  orderThemeSelect.addEventListener('change', (e) => {
    state.selectedTheme = e.target.value;
    updateUI();
  });

  orderQtyInput.addEventListener('change', (e) => {
    const val = parseInt(e.target.value);
    if (!isNaN(val) && val >= 1) {
      state.quantity = val;
    } else {
      state.quantity = 1;
    }
    updateUI();
  });

  orderPrintTextInput.addEventListener('input', (e) => {
    const value = e.target.value.toUpperCase().substring(0, 12);
    e.target.value = value;
    state.customName = value;
    inputName.value = value;
    charCount.textContent = `${value.length}/12`;
    updateUI();
  });

  // Contact Selection Cards
  contactCardFabian.addEventListener('click', () => {
    state.contactPerson = 'fabian';
    updateUI();
  });

  contactCardTasslyn.addEventListener('click', () => {
    state.contactPerson = 'tasslyn';
    updateUI();
  });

  // Form Submission -> WhatsApp Link Creation
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Fetch form details
    const customerName = document.getElementById('customer-name').value.trim();
    const customerPhone = document.getElementById('customer-phone').value.trim();
    const orderNotes = document.getElementById('order-notes').value.trim();

    if (!customerName) {
      alert('Please enter your name to place the order.');
      return;
    }

    // Determine target contact phone number
    // Fabian: +27 84 377 4438 -> WhatsApp format: 27843774438
    // Tasslyn: +27 66 269 3989 -> WhatsApp format: 27662693989
    const targetPhone = state.contactPerson === 'fabian' ? '27843774438' : '27662693989';
    const contactName = state.contactPerson === 'fabian' ? 'Fabian' : 'Tasslyn';

    // Format fields for readable template
    const productTitle = state.selectedProduct === 'mug-only' 
      ? 'Custom Easter Themed Mug (R75)' 
      : 'Custom Easter Mug + Goodies Gift Pack (R130)';
    
    const themeName = state.selectedTheme === 'pink' ? 'Pastel Pink Bunnies' : 'Sky Blue Bunnies';
    const nameToPrint = state.customName.trim() || '[No Name Provided]';
    const unitPrice = state.prices[state.selectedProduct];
    const totalCost = unitPrice * state.quantity;

    // Build WhatsApp message template
    let message = `*🐣 FT BRANDING - EASTER ORDER 🐰*\n\n`;
    message += `Hello ${contactName}! I would like to place an order through your website:\n\n`;
    message += `*📦 ORDER DETAILS:*\n`;
    message += `• *Product:* ${productTitle}\n`;
    message += `• *Style/Theme:* ${themeName}\n`;
    message += `• *Personalized Name:* ${nameToPrint}\n`;
    message += `• *Quantity:* ${state.quantity}\n\n`;
    
    message += `*👤 CUSTOMER INFO:*\n`;
    message += `• *Name:* ${customerName}\n`;
    if (customerPhone) {
      message += `• *Contact Phone:* ${customerPhone}\n`;
    }
    if (orderNotes) {
      message += `• *Notes/Instructions:* ${orderNotes}\n`;
    }
    message += `\n`;
    message += `*💰 TOTAL ESTIMATED PRICE:* *R${totalCost}*\n\n`;
    message += `Please confirm my order and let me know about production times and pickup/payment. Thank you!`;

    // Encode message
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedMessage}`;

    // Open link
    window.open(whatsappUrl, '_blank');
  });

  // Initial Run
  updateUI();
});
