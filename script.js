// Product browsing and cart previews work before sign-in; account and order actions use the Sheets service.

console.log("🌱 Fresh Wave loading...");

// ========== CONFIGURATION ==========
const GOOGLE_SHEETS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzkofnPqZy0u_DfF74BTLN6zu5YuEsMosi-zEr508JGVK0JcK1na5vpD5FMj-f0uAF1jg/exec";

// ========== PRODUCT DATABASE ==========
let products = [
  {
    id: 1,
    name: "Fresh Tomatoes",
    price: 5500,
    salePrice: 4675,
    category: "vegetables",
    image: "Tomatoes.jpg",
    unit: "kg",
    onSale: true,
  },
  {
    id: 2,
    name: "Red Onions",
    price: 3000,
    salePrice: 2550,
    category: "vegetables",
    image: "Onions.jpg",
    unit: "kg",
    onSale: true,
  },
  {
    id: 3,
    name: "Fresh Garlic",
    price: 9000,
    salePrice: 7650,
    category: "vegetables",
    image: "Garlic.jpg",
    unit: "kg",
    onSale: true,
  },
  {
    id: 4,
    name: "Fresh Spinach",
    price: 3500,
    salePrice: 2975,
    category: "vegetables",
    image: "Spinach.jpg",
    unit: "bunch",
    onSale: true,
  },
  {
    id: 5,
    name: "Fresh Kale",
    price: 3500,
    salePrice: 2975,
    category: "vegetables",
    image: "Fresh Kale.jpg",
    unit: "bunch",
    onSale: false,
  },
  {
    id: 6,
    name: "Mushrooms",
    price: 10000,
    salePrice: 8500,
    category: "vegetables",
    image: "Mushrooms.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 7,
    name: "Zucchini",
    price: 4500,
    salePrice: 3825,
    category: "vegetables",
    image: "Zucchini.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 8,
    name: "Squash",
    price: 4000,
    salePrice: 3400,
    category: "vegetables",
    image: "Squash.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 9,
    name: "Green Peppers",
    price: 4500,
    salePrice: 3825,
    category: "vegetables",
    image: "Green Pepper.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 10,
    name: "Lettuce",
    price: 3500,
    salePrice: 2975,
    category: "vegetables",
    image: "Lettuce.jpg",
    unit: "head",
    onSale: false,
  },
  {
    id: 11,
    name: "Green Beans",
    price: 4500,
    salePrice: 3825,
    category: "vegetables",
    image: "Green beans.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 12,
    name: "Cucumber",
    price: 4000,
    salePrice: 3400,
    category: "vegetables",
    image: "Cucumber.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 13,
    name: "Cabbage",
    price: 5000,
    salePrice: 4250,
    category: "vegetables",
    image: "Cabbage.jpg",
    unit: "head",
    onSale: false,
  },
  {
    id: 14,
    name: "Irish Potatoes",
    price: 4500,
    salePrice: 3825,
    category: "root",
    image: "Potatoes.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 15,
    name: "Sweet Potatoes",
    price: 4000,
    salePrice: 3400,
    category: "root",
    image: "sweet potatoes.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 16,
    name: "Cassava",
    price: 3500,
    salePrice: 2975,
    category: "root",
    image: "cassava.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 17,
    name: "Yams",
    price: 6000,
    salePrice: 5100,
    category: "root",
    image: "yams.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 18,
    name: "Ginger",
    price: 7000,
    salePrice: 5950,
    category: "root",
    image: "ginger.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 19,
    name: "Apples",
    price: 12000,
    salePrice: 10200,
    category: "fruits",
    image: "apples.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 20,
    name: "Oranges",
    price: 6000,
    salePrice: 5100,
    category: "fruits",
    image: "oranges.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 21,
    name: "Mangoes",
    price: 8000,
    salePrice: 6800,
    category: "fruits",
    image: "mangoes.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 22,
    name: "Bananas",
    price: 5000,
    salePrice: 4250,
    category: "fruits",
    image: "bananas.jpg",
    unit: "bunch",
    onSale: false,
  },
  {
    id: 23,
    name: "Plantains",
    price: 4500,
    salePrice: 3825,
    category: "fruits",
    image: "plantains.jpg",
    unit: "bunch",
    onSale: false,
  },
  {
    id: 24,
    name: "Avocado",
    price: 8000,
    salePrice: 6800,
    category: "fruits",
    image: "avocado.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 25,
    name: "Lemons",
    price: 5000,
    salePrice: 4250,
    category: "fruits",
    image: "lemon.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 26,
    name: "Tangerine",
    price: 4500,
    salePrice: 3825,
    category: "fruits",
    image: "tangerine.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 27,
    name: "Grapes",
    price: 18000,
    salePrice: 15300,
    category: "fruits",
    image: "grapes.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 28,
    name: "Peaches",
    price: 10000,
    salePrice: 8500,
    category: "fruits",
    image: "peaches.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 29,
    name: "Figs",
    price: 15000,
    salePrice: 12750,
    category: "fruits",
    image: "figs.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 30,
    name: "Kiwi",
    price: 9000,
    salePrice: 7650,
    category: "fruits",
    image: "kiwi.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 31,
    name: "Pomegranate",
    price: 11000,
    salePrice: 9350,
    category: "fruits",
    image: "pomegranate.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 32,
    name: "Watermelon",
    price: 8000,
    salePrice: 6800,
    category: "fruits",
    image: "watermelon.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 33,
    name: "Pumpkin",
    price: 4000,
    salePrice: 3400,
    category: "fruits",
    image: "pumpkin.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 34,
    name: "Peas",
    price: 4500,
    salePrice: 3825,
    category: "fruits",
    image: "peas.jpg",
    unit: "kg",
    onSale: false,
  },
  {
    id: 35,
    name: "Strawberries",
    price: 20000,
    salePrice: 17000,
    category: "berries",
    image: "strawberries.jpg",
    unit: "punnet",
    onSale: true,
  },
  {
    id: 36,
    name: "Blueberries",
    price: 25000,
    salePrice: 21250,
    category: "berries",
    image: "blueberries.jpg",
    unit: "punnet",
    onSale: false,
  },
  {
    id: 37,
    name: "Raspberries",
    price: 22000,
    salePrice: 18700,
    category: "berries",
    image: "raspberries.jpg",
    unit: "punnet",
    onSale: false,
  },
  {
    id: 38,
    name: "Blackberries",
    price: 23000,
    salePrice: 19550,
    category: "berries",
    image: "blackberries.jpg",
    unit: "punnet",
    onSale: false,
  },
  {
    id: 39,
    name: "Cranberries",
    price: 20000,
    salePrice: 17000,
    category: "berries",
    image: "cranberries.jpg",
    unit: "kg",
    onSale: false,
  },
];

// ========== FAQ DATABASE ==========
const faqData = [
  {
    id: 1,
    category: "ordering",
    question: "How do I place an order?",
    answer:
      "Browse products, add to cart, proceed to checkout, enter delivery address, select payment method, and confirm your order.",
  },
  {
    id: 2,
    category: "ordering",
    question: "Can I cancel my order?",
    answer:
      "Yes, within 5 minutes of placing or before preparation begins. Contact us via WhatsApp with your order number.",
  },
  {
    id: 3,
    category: "ordering",
    question: "How do I track my order?",
    answer:
      "Enter your tracking code under Track Order to see the latest payment and delivery status. For immediate help, WhatsApp us with the code.",
  },
  {
    id: 4,
    category: "payment",
    question: "What payment methods do you accept?",
    answer:
      "Airtel Money (Till: 7104763), MTN Mobile Money (Number: 61967992), and Cash on Delivery.",
  },
  {
    id: 5,
    category: "payment",
    question: "Is mobile money payment safe?",
    answer:
      "Yes! Your PIN is entered on YOUR phone. We never ask for your PIN.",
  },
  {
    id: 6,
    category: "delivery",
    question: "How long does delivery take?",
    answer: "1-2 hours within Kampala Metropolitan Area.",
  },
  {
    id: 7,
    category: "delivery",
    question: "Which areas do you deliver to?",
    answer:
      "Kampala Central, Nakawa, Makindye, Kawempe, Rubaga, Kalerwe, Bwaise, Ntinda, Kololo, Naguru.",
  },
  {
    id: 8,
    category: "delivery",
    question: "Is delivery free?",
    answer: "Free on orders of UGX 50,000 or more. UGX 5,000 fee applies below.",
  },
  {
    id: 9,
    category: "products",
    question: "Are your products fresh?",
    answer: "100% fresh! Sourced daily from local farms.",
  },
  {
    id: 10,
    category: "products",
    question: "What if I receive damaged products?",
    answer: "Contact us within 2 hours with photos for replacement or refund.",
  },
  {
    id: 11,
    category: "account",
    question: "Do I need an account?",
    answer: "Yes. Sign in or create an account with your email before checkout. We send a one-time code; no password is needed.",
  },
  {
    id: 12,
    category: "account",
    question: "How do I create an account?",
    answer: "Choose Create account, enter your name, email and phone, then verify the one-time code sent to your email. Sign in before checkout.",
  },
  {
    id: 13,
    category: "general",
    question: "Business hours?",
    answer: "Monday-Saturday, 6AM-8PM. Closed Sundays.",
  },
  {
    id: 14,
    category: "general",
    question: "How to contact support?",
    answer:
      "WhatsApp: +256 764 496 110, Call: +256 745 942 209, Email: wavefresh348@gmail.com",
  },
];

// ========== GLOBAL VARIABLES ==========
function readStoredArray(key){try{const value=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(value)?value:[];}catch(_){return[];}}
let cart = readStoredArray("cart").map(item=>{const product=products.find(p=>p.name===item.name);return product?{name:product.name,price:product.onSale?product.salePrice:product.price,quantity:Math.max(1,Math.min(99,Math.floor(Number(item.quantity)||1)))}:null;}).filter(Boolean);
let currentUser = null;
let currentCategory = "all";
let wishlist = readStoredArray("wishlist").map(item=>products.find(p=>p.id===Number(item.id))).filter(Boolean).map(p=>({id:p.id,name:p.name,price:p.onSale?p.salePrice:p.price,image:p.image}));
let slideInterval = null;
let currentSlide = 0;
let currentFAQCategory = "all";
let currentGalleryCategory = "all";
let selectedPaymentNetwork = null;


