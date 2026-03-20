// ========== SERVICES DATA ==========
const services = [
    // Haircuts
    { id: 1, name: "Classic Haircut", desc: "Precision cut & style", duration: "45 min", price: 800, category: "haircut", icon: "💇", badge: "Popular" },
    { id: 2, name: "Luxury Haircut", desc: "With head massage & styling", duration: "60 min", price: 1500, category: "haircut", icon: "✂️", badge: "Premium" },
    { id: 3, name: "Kids Haircut", desc: "For children under 12", duration: "30 min", price: 500, category: "haircut", icon: "👧", badge: "Kids" },
    { id: 4, name: "Beard Trim & Shape", desc: "Expert beard grooming", duration: "30 min", price: 600, category: "haircut", icon: "🧔", badge: "" },
    
    // Hair Color
    { id: 5, name: "Root Touch-up", desc: "Perfect coverage", duration: "60 min", price: 1800, category: "color", icon: "🎨", badge: "" },
    { id: 6, name: "Full Hair Color", desc: "Complete color transformation", duration: "90 min", price: 3500, category: "color", icon: "🌈", badge: "Trending" },
    { id: 7, name: "Balayage", desc: "Natural sun-kissed look", duration: "120 min", price: 5500, category: "color", icon: "✨", badge: "Premium" },
    { id: 8, name: "Highlights/Lowlights", desc: "Dimensional color", duration: "90 min", price: 4000, category: "color", icon: "⭐", badge: "" },
    
    // Styling
    { id: 9, name: "Blow Dry & Style", desc: "Voluminous blowout", duration: "45 min", price: 1200, category: "styling", icon: "💨", badge: "" },
    { id: 10, name: "Updo & Braiding", desc: "Elegant occasion styles", duration: "60 min", price: 2000, category: "styling", icon: "🎀", badge: "Special" },
    { id: 11, name: "Curling/Iron Styling", desc: "Perfect curls or waves", duration: "45 min", price: 1500, category: "styling", icon: "🌀", badge: "" },
    { id: 12, name: "Keratin Smoothing", desc: "Frizz-free straight look", duration: "150 min", price: 6500, category: "styling", icon: "✨", badge: "Best Seller" },
    
    // Treatments
    { id: 13, name: "Hair Spa", desc: "Deep conditioning & massage", duration: "60 min", price: 2200, category: "treatment", icon: "🌿", badge: "Relaxing" },
    { id: 14, name: "Keratin Treatment", desc: "Protein repair", duration: "120 min", price: 4800, category: "treatment", icon: "💎", badge: "" },
    { id: 15, name: "Scalp Detox", desc: "Cleanse & rejuvenate", duration: "45 min", price: 1800, category: "treatment", icon: "🧴", badge: "" },
    { id: 16, name: "Hot Oil Massage", desc: "Nourishing therapy", duration: "45 min", price: 1500, category: "treatment", icon: "🔥", badge: "" },
    
    // Bridal
    { id: 17, name: "Bridal Package", desc: "Haircut + Color + Styling", duration: "4 hours", price: 15000, category: "bridal", icon: "👰", badge: "Luxury" },
    { id: 18, name: "Bridal Makeup + Hair", desc: "Complete bridal look", duration: "3 hours", price: 12000, category: "bridal", icon: "💄", badge: "Premium" },
    { id: 19, name: "Pre-Wedding Glow", desc: "Spa + Treatment", duration: "2 hours", price: 5500, category: "bridal", icon: "✨", badge: "" },
    { id: 20, name: "Bridesmaid Package", desc: "Styling for bridal party", duration: "2 hours", price: 8000, category: "bridal", icon: "🌸", badge: "Group" }
];

let bookings = [];

// DOM Elements
const servicesGrid = document.getElementById('servicesGrid');
const bookingItemsDiv = document.getElementById('bookingItems');
const bookingTotalSpan = document.getElementById('bookingTotal');
const bookingBadge = document.getElementById('bookingBadge');
const bookingToggle = document.getElementById('bookingToggle');
const bookingSidebar = document.getElementById('bookingSidebar');
const closeBooking = document.getElementById('closeBooking');
const overlay = document.getElementById('overlay');
const toast = document.getElementById('toast');
const bookBtn = document.getElementById('bookBtn');
const clearBtn = document.getElementById('clearBtn');
const searchInput = document.getElementById('searchInput');
const priceFilter = document.getElementById('priceFilter');

// Format price in INR
function formatPrice(price) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(price);
}

