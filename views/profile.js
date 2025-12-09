
async function loadProfile() {
    try {
        const response = await fetch('/api/profile', {
            credentials: 'same-origin',
            redirect: 'manual'
        });

        if (response.type === 'opaqueredirect' || response.status === 302 || response.status === 0) {
            window.location.href = 'login.html';
            return;
        }

        if (response.ok) {
            const user = await response.json();
            displayProfile(user);
        } else if (response.status === 401) {
            window.location.href = 'login.html';
        } else {
            console.error('Error loading profile');
        }
    } catch (err) {
        console.error('Error:', err);
        window.location.href = 'login.html';
    }
}

function displayProfile(user) {
    const nameElements = document.querySelectorAll('[data-user-name]');
    nameElements.forEach(el => el.textContent = user.name);

    const emailElements = document.querySelectorAll('[data-user-email]');
    emailElements.forEach(el => el.textContent = user.email);

    const roleElements = document.querySelectorAll('[data-user-role]');
    roleElements.forEach(el => el.textContent = user.role || 'user');

   
}

async function loadBookings() {
    try {
        const response = await fetch('/api/bookings', {
            credentials: 'same-origin'
        });

        if (response.ok) {
            const bookings = await response.json();
            displayBookings(bookings);
        } else {
            console.error('Failed to load bookings');
        }
    } catch (err) {
        console.error('Error loading bookings:', err);
    }
}

function displayBookings(bookings) {
    const container = document.getElementById('bookings-container');

    if (bookings.length === 0) {
        container.innerHTML = '<p>You haven\'t booked any tours yet.</p>';
        return;
    }

    container.innerHTML = '';

    bookings.forEach(booking => {
        const bookingCard = document.createElement('div');
        bookingCard.style.cssText = 'background: #2a3a3d; padding: 15px; margin-bottom: 15px; border-radius: 8px;';

        const tourTitle = booking.tourId ? booking.tourId.title : 'Tour not found';
        const location = booking.tourId ? booking.tourId.location : 'N/A';
        const duration = booking.tourId ? booking.tourId.duration : 'N/A';
        const status = booking.status.charAt(0).toUpperCase() + booking.status.slice(1);

        bookingCard.innerHTML = `
            <h3 style="margin-bottom: 10px;">${tourTitle}</h3>
            <p><strong>Location:</strong> ${location}</p>
            <p><strong>Duration:</strong> ${duration}</p>
            <p><strong>Party Size:</strong> ${booking.partySize} people</p>
            <p><strong>Status:</strong> <span style="color: var(--primary-yellow);">${status}</span></p>
        `;

        container.appendChild(bookingCard);
    });
}

window.addEventListener('DOMContentLoaded', () => {
    loadProfile();
    loadBookings();
});