// ========== HERO IMAGES ==========
const heroImages = [
  "Tomatoes.jpg",
  "Spinach.jpg",
  "strawberries.jpg",
  "mangoes.jpg",
  "avocado.jpg",
  "oranges.jpg",
  "apples.jpg",
  "grapes.jpg",
  "Potatoes.jpg",
  "Onions.jpg",
];

// ========== NOTIFICATION FUNCTION ==========
function showNotification(message, type = "success") {
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.setAttribute("role", type === "error" ? "alert" : "status");
  notification.setAttribute("aria-live", type === "error" ? "assertive" : "polite");
  const colors = {
    success: "#2e8b57",
    error: "#ff6b6b",
    warning: "#ff9800",
    info: "#2196F3",
  };
  const icons = {
    success: "fa-check-circle",
    error: "fa-exclamation-circle",
    warning: "fa-exclamation-triangle",
    info: "fa-info-circle",
  };
  notification.style.cssText = `
        background: ${colors[type] || colors.success};
        color: white;
        padding: 12px 20px;
        border-radius: 10px;
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 9999;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        font-weight: 500;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.3s ease;
    `;
  const icon = document.createElement("i");
  icon.className = `fas ${icons[type] || icons.success}`;
  notification.append(icon, document.createTextNode(String(message)));
  document.body.appendChild(notification);
  setTimeout(() => {
    notification.style.opacity = "0";
    notification.style.transition = "opacity 0.5s";
    setTimeout(() => notification.remove(), 500);
  }, 4000);
  console.log(`📢 Notification: ${message}`);
}

function copyToClipboard(text){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(()=>showNotification("Copied to clipboard","success")).catch(()=>copyWithFallback(text));}else copyWithFallback(text);}
function copyWithFallback(text){const area=document.createElement("textarea");area.value=text;area.setAttribute("readonly","");area.style.position="fixed";area.style.opacity="0";document.body.appendChild(area);area.select();const copied=document.execCommand("copy");area.remove();showNotification(copied?"Copied to clipboard":"Could not copy. Please copy the order number manually.",copied?"success":"warning");}

// Google Sheets order form submission (no browser secret).
function submitOrderToSheets(order){let frame=document.getElementById("freshWaveSheetsFrame");if(!frame){frame=document.createElement("iframe");frame.id=frame.name="freshWaveSheetsFrame";frame.hidden=true;frame.title="Order submission";document.body.appendChild(frame);}const form=document.createElement("form");form.method="POST";form.action=GOOGLE_SHEETS_WEB_APP_URL;form.target=frame.name;form.hidden=true;const fields={action:"placeOrder",table:"Orders",order_number:order.order_number||order.orderNumber,customer_name:order.customer_name||"Guest",customer_phone:order.customer_phone||"",customer_email:order.customer_email||"",total:String(order.total||0),items:JSON.stringify(order.items||[]),payment_method:order.payment_method||"",payment_status:"pending",order_status:"pending",address:order.address||"",transaction_ref:order.transaction_ref||"",delivery_fee:String(order.delivery_fee||0),notes:order.notes||""};Object.entries(fields).forEach(([k,v])=>{let x=document.createElement("input");x.type="hidden";x.name=k;x.value=v;form.appendChild(x);});document.body.appendChild(form);form.submit();setTimeout(()=>form.remove(),1000);return{submitted:true};}
async function saveToBoth(data,type,identifier){saveToLocalStorage(data,type,identifier);if(type==="order")submitOrderToSheets(data);return data;}

function saveToLocalStorage(data, type, identifier) {
  if (type === "order") {
    const orders = readStoredArray("all_orders");
    // Check if already exists
    const exists = orders.find(
      (o) =>
        (o.order_number || o.orderNumber) ===
        (data.order_number || data.orderNumber),
    );
    if (!exists) {
      orders.push(data);
      localStorage.setItem("all_orders", JSON.stringify(orders));
      console.log("✅ Order saved to localStorage");
    }
  } else if (type === "user") {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const exists = users.find((u) => u.email === data.email);
    if (!exists) {
      users.push(data);
      localStorage.setItem("users", JSON.stringify(users));
      console.log("✅ User saved to localStorage");
    }
  }
}

// ========== AUTHENTICATION ==========
function initializeUserDatabase() {
  if (!localStorage.getItem('users')) localStorage.setItem('users', JSON.stringify([]));
  try {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const safeUsers = users.map(({ password, ...user }) => user);
    localStorage.setItem('users', JSON.stringify(safeUsers));
    const cached = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (cached?.password) {
      delete cached.password;
      localStorage.setItem('currentUser', JSON.stringify(cached));
      sessionStorage.setItem('currentUser', JSON.stringify(cached));
    }
  } catch (error) {
    console.warn('Could not clean old local account data:', error);
  }
}

function getCurrentUser() {
  const storedUser =
    localStorage.getItem("currentUser") ||
    sessionStorage.getItem("currentUser");
  if (storedUser && storedUser !== "null") {
    return JSON.parse(storedUser);
  }
  return null;
}

function updateUserData(updatedUser) {
  currentUser = updatedUser;
  localStorage.setItem("currentUser", JSON.stringify(currentUser));
  sessionStorage.setItem("currentUser", JSON.stringify(currentUser));
  let users = JSON.parse(localStorage.getItem("users") || "[]");
  const userIndex = users.findIndex((u) => u.email === updatedUser.email);
  if (userIndex !== -1) {
    users[userIndex] = updatedUser;
    localStorage.setItem("users", JSON.stringify(users));
  }
}

function checkLoginStatus(){currentUser=null;updateUserUI();return false;}

function requireLogin(actionName) {
  if (!currentUser) {
    showNotification("Please login to " + actionName, "error");
    showLoginModal();
    return false;
  }
  return true;
}

// Customer account actions are replaced by the Fresh Wave account service loaded at the end of index.html.
async function login(){showNotification("Use the sign-in panel to receive a one-time code by email.","info");}
async function register(){showNotification("Create an account with your email and verify the one-time code.","info");}
function logout() {
  if (confirm("Are you sure you want to logout?")) {
    currentUser = null;
    localStorage.removeItem("currentUser");
    sessionStorage.removeItem("currentUser");
    updateUserUI();
    showNotification("Logged out successfully", "success");
    location.reload();
  }
}

// ========== PROFILE FUNCTIONS ==========
function saveProfile() {
  if (!requireLogin("save profile")) return;
  currentUser.name = document.getElementById("profileName").value;
  currentUser.phone = document.getElementById("profilePhone").value;
  currentUser.address = document.getElementById("profileAddress").value;
  updateUserData(currentUser);
  updateUserUI();
  showNotification("Profile saved!", "success");
  closeProfileModal();
}

function saveSecuritySettings() {
  if (!requireLogin("save security settings")) return;
  const currentPassword = document.getElementById("currentPassword")?.value;
  const newPassword = document.getElementById("newPassword")?.value;
  const confirmPassword = document.getElementById("confirmPassword")?.value;
  if (currentPassword && currentPassword !== currentUser.password) {
    showNotification("Current password incorrect", "error");
    return;
  }
  if (newPassword) {
    if (newPassword.length < 6) {
      showNotification("Password must be at least 6 characters", "error");
      return;
    }
    if (newPassword !== confirmPassword) {
      showNotification("Passwords do not match", "error");
      return;
    }
    currentUser.password = newPassword;
    showNotification("Password changed!", "success");
  }
  updateUserData(currentUser);
  document.getElementById("currentPassword").value = "";
  document.getElementById("newPassword").value = "";
  document.getElementById("confirmPassword").value = "";
}

function savePreferences() {
  if (!requireLogin("save preferences")) return;
  const themePref = document.getElementById("userThemePref")?.value;
  if (themePref) currentUser.themePref = themePref;
  updateUserData(currentUser);
  if (themePref === "dark") document.body.classList.add("dark-theme");
  else document.body.classList.remove("dark-theme");
  showNotification("Preferences saved!", "success");
  closeProfileModal();
}

function loadProfileData() {
  if (!currentUser) return;
  document.getElementById("profileName").value = currentUser.name || "";
  document.getElementById("profileEmail").value = currentUser.email || "";
  document.getElementById("profilePhone").value = currentUser.phone || "";
  document.getElementById("profileAddress").value = currentUser.address || "";
  document.getElementById("profileImage").src =
    currentUser.profileImage ||
    "https://placehold.co/100x100/2e8b57/white?text=User";
  if (document.getElementById("userThemePref")) {
    document.getElementById("userThemePref").value =
      currentUser.themePref || "light";
  }
}

function updateUserUI() {
  const nameSpan = document.getElementById("userNameDisplay");
  const infoSec = document.getElementById("userInfoSection");
  const linksSec = document.getElementById("userLinksSection");
  const logoutLink = document.getElementById("logoutLink");
  if (currentUser) {
    if (nameSpan) nameSpan.textContent = currentUser.name.split(" ")[0];
    if (infoSec) infoSec.style.display = "none";
    if (linksSec) linksSec.style.display = "block";
    if (logoutLink) logoutLink.style.display = "none";
  } else {
    if (nameSpan) nameSpan.textContent = "Account";
    if (infoSec) infoSec.style.display = "block";
    if (linksSec) linksSec.style.display = "block";
    if (logoutLink) logoutLink.style.display = "none";
  }
}

// ========== USER MENU TOGGLES ==========
function toggleUserMenu() {
  const userMenu = document.getElementById("userMenu");
  const dropdown = document.getElementById("cartDropdown");
  if (userMenu) userMenu.classList.toggle("active");
  if (dropdown) dropdown.classList.remove("active");
}

function toggleCart() {
  const dropdown = document.getElementById("cartDropdown");
  const userMenu = document.getElementById("userMenu");
  if (dropdown) dropdown.classList.toggle("active");
  if (userMenu) userMenu.classList.remove("active");
}

function uploadProfileImage() {
  document.getElementById("profileImageInput")?.click();
}

function switchProfileTab(tab) {
  document.getElementById("profileInfoTab").style.display =
    tab === "info" ? "block" : "none";
  document.getElementById("profileSecurityTab").style.display =
    tab === "security" ? "block" : "none";
  document.getElementById("profilePrefsTab").style.display =
    tab === "preferences" ? "block" : "none";
  const tabs = document.querySelectorAll(".profile-tab");
  tabs.forEach((t) => t.classList.remove("active"));
  if (tab === "info") tabs[0]?.classList.add("active");
  else if (tab === "security") tabs[1]?.classList.add("active");
  else if (tab === "preferences") tabs[2]?.classList.add("active");
}

