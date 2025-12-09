
async function loadTours() {
    try {
        const response = await fetch('/tours');

        if (response.ok) {
            const tours = await response.json();
            displayTours(tours);
            return tours;
        } else if (response.status === 401) {
            window.location.href = 'login.html';
        } else {
            console.error('Failed to load tours');
            return [];
        }
    } catch (err) {
        console.error('Error loading tours:', err);
        return [];
    }
}

function displayTours(tours) {
    const cardGrid = document.querySelector('.card-grid');

  

    cardGrid.innerHTML = '';


    tours.forEach(tour => {
        const tourCard = document.createElement('div');
        tourCard.className = 'tour-card';

        tourCard.innerHTML = `
            <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500" class="tour-img" alt="${tour.title}">
            <div class="card-details">
                <h4>${tour.title}</h4>
                ${tour.description ? `<p style="color: #ccc; font-size: 0.9rem; margin-bottom: 10px;">${tour.description}</p>` : ''}
                ${tour.location ? `<p><strong>Location:</strong> ${tour.location}</p>` : ''}
                ${tour.duration ? `<p><strong>Duration:</strong> ${tour.duration}</p>` : ''}
                <div style="color:white">★★★★★</div>
                <div class="price-row">
                    <span>from <strong>$${tour.price || 0}</strong></span>
                    <button class="btn-small" onclick="bookTour('${tour._id}')">Book</button>
                </div>
            </div>
        `;

        cardGrid.appendChild(tourCard);
    });
}

async function createTour(tourData) {
    try {
        const response = await fetch('/tours', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(tourData)
        });

        if (response.ok) {
            const newTour = await response.json();
            alert('Tour created successfully!');
            loadTours();
            return newTour;
        } else if (response.status === 401) {
            alert('You must be logged in to create a tour');
            window.location.href = 'login.html';
        } else {
            const error = await response.json();
            alert('Failed to create tour: ' + (error.error || 'Please try again'));
        }
    } catch (err) {
        alert('Error creating tour: ' + err.message);
    }
}

function bookTour(tourId) {
    window.location.href = `payment-page.html?tourId=${tourId}`;
}

window.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.card-grid')) {
        loadTours();
    }
});
