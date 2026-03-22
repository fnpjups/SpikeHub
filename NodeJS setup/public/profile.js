// Profile Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    checkAuthentication();
    loadUserProfile();
    setupEventListeners();
});

// Check if user is authenticated
async function checkAuthentication() {
    try {
        const response = await fetch('/api/auth/check');
        const data = await response.json();
        
        if (!data.loggedIn) {
            // User not logged in, redirect to login
            window.location.href = 'Login.html';
            return;
        }
    } catch (error) {
        console.error('Error checking authentication:', error);
        window.location.href = 'Login.html';
    }
}

// Load user profile information
async function loadUserProfile() {
    try {
        const response = await fetch('/api/auth/check');
        const data = await response.json();
        
        if (!data.loggedIn) {
            window.location.href = 'Login.html';
            return;
        }

        // Get full user details
        const userResponse = await fetch(`/api/users/${data.userId}`);
        if (!userResponse.ok) {
            throw new Error('Failed to load user profile');
        }

        const user = await userResponse.json();
        
        // Display user information
        document.getElementById('userName').textContent = user.name;
        document.getElementById('userEmail').textContent = user.email;
        
        const roleBadge = document.getElementById('userRole');
        roleBadge.textContent = user.role.toUpperCase();
        roleBadge.classList.add(user.role);

        // Show admin panel link if user is admin
        if (user.role === 'admin') {
            document.getElementById('adminLink').style.display = 'block';
        }
    } catch (error) {
        showMessage('Error loading profile: ' + error.message, 'error');
    }
}

// Setup event listeners
function setupEventListeners() {
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    // Delete account button
    document.getElementById('deleteAccountBtn').addEventListener('click', handleDeleteAccount);
}

// Handle logout
async function handleLogout() {
    if (!confirm('Are you sure you want to log out?')) {
        return;
    }

    try {
        const response = await fetch('/api/auth/logout', {
            method: 'POST'
        });

        if (!response.ok) {
            throw new Error('Logout failed');
        }

        showMessage('Logged out successfully. Redirecting...', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } catch (error) {
        showMessage('Error logging out: ' + error.message, 'error');
    }
}

// Handle delete account
async function handleDeleteAccount() {
    const confirmMessage = '⚠️ WARNING: This will permanently delete your account and all associated data. This action cannot be undone!\n\nAre you absolutely sure you want to delete your account?';
    
    if (!confirm(confirmMessage)) {
        return;
    }

    // Double confirmation
    const doubleConfirm = confirm('This is your last chance. Type OK to confirm deletion.');
    if (!doubleConfirm) {
        return;
    }

    try {
        // Get current user ID
        const checkResponse = await fetch('/api/auth/check');
        const checkData = await checkResponse.json();
        
        if (!checkData.loggedIn) {
            window.location.href = 'Login.html';
            return;
        }

        // Delete the account
        const response = await fetch(`/api/users/${checkData.userId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to delete account');
        }

        // Logout after deletion
        await fetch('/api/auth/logout', { method: 'POST' });

        showMessage('Account deleted successfully. Redirecting...', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    } catch (error) {
        showMessage('Error deleting account: ' + error.message, 'error');
    }
}

// Show message
function showMessage(message, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = message;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';

    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}