// ========== HERO SLIDESHOW ==========
function initHeroSlideshow() {
  const slideshowContainer = document.getElementById("heroSlideshow");
  if (!slideshowContainer) return;
  heroImages.forEach((img, index) => {
    const slide = document.createElement("div");
    slide.className = "hero-slide";
    if (index === 0) slide.classList.add("active");
    slide.style.backgroundImage = "url('" + img + "')";
    slide.style.backgroundSize = "cover";
    slide.style.backgroundPosition = "center";
    slide.style.width = "100%";
    slide.style.height = "100%";
    slide.style.position = "absolute";
    slide.style.top = "0";
    slide.style.left = "0";
    slide.style.opacity = index === 0 ? "1" : "0";
    slide.style.transition = "opacity 1s ease-in-out";
    slideshowContainer.appendChild(slide);
  });
  startSlideshow();
}

function startSlideshow() {
  if (slideInterval) clearInterval(slideInterval);
  slideInterval = setInterval(() => {
    const slides = document.querySelectorAll(".hero-slide");
    if (slides.length === 0) return;
    slides.forEach((s) => (s.style.opacity = "0"));
    slides[currentSlide].style.opacity = "0";
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].style.opacity = "1";
  }, 4000);
}

// ========== NAVIGATION ==========
function showHome() {
  hideAllSections();
  document.getElementById("homeSection").style.display = "block";
  updateActiveNav("navHome");
}
function showProducts() {
  hideAllSections();
  document.getElementById("productsSection").style.display = "block";
  filterProducts();
  updateActiveNav("navShop");
}
function showFlashSale() {
  hideAllSections();
  document.getElementById("homeSection").style.display = "block";
  document
    .getElementById("flashSaleSection")
    ?.scrollIntoView({ behavior: "smooth" });
  updateActiveNav("navFlashSale");
}
function showGallery() {
  hideAllSections();
  document.getElementById("gallerySection").style.display = "block";
  filterGallery(currentGalleryCategory);
  updateActiveNav("navGallery");
}
function showPrices() {
  hideAllSections();
  document.getElementById("pricesSection").style.display = "block";
  loadPricingTable();
  updateActiveNav("navPrices");
}
function showDelivery() {
  hideAllSections();
  document.getElementById("deliverySection").style.display = "block";
  updateActiveNav("navDelivery");
}
function showTracking() {
  hideAllSections();
  document.getElementById("trackingSection").style.display = "block";
  updateActiveNav("navTracking");
}
function showDashboard() {
  hideAllSections();
  document.getElementById("dashboardSection").style.display = "block";
  loadDashboard();
  updateActiveNav("navDashboard");
}
function showTerms() {
  hideAllSections();
  document.getElementById("termsSection").style.display = "block";
  updateActiveNav("navTerms");
}
function showFAQ() {
  hideAllSections();
  document.getElementById("faqSection").style.display = "block";
  loadFAQ();
  const sharedOrder = new URLSearchParams(window.location.search).get("track");
  if (sharedOrder) { showTracking(); const trackInput=document.getElementById("trackOrderNumber"); if(trackInput)trackInput.value=sharedOrder; trackOrderAdvanced(); }
  updateActiveNav("navFAQ");
}
function showSupport() {
  hideAllSections();
  document.getElementById("supportSection").style.display = "block";
  updateActiveNav("navSupport");
}
function showProfile() {
  if (!requireLogin("view profile")) return;
  loadProfileData();
  document.getElementById("profileModal").classList.add("active");
}
function closeProfileModal() {
  document.getElementById("profileModal").classList.remove("active");
}
function showLoginModal(){showNotification("Sign in with the one-time code sent to your email.","info");}
function showRegisterModal(){showNotification("Create an account with your email before checkout.","info");}
function closeModal(){}
function openAIChat() {
  document.getElementById("aiChatModal").classList.add("active");
}
function closeAIChat() {
  document.getElementById("aiChatModal").classList.remove("active");
}

function showModal(){showLoginModal();}

function hideAllSections() {
  const sections = [
    "homeSection",
    "productsSection",
    "gallerySection",
    "pricesSection",
    "deliverySection",
    "trackingSection",
    "dashboardSection",
    "termsSection",
    "faqSection",
    "supportSection",
  ];
  sections.forEach((s) => {
    const el = document.getElementById(s);
    if (el) el.style.display = "none";
  });
}

function updateActiveNav(activeId) {
  const navs = [
    "navHome",
    "navShop",
    "navFlashSale",
    "navGallery",
    "navPrices",
    "navDelivery",
    "navTracking",
    "navDashboard",
    "navTerms",
    "navFAQ",
    "navSupport",
  ];
  navs.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("active");
  });
  const activeEl = document.getElementById(activeId);
  if (activeEl) activeEl.classList.add("active");
}

// ========== CATEGORY FILTER ==========
function filterByCategory(category) {
  currentCategory = category;
  document
    .querySelectorAll(".category-tab")
    .forEach((tab) => tab.classList.remove("active"));
  const tabs = document.querySelectorAll(".category-tab");
  for (let i = 0; i < tabs.length; i++) {
    const tabText = tabs[i].innerText.toLowerCase();
    if (
      (category === "all" && tabText.includes("all")) ||
      (category === "vegetables" &&
        (tabText.includes("vegetable") || tabText.includes("vegetables"))) ||
      (category === "fruits" && tabText.includes("fruit")) ||
      (category === "berries" && tabText.includes("berrie")) ||
      (category === "root" && tabText.includes("root"))
    ) {
      tabs[i].classList.add("active");
      break;
    }
  }
  showProducts();
}

// ========== PRODUCT FUNCTIONS ==========
function loadGallery() {
  filterGallery(currentGalleryCategory);
}

function filterGallery(category) {
  currentGalleryCategory = category;
  let filteredProducts = products;
  if (category !== "all") {
    filteredProducts = products.filter((p) => p.category === category);
  }
  const galleryHtml = filteredProducts
    .map(
      (p) =>
        '<div class="gallery-item">' +
        '<img src="' +
        p.image +
        '" onerror="this.src=\'https://placehold.co/400x250/2e8b57/white?text=' +
        p.name +
        "'\">" +
        '<div class="gallery-caption"><strong>' +
        p.name +
        "</strong><br>UGX " +
        p.price.toLocaleString() +
        "/" +
        p.unit +
        "</div>" +
        "</div>",
    )
    .join("");
  const galleryGrid = document.getElementById("galleryGrid");
  if (galleryGrid) galleryGrid.innerHTML = galleryHtml;
  document.querySelectorAll(".gallery-filter-btn").forEach((btn) => {
    btn.classList.remove("active");
    if (
      btn.textContent.toLowerCase().includes(category) ||
      (category === "all" && btn.textContent === "All")
    )
      btn.classList.add("active");
  });
}

function loadPricingTable() {
  const tbody = document.getElementById("pricingTableBody");
  if (tbody) {
    tbody.innerHTML = products
      .map(
        (p) =>
          '<tr><td style="font-weight:500">' +
          p.name +
          '</td><td style="text-transform:capitalize">' +
          p.category +
          "</td><td>UGX " +
          p.price.toLocaleString() +
          '</td><td style="text-align:center">/' +
          p.unit +
          '</td><td><button class="buy-now-btn" onclick="addToCart(\'' +
          p.name +
          "', " +
          p.price +
          ')">Buy</button></td></tr>',
      )
      .join("");
  }
}

function filterProducts() {
  let filtered = [...products];
  if (currentCategory !== "all")
    filtered = filtered.filter((p) => p.category === currentCategory);
  const maxPrice = parseInt(
    document.getElementById("priceFilter")?.value || 50000,
  );
  filtered = filtered.filter((p) => p.price <= maxPrice);
  const sortBy = document.getElementById("sortFilter")?.value || "default";
  if (sortBy === "price-low") filtered.sort((a, b) => a.price - b.price);
  else if (sortBy === "price-high") filtered.sort((a, b) => b.price - a.price);

  const grid = document.getElementById("productsGrid");
  if (grid) {
    if (filtered.length === 0) {
      grid.innerHTML =
        '<div style="text-align:center; padding:40px;">No products found</div>';
    } else {
      grid.innerHTML = filtered
        .map(
          (p) =>
            '<div class="product-card">' +
            (p.onSale ? '<div class="sale-badge">-15%</div>' : "") +
            '<div class="wishlist-heart ' +
            (wishlist.some((w) => w.id === p.id) ? "active" : "") +
            '" onclick="toggleWishlist(' +
            p.id +
            ", '" +
            p.name +
            "', " +
            p.price +
            ", '" +
            p.image +
            '\', event)"><i class="fas fa-heart"></i></div>' +
            '<img src="' +
            p.image +
            '" onerror="this.src=\'https://placehold.co/200x150/2e8b57/white?text=' +
            p.name +
            "'\">" +
            "<h4>" +
            p.name +
            "</h4>" +
            (p.onSale
              ? '<div class="old-price">UGX ' +
                p.price.toLocaleString() +
                '</div><div class="sale-price">UGX ' +
                p.salePrice.toLocaleString() +
                "</div>"
              : '<div class="product-price">UGX ' +
                p.price.toLocaleString() +
                "</div>") +
            '<button class="add-to-cart-btn" onclick="addToCart(\'' +
            p.name +
            "', " +
            (p.onSale ? p.salePrice : p.price) +
            ')">Add to Cart</button>' +
            "</div>",
        )
        .join("");
    }
  }
}

function searchProducts(){const input=document.getElementById("searchInput"),term=(input?.value||"").trim().toLowerCase();if(!term){filterProducts();return;}const results=products.filter(p=>p.name.toLowerCase().includes(term));const grid=document.getElementById("productsGrid");if(!grid)return;if(!results.length){const empty=document.createElement("p");empty.className="empty-search-result";empty.textContent="No products found for “"+(input?.value||"").trim()+"”. Try another search.";grid.replaceChildren(empty);return;}grid.innerHTML=results.map(p=>{const price=p.onSale?p.salePrice:p.price;return '<article class="product-card">'+(p.onSale?'<div class="sale-badge">Sale</div>':'')+'<img src="'+p.image+'" alt="'+p.name+'" loading="lazy"><h4>'+p.name+'</h4><div class="product-price">UGX '+Number(price).toLocaleString()+' / '+p.unit+'</div><button class="add-to-cart-btn" type="button" onclick="addToCart(\''+p.name+'\')">Add to Cart</button></article>';}).join("");}

