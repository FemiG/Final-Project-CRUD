document.addEventListener('DOMContentLoaded', function() {

    const searchInput = document.getElementById('searchInput');
    const cards = document.querySelectorAll('.tour-card');
    if (searchInput) {

        searchInput.addEventListener('keyup', function(e) {
            const term = e.target.value.toLowerCase();
            cards.forEach(function(card) {
                const title = card.querySelector('h4')?.textContent.toLowerCase();

                if (title) {
                    if (title.indexOf(term) !== -1) {
                        card.style.display = "block"; 
                    } else {
                        card.style.display = "none"; 
                    }
                }
            });
        });
        const clearBtn = searchInput.nextElementSibling;
        if(clearBtn) {
            clearBtn.addEventListener('click', function() {
                searchInput.value = ''; 
                searchInput.dispatchEvent(new Event('keyup'));
            });
        }
    }
});