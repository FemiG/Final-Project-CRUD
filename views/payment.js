
let currentTour = null;

function getTourIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('tourId');
}

async function loadTourDetails() {
    const tourId = getTourIdFromURL();

    if (!tourId) {
        alert('No tour selected');
        window.location.href = 'booking-page.html';
        return;
    }

    try {
        const response = await fetch(`/api/tours/${tourId}`, {
            credentials: 'same-origin'
        });

        if (response.ok) {
            currentTour = await response.json();
            displayTourDetails(currentTour);
        } else if (response.status === 401) {
            window.location.href = 'login.html';
        } else {
            alert('Failed to load tour details');
            window.location.href = 'booking-page.html';
        }
    } catch (err) {
        console.error('Error loading tour:', err);
        alert('Error loading tour details');
        window.location.href = 'booking-page.html';
    }
}

function displayTourDetails(tour) {
    document.querySelector('[data-tour-title]').textContent = tour.title;
    document.querySelector('[data-tour-description]').textContent = tour.description || '';
    document.querySelector('[data-tour-location]').innerHTML = `<strong>Location:</strong> ${tour.location || 'TBD'}`;
    document.querySelector('[data-tour-duration]').innerHTML = `<strong>Duration:</strong> ${tour.duration || 'N/A'}`;

    updatePricing();
}

function updatePricing() {
    if (!currentTour) return;

    const partySize = parseInt(document.getElementById('partySize').value) || 1;
    const basePrice = currentTour.price || 0;
    const subtotal = basePrice * partySize;
    const tax = subtotal * 0.10; // 10% tax
    const total = subtotal + tax;

    document.querySelector('[data-tour-price]').textContent = `$${basePrice.toFixed(2)}`;
    document.querySelector('[data-subtotal]').textContent = `$${subtotal.toFixed(2)}`;
    document.querySelector('[data-tax]').textContent = `$${tax.toFixed(2)}`;
    document.querySelector('[data-total]').textContent = `$${total.toFixed(2)}`;
}

document.getElementById('paymentForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const tourId = getTourIdFromURL();
    const partySize = parseInt(document.getElementById('partySize').value) || 1;

    try {
        const response = await fetch('/api/bookings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'same-origin',
            body: JSON.stringify({
                tourId: tourId,
                partySize: partySize,
                note: 'Booking from payment page'
            })
        });

        if (response.ok) {
            const booking = await response.json();
            localStorage.setItem('lastBookingId', booking._id);
            window.location.href = 'comfirmation-page.html';
        } else if (response.status === 401) {
            alert('Please log in to complete booking');
            window.location.href = 'login.html';
        } else {
            const error = await response.json();
            alert('Booking failed: ' + (error.error || 'Please try again'));
        }
    } catch (err) {
        console.error('Error creating booking:', err);
        alert('Error: ' + err.message);
    }
});

document.getElementById('partySize').addEventListener('input', updatePricing);

window.addEventListener('DOMContentLoaded', () => {
    loadTourDetails();
});