function updatePriceValue() {
  const filter = document.getElementById("priceFilter");
  const value = document.getElementById("priceValue");
  if (filter && value) {
    value.textContent = "UGX " + parseInt(filter.value).toLocaleString();
    filterProducts();
  }
}

function clearFilters() {
  const priceFilter = document.getElementById("priceFilter");
  if (priceFilter) priceFilter.value = "50000";
  updatePriceValue();
}

// ========== CART FUNCTIONS ==========
function addToCart(name, price) {

  const existing = cart.find((i) => i.name === name);
  if (existing) existing.quantity += 1;
  else cart.push({ name, price, quantity: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
  showNotification(name + " added to cart!", "success");
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.quantity, 0);
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const cartCountEl = document.getElementById("cartCount");
  const cartTotalEl = document.getElementById("cartTotal");
  if (cartCountEl) cartCountEl.textContent = count;
  if (cartTotalEl) cartTotalEl.textContent = total.toLocaleString();

  const itemsDiv = document.getElementById("cartItems");
  if (itemsDiv) {
    if (cart.length === 0) {
      itemsDiv.innerHTML =
        '<p style="text-align:center; padding:20px;">Your cart is empty</p>';
    } else {
      itemsDiv.innerHTML = cart
        .map(
          (i) =>
            '<div class="cart-item">' +
            '<div class="cart-item-info"><div class="cart-item-title">' +
            i.name +
            '</div><div class="cart-item-price">UGX ' +
            i.price.toLocaleString() +
            "</div></div>" +
            '<div class="cart-item-quantity">' +
            "<button onclick=\"updateQty('" +
            i.name +
            "', -1)\">-</button>" +
            "<span>" +
            i.quantity +
            "</span>" +
            "<button onclick=\"updateQty('" +
            i.name +
            "', 1)\">+</button>" +
            "<button onclick=\"removeFromCart('" +
            i.name +
            '\')" style="background:#ff6b6b; color:white; border:none; border-radius:50%; width:28px; height:28px; cursor:pointer;">🗑</button>' +
            "</div>" +
            "</div>",
        )
        .join("");
    }
  }

  const freeDeliveryThreshold = 50000;
  const fill = document.getElementById("minOrderFill");
  const msg = document.getElementById("minOrderMessage");
  if (fill) fill.style.width = Math.min((total / freeDeliveryThreshold) * 100, 100) + "%";
  if (msg)
    msg.textContent =
      total >= freeDeliveryThreshold
        ? "Free delivery unlocked!"
        : "Add UGX " +
          (freeDeliveryThreshold - total).toLocaleString() +
          " for free delivery. Delivery below that is UGX 5,000.";
}

function updateQty(name, delta) {
  const item = cart.find((i) => i.name === name);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) cart = cart.filter((i) => i.name !== name);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
  }
}

function removeFromCart(name) {
  cart = cart.filter((i) => i.name !== name);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
}

function goToCheckout() {

  if (cart.length === 0) {
    showNotification("Cart is empty!", "error");
    return;
  }
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const summaryDiv = document.getElementById("checkoutSummary");
  if (summaryDiv) {
    summaryDiv.innerHTML =
      "<h4>Order Summary</h4>" +
      cart
        .map(
          (i) =>
            '<div class="checkout-item"><span>' +
            i.name +
            " x" +
            i.quantity +
            "</span><span>UGX " +
            (i.price * i.quantity).toLocaleString() +
            "</span></div>",
        )
        .join("") +
      '<div class="checkout-item" style="font-weight:bold; border-top:2px solid #2e8b57; margin-top:10px; padding-top:10px;"><span>Total:</span><span>UGX ' +
      total.toLocaleString() +
      "</span></div>";
  }
  document.getElementById("checkoutModal").classList.add("active");
}

function closeCheckoutModal() {
  document.getElementById("checkoutModal").classList.remove("active");
}

// ========== PAYMENT METHOD SELECTION ==========
async function confirmOrder() {
  const address = document.getElementById("deliveryAddressInput")?.value.trim();
  const customerName=document.getElementById("checkoutCustomerName")?.value.trim();
  const customerPhone=document.getElementById("checkoutCustomerPhone")?.value.trim();
  const customerEmail=document.getElementById("checkoutCustomerEmail")?.value.trim()||"";
  if(!customerName||!customerPhone){showNotification("Enter your name and contact phone","error");return;}
  if(!/^(0[7-9][0-9]{8}|[7-9][0-9]{8})$/.test(customerPhone)){showNotification("Enter a valid Ugandan contact number","error");return;}
  if (!address) {
    showNotification("Enter delivery address", "error");
    return;
  }

  if (!selectedPaymentNetwork) {
    showNotification("Select payment method", "error");
    return;
  }

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const deliveryFee = subtotal >= 50000 ? 0 : 5000;
  const cartTotal = subtotal + deliveryFee;
  const orderNumber = "ORD-" + String(Date.now()).slice(-7) + Math.floor(Math.random() * 90 + 10);

  if (selectedPaymentNetwork === "cod") {
    await processCodOrder(orderNumber, address, cartTotal, { customerName, customerPhone, customerEmail });
  } else {
    const phoneNumber = document
      .getElementById("manualMobileMoneyPhone")
      ?.value.trim();
    if (!phoneNumber) {
      showNotification("Enter your mobile money number", "error");
      return;
    }
    const phoneRegex = /^(0[7-9][0-9]{8}|[7-9][0-9]{8})$/;
    if (!phoneRegex.test(phoneNumber)) {
      showNotification(
        "Enter a valid phone number (e.g., 0771234567)",
        "error",
      );
      return;
    }
    sessionStorage.setItem(
      "pendingOrder",
      JSON.stringify({
        orderNumber: orderNumber,
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        total: cartTotal,
        address: address,
        items: [...cart],
        customerPhone, payerPhone: phoneNumber, customerName, customerEmail,
      }),
    );
    showPaymentInstructions(orderNumber, address, cartTotal, phoneNumber);
  }
}

async function processCodOrder(orderNumber, address, cartTotal, customer = {}) {
  const order = {
    order_number: orderNumber,
    subtotal: cart.reduce((s, i) => s + i.price * i.quantity, 0),
    delivery_fee: Math.max(0, cartTotal - cart.reduce((s, i) => s + i.price * i.quantity, 0)),
    total: cartTotal,
    address: address,
    payment_method: "Cash on Delivery",
    items: [...cart],
    date: new Date().toLocaleString(),
    order_status: "pending",
    payment_status: "pending",
    customer_phone: customer.customerPhone || "",
    customer_name: customer.customerName || "Guest",
    customer_email: customer.customerEmail || "",
    created_at: new Date().toISOString(),
  };

  // Save locally and submit order to Google Sheets.
  try {
    await saveToBoth(order, "order", orderNumber);
  } catch (error) {
    showNotification("Could not submit order: " + error.message, "error");
    return;
  }

  // Clear cart
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();

  showNotification("Order request sent. Fresh Wave will confirm it by phone.", "success");
  closeCheckoutModal();
  showOrderSuccessModal(orderNumber, cartTotal);
}

function showOrderSuccessModal(orderNumber, total) {
  const title = document.getElementById('confirmationTitle');
  const message = document.getElementById('confirmationMessage');
  if (title) title.textContent = 'Order request sent';
  if (message) {
    const manualPayment = selectedPaymentNetwork === 'airtel' || selectedPaymentNetwork === 'mtn';
    message.textContent = manualPayment
      ? `Order #${orderNumber} request was sent. Fresh Wave will confirm it. Payment is checked manually. Total: UGX ${Number(total || 0).toLocaleString()}.`
      : `Order #${orderNumber} request was sent. Fresh Wave will confirm it. Cash is due on delivery. Total: UGX ${Number(total || 0).toLocaleString()}.`;
  }
  document.getElementById('paymentConfirmationModal')?.classList.add('active');
}

function closePaymentConfirmationModal() {
  document.getElementById('paymentConfirmationModal')?.classList.remove('active');
}
function saveOrderToDatabase(order) {
  // Already handled by saveToBoth()
}

// ========== UPDATED PAYMENT SELECTION ==========
function selectPaymentMethod(network) {
    console.log("💳 Payment method selected:", network);
    selectedPaymentNetwork = network;
    
    const manualMobileMoneySection = document.getElementById("manualMobileMoneySection");
    const codSection = document.getElementById("codPaymentSection");
    const paymentLabels = document.querySelectorAll('.payment-options label');
    
    // Reset all labels
    paymentLabels.forEach(label => {
        label.style.borderColor = '#ddd';
        label.style.background = 'white';
        label.style.transform = 'scale(1)';
    });
    
    // Hide all sections
    if (codSection) codSection.style.display = "none";
    if (manualMobileMoneySection) manualMobileMoneySection.style.display = "none";
    
    if (network === 'airtel' || network === 'mtn') {
        // Show mobile money section
        if (manualMobileMoneySection) manualMobileMoneySection.style.display = "block";
        
        // Update badge
        const badge = document.getElementById("manualMobileMoneyNetworkBadge");
        if (badge) {
            if (network === 'airtel') {
                badge.className = "merchant-info airtel";
                badge.style.background = "linear-gradient(135deg, #E31E24, #c4181e)";
                badge.style.color = "white";
                badge.innerHTML = `
                    <i class="fas fa-mobile-alt" style="font-size: 36px; display: block; margin-bottom: 5px;"></i>
                    <h4 style="margin: 0; color: white;">Pay with Airtel Money</h4>
                    <p style="margin: 3px 0 0; font-size: 12px; opacity: 0.9;">Till Number: 7104763</p>
                `;
            } else {
                badge.className = "merchant-info mtn";
                badge.style.background = "linear-gradient(135deg, #FFCC00, #e6b800)";
                badge.style.color = "#1a1a2e";
                badge.innerHTML = `
                    <i class="fas fa-mobile-alt" style="font-size: 36px; display: block; margin-bottom: 5px;"></i>
                    <h4 style="margin: 0; color: #1a1a2e;">Pay with MTN Mobile Money</h4>
                    <p style="margin: 3px 0 0; font-size: 12px; opacity: 0.8;">Merchant Number: 61967992</p>
                `;
            }
        }
        
        // Highlight selected label
        const selectedLabel = document.querySelector(`.payment-options label input[value="${network}"]`)?.parentElement;
        if (selectedLabel) {
            selectedLabel.style.borderColor = network === 'airtel' ? '#E31E24' : '#FFCC00';
            selectedLabel.style.background = network === 'airtel' ? '#fff5f5' : '#fffde7';
            selectedLabel.style.transform = 'scale(1.02)';
        }
        
        // Update order summary with delivery fee
        updateOrderSummary();
        
    } else if (network === 'cod') {
        // Show COD section
        if (codSection) codSection.style.display = "block";
        if (manualMobileMoneySection) manualMobileMoneySection.style.display = "none";
        
        // Highlight selected label
        const selectedLabel = document.querySelector('.payment-options label input[value="cod"]')?.parentElement;
        if (selectedLabel) {
            selectedLabel.style.borderColor = '#2e8b57';
            selectedLabel.style.background = '#e8f5e9';
            selectedLabel.style.transform = 'scale(1.02)';
        }
        
        // Update order summary with delivery fee
        updateOrderSummary();
    }
}

