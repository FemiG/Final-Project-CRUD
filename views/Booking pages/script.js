// script.js

// The ID from your screenshot
const TOUR_ID = '6930e1a4e30552471f1b0108'; 

document.addEventListener('DOMContentLoaded', () => {
    fetchTourData(TOUR_ID);
});

async function fetchTourData(id) {
    try {
        // Fetch from the backend we created in Step 1
        const response = await fetch(`http://localhost:3000/api/tour/${id}`);
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        renderTour(data);

    } catch (error) {
        console.error('Error fetching tour data:', error);
        document.getElementById('tour-title').innerText = "Error Loading Tour";
    }
}

function renderTour(data) {
    // 1. Map Title
    document.getElementById('tour-title').innerText = data.title;

    // 2. Map Description
    document.getElementById('tour-desc').innerText = data.description;

    // 3. Map Duration
    document.getElementById('tour-duration').innerText = data.duration;

    // 4. Map Location
    // The screenshot has a long location string, might want to truncate if too long
    document.getElementById('tour-location').innerText = data.location;

    // 5. Map Price
    // Formatting it to look like currency
    document.getElementById('tour-price').innerText = `$${data.price}`;

    // 6. Map Capacity logic to the input
    const riderInput = document.getElementById('rider-count');
    if (data.capacity) {
        riderInput.max = data.capacity;
    }
}