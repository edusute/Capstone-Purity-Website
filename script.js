// --- Interactive Glass Simulator Logic ---
function simulateScan(type) {
    const rim = document.getElementById('demo-rim');
    const status = document.getElementById('scan-status');
    const liquid = document.getElementById('demo-liquid');
    
    // Reset state
    rim.className = 'rim-light'; 
    status.innerText = "Analyzing Fluid...";
    status.style.color = "#94a3b8"; // slate-400
    liquid.style.background = "rgba(186, 230, 253, 0.4)";

    // Delay for dramatic effect
    setTimeout(() => {
        if (type === 'clean') {
            rim.classList.add('status-safe');
            status.innerText = "Pure Water Detected";
            status.style.color = "#10b981"; // emerald-500
        } else {
            rim.classList.add('status-danger');
            status.innerText = "Contaminant Detected";
            status.style.color = "#ef4444"; // red-500
            // Make liquid look slightly murky on failure
            liquid.style.background = "rgba(200, 200, 200, 0.5)"; 
        }
    }, 1200);
}

// --- Scroll Animation Logic ---
document.addEventListener("DOMContentLoaded", function() {
    // Setup Intersection Observer for fade-in elements
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    // Attach observer to all elements with the fade-in class
    const sections = document.querySelectorAll('.fade-in-section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Trigger the hero section immediately on load
    setTimeout(() => {
        const heroSection = document.querySelector('#home .fade-in-section');
        if(heroSection) {
            heroSection.classList.add('is-visible');
        }
    }, 100);
});

// --- Navbar Scroll Effect ---
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        nav.style.boxShadow = 'none';
    }
});

// --- Bottom Button Actions ---
let currentModalType = null; // keep track for delivery message
let savedFormData = null; // preserve data for review