// ========== UPDATE ORDER SUMMARY ==========
function updateOrderSummary() {
    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const deliveryFee = total >= 50000 ? 0 : 5000;
    const grandTotal = total + deliveryFee;
    
    document.getElementById('orderSubtotal').textContent = `UGX ${total.toLocaleString()}`;
    document.getElementById('orderDeliveryFee').textContent = deliveryFee === 0 ? 'Free' : `UGX ${deliveryFee.toLocaleString()}`;
    document.getElementById('finalTotal').textContent = `UGX ${grandTotal.toLocaleString()}`;
    
    // Also update the checkout summary if it exists
    const summaryDiv = document.getElementById("checkoutSummary");
    if (summaryDiv) {
        summaryDiv.innerHTML = `
            <h4 style="margin: 0 0 10px; color: #2e8b57;">Order Summary</h4>
            ${cart.map(i => `
                <div class="checkout-item" style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee;">
                    <span>${i.name} x${i.quantity}</span>
                    <span style="font-weight: 500;">UGX ${(i.price * i.quantity).toLocaleString()}</span>
                </div>
            `).join('')}
            <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; font-size: 13px; color: #666;">
                <span>Delivery Fee:</span>
                <span>${deliveryFee === 0 ? 'Free' : `UGX ${deliveryFee.toLocaleString()}`}</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 10px 0; font-weight: bold; font-size: 16px; border-top: 2px solid #2e8b57; margin-top: 5px;">
                <span>Total:</span>
                <span style="color: #2e8b57;">UGX ${grandTotal.toLocaleString()}</span>
            </div>
        `;
    }
}

// ========== DETAILED PAYMENT INSTRUCTIONS MODAL ==========
async function confirmPaymentAndCompleteOrder(){
 const transactionRef=document.getElementById("transactionReferenceInput")?.value.trim()||"";
 if(transactionRef.length<3){showNotification("Enter the transaction reference from your phone","error");document.getElementById("transactionReferenceInput")?.focus();return;}
 let pendingOrder;try{pendingOrder=JSON.parse(sessionStorage.getItem("pendingOrder")||"null");}catch(_){pendingOrder=null;}
 if(!pendingOrder||!Array.isArray(pendingOrder.items)||!pendingOrder.items.length){showNotification("Your checkout details are missing. Please start checkout again.","error");closePaymentInstructionsModal();return;}
 showProcessingModal("Sending your order request...");
 const order={order_number:pendingOrder.orderNumber,customer_name:pendingOrder.customerName||"Guest",customer_phone:pendingOrder.customerPhone||"",customer_email:pendingOrder.customerEmail||"",total:Number(pendingOrder.total)||0,items:pendingOrder.items.map(item=>({name:item.name,price:Number(item.price)||0,quantity:Number(item.quantity)||1})),payment_method:selectedPaymentNetwork==="airtel"?"Airtel Money":"MTN Mobile Money",payment_status:"pending",order_status:"pending",address:pendingOrder.address||"",transaction_ref:transactionRef,delivery_fee:Number(pendingOrder.deliveryFee)||0,created_at:new Date().toISOString(),updated_at:new Date().toISOString(),notes:"Mobile money payment reference supplied; verify manually."};
 try{await saveOrderToBoth(order);cart=[];localStorage.setItem("cart","[]");updateCartUI();closeCheckoutModal();closeProcessingModal();closePaymentInstructionsModal();sessionStorage.removeItem("pendingOrder");showNotification("Order request sent. Fresh Wave will confirm it and check payment manually.","success");showOrderSuccessModal(order.order_number,order.total);}
 catch(error){closeProcessingModal();showNotification("Could not send the order request. Please contact Fresh Wave with your order number.","error");console.error("Order request error",error);}
}

async function saveOrderToBoth(order) {
  saveToLocalStorage(order, "order", order.order_number || order.orderNumber);
  return submitOrderToSheets(order);
}
// ========== FIXED: SHOW PROCESSING MODAL ==========
function showProcessingModal(message = "Processing your order...") {
    // Remove existing modal
    const existingModal = document.getElementById('processingModal');
    if (existingModal) existingModal.remove();
    
    const modalHtml = `
        <div id="processingModal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 30000; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(3px);">
            <div style="background: white; max-width: 400px; width: 90%; border-radius: 20px; padding: 40px; text-align: center;">
                <div style="width: 70px; height: 70px; border: 4px solid #2e8b57; border-top-color: transparent; border-radius: 50%; margin: 0 auto 20px; animation: spin 1s linear infinite;"></div>
                <h3 style="color: #2e8b57; margin-bottom: 10px;">Processing</h3>
                <p style="color: #666;">${message}</p>
                <p style="color: #999; font-size: 12px; margin-top: 10px;">Please wait... This may take a moment.</p>
            </div>
        </div>
    `;
    
    const modalDiv = document.createElement('div');
    modalDiv.innerHTML = modalHtml;
    document.body.appendChild(modalDiv);
}

function closeProcessingModal() {
    const modal = document.getElementById('processingModal');
    if (modal) modal.remove();
}

