// --- 0. State & Data (i18n & Currencies) ---
let currentLanguage = 'es';
let currentCurrency = 'COP';

const exchangeRates = {
    'COP': 1,
    'USD': 0.00025, // Updated sample rates
    'EUR': 0.00023,
    'GBP': 0.00019,
    'MXN': 0.0043
};

const currencySymbols = {
    'COP': '$',
    'USD': '$',
    'EUR': '€',
    'GBP': '£',
    'MXN': '$'
};

const translations = {
    'es': {
        'nav-home': 'Inicio',
        'nav-products': 'Productos',
        'nav-payments': 'Pagos',
        'nav-science': 'Ciencia',
        'hero-title-1': 'Hongos',
        'hero-title-2': 'Medicinales',
        'hero-subtitle': 'Descubre el poder sanador de las setas y disfruta de sus propiedades.',
        'hero-btn': 'Explorar Catálogo',
        'shop-title-1': 'Nuestros',
        'shop-title-2': 'Productos',
        'shop-subtitle': 'Formulaciones precisas para biohackers.',
        'best-seller': 'Best Seller',
        'microdose': 'Microdosis',
        'synergy': 'Sinergia',
        'health': 'Salud',
        'relax': 'Relax',
        'digestion': 'Digestión',
        'special': 'Especial',
        'super-mix': 'Súper Mix',
        'pure': 'Puro',
        'view-btn': 'Vista Rápida',
        'add-to-cart': 'Agregar al Carrito',
        'cart-empty': 'Tu carrito está vacío. ¡Añade algunos hongos!',
        'order-summary': 'Resumen del Pedido',
        'order-total': 'Total',
        'order-confirm': 'Confirmar Pedido',
        'cust-name': 'Nombre Completo',
        'cust-id': 'Cédula / ID',
        'cust-phone': 'Celular',
        'cust-address': 'Dirección de Envío',
        'cust-city': 'Ciudad',
        'btn-whatsapp': 'Pedir por WhatsApp 🍄',
        'redirecting': 'Redirigiendo a WhatsApp...',
        'order-sent': '¡Pedido Enviado! 🍄',
        'cart-is-empty': 'El carrito está vacío.',
        'caps-60': '60 Cápsulas',
        'tech-1-h': 'Doble Extracción',
        'tech-1-p': 'Ultrasonido asistido para máxima biodisponibilidad.',
        'tech-2-h': '100% Orgánico',
        'tech-2-p': 'Certificado GMO Free y sin rellenos.',
        'tech-3-h': 'Dosis Precisa',
        'tech-3-p': 'Cápsulas estandarizadas para consumo diario.',
        'prod-lions-benefits': '🧠 Mejora memoria • 🔋 Enfoque sostenido • 🧬 Salud neuronal',
        'prod-micro-benefits': '🌈 Creatividad • 🧘 Calma mental • ✨ Bienestar emocional',
        'prod-blend-benefits': '🚀 Máxima neurogénesis • 🧬 Sinergia total • 🧠 Expansión cognitiva',
        'prod-shiitake-benefits': '🛡️ Inmunidad • ❤️ Salud cardíaca • ✨ Piel radiante',
        'prod-reishi-benefits': '🧘 Menos estrés • 😴 Sueño profundo • 🌿 Adaptógeno natural',
        'prod-turkey-benefits': '🦠 Salud intestinal • 🛡️ Defensas • 🧬 Prebiótico natural',
        'prod-chocolate-benefits': '🍫 Cacao premium • 🍄 Sabor exquisito • ✨ Dosis precisa',
        'prod-mix7-benefits': '🌈 Espectro completo •  Spoon 100g • 🌱 Pureza garantizada',
        'prod-psilopowder-benefits': '🍄 Cubensis puro • ✨ Ultra fino • 🥄 Versatilidad total',
        'prod-kit-benefits': '🌱 Todo incluido • 💧 Spray Vital • ✨ Éxito garantizado',
        'prod-manual-benefits': '📚 +70 Páginas • 🔬 Guía paso a paso • 🇪🇸 Idioma Español',
        'prod-curso-benefits': '💻 +15h Video 4K • 🎓 Certificación • 🍄 Grupo VIP',
        'payments-title-1': 'Métodos de',
        'payments-title-2': 'Pago',
        'payments-subtitle': 'Pagos nacionales e internacionales con total seguridad.',
        'payments-note': 'Envía el comprobante de transferencia por WhatsApp tras realizar el pago.',
        'pay-col-title': '🇨🇴 NACIONAL (COLOMBIA)',
        'pay-method-nequi': 'Bre-B',
        'pay-nequi-desc': 'Pagos inmediatos interbancarios.',
        'pay-method-bancolombia': 'Bancolombia',
        'pay-bancolombia-desc': 'Cuenta de Ahorros.',
        'pay-method-daviplata': 'Daviplata',
        'pay-daviplata-desc': 'Transferencia rápida.',
        'pay-method-pse': 'PSE',
        'pay-pse-desc': 'Cualquier Banco.',
        'pay-int-title': '🌎 INTERNACIONAL',
        'pay-int-paypal': 'PayPal',
        'pay-int-paypal-desc': 'Aceptamos pagos vía PayPal desde cualquier país.',
        'copy-addr': 'Copiar',
        'copied': '¡Copiado!'
    },
    'en': {
        'nav-home': 'Home',
        'nav-products': 'Products',
        'nav-payments': 'Payments',
        'nav-science': 'Science',
        'hero-title-1': 'Medicinal',
        'hero-title-2': 'Mushrooms',
        'hero-subtitle': 'Discover the healing power of mushrooms and enjoy their properties.',
        'hero-btn': 'Explore Catalog',
        'shop-title-1': 'Our',
        'shop-title-2': 'Products',
        'shop-subtitle': 'Precise formulations for biohackers.',
        'best-seller': 'Best Seller',
        'microdose': 'Microdose',
        'synergy': 'Synergy',
        'health': 'Health',
        'relax': 'Relax',
        'digestion': 'Digestion',
        'special': 'Special',
        'super-mix': 'Super Mix',
        'pure': 'Pure',
        'view-btn': 'Quick View',
        'add-to-cart': 'Add to Cart',
        'cart-empty': 'Your cart is empty. Add some mushrooms!',
        'order-summary': 'Order Summary',
        'order-total': 'Total',
        'order-confirm': 'Confirm Order',
        'cust-name': 'Full Name',
        'cust-id': 'ID / Passport',
        'cust-phone': 'Phone Number',
        'cust-address': 'Shipping Address',
        'cust-city': 'City',
        'btn-whatsapp': 'Order via WhatsApp 🍄',
        'redirecting': 'Redirecting to WhatsApp...',
        'order-sent': 'Order Sent! 🍄',
        'cart-is-empty': 'Cart is empty.',
        'caps-60': '60 Capsules',
        'tech-1-h': 'Double Extraction',
        'tech-1-p': 'Ultrasound-assisted for maximum bioavailability.',
        'tech-2-h': '100% Organic',
        'tech-2-p': 'GMO Free certified and no fillers.',
        'tech-3-h': 'Precise Dosage',
        'tech-3-p': 'Standardized capsules for daily consumption.',
        'prod-lions-benefits': '🧠 Memory Boost • 🔋 Sustained Focus • 🧬 Brain Health',
        'prod-micro-benefits': '🌈 Creativity • 🧘 Mental Calm • ✨ Emotional Balance',
        'prod-blend-benefits': '🚀 Max Neurogenesis • 🧬 Total Synergy • 🧠 Insight',
        'prod-shiitake-benefits': '🛡️ Immunity • ❤️ Heart Health • ✨ Radiant Skin',
        'prod-reishi-benefits': '🧘 Less Stress • 😴 Deep Sleep • 🌿 Natural Adaptogen',
        'prod-turkey-benefits': '🦠 Gut Health • 🛡️ Defenses • 🧬 Natural Prebiotic',
        'prod-chocolate-benefits': '🍫 Premium Cacao • 🍄 Exquisite Taste • ✨ Precise Dose',
        'prod-mix7-benefits': '🌈 Full Spectrum • 100g Spoon • 🌱 Guaranteed Purity',
        'prod-psilopowder-benefits': '🍄 Pure Cubensis • ✨ Ultra Fine • 🥄 Total Versatility',
        'prod-kit-benefits': '🌱 All-in-One • 💧 Vital Spray • ✨ Guaranteed Success',
        'prod-manual-benefits': '📚 70+ Pages • 🔬 Step-by-Step • 🇺🇸 English Language',
        'prod-curso-benefits': '💻 15h+ 4K Video • 🎓 Certification • 🍄 VIP Group',
        'payments-title-1': 'Payment',
        'payments-title-2': 'Methods',
        'payments-subtitle': 'National and international payments with total security.',
        'payments-note': 'Send proof of transfer via WhatsApp after making the payment.',
        'pay-col-title': '🇨🇴 NATIONAL (COLOMBIA)',
        'pay-method-nequi': 'Bre-B',
        'pay-nequi-desc': 'Instant interbank payments.',
        'pay-method-bancolombia': 'Bancolombia',
        'pay-bancolombia-desc': 'Savings Account.',
        'pay-method-daviplata': 'Daviplata',
        'pay-daviplata-desc': 'Fast transfer.',
        'pay-method-pse': 'PSE',
        'pay-pse-desc': 'Any Bank.',
        'pay-int-title': '🌎 INTERNATIONAL',
        'pay-int-paypal': 'PayPal',
        'pay-int-paypal-desc': 'We accept PayPal payments from any country.',
        'copy-addr': 'Copy',
        'copied': 'Copied!'
    }
};

