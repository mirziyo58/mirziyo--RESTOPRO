// BOSH SAHIFA FON RASMLARI SLAYDERI
const heroBackgrounds = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80"
];
let currentHeroIndex = 0;

function startHeroSlider() {
    const heroSection = document.getElementById('hero-slider');
    if (!heroSection) return;
    heroSection.style.backgroundImage = `url('${heroBackgrounds[currentHeroIndex]}')`;
    setInterval(() => {
        currentHeroIndex = (currentHeroIndex + 1) % heroBackgrounds.length;
        heroSection.style.backgroundImage = `url('${heroBackgrounds[currentHeroIndex]}')`;
    }, 5000);
}

// 🍔 50 TA MUTLAQO HAR XIL TAOM VA ULARNING MOS HAQIQIY RASMLARI BAZASI
const uniqueFoods = [
    // 🍕 Pitsalar (8 ta)
    { name: 'Margarita Klasik Pitsa', category: 'pizza', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80', price: 55000 },
    { name: 'Pepperoni Premium Pitsa', category: 'pizza', img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80', price: 65000 },
    { name: 'BBQ Chicken Pitsa', category: 'pizza', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80', price: 70000 },
    { name: 'Meksikancha Achchiq Pitsa', category: 'pizza', img: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=600&q=80', price: 68000 },
    { name: 'Double Pishloqli Max Pitsa', category: 'pizza', img: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=600&q=80', price: 62000 },
    { name: 'Yopiq Kalzone Pitsa', category: 'pizza', img: 'https://images.unsplash.com/photo-1555072956-7758afb20e8f?auto=format&fit=crop&w=600&q=80', price: 67000 },

    // 🥩 Go'shtli taomlar (9 ta)
    { name: 'Ribeye Beef Steak', category: 'meat', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80', price: 145000 },
    { name: 'T-Bone Premium Steak', category: 'meat', img: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80', price: 165000 },
    { name: 'Peshavor Mol Go\'shti Kabobi', category: 'meat', img: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=600&q=80', price: 95000 },
    { name: 'Tovuq Tabaka Master', category: 'meat', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXRUIaF_7HOCt5roLFGqtH51bYnmmSMYQD4DyDMdR5O4KrAQwVE8QBpTY&s=10', price: 78000 },
    { name: 'Vengercha Shahona Gulyash', category: 'meat', img: 'https://images.unsplash.com/photo-1560684352-8497838a2229?auto=format&fit=crop&w=600&q=80', price: 55000 },
    { name: 'Turkcha Izgara Kotlet', category: 'meat', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQZzdnVaVKbOY3VgLkQD4_p02nGIW8Luv-IoJ4WJ8myR_cVfYoqkxnGgGi&s=10', price: 68000 },
    { name: 'Qo\'y Go\'shtli Barra Shashlik', category: 'meat', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80', price: 85000 },
    { name: 'Klassik Bifshteks', category: 'meat', img: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80', price: 72000 },
    { name: 'Tandirda Pishgan Mol Go\'shti', category: 'meat', img: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80', price: 120000 },

    // 🥗 Salatlar (8 ta)
    { name: 'Sezar Tovuqli Salat', category: 'salads', img: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=600&q=80', price: 38000 },
    { name: 'Yunoncha Parhezli Salat', category: 'salads', img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80', price: 32000 },
    { name: 'Yashil Vitaminli Salat Mix', category: 'salads', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80', price: 28000 },
    { name: 'Italiya Tovuqli Issiq Salat', category: 'salads', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcuRK7C-yjvak_IdCCh1SfOrYk1hKK676C8nQxSJ1Hkz6-MQL0b962A2PS&s=10', price: 42000 },
    { name: 'Klassik Oliviye Gurman', category: 'salads', img: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80', price: 30000 },
    { name: 'Mimoza Elegant Salat', category: 'salads', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80', price: 34000 },
    { name: 'Tuna Okean Balari Salat', category: 'salads', img: 'https://images.unsplash.com/photo-1572449043416-55f4685c9bb7?auto=format&fit=crop&w=600&q=80', price: 48000 },
    { name: 'Avokado Va Qisqichbaqali Salat', category: 'salads', img: 'https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&w=600&q=80', price: 55000 },

    // 🍲 Sho'rvalar (8 ta)
    { name: 'Tandir Go\'shtli Sho\'rva', category: 'soups', img: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80', price: 45000 },
    { name: 'Mastava Uydagidek', category: 'soups', img: 'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=600&q=80', price: 35000 },
    { name: 'Uyg\'ur Qovurma Lag\'mon', category: 'soups', img: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80', price: 42000 },
    { name: 'Chuchvara Mol Go\'shtli', category: 'soups', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT-cgys0PAMWZ2BouwU2s8nIDOhiTCayPMuIVP1kOBSx2gvJHoDZugwrU&s=10', price: 38000 },
    { name: 'Ukraincha Klassik Borsch', category: 'soups', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQunvOSs5Zm5WqJ-crTWVKJXG8haUUlgVaMmmp5WHHhY7ya6AyH8TYnR3Em&s=10', price: 36000 },
    { name: 'Krem Shurva Qo\'ziqorinli', category: 'soups', img: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80', price: 39000 },
    { name: 'Tailandcha Maxsus Tom Yum', category: 'soups', img: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80', price: 65000 },
    { name: 'Turkcha Yasmiq (Mercimek) Shurva', category: 'soups', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS180GUCl_-zd-NXnfAgQPvNcYMHIDbGOmcmxCXBRy08cIYQBFKLCSb_iYP&s=10', price: 28000 },

    // 🍰 Desertlar (9 ta)
    { name: 'Asalli Medovik Uydagidek', category: 'desserts', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80', price: 28000 },
    { name: 'Nyu-York Klassik Chizkeyk', category: 'desserts', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREIHwHUs5kFt9MECmuzRegYT448ERzIdNMvfr679San3qjnidDMLYCcrY&s=10', price: 35000 },
    { name: 'Italyancha Tiramisu Premium', category: 'desserts', img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80', price: 38000 },
    { name: 'Muzqaymoq Mevali Assorti', category: 'desserts', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80', price: 25000 },
    { name: 'Issiq Shokoladli Fondan', category: 'desserts', img: 'https://i.ytimg.com/vi/wlcvz0DeOCw/sddefault.jpg', price: 32000 },
    { name: 'Yong\'oqli Shokoladli Brauni', category: 'desserts', img: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=600&q=80', price: 30000 },
    { name: 'Qarsildoq Qatlamli Napoleon', category: 'desserts', img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80', price: 29000 },
    { name: 'Turkcha Pahlava Yong\'oqli', category: 'desserts', img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80', price: 40000 },
    { name: 'Fransuzcha Kruassan Sariyog\'li', category: 'desserts', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80', price: 18000 },

    // 🥤 Ichimliklar (8 ta)
    { name: 'Koka-Kola Muzdek 0.5L', category: 'drinks', img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80', price: 10000 },
    { name: 'Fanta Apelsinli 0.5L', category: 'drinks', img: 'https://tuisnack.com/cdn/shop/files/fanta-orange-33-cl.png?v=1781689917&width=1200', price: 10000 },
    { name: 'Sprite Gazlangan Laymli', category: 'drinks', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTMFwJcxajjze5mAaVwOb3Zc6yGyB-nBqFpbeZOAfkymC_eerDzlg5i_g&s=10', price: 10000 },
    { name: 'Ko\'k Choy Limonli Premium', category: 'drinks', img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80', price: 8000 },
    { name: 'Limonad Moxito Muzdek', category: 'drinks', img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80', price: 22000 },
    { name: 'Apelsin Fresh Yangi Siqilgan', category: 'drinks', img: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80', price: 30000 },
    { name: 'Espresso Kuchli Qahva', category: 'drinks', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80', price: 15000 },
    { name: 'Muzdek Karamel Latte', category: 'drinks', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThESGFF9S4CY_Jkpj5TqQTUkzF77CKxUVhBOJ-Q_b-A_GUPGOUzo4By8s&s=10', price: 25000 }
];

const foodsData = uniqueFoods.map((food, idx) => ({
    id: idx + 1,
    ...food,
    halal: idx % 5 !== 0,
    rating: (4.4 + ((idx * 3) % 6) / 10).toFixed(1),
    time: 15 + ((idx * 5) % 25)
}));

// SAVATCHA STATE-I
let cart = JSON.parse(localStorage.getItem('restaurant_cart')) || [];
let selectedTable = null;

const tablesData = [
    { id: 1, seats: 2, status: 'available' },
    { id: 2, seats: 4, status: 'occupied' },
    { id: 3, seats: 4, status: 'available' },
    { id: 4, seats: 6, status: 'available' }
];

// SAHIFALAR ALMASHTIRUVCHISI & HAMBURGER MENYUNI YOPISH
function switchPage(pageId) {
    const currentActive = document.querySelector('.page-section.active-page');
    
    // Sahifa o'zgarganda hamburger menyu darhol yopiladi
    const navMenu = document.getElementById('nav-menu');
    if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
    }

    if (currentActive) {
        currentActive.style.opacity = '0';
        currentActive.style.transform = 'translateY(15px)';
        setTimeout(() => {
            currentActive.classList.remove('active-page');
            triggerNewPage(pageId);
        }, 350);
    } else {
        triggerNewPage(pageId);
    }
}

function triggerNewPage(pageId) {
    const activeSection = document.getElementById(`page-${pageId}`);
    if (activeSection) {
        activeSection.classList.add('active-page');
        setTimeout(() => {
            activeSection.style.opacity = '1';
            activeSection.style.transform = 'translateY(0)';
        }, 50);
    }
    
    if (pageId === 'cart') {
        renderCartPage();
    }

    document.querySelectorAll('.nav-link-item').forEach(link => {
        link.classList.remove('active');
        if(link.getAttribute('onclick').includes(`'${pageId}'`)) {
            link.classList.add('active');
        }
    });
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener("DOMContentLoaded", () => {
    applySavedTheme();
    initCustomDropdown();
    applySavedLanguage();
    updateCartCount();
    initHamburgerMenu();
    initThemeToggle();
    startHeroSlider();
    
    if (document.getElementById('featured-meals')) renderFeatured();
    if (document.getElementById('menu-grid')) filterMenu();
    if (document.getElementById('tables-container')) renderTablesMap();
    if (document.querySelector('.counter')) setupCounters();
});

// MULTILANG DROPDOWN
function initCustomDropdown() {
    const dropdown = document.getElementById('lang-dropdown');
    const btn = document.getElementById('lang-btn');
    if(btn) {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('open');
        });
    }
    document.addEventListener('click', () => dropdown && dropdown.classList.remove('open'));
}

function changeLanguage(lang) {
    localStorage.setItem('restaurant_lang', lang);
    const codes = { uz: 'UZ', en: 'EN', ru: 'RU' };
    document.getElementById('current-lang-text').innerText = codes[lang];
    translatePage(lang);
    showToast(lang === 'uz' ? 'Til o\'zgartirildi!' : lang === 'en' ? 'Language changed!' : 'Язык изменен!');
}

function applySavedLanguage() {
    const savedLang = localStorage.getItem('restaurant_lang') || 'uz';
    const codes = { uz: 'UZ', en: 'EN', ru: 'RU' };
    const textEl = document.getElementById('current-lang-text');
    if (textEl) textEl.innerText = codes[savedLang];
    translatePage(savedLang);
}

const languages = {
    uz: {
        nav_home: "Bosh sahifa", nav_menu: "Menyu", nav_res: "Stol band qilish", nav_cart: "Savatcha",
        hero_badge: "🎉 Kun Chegirmasi -50%", hero_title: "Premium Taomlar Va Haqiqiy Restoran", hero_desc: "Dunyo tan olgan master oshpazlardan saralangan eksklyuziv retseptlar.",
        btn_menu: "Menyuni Ko'rish", btn_res: "Stol Band Qilish", stat_clients: "Mamnun Mijozlar", stat_chefs: "Oshpazlar", stat_dishes: "Maxsus Taomlar",
        ai_title: "🤖 AI Aqlli Tavsiyalar", ai_desc: "Kayfiyatingizga qarab eng mos keluvchi mukammal taomni aniqlang!",
        mood_tired: "🥱 Charchagan", mood_happy: "🤩 Baxtli", mood_diet: "🥗 Dietada", special_title: "Bugungi Maxsus Taomlar",
        filter_cat: "Kategoriya", cat_all: "Barchasi", cat_pizza: "Pitsalar", cat_meat: "Go'shtli taomlar", cat_salads: "Salatlar", cat_soups: "Sho'rvalar", cat_desserts: "Desertlar", cat_drinks: "Ichimliklar",
        filter_price: "Maksimal Narx", filter_halal_label: "Faqat Halol", menu_page_title: "Bizning Ajoyib Menyu",
        sort_default: "Saralash", sort_cheap: "Arzonlaridan", sort_expensive: "Qimmatlaridan", res_title: "🪑 Interaktiv Stol Band Qilish",
        map_title: "Zal Sxemasi", status_free: "Bo'sh", status_select: "Tanlangan", status_busy: "Band", details_title: "Tafsilotlar",
        label_selected_table: "Tanlangan Stol", label_datetime: "Sana Va Vaqt", btn_confirm: "Tasdiqlash", cart_page_title: "Sizning Savatchangiz",
        summary_title: "Buyurtma Hisobi", sum_qty: "Jami miqdor:", sum_delivery: "Yetkazib berish:", sum_total: "Umumiy jami:", btn_checkout: "Rasmiylashtirish",
        footer_brand_text: "Eng oliy darajadagi xizmat ko'rsatish va unutilmas ta'm olami.", footer_links_title: "Sahifalar", footer_contact_title: "Aloqa", footer_copy: "© 2026 Restaurant Pro Max. Barcha huquqlar himoyalangan."
    }
};

function translatePage(lang) {
    document.querySelectorAll('[data-lng]').forEach(el => {
        const key = el.getAttribute('data-lng');
        if (languages[lang] && languages[lang][key]) el.innerText = languages[lang][key];
    });
}

function initHamburgerMenu() {
    const btn = document.getElementById('menu-toggle-btn');
    const menu = document.getElementById('nav-menu');
    if (!btn || !menu) return;
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.toggle('active');
    });
    document.addEventListener('click', () => menu.classList.remove('active'));
}

function initThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('restaurant_theme', newTheme);
    });
}

function applySavedTheme() {
    const savedTheme = localStorage.getItem('restaurant_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerText = msg;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 2500);
}

// SAVATCHA OPERATSIYALARI
function updateCartCount() {
    const countEl = document.getElementById('cart-count');
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    if (countEl) countEl.innerText = totalQty;
    localStorage.setItem('restaurant_cart', JSON.stringify(cart));
}

function addToCart(id) {
    const food = foodsData.find(f => f.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) { 
        existing.qty++; 
    } else { 
        cart.push({ ...food, qty: 1 }); 
    }
    updateCartCount();
    showToast(`${food.name} +1`);
}

function renderCartPage() {
    const wrapper = document.getElementById('cart-items-wrapper');
    const summaryQty = document.getElementById('summary-qty');
    const summaryTotal = document.getElementById('summary-total');
    if (!wrapper) return;

    if (cart.length === 0) {
        wrapper.innerHTML = `
            <div class="empty-cart-msg">
                <i class="fas fa-shopping-basket"></i>
                Savatchangiz hozircha bo'sh.<br>Menyu bo'limidan taomlar qo'shing!
            </div>
        `;
        if(summaryQty) summaryQty.innerText = "0 ta";
        if(summaryTotal) summaryTotal.innerText = "0 UZS";
        return;
    }

    wrapper.innerHTML = cart.map(item => `
        <div class="cart-item-row">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.price.toLocaleString()} UZS</p>
            </div>
            <div class="cart-qty-controls">
                <button class="btn-qty" onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="btn-qty" onclick="changeQty(${item.id}, 1)">+</button>
                <button class="btn-delete-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        </div>
    `).join('');

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const subTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const delivery = 15000;

    if(summaryQty) summaryQty.innerText = `${totalItems} ta`;
    if(summaryTotal) summaryTotal.innerText = `${(subTotal + delivery).toLocaleString()} UZS`;
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    updateCartCount();
    renderCartPage();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartCount();
    renderCartPage();
    showToast("Taom savatdan o'chirildi");
}

function checkoutOrder() {
    if(cart.length === 0) return;
    showToast("🎉 Buyurtmangiz qabul qilindi! Rahmat.");
    cart = [];
    updateCartCount();
    switchPage('home');
}

function renderFeatured() {
    const wrapper = document.getElementById('featured-meals');
    if (wrapper) wrapper.innerHTML = foodsData.slice(0, 4).map(food => createCardHtml(food)).join('');
}

function createCardHtml(food) {
    return `
        <div class="food-card">
            <div class="card-img"><img src="${food.img}" alt="${food.name}" loading="lazy"></div>
            <div class="card-body">
                <div class="meta-info"><span><i class="far fa-clock"></i> ${food.time}m</span><span>⭐ ${food.rating}</span></div>
                <h3>${food.name}</h3>
                <div class="current-price">${food.price.toLocaleString()} UZS</div>
                <button class="btn btn-add-cart" onclick="addToCart(${food.id})">Savatga qo'shish</button>
            </div>
        </div>
    `;
}

function updatePriceLabel(val) {
    const priceVal = document.getElementById('price-val');
    if(priceVal) priceVal.innerText = (+val).toLocaleString() + " UZS";
    filterMenu();
}

function filterMenu() {
    const catEl = document.getElementById('filter-category');
    const priceEl = document.getElementById('filter-price');
    const halalEl = document.getElementById('filter-halal');
    const sortEl = document.getElementById('sort-select');

    const cat = catEl ? catEl.value : 'all';
    const maxPrice = priceEl ? +priceEl.value : 200000;
    const halalOnly = halalEl ? halalEl.checked : false;
    const sort = sortEl ? sortEl.value : 'default';

    let filtered = foodsData.filter(f => (cat === 'all' || f.category === cat) && (f.price <= maxPrice) && (!halalOnly || f.halal));
    if (sort === 'cheap') filtered.sort((a,b) => a.price - b.price);
    if (sort === 'expensive') filtered.sort((a,b) => b.price - a.price);

    const grid = document.getElementById('menu-grid');
    if (grid) grid.innerHTML = filtered.map(f => createCardHtml(f)).join('');
}

function getAiRecommendation(mood) {
    const resBox = document.getElementById('ai-result');
    if(!resBox) return;
    resBox.classList.remove('hidden');
    const messages = {
        charchagan: "🤖 AI: Charchoqni yozish uchun maxsus 'Ribeye Beef Steak' sizga kuch beradi!", 
        baxtli: "🤖 AI: Ajoyib kayfiyat uchun 'Pepperoni Premium Pitsa'miz tavsiya etiladi!", 
        dietada: "🤖 AI: Bugun siz uchun ideal tanlov – yangi uzilgan 'Yunoncha Parhezli' salatimiz."
    };
    resBox.innerText = messages[mood];
}

function renderTablesMap() {
    const container = document.getElementById('tables-container');
    if(!container) return;
    container.innerHTML = tablesData.map(t => `<div class="table-item ${t.status}" onclick="selectTable(${t.id}, this)">Stol № ${t.id} (${t.seats} kishilik)</div>`).join('');
}

function selectTable(id, el) {
    if (tablesData.find(t => t.id === id).status === 'occupied') return;
    document.querySelectorAll('.table-item').forEach(t => t.classList.remove('selected'));
    el.classList.add('selected');
    selectedTable = id;
    const inputEl = document.getElementById('selected-table-input');
    if(inputEl) inputEl.value = `Stol № ${id}`;
}

function setupCounters() {
    document.querySelectorAll('.counter').forEach(c => {
        const target = +c.parentElement.getAttribute('data-target');
        let count = 0;
        const update = () => {
            if(count < target) { count += target/40; c.innerText = Math.ceil(count); setTimeout(update, 20); } 
            else { c.innerText = target + "+"; }
        };
        update();
    });
}