// ========== FIXED: PAYMENT INSTRUCTIONS MODAL ==========
function escapeHTML(value){return String(value??"").replace(/[&<>"\']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","\'":"&#39;"}[ch]));}
function showPaymentInstructions(orderNumber, address, cartTotal, phoneNumber) {
    const safeOrderNumber=escapeHTML(orderNumber),safeAddress=escapeHTML(address),safePhone=escapeHTML(phoneNumber);
    console.log("📱 Showing payment instructions...");
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const deliveryFee = Math.max(0, cartTotal - subtotal);
    
    const isAirtel = selectedPaymentNetwork === 'airtel';
    const tillNumber = isAirtel ? "7104763" : "61967992";
    const networkName = isAirtel ? "AIRTEL MONEY" : "MTN MOBILE MONEY";
    const networkColor = isAirtel ? "#E31E24" : "#FFCC00";
    const ussdCode = isAirtel ? "*185#" : "*165#";
    const networkLogo = isAirtel ? "📱" : "💰";
    
    // Store order data in session for recovery
    const orderData = {
        orderNumber: orderNumber,
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        total: cartTotal,
        address: address,
        items: [...cart],
        customerPhone: document.getElementById("checkoutCustomerPhone")?.value.trim() || "",
        payerPhone: phoneNumber,
        customerName: document.getElementById("checkoutCustomerName")?.value.trim() || "Guest",
        customerEmail: document.getElementById("checkoutCustomerEmail")?.value.trim() || ""
    };
    sessionStorage.setItem('pendingOrder', JSON.stringify(orderData));
    console.log("💾 Order data stored in session:", orderData);
    
    const modalHtml = `
        <div id="paymentInstructionsModal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); z-index: 20000; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(8px);">
            <div style="background: white; max-width: 550px; width: 95%; border-radius: 25px; padding: 30px; text-align: center; max-height: 90vh; overflow-y: auto; box-shadow: 0 20px 60px rgba(0,0,0,0.5);">
                
                <!-- Header -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <span style="font-size: 40px;">${networkLogo}</span>
                        <div style="text-align: left;">
                            <h2 style="color: ${networkColor}; margin: 0; font-size: 22px;">${networkName}</h2>
                            <p style="color: #666; margin: 2px 0 0; font-size: 13px;">Complete your payment</p>
                        </div>
                    </div>
                    <button onclick="closePaymentInstructionsModal()" 
                            style="background: none; border: none; font-size: 28px; cursor: pointer; color: #999; transition: color 0.3s;">
                        &times;
                    </button>
                </div>
                
                <!-- Order Summary -->
                <div style="background: ${isAirtel ? '#fff5f5' : '#fffde7'}; padding: 15px; border-radius: 12px; margin-bottom: 20px; border: 1px solid ${networkColor}30;">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; text-align: left;">
                        <div>
                            <span style="font-size: 12px; color: #666;">Order Number</span>
                            <p style="font-weight: 600; margin: 2px 0; font-size: 14px;">${safeOrderNumber}</p>
                        </div>
                        <div style="text-align: right;">
                            <span style="font-size: 12px; color: #666;">Amount to Pay</span>
                            <p style="font-weight: 700; margin: 2px 0; font-size: 20px; color: ${networkColor};">UGX ${cartTotal.toLocaleString()}</p>
                        </div>
                        <div style="grid-column: span 2;">
                            <span style="font-size: 12px; color: #666;">Delivery Address</span>
                            <p style="margin: 2px 0; font-size: 13px;">${safeAddress}</p>
                        </div>
                    </div>
                </div>
                
                <!-- Payment Details -->
                <div style="background: white; padding: 20px; border-radius: 15px; margin: 15px 0; border: 2px dashed ${networkColor};">
                    <p style="font-size: 13px; color: #666; margin: 0 0 5px;">
                        <i class="fas fa-arrow-right" style="color: ${networkColor};"></i> 
                        Send exactly <strong>UGX ${cartTotal.toLocaleString()}</strong> to:
                    </p>
                    <div style="display: flex; align-items: center; justify-content: center; gap: 12px; margin: 10px 0;">
                        <span style="font-size: 28px; font-weight: bold; background: #f5f5f5; padding: 10px 24px; border-radius: 10px; letter-spacing: 3px; border: 2px solid ${networkColor};">
                            ${tillNumber}
                        </span>
                        <button onclick="copyToClipboard('${tillNumber}')" 
                                style="background: ${networkColor}; color: ${isAirtel ? 'white' : '#333'}; border: none; padding: 10px 14px; border-radius: 10px; cursor: pointer; font-size: 16px;">
                            <i class="fas fa-copy"></i>
                        </button>
                    </div>
                    <p style="font-size: 12px; color: #999; margin: 5px 0 0;">
                        ${isAirtel ? 'Airtel Till Number' : 'MTN Merchant Number'}
                    </p>
                </div>
                
                <!-- Payment Steps -->
                <div style="background: #f8f9fa; padding: 18px; border-radius: 12px; margin: 15px 0; text-align: left; border-left: 4px solid ${networkColor};">
                    <h4 style="margin: 0 0 12px; color: #333; font-size: 15px;">
                        <i class="fas fa-list-ol" style="color: ${networkColor};"></i> Payment Steps
                    </h4>
                    <ol style="margin: 0; padding-left: 20px; line-height: 2.4; color: #333; font-size: 14px;">
                        <li>Dial <strong style="color: ${networkColor};">${ussdCode}</strong> on your phone</li>
                        <li>Select <strong>"Send Money"</strong></li>
                        <li>Enter <strong>${isAirtel ? 'Till Number' : 'Merchant Number'}:</strong> 
                            <strong style="color: ${networkColor};">${tillNumber}</strong>
                        </li>
                        <li>Enter Amount: <strong style="color: ${networkColor};">UGX ${cartTotal.toLocaleString()}</strong></li>
                        <li>Enter your <strong>PIN</strong> to complete payment</li>
                        <li>Copy the <strong>transaction reference</strong> from your phone</li>
                    </ol>
                </div>
                
                <!-- Security Note -->
                <div style="background: #e8f5e9; padding: 12px 15px; border-radius: 10px; margin: 15px 0; display: flex; align-items: flex-start; gap: 12px; border-left: 4px solid #2e8b57;">
                    <i class="fas fa-shield-alt" style="font-size: 22px; color: #2e8b57; margin-top: 2px;"></i>
                    <div style="text-align: left; font-size: 13px; color: #555; line-height: 1.5;">
                        <strong style="color: #2e8b57;">🔒 Secure Payment</strong>
                        <p style="margin: 3px 0 0;">
                            Your PIN is entered on <strong>YOUR</strong> phone - 
                            <span style="color: #2e8b57; font-weight: 600;">we never ask for it!</span>
                            Only provide the transaction reference number.
                        </p>
                    </div>
                </div>
                
                <!-- Transaction Reference Input -->
                <div style="text-align: left; margin: 15px 0;">
                    <label style="font-weight: 600; display: block; margin-bottom: 5px; font-size: 14px;">
                        <i class="fas fa-receipt" style="color: #2e8b57;"></i> Transaction Reference Number
                    </label>
                    <input type="text" id="transactionReferenceInput" 
                           placeholder="Enter the reference number from your phone" 
                           style="width: 100%; padding: 14px; border: 2px solid #ddd; border-radius: 10px; font-size: 14px; transition: border 0.3s;"
                           onfocus="this.style.border='2px solid #2e8b57'"
                           onblur="this.style.border='2px solid #ddd'">
                    <small style="color: #666; display: block; margin-top: 5px; font-size: 12px;">
                        <i class="fas fa-info-circle"></i> 
                        Enter the reference number you received after payment
                    </small>
                </div>
                
                <div style="text-align: left; margin: 10px 0;">
                    <label style="font-weight: 600; display: block; margin-bottom: 5px; font-size: 14px;">
                        <i class="fas fa-phone" style="color: #2e8b57;"></i> Your Phone Number
                    </label>
                    <input type="tel" id="confirmPhoneNumber" value="${safePhone}" readonly 
                           style="width: 100%; padding: 14px; border: 2px solid #ddd; border-radius: 10px; background: #f5f5f5; font-size: 14px;">
                </div>
                
                <!-- Action Buttons -->
                <button onclick="confirmPaymentAndCompleteOrder()" 
                        style="background: #2e8b57; color: white; border: none; padding: 16px; width: 100%; border-radius: 12px; font-size: 16px; font-weight: bold; cursor: pointer; margin-top: 15px; transition: all 0.3s; display: flex; align-items: center; justify-content: center; gap: 10px;">
                    <i class="fas fa-check-circle"></i> I Have Made Payment
                </button>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px;">
                    <button onclick="closePaymentInstructionsModal()" 
                            style="background: #e0e0e0; color: #666; border: none; padding: 12px; border-radius: 12px; cursor: pointer; font-size: 14px;">
                        Cancel Order
                    </button>
                    <a href="https://wa.me/256764496110" target="_blank" 
                       style="background: #25D366; color: white; text-decoration: none; padding: 12px; border-radius: 12px; font-size: 14px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 8px;">
                        <i class="fab fa-whatsapp"></i> Need Help?
                    </a>
                </div>
                
                <!-- Footer -->
                <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #eee; font-size: 12px; color: #999; text-align: center;">
                    <p style="margin: 0;">Fresh Wave Uganda - Quality Produce Delivered Fresh!</p>
                    <p style="margin: 3px 0 0;">
                        📞 +256 745 942 209 | 📧 wavefresh348@gmail.com
                    </p>
                </div>
            </div>
        </div>
    `;
    
    const existingModal = document.getElementById('paymentInstructionsModal');
    if (existingModal) existingModal.remove();
    
    const modalDiv = document.createElement('div');
    modalDiv.id = 'paymentInstructionsModal';
    modalDiv.innerHTML = modalHtml;
    document.body.appendChild(modalDiv);
    
    // Focus the reference input
    setTimeout(() => {
        const refInput = document.getElementById('transactionReferenceInput');
        if (refInput) refInput.focus();
    }, 500);
    
    console.log("✅ Payment instructions modal displayed");
}

function closePaymentInstructionsModal() {
    const modal = document.getElementById('paymentInstructionsModal');
    if (modal) modal.remove();
    console.log("❌ Payment instructions modal closed");
}

// ========== FIXED: ADD TO PENDING QUEUE ==========
// ========== DASHBOARD ==========
function loadDashboard(){
 const content=document.getElementById("dashboardContent");if(!content)return;
 let orders=readStoredArray("all_orders");
 if(!orders.length){content.innerHTML='<div class="empty-orders"><h3>No orders saved in this browser yet</h3><p>After checkout, you can return here on this same device to see your order requests.</p><button class="btn-primary" onclick="showProducts()">Browse produce</button></div>';return;}
 const list=document.createElement("div");list.className="local-order-list";
 orders.slice().reverse().forEach(order=>{const card=document.createElement("article");card.className="local-order-card";const title=document.createElement("h3");title.textContent="Order "+(order.order_number||order.orderNumber||"");const status=document.createElement("p");status.textContent="Status: "+(order.order_status||"pending");const amount=document.createElement("p");amount.textContent="Total: UGX "+Number(order.total||0).toLocaleString();const date=document.createElement("p");date.textContent="Placed: "+new Date(order.created_at||order.date||Date.now()).toLocaleString();const track=document.createElement("button");track.type="button";track.className="btn-secondary";track.textContent="View status";track.addEventListener("click",()=>trackOrder(order.order_number||order.orderNumber));card.append(title,status,amount,date,track);list.appendChild(card);});content.replaceChildren(list);
}
function trackOrder(orderNumber) {
  const trackInput = document.getElementById("trackOrderNumber");
  if (trackInput) trackInput.value = orderNumber;
  showTracking();
  setTimeout(() => trackOrderAdvanced(), 500);
}

function reorderOrder(orderNumber) {
  const orders = JSON.parse(localStorage.getItem("all_orders") || "[]");
  const order = orders.find(
    (o) => (o.order_number || o.orderNumber) === orderNumber,
  );
  if (order && order.items) {
    order.items.forEach((item) => {
      const product = products.find((p) => p.name === item.name);
      if (product) addToCart(item.name, product.price);
    });
    showNotification("Items added to cart!", "success");
    showProducts();
  }
}

// ========== TRACKING ==========
function trackOrderAdvanced(){
 const input=document.getElementById("trackOrderNumber"),number=(input?.value||"").trim().toUpperCase(),result=document.getElementById("trackResult");if(!result)return;
 if(!number){showNotification("Enter your order number","error");input?.focus();return;}
 let orders=[];try{orders=JSON.parse(localStorage.getItem("all_orders")||"[]");}catch(_){orders=[];}
 const order=orders.find(o=>String(o.order_number||o.orderNumber||"").toUpperCase()===number);
 if(!order){const message=document.createElement("div");message.className="tracking-result-card";const heading=document.createElement("h3");heading.textContent="Order not found";const text=document.createElement("p");text.textContent="Check the tracking code and try again. If you still need help, contact Fresh Wave on WhatsApp and share your code.";message.append(heading,text);result.replaceChildren(message);return;}
 displayFullOrderTracking(order);
}
function displayFullOrderTracking(order){
 const target=document.getElementById("trackResult");if(!target)return;
 const card=document.createElement("article");card.className="tracking-result-card";
 const heading=document.createElement("h2");heading.textContent="Order "+(order.order_number||order.orderNumber||"");
 const status=document.createElement("p");status.className="tracking-status";const raw=String(order.order_status||"pending").toLowerCase().replace(/[ -]/g,"");const labels={pending:"Request sent — awaiting Fresh Wave confirmation",confirmed:"Confirmed",preparing:"Being prepared",ready:"Ready for dispatch",onway:"On the way",delivered:"Delivered",cancelled:"Cancelled"};status.textContent="Order status: "+(labels[raw]||raw);
 const payment=document.createElement("p");payment.textContent="Payment: "+String(order.payment_status||"pending")+" (manual review may be required)";
 const date=document.createElement("p");date.textContent="Placed: "+new Date(order.created_at||order.date||Date.now()).toLocaleString();
 const address=document.createElement("p");address.textContent="Delivery address: "+(order.address||"Not provided");
 const list=document.createElement("ul");(Array.isArray(order.items)?order.items:[]).forEach(item=>{const li=document.createElement("li");li.textContent=(item.name||"Item")+" × "+Number(item.quantity||1)+" — UGX "+(Number(item.price||0)*Number(item.quantity||1)).toLocaleString();list.appendChild(li);});
 const total=document.createElement("strong");total.textContent="Total: UGX "+Number(order.total||0).toLocaleString();
 const note=document.createElement("p");note.className="tracking-note";note.textContent="This page does not have live rider GPS or access to the private Sheet. Contact Fresh Wave for the latest staff-confirmed status.";
 const help=document.createElement("a");help.href="https://wa.me/256764496110";help.target="_blank";help.rel="noopener";help.textContent="Ask Fresh Wave on WhatsApp";
 card.append(heading,status,payment,date,address,list,total,note,help);target.replaceChildren(card);
}
function shareOrderTracking(orderNumber) {
  const url =
    window.location.origin + window.location.pathname + "?track=" + orderNumber;
  navigator.clipboard.writeText("🚚 Track order #" + orderNumber + ": " + url);
  showNotification("Tracking link copied!", "success");
}