window.changeLanguage = (lang) => {
    currentLanguage = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });

    // Update placeholders
    document.querySelector('#cust-name').placeholder = translations[lang]['cust-name'];
    document.querySelector('#cust-id').placeholder = translations[lang]['cust-id'];
    document.querySelector('#cust-phone').placeholder = translations[lang]['cust-phone'];
    document.querySelector('#cust-address').placeholder = translations[lang]['cust-address'];
    document.querySelector('#cust-city').placeholder = translations[lang]['cust-city'];

    // Update dynamic sections like products if modal is open
    if (!productModal.classList.contains('hidden')) {
        const activeId = modalBody.dataset.activeProductId;
        if (activeId) openProductModal(activeId);
    }
};

window.changeCurrency = (curr) => {
    currentCurrency = curr;
    updateAllPrices();
    updateCartUI();
    updateCheckoutFields();
};

function updateCheckoutFields() {
    const idGroup = document.querySelector('#form-group-id');
    const idInput = document.querySelector('#cust-id');
    if (idGroup && idInput) {
        if (currentCurrency === 'COP') {
            idGroup.style.display = 'block';
            idInput.required = true;
        } else {
            idGroup.style.display = 'none';
            idInput.required = false;
        }
    }
}

function formatPrice(amountCOP) {
    const converted = amountCOP * exchangeRates[currentCurrency];
    const symbol = currencySymbols[currentCurrency];
    return `${symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: currentCurrency === 'COP' ? 0 : 2, maximumFractionDigits: currentCurrency === 'COP' ? 0 : 2 })}`;
}

