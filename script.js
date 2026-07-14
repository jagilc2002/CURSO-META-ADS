/* =========================================
   ADSVENTAS — WORKSHOP PRESENCIAL — JS
   ========================================= */

// --- COUNTDOWN AL EVENTO ---
// FECHA DEL EVENTO: ajusta aquí si cambia la fecha (Viernes 21 de agosto, 2026)
(function initEventCountdown() {
    const eventDate = new Date('2026-08-21T09:00:00');
    const pad = n => String(Math.max(0, n)).padStart(2, '0');

    function tick() {
        const now = new Date();
        const diff = eventDate - now;

        const days = document.getElementById('cd-days');
        const hours = document.getElementById('cd-hours');
        const mins = document.getElementById('cd-mins');

        if (diff <= 0) {
            if (days) days.textContent = '00';
            if (hours) hours.textContent = '00';
            if (mins) mins.textContent = '00';
            return;
        }

        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);

        if (days) days.textContent = pad(d);
        if (hours) hours.textContent = pad(h);
        if (mins) mins.textContent = pad(m);
    }

    tick();
    setInterval(tick, 60000);
})();

// --- FAQ ACCORDION ---
function toggleFaq(btn) {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(openItem => openItem.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
}

// --- SMOOTH ANCHOR SCROLL ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId.length < 2) return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const navHeight = document.getElementById('navbar').offsetHeight;
            const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
            window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
    });
});

// =========================================
// CHECKOUT MODAL
// =========================================
const checkout = document.getElementById('checkout-modal');
const closeCheckout = document.getElementById('close-checkout');

// Todos los botones/links con la clase .abrir-checkout abren el cajón de pago.
// Así puedes agregar el CTA en cualquier sección (ej. "Todo lo que incluye")
// simplemente dándole class="abrir-checkout" — no hace falta tocar el JS.
document.querySelectorAll('.abrir-checkout').forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
        checkout.classList.add('active');
    });
});

closeCheckout.addEventListener('click', function () {
    checkout.classList.remove('active');
});

checkout.addEventListener('click', function (e) {
    if (e.target === checkout) {
        checkout.classList.remove('active');
    }
});

document.getElementById('checkout-pay-btn').addEventListener('click', function () {
    const email = document.getElementById('email').value.trim();
    const email2 = document.getElementById('email2').value.trim();
    const fullname = document.getElementById('fullname').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const card = document.getElementById('cardnumber').value.trim();
    const expiry = document.getElementById('expiry').value.trim();
    const cvv = document.getElementById('cvv').value.trim();

    if (email === '' || email2 === '' || fullname === '' || phone === '' || card === '' || expiry === '' || cvv === '') {
        alert('Por favor completa todos los campos requeridos.');
        return;
    }

    if (email !== email2) {
        alert('Los correos electrónicos no coinciden.');
        return;
    }

    alert('Formulario válido. Aquí puedes continuar con Stripe o PayPal.');
});

// --- Toggle Tarjeta / PayPal ---
const payCard = document.getElementById('pay-card');
const payPaypal = document.getElementById('pay-paypal');
const cardFields = document.getElementById('card-fields');
const paypalFields = document.getElementById('paypal-fields');
const paymentMsg = document.getElementById('payment-msg');

payCard.addEventListener('click', function () {
    payCard.classList.add('active');
    payPaypal.classList.remove('active');
    cardFields.style.display = 'block';
    paypalFields.style.display = 'none';
    paymentMsg.innerHTML = 'El método de pago seleccionado es <strong>Débito / Crédito</strong>';
});

payPaypal.addEventListener('click', function () {
    payPaypal.classList.add('active');
    payCard.classList.remove('active');
    cardFields.style.display = 'none';
    paypalFields.style.display = 'block';
    paymentMsg.innerHTML = 'El método de pago seleccionado es <strong>PayPal</strong>';
});