function refreshTracking() {
  const orderNumber = document
    .getElementById("trackOrderNumber")
    ?.value.trim()
    .toUpperCase();
  if (orderNumber) trackOrderAdvanced();
  else showNotification("Please enter an order number", "error");
}

// ========== WISHLIST ==========
function toggleWishlist(id,name,price,image,event){if(event)event.stopPropagation();
  const existingIndex = wishlist.findIndex((w) => w.id === id);
  if (existingIndex !== -1) {
    wishlist.splice(existingIndex, 1);
    showNotification(name + " removed from wishlist", "info");
  } else {
    wishlist.push({ id, name, price, image });
    showNotification(name + " added to wishlist!", "success");
  }
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  updateWishlistUI();
  filterProducts();
}

function updateWishlistUI() {
  const wishlistCount = document.getElementById("wishlistCount");
  if (wishlistCount) wishlistCount.textContent = wishlist.length;
}

function showWishlist(){
  const container = document.getElementById("wishlistItems");
  if (wishlist.length === 0) {
    container.innerHTML =
      '<div style="text-align:center; padding:40px;"><i class="fas fa-heart" style="font-size: 48px; color: #ccc;"></i><p style="margin-top: 15px; color: #666;">Your wishlist is empty</p><button onclick="closeWishlistModal(); showProducts();" style="background: #2e8b57; color: white; border: none; padding: 10px 25px; border-radius: 25px; margin-top: 15px; cursor: pointer;"><i class="fas fa-shopping-cart"></i> Start Shopping</button></div>';
  } else {
    container.innerHTML = wishlist
      .map(
        (item) =>
          '<div class="wishlist-item">' +
          '<img src="' +
          item.image +
          '" onerror="this.src=\'https://placehold.co/200x120/2e8b57/white?text=' +
          item.name +
          "'\">" +
          "<h4>" +
          item.name +
          "</h4>" +
          '<p style="color: #2e8b57; font-weight: bold;">UGX ' +
          item.price.toLocaleString() +
          "</p>" +
          '<button class="add-to-cart-btn" onclick="addToCart(\'' +
          item.name +
          "', " +
          item.price +
          '); closeWishlistModal();">Add to Cart</button>' +
          '<button onclick="removeFromWishlist(' +
          item.id +
          ')" style="background:#ff6b6b; color:white; border:none; padding:6px 15px; border-radius:20px; margin-top:8px; cursor:pointer; font-size:12px;"><i class="fas fa-trash"></i> Remove</button>' +
          "</div>",
      )
      .join("");
  }
  document.getElementById("wishlistModal").classList.add("active");
}

function closeWishlistModal() {
  document.getElementById("wishlistModal").classList.remove("active");
}

function removeFromWishlist(id) {
  wishlist = wishlist.filter((w) => w.id !== id);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  updateWishlistUI();
  showWishlist();
  filterProducts();
}

// ========== FAQ ==========
function loadFAQ() {
  const faqGrid = document.getElementById("faqGrid");
  if (!faqGrid) return;
  let filteredFAQs = faqData;
  if (currentFAQCategory !== "all")
    filteredFAQs = faqData.filter((faq) => faq.category === currentFAQCategory);
  const searchTerm =
    document.getElementById("faqSearchInput")?.value.toLowerCase().trim() || "";
  if (searchTerm)
    filteredFAQs = filteredFAQs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(searchTerm) ||
        faq.answer.toLowerCase().includes(searchTerm),
    );
  if (filteredFAQs.length === 0) {
    faqGrid.innerHTML =
      '<div style="grid-column:1/-1; text-align:center; padding:40px;"><i class="fas fa-search" style="font-size:48px; color:#999;"></i><p style="margin-top: 15px; color: #666;">No questions found.</p></div>';
    return;
  }
  faqGrid.innerHTML = filteredFAQs
    .map(
      (faq) =>
        '<div class="faq-item" data-category="' +
        faq.category +
        '">' +
        '<div class="faq-question" onclick="toggleFAQ(this)"><span>' +
        faq.question +
        '</span><i class="fas fa-chevron-down"></i></div>' +
        '<div class="faq-answer"><p>' +
        faq.answer +
        "</p></div>" +
        "</div>",
    )
    .join("");
}

function toggleFAQ(element) {
  const answer = element.nextElementSibling;
  const icon = element.querySelector("i");
  document.querySelectorAll(".faq-answer").forEach((item) => {
    if (item !== answer && item.classList.contains("active")) {
      item.classList.remove("active");
      const otherIcon = item.previousElementSibling.querySelector("i");
      if (otherIcon) otherIcon.style.transform = "rotate(0deg)";
    }
  });
  answer.classList.toggle("active");
  icon.style.transform = answer.classList.contains("active")
    ? "rotate(180deg)"
    : "rotate(0deg)";
}

function filterFAQ(category) {
  currentFAQCategory = category;
  document
    .querySelectorAll(".faq-cat-btn")
    .forEach((btn) => btn.classList.remove("active"));
  if (event && event.target) event.target.classList.add("active");
  loadFAQ();
}

function searchFAQ() {
  loadFAQ();
}

// ========== FLASH SALE ==========
function initFlashSaleTimer() {
  let end = localStorage.getItem("flashSaleEnd");
  if (!end) {
    end = Date.now() + 24 * 3600000;
    localStorage.setItem("flashSaleEnd", end);
  }
  function update() {
    const dist = parseInt(end) - Date.now();
    if (dist < 0) {
      localStorage.removeItem("flashSaleEnd");
      initFlashSaleTimer();
      return;
    }
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");
    if (hoursEl)
      hoursEl.textContent = Math.floor(dist / 3600000)
        .toString()
        .padStart(2, "0");
    if (minutesEl)
      minutesEl.textContent = Math.floor((dist % 3600000) / 60000)
        .toString()
        .padStart(2, "0");
    if (secondsEl)
      secondsEl.textContent = Math.floor((dist % 60000) / 1000)
        .toString()
        .padStart(2, "0");
  }
  update();
  setInterval(update, 1000);
}

function loadSaleProducts() {
  const saleItems = products.filter((p) => p.onSale === true);
  const container = document.getElementById("saleProducts");
  if (container) {
    container.innerHTML =
      saleItems.length === 0
        ? '<p style="text-align:center; color:white; padding:20px;">No products on sale at the moment</p>'
        : saleItems
            .map(
              (p) =>
                '<div class="product-card" style="background: white; border-radius: 15px; padding: 15px; text-align: center; position: relative; transition: transform 0.3s;">' +
                '<div class="sale-badge" style="position: absolute; top: 10px; left: 10px; background: #ff6b6b; color: white; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: bold;">-15%</div>' +
                '<img src="' +
                p.image +
                '" onerror="this.src=\'https://placehold.co/200x150/2e8b57/white?text=' +
                p.name +
                '\'" style="width: 100%; height: 150px; object-fit: cover; border-radius: 10px;">' +
                '<h4 style="margin: 10px 0 5px;">' +
                p.name +
                "</h4>" +
                '<div class="old-price" style="text-decoration: line-through; color: #999; font-size: 12px;">UGX ' +
                p.price.toLocaleString() +
                "</div>" +
                '<div class="sale-price" style="color: #ff6b6b; font-weight: bold; font-size: 18px;">UGX ' +
                p.salePrice.toLocaleString() +
                "</div>" +
                '<button class="add-to-cart-btn" onclick="addToCart(\'' +
                p.name +
                "', " +
                p.salePrice +
                ')" style="background: #2e8b57; color: white; border: none; padding: 10px; border-radius: 50px; cursor: pointer; width: 100%; margin-top: 8px; font-weight: 600;"><i class="fas fa-cart-plus"></i> Add to Cart</button>' +
                "</div>",
            )
            .join("");
  }
}

// ========== THEME ==========
function toggleTheme() {
  const themeText = document.getElementById("themeText");
  const themeIcon = document.querySelector(".theme-toggle i");
  if (document.body.classList.contains("dark-theme")) {
    document.body.classList.remove("dark-theme");
    localStorage.setItem("theme", "light");
    if (themeText) themeText.textContent = "Dark";
    if (themeIcon) themeIcon.className = "fas fa-moon";
  } else {
    document.body.classList.add("dark-theme");
    localStorage.setItem("theme", "dark");
    if (themeText) themeText.textContent = "Light";
    if (themeIcon) themeIcon.className = "fas fa-sun";
  }
}

function loadSavedTheme() {
  const savedTheme = localStorage.getItem("theme");
  const themeText = document.getElementById("themeText");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    if (themeText) themeText.textContent = "Light";
  }
}

function applyUserThemePref() {
  const pref = document.getElementById("userThemePref")?.value;
  if (pref === "dark") document.body.classList.add("dark-theme");
  else if (pref === "light") document.body.classList.remove("dark-theme");
}