function updateAllPrices() {
    document.querySelectorAll('[data-base-price]').forEach(el => {
        const basePrice = parseFloat(el.getAttribute('data-base-price'));
        el.innerText = formatPrice(basePrice);
    });
}

// --- 1. Custom Cursor Logic ---
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Only active if device has mouse
if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Dot follows instantly
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Outline follows with slight delay
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });
}

// --- 2. Enhanced Parallax Effect (Hero & Footer) ---
const parallaxContainers = [
    {
        container: document.querySelector('.parallax-container'),
        layers: document.querySelectorAll('.parallax-container .parallax-layer')
    },
    {
        container: document.querySelector('.science-section'),
        layers: document.querySelectorAll('.science-section .parallax-layer')
    }
];

// Mouse Parallax
window.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    parallaxContainers.forEach(({ container, layers }) => {
        if (!container) return;
        const rect = container.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const x = (window.innerWidth / 2 - mouseX) / 50;
            const y = (window.innerHeight / 2 - mouseY) / 50;

            layers.forEach((layer, index) => {
                const speed = (index + 1) * 1.5;
                const xOffset = x * speed;
                const yOffset = y * speed;
                layer.dataset.mouseX = xOffset;
                layer.dataset.mouseY = yOffset;
                updateLayerTransform(layer);
            });
        }
    });
});