window.addEventListener('DOMContentLoaded', () => {
    const contactBtn = document.getElementById('contact-sales-btn');
    const personalBtn = document.getElementById('personal-order-btn');

    function openModal(type) {
        currentModalType = type;
        savedFormData = null;
        const overlay = document.getElementById('modal-overlay');
        const title = document.getElementById('modal-title');
        const form = document.getElementById('modal-form');
        const errorDiv = document.getElementById('modal-error');
        form.innerHTML = '';
        errorDiv.classList.add('hidden');
        errorDiv.innerText = '';

        // helper to add labeled field
        const addField = (labelText, fieldHtml) => {
            form.innerHTML += `
                <div class="space-y-1">
                    <label class="block text-xs font-semibold text-gray-700 uppercase tracking-wide">${labelText}</label>
                    ${fieldHtml}
                </div>
            `;
        };

        // start building form
        let html = '<div class="grid grid-cols-2 gap-3">';
        if (type === 'personal') {
            title.innerText = 'Order Details';
            html += '<div class="space-y-1"><label class="block text-xs font-semibold text-gray-700 uppercase tracking-wide">Full Name</label><input type="text" name="name" placeholder="Jane Doe" class="w-full px-3 py-2 border rounded text-sm" required /></div>';
        } else if (type === 'venue') {
            title.innerText = 'Contact Sales (Venue)';
            html += '<div class="space-y-1"><label class="block text-xs font-semibold text-gray-700 uppercase tracking-wide">Company Name</label><input type="text" name="company" placeholder="My Business LLC" class="w-full px-3 py-2 border rounded text-sm" required /></div>';
        }
        html += '</div>';
        form.innerHTML += html;
        addField('Contact (email or phone)', '<input type="text" name="contact" placeholder="you@example.com or 555-123-4567" class="w-full px-3 py-2 border rounded text-sm" required />');

        // address section - 3 columns
        form.innerHTML += '<div class="mt-3 pt-3 border-t space-y-2">';
        addField('Street Address', '<input type="text" name="street" placeholder="123 Main St" class="w-full px-3 py-2 border rounded text-sm" required />');
        let addressHtml = '<div class="grid grid-cols-3 gap-3">';
        addressHtml += '<div class="space-y-1"><label class="block text-xs font-semibold text-gray-700 uppercase tracking-wide">City</label><input type="text" name="city" placeholder="City" class="w-full px-3 py-2 border rounded text-sm" required /></div>';
        addressHtml += '<div class="space-y-1"><label class="block text-xs font-semibold text-gray-700 uppercase tracking-wide">State</label><select name="state" class="w-full px-3 py-2 border rounded text-sm" required><option value="">State</option><option>AL</option><option>AK</option><option>AZ</option><option>AR</option><option>CA</option><option>CO</option><option>CT</option><option>DE</option><option>FL</option><option>GA</option><option>HI</option><option>ID</option><option>IL</option><option>IN</option><option>IA</option><option>KS</option><option>KY</option><option>LA</option><option>ME</option><option>MD</option><option>MA</option><option>MI</option><option>MN</option><option>MS</option><option>MO</option><option>MT</option><option>NE</option><option>NV</option><option>NH</option><option>NJ</option><option>NM</option><option>NY</option><option>NC</option><option>ND</option><option>OH</option><option>OK</option><option>OR</option><option>PA</option><option>RI</option><option>SC</option><option>SD</option><option>TN</option><option>TX</option><option>UT</option><option>VT</option><option>VA</option><option>WA</option><option>WV</option><option>WI</option><option>WY</option></select></div>';
        addressHtml += '<div class="space-y-1"><label class="block text-xs font-semibold text-gray-700 uppercase tracking-wide">Country</label><select name="country" class="w-full px-3 py-2 border rounded text-sm" required><option value="">Country</option><option>United States</option><option>Canada</option><option>Mexico</option><option>United Kingdom</option><option>Australia</option><option>Other</option></select></div>';
        addressHtml += '</div>';
        form.innerHTML += addressHtml;
        form.innerHTML += '</div>';

        // payment section - 2 columns
        form.innerHTML += '<div class="mt-3 pt-3 border-t space-y-2">';
        let paymentHtml = '<div class="grid grid-cols-2 gap-3">';
        paymentHtml += '<div class="col-span-2 space-y-1"><label class="block text-xs font-semibold text-gray-700 uppercase tracking-wide">Card Number</label><input type="text" name="cardnumber" placeholder="1234 5678 9012 3456" class="w-full px-3 py-2 border rounded text-sm" required /></div>';
        paymentHtml += '<div class="col-span-2 space-y-1"><label class="block text-xs font-semibold text-gray-700 uppercase tracking-wide">Name on Card</label><input type="text" name="cardname" placeholder="Name on Card" class="w-full px-3 py-2 border rounded text-sm" required /></div>';
        paymentHtml += '<div class="space-y-1"><label class="block text-xs font-semibold text-gray-700 uppercase tracking-wide">Expiry (MM/YY)</label><input type="text" name="expiry" placeholder="MM/YY" class="w-24 px-3 py-2 border rounded text-sm" required /></div>';
        paymentHtml += '<div class="space-y-1"><label class="block text-xs font-semibold text-gray-700 uppercase tracking-wide">CVC</label><input type="text" name="cvc" placeholder="CVC" class="w-20 px-3 py-2 border rounded text-sm" required /></div>';
        paymentHtml += '</div>';
        form.innerHTML += paymentHtml;
        form.innerHTML += '</div>';

        overlay.classList.remove('hidden');
    }

    function closeModal() {
        const overlay = document.getElementById('modal-overlay');
        overlay.classList.add('hidden');
    }

    function validateData(form) {
        let valid = true;
        const errorDiv = document.getElementById('modal-error');
        errorDiv.classList.add('hidden');
        errorDiv.innerText = '';
        const inputs = form.querySelectorAll('input');
        const result = {};
        inputs.forEach(input => {
            const value = input.value.trim();
            let fieldValid = true;
            switch (input.name) {
                case 'name':
                case 'company':
                    fieldValid = /^[a-zA-Z0-9 ,.\-']+$/.test(value);
                    break;
                case 'contact':
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    const phonePattern = /^[0-9\-\s()+]+$/;
                    fieldValid = emailPattern.test(value) || phonePattern.test(value);
                    break;
                case 'street':
                case 'city':
                    fieldValid = value.length > 1;
                    break;
                case 'state':
                case 'country':
                    fieldValid = value !== '';
                    break;
                case 'cardnumber':
                    fieldValid = /^[0-9 ]{13,19}$/.test(value);
                    break;
                case 'cardname':
                    fieldValid = /^[a-zA-Z ]+$/.test(value);
                    break;
                case 'expiry':
                    fieldValid = /^(0[1-9]|1[0-2])\/\d{2}$/.test(value);
                    break;
                case 'cvc':
                    fieldValid = /^[0-9]{3,4}$/.test(value);
                    break;
            }
            if (!fieldValid) {
                valid = false;
                input.classList.add('border-red-500');
            } else {
                input.classList.remove('border-red-500');
            }
            result[input.name] = value;
        });
        if (!valid) {
            errorDiv.innerText = 'Please fill out the form correctly';
            errorDiv.classList.remove('hidden');
        }
        return valid ? result : null;
    }

    function showReview(data) {
        savedFormData = data;
        const form = document.getElementById('modal-form');
        const title = document.getElementById('modal-title');
        title.innerText = 'Review Information';
        let html = '<div class="space-y-3 text-sm">';
        const labels = {
            name: 'Full Name', company: 'Company', contact: 'Contact',
            street: 'Street', city: 'City', state: 'State', country: 'Country',
            cardnumber: 'Card #', cardname: 'Name on Card', expiry: 'Expiry', cvc: 'CVC'
        };
        for (let key in data) {
            if (!data[key]) continue;
            const label = labels[key] || (key.charAt(0).toUpperCase() + key.slice(1));
            html += `<div><strong>${label}:</strong> ${data[key]}</div>`;
        }
        html += '</div>';
        html += '<div class="flex justify-end space-x-2 mt-4">';
        html += '<button id="review-back" class="px-4 py-2 bg-gray-300 rounded">Edit</button>';
        html += '<button id="review-confirm" class="px-4 py-2 bg-blue-600 text-white rounded">Confirm</button>';
        html += '</div>';
        form.innerHTML = html;

        const backBtn = document.getElementById('review-back');
        backBtn.addEventListener('click', () => {
            // re-open modal with previous data
            openModal(currentModalType);
            const inputs = document.getElementById('modal-form').querySelectorAll('input, select');
            inputs.forEach(input => {
                if (data[input.name]) input.value = data[input.name];
            });
        });
        const confirmBtn = document.getElementById('review-confirm');
        confirmBtn.addEventListener('click', () => {
            // final success message
            let message = '<p class="text-center text-green-600 font-bold">Thank you for your purchase!</p>';
            if (currentModalType === 'personal') {
                const now = new Date();
                now.setDate(now.getDate() + 7);
                const delivery = now.toLocaleDateString();
                message += `<p class="text-center mt-2">Estimated delivery: ${delivery}</p>`;
            }
            const formEl = document.getElementById('modal-form');
            formEl.innerHTML = message;
            const submitBtn = document.getElementById('modal-submit');
            const closeBtn = document.getElementById('modal-close');
            if (submitBtn) submitBtn.classList.add('hidden');
            if (closeBtn) closeBtn.classList.add('hidden');
        });
    }

    if (contactBtn) {
        contactBtn.addEventListener('click', () => openModal('venue'));
    }

    if (personalBtn) {
        personalBtn.addEventListener('click', () => openModal('personal'));
    }

    const closeBtn = document.getElementById('modal-close');
    const closeX = document.getElementById('modal-close-x');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    if (closeX) {
        closeX.addEventListener('click', closeModal);
    }

    const submitBtn = document.getElementById('modal-submit');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            const form = document.getElementById('modal-form');
            const data = validateData(form);
            if (!data) return;
            showReview(data);
        });
    }
});