// Built-in store assistant. It runs locally and does not call an AI service.
function addChatBubble(text,fromCustomer=false){const box=document.getElementById("chatMessages");if(!box)return;const bubble=document.createElement("div");bubble.className=fromCustomer?"chat-bubble chat-bubble-user":"chat-bubble chat-bubble-assistant";bubble.textContent=text;box.appendChild(bubble);box.scrollTop=box.scrollHeight;}
function normalizeChatText(text){return String(text||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim();}
function findChatProduct(question){const q=normalizeChatText(question);const aliases={tomato:"tomatoes",onion:"onions",pepper:"peppers",potato:"potatoes",irish:"potatoes",orange:"oranges",lemon:"lemons",tangerines:"tangerine",fig:"figs",kiwifruit:"kiwi",watermelons:"watermelon",pumpkins:"pumpkin",pea:"peas",banana:"bananas",plantain:"plantains",avocado:"avocado",mango:"mangoes",grape:"grapes",apple:"apples",strawberry:"strawberries",blueberry:"blueberries",raspberry:"raspberries",blackberry:"blackberries",cranberry:"cranberries",cabbages:"cabbage",mushroom:"mushrooms",cassavas:"cassava",yam:"yams",beans:"beans"};return products.find(p=>{const name=normalizeChatText(p.name.replace(/^fresh /i,""));if(name&&q.includes(name))return true;if(name.split(" ").some(token=>token.length>3&&(new RegExp("\\b"+token+"s?\\b").test(q)||new RegExp("\\b"+token.replace(/s$/,"")+"\\b").test(q))))return true;return Object.entries(aliases).some(([alias,target])=>new RegExp("\\b"+alias+"\\b").test(q)&&name.includes(target));});}
function getChatReply(question){
 const q=normalizeChatText(question);
 if(!q)return "Ask me about produce, prices, recipes, storage, ordering, delivery, or payment.";
 if(/^(hi|hello|hey|good morning|good afternoon|good evening|habari|oli otya)(\b|$)/.test(q))return "Hello! Welcome to Fresh Wave. I can help with produce, prices, simple food ideas, checkout, delivery, and payments. What can I help with?";
 if(/\b(thank|thanks|thank you|webale|cheers)\b/.test(q))return "You’re welcome! Let me know if you need help choosing something fresh.";
 if(/\b(who are you|what are you|your name|are you a bot)\b/.test(q))return "I’m the Fresh Wave Store Assistant. I’m a built-in helper with store information and produce tips, not a live person or an AI service.";
 if(/\b(help|what can you do|options|menu)\b/.test(q))return "I can check catalog prices, suggest simple produce recipes, share storage tips, explain checkout, delivery and manual payments, and help you contact our team.";
 if(/\b(recipe|cook|make for dinner|meal idea|what can i make)\b/.test(q))return "A few easy ideas: tomato and onion salad; sautéed spinach with garlic; roasted potatoes; or a fruit bowl with mango, banana, or berries. Tell me what ingredients you have for a more tailored idea. Follow a trusted recipe for cooking times and food safety.";
 if(/\b(how are you|how r u)\b/.test(q))return "I’m ready to help! Are you looking for produce, a price, delivery details, or a simple food idea?";
 if(/\b(account|register|sign up|login|log in)\b/.test(q))return "Sign in or create an account before checkout. We send a one-time code to your email; you do not need a password. Your profile and order history are saved with your account.";
 const product=findChatProduct(q);
 if(product){const price=Number(product.onSale?product.salePrice:product.price),unit=product.unit||"item",name=product.name.toLowerCase();if(/\b(available|stock|in stock|have|sell|carry)\b/.test(q))return product.name+" is listed in our catalog at UGX "+price.toLocaleString()+" per "+unit+". Please contact us to confirm today’s stock.";if(/\b(store|keep|fresh|last|ripe)\b/.test(q)){if(product.category==="berries")return "Keep berries refrigerated and unwashed; rinse them just before eating. Their storage life depends on freshness and refrigerator conditions.";if(/spinach|kale|lettuce|cabbage/.test(name))return "Keep leafy greens cool and dry in the refrigerator. Wash shortly before use and remove spoiled leaves.";if(/banana|plantain/.test(name))return "Keep bananas and plantains at room temperature while they ripen. Refrigeration can darken the peel.";if(/tomato/.test(name))return "Keep whole tomatoes at room temperature until ripe; refrigerate cut tomatoes.";if(/potato|cassava|yam|ginger|garlic|onion/.test(name))return "Store this produce in a cool, dry, well-ventilated place. Keep it away from dampness and discard any pieces that spoil.";return "Store whole fresh produce in a cool place suited to the item, and refrigerate cut produce in a covered container. Wash just before use and discard anything moldy or spoiled.";}return product.name+" is listed at UGX "+price.toLocaleString()+" per "+unit+(product.onSale?" (regular price UGX "+Number(product.price).toLocaleString()+")":"")+". Add it to your cart to order.";}
 if(/\b(berries|leafy greens|vegetables|fruit)\b/.test(q)&&/\b(available|stock|have|sell|carry)\b/.test(q)){const group=/berries/.test(q)?products.filter(p=>p.category==="berries"):products.filter(p=>p.category==="fruits"||p.category==="vegetables");return "Our catalog lists "+group.map(p=>p.name).join(", ")+". Please contact us to confirm today’s stock.";}
 if(/\b(price|prices|cost|how much|catalog|products|what do you sell)\b/.test(q)){if(/\b(all|list|catalog|products|what do you sell)\b/.test(q))return "We list "+products.map(p=>p.name).join(", ")+". Ask about any item for its current listed price.";return "Tell me the produce name and I’ll check its listed price.";}
 if(/\b(store|storage|keep fresh|how long|ripen)\b/.test(q))return "General tips: refrigerate leafy greens and berries, keep whole tomatoes and unripe bananas at room temperature, and wash produce just before using it. Storage life varies with ripeness and conditions; discard anything moldy or spoiled.";
 if(/\b(delivery|deliver|where|area|location|address|how long)\b/.test(q))return "We deliver in listed Kampala areas. Delivery is UGX 5,000 below UGX 50,000 and free for orders of UGX 50,000 or more. The site lists an estimate of 1–2 hours; our team confirms availability and timing.";
 if(/\b(payment|pay|airtel|mtn|momo|cash|pin|refund)\b/.test(q))return "Checkout offers manual Airtel Money (Till 7104763), MTN MoMo (Merchant 61967992), and Cash on Delivery. Never share your mobile money PIN. Staff verify transaction references manually; the site does not verify payment. For refunds, contact our team.";
 if(/\b(track|status|order number|where is my)\b/.test(q))return "After your order is confirmed, enter its tracking code under Check Order Status to see the latest order and payment state. For immediate help, WhatsApp us with the tracking code.";
 if(/\b(order|checkout|buy|purchase|cart)\b/.test(q))return "Add items to your cart, sign in or create an account, then enter your delivery details and choose Airtel Money, MTN Mobile Money or Cash on Delivery. Mobile Money references are checked by staff. Your tracking code is issued after your order is saved.";
 if(/\b(cancel|change|damaged|spoiled|bad quality|return|complaint|problem)\b/.test(q))return "Please contact Fresh Wave as soon as possible on WhatsApp at +256 764 496 110. Share your order number and explain the issue. For damaged produce, include a clear photo.";
 if(/\b(hours|open|opening|close|when are you open|time)\b/.test(q))return "The listed hours are Monday to Saturday, 6:00 AM–8:00 PM, and closed Sunday.";
 if(/\b(contact|phone|call|whatsapp|human|person|support)\b/.test(q))return "WhatsApp +256 764 496 110 or call +256 745 942 209. You can also use the Support section.";
 if(/\b(weather|news|today|current|latest)\b/.test(q))return "I don’t have live internet, weather, or news information. I can help with Fresh Wave products, prices, ordering, delivery, and general produce tips.";
 const words=q.split(" ").filter(w=>w.length>3);let best=null,bestScore=0;for(const faq of faqData){const terms=normalizeChatText(faq.question).split(" ");const score=words.reduce((total,word)=>total+(terms.some(term=>term===word||term.startsWith(word)||word.startsWith(term))?1:0),0);if(score>bestScore){bestScore=score;best=faq;}}if(best&&bestScore>=2)return best.answer;
 return "I can help with Fresh Wave products and prices, simple recipe and storage ideas, checkout, delivery, and payment. I don’t have live web access; for a person, WhatsApp +256 764 496 110.";
}
function sendChatMessage(){const input=document.getElementById("chatInput"),message=input?.value.trim();if(!message)return;addChatBubble(message,true);input.value="";input.focus();window.setTimeout(()=>addChatBubble(getChatReply(message)),180);}
function sendQuickMessage(topic){const prompts={products:"What products do you sell?",delivery:"How much does delivery cost?",payments:"What payment methods do you accept?",track:"How do I track an order?",help:"What can you help me with?",recipes:"Give me simple recipe ideas",storage:"How should I store fresh produce?"};const input=document.getElementById("chatInput");if(input)input.value=prompts[topic]||prompts.help;sendChatMessage();}
function transferToHuman() {
  window.open("https://wa.me/256764496110", "_blank");
}

// ========== PAGE INITIALIZATION ==========
document.addEventListener("DOMContentLoaded", function () {
  console.log("🌱 Fresh Wave loading...");
  console.log("📦 Products: " + products.length);
  console.log("📋 FAQs: " + faqData.length);

  // Initialize everything else
  initializeUserDatabase();
  checkLoginStatus();
  initHeroSlideshow();
  loadSavedTheme();
  updateCartUI();
  updateUserUI();
  updateWishlistUI();
  filterProducts();
  loadSaleProducts();
  initFlashSaleTimer();
  loadPricingTable();
  loadGallery();
  loadFAQ();

  // Profile image upload
  const profileImageInput = document.getElementById("profileImageInput");
  if (profileImageInput) {
    profileImageInput.addEventListener("change", function (e) {
      const file = e.target.files[0];
      if (file && currentUser) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          currentUser.profileImage = ev.target.result;
          updateUserData(currentUser);
          document.getElementById("profileImage").src = ev.target.result;
          showNotification("Profile picture updated!", "success");
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Contact form
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName")?.value || "";
      const phone = document.getElementById("contactPhone")?.value || "";
      const message = document.getElementById("contactMessage")?.value || "";
      const whatsappMsg =
        "📧 *New Contact Message*%0A%0A👤 Name: " +
        name +
        "%0A📱 Phone: " +
        phone +
        "%0A📝 Message: " +
        message;
      window.open(
        "https://wa.me/256764496110?text=" + encodeURIComponent(whatsappMsg),
        "_blank",
      );
      showNotification("Message sent! We'll reply soon.", "success");
      contactForm.reset();
    });
  }

  // Close modals on outside click
  window.onclick = function (event) {
    const modals = document.querySelectorAll(".modal, .modal-active");
    modals.forEach((modal) => {
      if (event.target === modal) modal.classList.remove("active");
    });
  };

  console.log("✅ Fresh Wave website ready!");
  console.log(
    "🔌 Database: " +
      "Google Sheets orders and local cart",
  );
  console.log(
    "👤 User: " +
      (currentUser ? currentUser.name || currentUser.email : "Not logged in"),
  );
  console.log("🛒 Cart items: " + cart.length);
});












