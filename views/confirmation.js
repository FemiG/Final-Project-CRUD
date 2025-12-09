
async function loadBookingDetails() {
    const bookingId = localStorage.getItem('lastBookingId');

    if (!bookingId) {
        alert('No booking found');
        window.location.href = 'booking-page.html';
        return;
    }

    try {
        const response = await fetch(`/api/bookings/${bookingId}`, {
            credentials: 'same-origin'
        });

        if (response.ok) {
            const booking = await response.json();
            displayBookingDetails(booking);

            localStorage.removeItem('lastBookingId');
        } else if (response.status === 401) {
            window.location.href = 'login.html';
        } else {
            alert('Failed to load booking details');
            window.location.href = 'booking-page.html';
        }
    } catch (err) {
        console.error('Error loading booking:', err);
        alert('Error loading booking details');
        window.location.href = 'booking-page.html';
    }
}

function displayBookingDetails(booking) {
    if (booking.userId && booking.userId.name) {
        document.querySelector('[data-user-name]').textContent = booking.userId.name;
    }

    if (booking.tourId) {
        document.querySelector('[data-booking-tour]').textContent = booking.tourId.title || 'N/A';
        document.querySelector('[data-booking-location]').textContent = booking.tourId.location || 'TBD';
        document.querySelector('[data-booking-duration]').textContent = booking.tourId.duration || 'N/A';
    }

    document.querySelector('[data-booking-party]').textContent = booking.partySize || 1;

    const statusElement = document.querySelector('[data-booking-status]');
    statusElement.textContent = booking.status.charAt(0).toUpperCase() + booking.status.slice(1);
}

window.addEventListener('DOMContentLoaded', () => {
    loadBookingDetails();
});
