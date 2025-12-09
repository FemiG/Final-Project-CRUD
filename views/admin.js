
async function checkAdminAccess() {
    try {
        const response = await fetch('/api/profile', {
            credentials: 'same-origin'
        });

        if (response.ok) {
            const user = await response.json();
            if (user.role !== 'admin') {
                alert('Access denied. Admin only.');
                window.location.href = 'about.html';
            }
        } else {
            window.location.href = 'login.html';
        }
    } catch (err) {
        window.location.href = 'login.html';
    }
}

async function loadAdminTours() {
    try {
        const response = await fetch('/tours', {
            credentials: 'same-origin'
        });

        if (response.ok) {
            const tours = await response.json();
            displayAdminTours(tours);
        }
    } catch (err) {
        console.error('Error loading tours:', err);
    }
}

function displayAdminTours(tours) {
    const container = document.getElementById('adminToursList');

    if (tours.length === 0) {
        container.innerHTML = '<p>No tours available.</p>';
        return;
    }

    container.innerHTML = '';

    tours.forEach(tour => {
        const tourCard = document.createElement('div');
        tourCard.style.cssText = 'background: #2a3a3d; padding: 15px; margin-bottom: 15px; border-radius: 8px;';

        tourCard.innerHTML = `
            <h3>${tour.title}</h3>
            <p>${tour.description || 'No description'}</p>
            <p><strong>Location:</strong> ${tour.location}</p>
            <p><strong>Price:</strong> $${tour.price}</p>
            <p><strong>Duration:</strong> ${tour.duration || 'N/A'}</p>
            <p><strong>Capacity:</strong> ${tour.capacity || 'N/A'}</p>
            <div style="margin-top: 10px;">
                <button class="btn-yellow" style="width: auto; margin-right: 10px;" onclick="deleteTour('${tour._id}')">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;

        container.appendChild(tourCard);
    });
}

async function deleteTour(tourId) {
    if (!confirm('Are you sure you want to delete this tour?')) {
        return;
    }

    try {
        const response = await fetch(`/api/admin/tours/${tourId}`, {
            method: 'DELETE',
            credentials: 'same-origin'
        });

        if (response.ok) {
            alert('Tour deleted successfully');
            loadAdminTours();
        } else {
            const error = await response.json();
            alert('Failed to delete tour: ' + error.error);
        }
    } catch (err) {
        alert('Error: ' + err.message);
    }
}

async function loadAdminUsers() {
    try {
        const response = await fetch('/api/admin/users', {
            credentials: 'same-origin'
        });

        if (response.ok) {
            const users = await response.json();
            displayAdminUsers(users);
        }
    } catch (err) {
        console.error('Error loading users:', err);
    }
}

function displayAdminUsers(users) {
    const container = document.getElementById('adminUsersList');

    if (users.length === 0) {
        container.innerHTML = '<p>No users found.</p>';
        return;
    }

    container.innerHTML = '';

    users.forEach(user => {
        const userCard = document.createElement('div');
        userCard.style.cssText = 'background: #2a3a3d; padding: 15px; margin-bottom: 15px; border-radius: 8px;';

        const roleColor = user.role === 'admin' ? 'var(--primary-yellow)' : '#ccc';

        userCard.innerHTML = `
            <h4>${user.name}</h4>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Role:</strong> <span style="color: ${roleColor};">${user.role || 'user'}</span></p>
            <div style="margin-top: 10px;">
                <select id="role-${user._id}" style="width: auto; margin-right: 10px;">
                    <option value="user" ${user.role === 'user' ? 'selected' : ''}>User</option>
                    <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Admin</option>
                </select>
                <button class="btn-yellow" style="width: auto;" onclick="updateUserRole('${user._id}')">
                    Update Role
                </button>
            </div>
        `;

        container.appendChild(userCard);
    });
}

async function updateUserRole(userId) {
    const newRole = document.getElementById(`role-${userId}`).value;

    try {
        const response = await fetch(`/api/admin/users/${userId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'same-origin',
            body: JSON.stringify({ role: newRole })
        });

        if (response.ok) {
            alert('User role updated successfully');
            loadAdminUsers();
        } else {
            const error = await response.json();
            alert('Failed to update role: ' + error.error);
        }
    } catch (err) {
        alert('Error: ' + err.message);
    }
}

async function loadAdminBookings() {
    try {
        const response = await fetch('/api/admin/bookings', {
            credentials: 'same-origin'
        });

        if (response.ok) {
            const bookings = await response.json();
            displayAdminBookings(bookings);
        }
    } catch (err) {
        console.error('Error loading bookings:', err);
    }
}

function displayAdminBookings(bookings) {
    const container = document.getElementById('adminBookingsList');

    if (bookings.length === 0) {
        container.innerHTML = '<p>No bookings yet.</p>';
        return;
    }

    container.innerHTML = '';

    bookings.forEach(booking => {
        const bookingCard = document.createElement('div');
        bookingCard.style.cssText = 'background: #2a3a3d; padding: 15px; margin-bottom: 15px; border-radius: 8px;';

        const tourTitle = booking.tourId ? booking.tourId.title : 'Unknown Tour';
        const userName = booking.userId ? booking.userId.name : 'Unknown User';
        const userEmail = booking.userId ? booking.userId.email : 'N/A';

        bookingCard.innerHTML = `
            <h4>${tourTitle}</h4>
            <p><strong>User:</strong> ${userName} (${userEmail})</p>
            <p><strong>Party Size:</strong> ${booking.partySize} people</p>
            <p><strong>Status:</strong> <span style="color: var(--primary-yellow);">${booking.status}</span></p>
        `;

        container.appendChild(bookingCard);
    });
}

document.getElementById('showAddTourForm').addEventListener('click', () => {
    document.getElementById('addTourForm').style.display = 'block';
    document.getElementById('showAddTourForm').style.display = 'none';
});

document.getElementById('cancelAddTour').addEventListener('click', () => {
    document.getElementById('addTourForm').style.display = 'none';
    document.getElementById('showAddTourForm').style.display = 'block';
    document.getElementById('tourForm').reset();
});

document.getElementById('tourForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const tourData = {
        title: document.getElementById('tourTitle').value,
        description: document.getElementById('tourDescription').value,
        location: document.getElementById('tourLocation').value,
        price: parseFloat(document.getElementById('tourPrice').value),
        duration: document.getElementById('tourDuration').value,
        capacity: parseInt(document.getElementById('tourCapacity').value) || 20
    };

    try {
        const response = await fetch('/tours', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'same-origin',
            body: JSON.stringify(tourData)
        });

        if (response.ok) {
            alert('Tour created successfully!');
            document.getElementById('tourForm').reset();
            document.getElementById('addTourForm').style.display = 'none';
            document.getElementById('showAddTourForm').style.display = 'block';
            loadAdminTours();
        } else {
            const error = await response.json();
            alert('Failed to create tour: ' + (error.error || 'Please try again'));
        }
    } catch (err) {
        alert('Error: ' + err.message);
    }
});

window.addEventListener('DOMContentLoaded', () => {
    checkAdminAccess();
    loadAdminTours();
    loadAdminUsers();
    loadAdminBookings();
});