// Render Services
function renderServices(category = 'all', searchTerm = '', priceRange = 'all') {
    let filtered = [...services];
    
    // Filter by category
    if (category !== 'all') {
        filtered = filtered.filter(s => s.category === category);
    }
    
    // Filter by search
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter(s => 
            s.name.toLowerCase().includes(term) || 
            s.desc.toLowerCase().includes(term)
        );
    }
    
    // Filter by price range
    if (priceRange !== 'all') {
        switch(priceRange) {
            case 'under1000':
                filtered = filtered.filter(s => s.price < 1000);
                break;
            case '1000-3000':
                filtered = filtered.filter(s => s.price >= 1000 && s.price <= 3000);
                break;
            case '3000-5000':
                filtered = filtered.filter(s => s.price > 3000 && s.price <= 5000);
                break;
            case 'above5000':
                filtered = filtered.filter(s => s.price > 5000);
                break;
        }
    }
    
    if (filtered.length === 0) {
        servicesGrid.innerHTML = '<div style="text-align: center; grid-column: 1/-1; padding: 3rem;"><h3>✨ No services found ✨</h3><p style="color: #8a8a8a;">Try different search or filter</p></div>';
        return;
    }
    
    servicesGrid.innerHTML = filtered.map(service => `
        <div class="service-card">
            <div class="service-icon">
                ${service.icon}
                ${service.badge ? `<div class="service-badge">${service.badge}</div>` : ''}
            </div>
            <div class="service-info">
                <h3 class="service-name">${service.name}</h3>
                <p class="service-desc">${service.desc}</p>
                <div class="service-duration">⏱️ ${service.duration}</div>
                <div class="service-price">${formatPrice(service.price)}</div>
                <button class="book-service" onclick="addToBooking(${service.id})">Book Now ✨</button>
            </div>
        </div>
    `).join('');
}

// Add to Booking
function addToBooking(serviceId) {
    const service = services.find(s => s.id === serviceId);
    if (!service) return;
    
    const existing = bookings.find(b => b.id === serviceId);
    if (existing) {
        existing.quantity += 1;
    } else {
        bookings.push({ ...service, quantity: 1 });
    }
    
    updateBookingUI();
    showToast(`✨ ${service.name} added to your appointment!`);
}

// Update Booking UI
function updateBookingUI() {
    const totalItems = bookings.reduce((sum, item) => sum + item.quantity, 0);
    bookingBadge.textContent = totalItems;
    
    if (bookings.length === 0) {
        bookingItemsDiv.innerHTML = '<p class="empty-booking">No services selected<br>Choose your luxury treatment ✨</p>';
        bookingTotalSpan.textContent = formatPrice(0);
        return;
    }
    
    bookingItemsDiv.innerHTML = bookings.map(item => `
        <div class="booking-item">
            <div class="booking-item-info">
                <h4>${item.name} ${item.icon}</h4>
                <div class="booking-item-price">${formatPrice(item.price)}</div>
            </div>
            <div class="booking-item-actions">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span style="min-width: 25px; text-align: center;">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="remove-item" onclick="removeFromBooking(${item.id})">🗑️</button>
            </div>
        </div>
    `).join('');
    
    const total = bookings.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    bookingTotalSpan.textContent = formatPrice(total);
}

// Update Quantity
function updateQuantity(serviceId, delta) {
    const itemIndex = bookings.findIndex(b => b.id === serviceId);
    if (itemIndex === -1) return;
    
    const newQuantity = bookings[itemIndex].quantity + delta;
    if (newQuantity <= 0) {
        bookings.splice(itemIndex, 1);
    } else {
        bookings[itemIndex].quantity = newQuantity;
    }
    
    updateBookingUI();
}

// Remove from Booking
function removeFromBooking(serviceId) {
    bookings = bookings.filter(b => b.id !== serviceId);
    updateBookingUI();
    showToast('Service removed from appointment');
}

// Clear All Bookings
function clearBookings() {
    if (bookings.length > 0) {
        bookings = [];
        updateBookingUI();
        showToast('All services cleared 🧹');
    }
}

// Book Appointment
function bookAppointment() {
    if (bookings.length === 0) {
        showToast('Please select at least one service to book 📅');
        return;
    }
    
    const total = bookings.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const servicesList = bookings.map(item => `${item.name} (${item.quantity}x)`).join(', ');
    
    showToast(`🎉 Appointment confirmed! Total: ${formatPrice(total)}. We'll contact you soon! ✨`);
    
    // Reset bookings
    bookings = [];
    updateBookingUI();
    closeBookingSidebar();
}

// Show Toast
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Sidebar Functions
function openBookingSidebar() {
    bookingSidebar.classList.add('open');
    overlay.classList.add('active');
}

function closeBookingSidebar() {
    bookingSidebar.classList.remove('open');
    overlay.classList.remove('active');
}

// Event Listeners
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.dataset.category;
        renderServices(category, searchInput.value, priceFilter.value);
    });
});

searchInput.addEventListener('input', (e) => {
    const activeCategory = document.querySelector('.nav-btn.active').dataset.category;
    renderServices(activeCategory, e.target.value, priceFilter.value);
});

priceFilter.addEventListener('change', (e) => {
    const activeCategory = document.querySelector('.nav-btn.active').dataset.category;
    renderServices(activeCategory, searchInput.value, e.target.value);
});

bookingToggle.addEventListener('click', openBookingSidebar);
closeBooking.addEventListener('click', closeBookingSidebar);
overlay.addEventListener('click', closeBookingSidebar);
bookBtn.addEventListener('click', bookAppointment);
clearBtn.addEventListener('click', clearBookings);

// Initialize
renderServices('all', '', 'all');
updateBookingUI();