// Scroll Parallax
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;

    parallaxContainers.forEach(({ container, layers }) => {
        if (!container) return;
        const rect = container.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const speed = 0.3;
            const yOffset = (window.innerHeight - rect.top) * speed;

            layers.forEach((layer) => {
                layer.dataset.scrollY = yOffset;
                updateLayerTransform(layer);
            });
        }
    });
});

function updateLayerTransform(layer) {
    const mx = parseFloat(layer.dataset.mouseX || 0);
    const my = parseFloat(layer.dataset.mouseY || 0);
    const sy = parseFloat(layer.dataset.scrollY || 0);

    if (layer.classList.contains('layer-bg') || layer.classList.contains('layer-footer-bg')) {
        layer.style.transform = `translateX(${mx}px) translateY(${my + sy * 0.5}px) scale(1.1)`;
    } else {
        layer.style.transform = `translateX(${mx}px) translateY(${my + sy}px)`;
    }
}

// --- 3. Scroll Reveal for Products ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card').forEach(card => {
    observer.observe(card);
});

// --- 4. Cart & Checkout System ---
let cart = [];
const cartCountEl = document.querySelector('.cart-count');
const cartTotalEl = document.querySelector('#cart-total');
const cartItemsList = document.querySelector('#cart-items-list');
const checkoutModal = document.querySelector('#checkout-modal');

window.addToCart = (nameKey, basePrice) => {
    cart.push({ nameKey, basePrice });
    updateCartUI();

    // Visual feedback
    const btn = event.target;
    const originalText = btn.innerHTML;
    btn.innerHTML = "✓";
    btn.style.background = "#fff";
    btn.style.color = "#000";
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = "";
        btn.style.color = "";
    }, 1000);
}

function updateCartUI() {
    cartCountEl.textContent = cart.length;
    const total = cart.reduce((sum, item) => sum + item.basePrice, 0);
    if (cartTotalEl) cartTotalEl.textContent = formatPrice(total);

    if (cartItemsList) {
        cartItemsList.innerHTML = cart.map(item => `
                <li style="display:flex; justify-content:space-between; margin-bottom:10px; border-bottom:1px solid #333; padding-bottom:5px;">
                    <span>${translations[currentLanguage][item.nameKey] || item.nameKey}</span>
                    <span>${formatPrice(item.basePrice)}</span>
                </li>
            `).join('');
    }
}

window.toggleCart = () => {
    if (cart.length === 0) {
        alert(translations[currentLanguage]['cart-empty']);
        return;
    }
    checkoutModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    updateCheckoutFields();
}

window.closeCheckout = () => {
    checkoutModal.classList.add('hidden');
    document.body.style.overflow = '';
}

