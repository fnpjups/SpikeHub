// Authentication JavaScript for Login and SignUp pages

document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'Login.html') {
        setupLogin();
    } else if (currentPage === 'SignUp.html') {
        setupSignUp();
    }

    // Check if user is already logged in
    checkLoginStatus();
});

// Check if user is already logged in
async function checkLoginStatus() {
    try {
        const response = await fetch('/api/auth/check');
        const data = await response.json();
        
        if (data.loggedIn) {
            if (data.role === 'admin') {
                // Redirect admin to admin panel
                const currentPage = window.location.pathname.split('/').pop();
                if (currentPage === 'Login.html' || currentPage === 'SignUp.html') {
                    window.location.href = 'AdminPanel.html';
                }
            } else {
                // Regular user - redirect to home
                const currentPage = window.location.pathname.split('/').pop();
                if (currentPage === 'Login.html') {
                    window.location.href = 'index.html';
                }
            }
        }
    } catch (error) {
        console.error('Error checking login status:', error);
    }
}

// Setup login form
function setupLogin() {
    const loginForm = document.querySelector('#info');
    const submitBtn = document.getElementById('submit');

    submitBtn.addEventListener('click', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        if (!email || !password) {
            alert('Please enter both email and password');
            return;
        }

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.error || 'Login failed');
                return;
            }

            // Login successful
            if (data.user.role === 'admin') {
                window.location.href = 'AdminPanel.html';
            } else {
                window.location.href = 'index.html';
            }
        } catch (error) {
            alert('An error occurred. Please try again.');
            console.error('Login error:', error);
        }
    });
}

// Setup signup form
function setupSignUp() {
    const submitBtn = document.getElementById('submit');

    submitBtn.addEventListener('click', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name')?.value || '';
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        if (!name || !email || !password) {
            alert('Please enter name, email, and password');
            return;
        }

        try {
            const response = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.error || 'Sign up failed');
                return;
            }

            // Signup successful
            alert('Account created successfully! Redirecting...');
            if (data.user.role === 'admin') {
                window.location.href = 'AdminPanel.html';
            } else {
                // Redirect new users to profile page
                window.location.href = 'Profile.html';
            }
        } catch (error) {
            alert('An error occurred. Please try again.');
            console.error('Signup error:', error);
        }
    });
}
