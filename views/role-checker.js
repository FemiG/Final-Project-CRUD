
async function updateNavForUserRole() {
    try {
        const response = await fetch('/api/profile', {
            credentials: 'same-origin'
        });

        if (response.ok) {
            const user = await response.json();

            const navBars = document.querySelectorAll('.nav-bar');

            navBars.forEach(nav => {
                const existingAdminLink = nav.querySelector('a[href="admin.html"]');

                if (user.role === 'admin' && !existingAdminLink) {
                    const adminLink = document.createElement('a');
                    adminLink.href = 'admin.html';

                    if (window.location.pathname.includes('admin.html')) {
                        adminLink.innerHTML = '<b>Admin</b>';
                    } else {
                        adminLink.textContent = 'Admin';
                    }

                    const logoutLink = nav.querySelector('a[href="/auth/logout"]');
                    if (logoutLink) {
                        nav.insertBefore(adminLink, logoutLink);
                    } else {
                        nav.appendChild(adminLink);
                    }
                } else if (user.role !== 'admin' && existingAdminLink) {
                    existingAdminLink.remove();
                }
            });
        }
    } catch (err) {
        console.error('Error checking user role:', err);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateNavForUserRole);
} else {
    updateNavForUserRole();
}