window.processPayment = (e) => {
    e.preventDefault();
    const btn = document.querySelector('.btn-pay');
    const name = document.querySelector('#cust-name').value;
    const id = document.querySelector('#cust-id').value;
    const phone = document.querySelector('#cust-phone').value;
    const address = document.querySelector('#cust-address').value;
    const city = document.querySelector('#cust-city').value;

    if (cart.length === 0) {
        alert(translations[currentLanguage]['cart-is-empty']);
        return;
    }

    let message = `Pedido desde VITAL HONGOS (${currentLanguage.toUpperCase()} / ${currentCurrency}):\n\n`;
    message += `*PRODUCTOS:*\n`;

    const groupedCart = cart.reduce((acc, item) => {
        acc[item.nameKey] = (acc[item.nameKey] || 0) + 1;
        return acc;
    }, {});

    for (const [nameKey, qty] of Object.entries(groupedCart)) {
        const itemBasePrice = cart.find(i => i.nameKey === nameKey).basePrice;
        const translatedName = translations[currentLanguage][nameKey] || nameKey;
        message += `- ${translatedName} x${qty} (${formatPrice(itemBasePrice * qty)})\n`;
    }

    const total = cart.reduce((sum, item) => sum + item.basePrice, 0);
    message += `\n*TOTAL:* ${formatPrice(total)}\n\n`;
    message += `*DATOS DE ENVÍO:*\n`;
    message += `Nombre: ${name}\n`;
    if (currentCurrency === 'COP') {
        message += `ID: ${id}\n`;
    }
    message += `Celular: ${phone}\n`;
    message += `Ciudad: ${city}\n`;
    message += `Dirección: ${address}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/573195915248?text=${encodedMessage}`;

    btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${translations[currentLanguage]['redirecting']}`;
    btn.disabled = true;

    setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        btn.style.background = "#00ff9d";
        btn.innerHTML = translations[currentLanguage]['order-sent'];

        setTimeout(() => {
            cart = [];
            updateCartUI();
            closeCheckout();
            btn.disabled = false;
            btn.innerHTML = translations[currentLanguage]['btn-whatsapp'];
            btn.style.background = "";
        }, 2000);
    }, 1500);
}

// --- 5. Product Modal Logic ---
const productModal = document.querySelector('#product-modal');
const modalBody = document.querySelector('#modal-body');

const productsData = {
    'lions': {
        nameKey: 'prod-lions-title',
        descKey: 'prod-lions-desc',
        tags: ['🧠 Brain Health', '>30% Beta-glucans', '60 Caps'],
        price: 150000,
        image: 'assets/productlionsmanenew.jpg'
    },
    'micro': {
        nameKey: 'prod-micro-title',
        descKey: 'prod-micro-desc',
        tags: ['🍄 GMO Free', 'Neuroplasticity', '60 Caps'],
        price: 150000,
        image: 'assets/productpsilocybinnew.jpg'
    },
    'blend': {
        nameKey: 'prod-blend-title',
        descKey: 'prod-blend-desc',
        tags: ['🚀 Neurogenesis', '🧬 Full Spectrum', '60 Caps'],
        price: 150000,
        image: 'assets/productblendnew.jpg'
    },
    'shiitake': {
        nameKey: 'prod-shiitake-title',
        descKey: 'prod-shiitake-desc',
        tags: ['🛡️ Immunity', '❤️ Healthy Heart', '60 Caps'],
        price: 130000,
        image: 'assets/productshiitakenew.png'
    },
    'reishi': {
        nameKey: 'prod-reishi-title',
        descKey: 'prod-reishi-desc',
        tags: ['🧘 Calm & Sleep', '🌿 Adaptogen', '60 Caps'],
        price: 130000,
        image: 'assets/productreishinew.png'
    },
    'turkey': {
        nameKey: 'prod-turkey-title',
        descKey: 'prod-turkey-desc',
        tags: ['🦠 Gut Health', '🛡️ Defense', '60 Caps'],
        price: 130000,
        image: 'assets/productturkeytailnew.png'
    },
    'chocolate': {
        nameKey: 'prod-chocolate-title',
        descKey: 'prod-chocolate-desc',
        tags: ['🍫 Premium Cacao', '🍄 Psilocybe', '10g'],
        price: 150000,
        image: 'assets/productchocolatenew.png'
    },
    'mix7': {
        nameKey: 'prod-mix7-title',
        descKey: 'prod-mix7-desc',
        tags: ['🌈 Full Spectrum', '🥄 100g', '🌱 Pure Powder'],
        price: 150000,
        image: 'assets/productmix7new.png'
    },
    'psilopowder': {
        nameKey: 'prod-psilopowder-title',
        descKey: 'prod-psilopowder-desc',
        tags: ['🍄 Cubensis', '🥄 15g', '✨ Ultra Fine'],
        price: 200000,
        image: 'assets/productpsilopowdernew.png'
    },
    'kitfacil': {
        nameKey: 'prod-kit-title',
        descKey: 'prod-kit-desc',
        tags: ['🌱 All-in-One', '💧 Spray Incluido', '✨ Fácil'],
        price: 200000,
        image: 'assets/product_kit_cultivo_facil.png'
    },
    'manual': {
        nameKey: 'prod-manual-title',
        descKey: 'prod-manual-desc',
        tags: ['📚 PDF', '🔬 Cultivo', '🇪🇸 Español'],
        price: 50000,
        image: 'assets/libro.avif'
    },
    'curso': {
        nameKey: 'prod-curso-title',
        descKey: 'prod-curso-desc',
        tags: ['💻 Online', '🍄 Masterclass', '🎓 Certificado'],
        price: 200000,
        image: 'assets/cursocultivo.jpg'
    }
};

// Add translation keys for product names and descriptions
// Add translation keys for product names and descriptions
Object.keys(translations).forEach(lang => {
    translations[lang]['prod-lions-title'] = lang === 'es' ? 'Cápsulas de Melena de León' : "Lion's Mane Capsules";
    translations[lang]['prod-lions-desc'] = lang === 'es' ? 'Potencia tu enfoque y claridad mental con doble extracción orgánica.' : 'Power your focus and mental clarity with organic double extraction.';

    translations[lang]['prod-micro-title'] = lang === 'es' ? 'Cápsulas Microdosis de Psilocibina' : 'Psilocybin Microdose Capsules';
    translations[lang]['prod-micro-desc'] = lang === 'es' ? 'Desbloquea tu creatividad y encuentra calma emocional.' : 'Unlock your creativity and find emotional calm.';

    translations[lang]['prod-blend-title'] = lang === 'es' ? 'Cápsulas de Melena de León y Psilocibina' : "Lion's Mane & Psilocybin Capsules";
    translations[lang]['prod-blend-desc'] = lang === 'es' ? 'La sinergia definitiva para la expansión cognitiva y neurogénesis.' : 'The ultimate synergy for cognitive expansion and neurogenesis.';

    translations[lang]['prod-shiitake-title'] = lang === 'es' ? 'Cápsulas de Shiitake' : 'Shiitake Capsules';
    translations[lang]['prod-shiitake-desc'] = lang === 'es' ? 'Refuerza tu sistema inmunológico y mejora la salud de tu piel.' : 'Strengthen your immune system and improve skin health.';

    translations[lang]['prod-reishi-title'] = lang === 'es' ? 'Cápsulas de Reishi' : 'Reishi Capsules';
    translations[lang]['prod-reishi-desc'] = lang === 'es' ? 'Reduce el estrés y logra un sueño reparador profundo.' : 'Reduce stress and achieve deep restorative sleep.';

    translations[lang]['prod-turkey-title'] = lang === 'es' ? 'Cápsulas de Cola de Pavo' : 'Turkey Tail Capsules';
    translations[lang]['prod-turkey-desc'] = lang === 'es' ? 'Optimiza tu salud intestinal y fortalece tus defensas naturales.' : 'Optimize your gut health and strengthen your natural defenses.';

    translations[lang]['prod-chocolate-title'] = lang === 'es' ? 'Chocolatina de Psilocibina' : 'Psilocybin Chocolate Bar';
    translations[lang]['prod-chocolate-desc'] = lang === 'es' ? 'Experiencia artesanal premium con dosis precisa para tu bienestar.' : 'Premium handcrafted experience with precise dosage for your wellbeing.';

    translations[lang]['prod-mix7-title'] = lang === 'es' ? 'Mix 7 Hongos Molidos' : '7 Mushroom Mix Powder';
    translations[lang]['prod-mix7-desc'] = lang === 'es' ? 'Nutrición integral con el poder de 7 hongos medicinales puros.' : 'Comprehensive nutrition with the power of 7 pure medicinal mushrooms.';

    translations[lang]['prod-psilopowder-title'] = lang === 'es' ? 'Hongos Molidos Psilocibina' : 'Ground Psilocybin Mushrooms';
    translations[lang]['prod-psilopowder-desc'] = lang === 'es' ? 'Hongos Psilocybe Cubensis de alta pureza para uso versátil.' : 'High purity Psilocybe Cubensis mushrooms for versatile use.';

    translations[lang]['prod-kit-title'] = lang === 'es' ? 'Kit de Cultivo Fácil' : 'Easy Grow Kit';
    translations[lang]['prod-kit-desc'] = lang === 'es'
        ? 'Inicia tu propio cultivo micológico con éxito garantizado. Este kit "All-in-One" incluye sustrato esterilizado de alta calidad (CVG), grano inoculado con micelio vigoroso, una cámara de fructificación microperforada, atomizador de riego Vital y una guía digital paso a paso. Diseñado para principiantes que buscan una experiencia sin complicaciones y resultados profesionales en casa.'
        : 'Start your own mycological cultivation with guaranteed success. This "All-in-One" kit includes high-quality sterilized substrate (CVG), grain inoculated with vigorous mycelium, a micro-perforated fruiting chamber, Vital sprayer, and a step-by-step digital guide. Designed for beginners looking for a hassle-free experience and professional results at home.';

    translations[lang]['prod-manual-title'] = lang === 'es' ? 'Manual de Cultivo de Hongos Medicinales PDF' : 'Medicinal Mushroom Cultivation Manual PDF';
    translations[lang]['prod-manual-desc'] = lang === 'es'
        ? 'Domina el cultivo micotécnico con este manual premium de +70 páginas. Esta guía definitiva para principiantes y entusiastas de la micología orgánica desglosa cada fase del proceso: desde la anatomía fúngica avanzada hasta la asepsia profesional. Incluye protocolos detallados para la creación de un laboratorio casero (Still Air Box y Flujo Laminar), técnicas de pasteurización y esterilización de sustratos específicos (granos, paja y CVG), métodos de inoculación de alta eficiencia, y una guía maestra para el control ambiental en cámaras de fructificación (Moni-Tub y Martha Tent). También encontrarás una sección crítica de solución de problemas para identificar contaminaciones como Trichoderma. ¡Es el recurso indispensable para garantizar una soberanía micológica con resultados de grado profesional!'
        : 'Master myco-technical cultivation with this premium 70+ page manual. This definitive guide for beginners and organic mycology enthusiasts breaks down every phase of the process: from advanced fungal anatomy to professional asepsis. Includes detailed protocols for creating a home laboratory (Still Air Box and Laminar Flow), pasteurization and sterilization techniques for specific substrates (grains, straw, and CVG), high-efficiency inoculation methods, and a master guide for environmental control in fruiting chambers (Moni-Tub and Martha Tent). You will also find a critical troubleshooting section to identify contaminations like Trichoderma. It is the essential resource to guarantee mycological sovereignty with professional-grade results!';

    translations[lang]['prod-curso-title'] = lang === 'es' ? 'Acceso Curso de Cultivo de Hongos Online' : 'Online Mushroom Cultivation Course Access';
    translations[lang]['prod-curso-desc'] = lang === 'es'
        ? 'Eleva tu producción al siguiente nivel con nuestra Masterclass de Cultivo Industrial y Casero. Este programa inmersivo de +15 horas en video 4K te sumerge en el fascinante mundo de la biotecnología fúngica. Módulos incluidos: Genética Avanzada (clonación en placas de Petri con Agar), Aislamiento de micelio vigoroso, producción masiva de Cultura Líquida (LC) y Master Grain Spawn. Aprenderás ingeniería de cuartos de cultivo automatizados con control de CO2, humedad ultrasónica y ciclos de iluminación. Incluye mentoría personalizada en nuestro grupo VIP de Telegram, acceso a biblioteca de recursos técnicos, actualizaciones trimestrales de contenido y certificación oficial. ¡Deja de ser un aficionado y conviértete en un micólogo experto capaz de suministrar hongos de la más alta calidad!'
        : 'Take your production to the next level with our Home and Industrial Cultivation Masterclass. This immersive 15+ hour program in 4K video dives into the fascinating world of fungal biotechnology. Included modules: Advanced Genetics (Petri dish cloning with Agar), Vigorous Mycelium Isolation, mass production of Liquid Culture (LC), and Master Grain Spawn. You will learn how to engineer automated grow rooms with CO2 control, ultrasonic humidity, and lighting cycles. Includes personalized mentorship in our VIP Telegram group, access to a library of technical resources, quarterly content updates, and official certification. Stop being a hobbyist and become an expert mycologist capable of supplying the highest quality mushrooms!';
});

window.openProductModal = (id) => {
    const product = productsData[id];
    if (!product) return;

    modalBody.dataset.activeProductId = id;
    modalBody.innerHTML = `
            <div class="modal-product-layout">
                <img src="${product.image}" alt="${translations[currentLanguage][product.nameKey]}" class="modal-img">
                <div class="modal-info">
                    <h2>${translations[currentLanguage][product.nameKey]}</h2>
                    <div class="modal-tags">
                        ${product.tags.map(tag => `<span>${tag}</span>`).join('')}
                    </div>
                    <div class="modal-benefits">${translations[currentLanguage]['prod-' + id + '-benefits']}</div>
                    <p>${translations[currentLanguage][product.descKey]}</p>
                    <div class="modal-price">${formatPrice(product.price)}</div>
                    <button class="btn-primary" onclick="addToCart('${product.nameKey}', ${product.price}); closeProductModal()">
                        ${translations[currentLanguage]['add-to-cart']}
                    </button>
                </div>
            </div>
        `;
    productModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

window.closeProductModal = () => {
    productModal.classList.add('hidden');
    document.body.style.overflow = '';
}

window.addEventListener('click', (e) => {
    if (e.target === productModal) closeProductModal();
    if (e.target === checkoutModal) closeCheckout();
});

window.copyToClipboard = (text, btn) => {
    navigator.clipboard.writeText(text).then(() => {
        const originalHTML = btn.innerHTML;
        const lang = currentLanguage;

        btn.classList.add('copied');
        btn.innerHTML = `<i class="fas fa-check"></i> ${translations[lang]['copied']}`;

        setTimeout(() => {
            btn.classList.remove('copied');
            btn.innerHTML = originalHTML;
        }, 2000);
    });
}

// --- Geo-Location Auto Detection ---
async function initGeoLocation() {
    console.log("Iniciando detección de ubicación...");
    
    const apis = [
        { url: 'https://freeipapi.com/api/json', field: 'countryCode' },
        { url: 'https://ipapi.co/json/', field: 'country_code' },
        { url: 'http://ip-api.com/json/', field: 'countryCode' }
    ];

    for (const api of apis) {
        try {
            console.log(`Intentando con ${api.url}...`);
            const response = await fetch(api.url);
            const data = await response.json();
            
            const country = data[api.field];
            if (!country) continue;

            console.log("País detectado exitosamente:", country);
            
            let detectedLang = 'es';
            let detectedCurr = 'COP';
            
            if (country === 'CO') {
                detectedLang = 'es';
                detectedCurr = 'COP';
            } else if (['US', 'GB', 'CA', 'AU'].includes(country)) {
                detectedLang = 'en';
                detectedCurr = 'USD';
            } else if (['ES', 'FR', 'DE', 'IT'].includes(country)) {
                detectedLang = (country === 'ES') ? 'es' : 'en';
                detectedCurr = 'EUR';
            } else if (country === 'MX') {
                detectedLang = 'es';
                detectedCurr = 'MXN';
            } else {
                detectedLang = 'en';
                detectedCurr = 'USD';
            }
            
            // Actualizar selectores
            const langSelect = document.querySelector('#lang-select');
            const currSelect = document.querySelector('#curr-select');
            
            if (langSelect) langSelect.value = detectedLang;
            if (currSelect) currSelect.value = detectedCurr;
            
            // Aplicar cambios
            window.changeLanguage(detectedLang);
            window.changeCurrency(detectedCurr);
            
            return; // Éxito, salir del bucle
        } catch (e) {
            console.warn(`Fallo en API ${api.url}:`, e.message);
        }
    }
    
    console.log("No se pudo detectar la ubicación, usando valores por defecto.");
}

// Start detection on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGeoLocation);
} else {
    initGeoLocation();
}

