
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const loginData = {
            email: formData.get('email'),
            password: formData.get('password')
        };

        try {
            const response = await fetch('/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'same-origin',
                body: JSON.stringify(loginData)
            });

            if (response.redirected) {
                window.location.href = response.url;
            } else if (response.ok) {
                window.location.href = 'about.html';
            } else {
                const error = await response.json();
                alert('Login failed: ' + (error.error || 'Please try again'));
            }
        } catch (err) {
            alert('Error: ' + err.message);
        }
    });
}

if (document.getElementById('signupForm')) {
    document.getElementById('signupForm').addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const signupData = {
            name: formData.get('name'),
            email: formData.get('email'),
            password: formData.get('password')
        };

        try {
            const response = await fetch('/auth/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'same-origin',
                body: JSON.stringify(signupData)
            });

            if (response.redirected) {
                window.location.href = response.url;
            } else if (response.ok) {
                window.location.href = 'about.html';
            } else {
                const error = await response.json();
                alert('Signup failed: ' + (error.error || 'Please try again'));
            }
        } catch (err) {
            alert('Error: ' + err.message);
        }
    });
}

async function checkAuth() {
    try {
        const response = await fetch('/api/check-auth');
        if (response.ok) {
            const data = await response.json();
            return data.isLoggedIn;
        }
        return false;
    } catch (err) {
        return false;
    }
}

async function logout() {
    try {
        const response = await fetch('/auth/logout');
        if (response.ok || response.redirected) {
            window.location.href = 'login.html';
        }
    } catch (err) {
        alert('Error logging out: ' + err.message);
    }
}
