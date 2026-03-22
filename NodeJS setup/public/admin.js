// Admin Panel JavaScript

// Check if user is logged in as admin on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAdminAccess();
    loadUsers();
    setupEventListeners();
});

// Check admin access
async function checkAdminAccess() {
    try {
        const response = await fetch('/api/auth/check');
        const data = await response.json();
        
        if (!data.loggedIn || data.role !== 'admin') {
            alert('Access denied. Admin privileges required.');
            window.location.href = 'Login.html';
            return;
        }
    } catch (error) {
        console.error('Error checking admin access:', error);
        window.location.href = 'Login.html';
    }
}

// Load all users
async function loadUsers() {
    try {
        const response = await fetch('/api/admin/users');
        
        if (response.status === 401 || response.status === 403) {
            alert('Session expired. Please login again.');
            window.location.href = 'Login.html';
            return;
        }

        if (!response.ok) {
            throw new Error('Failed to load users');
        }

        const users = await response.json();
        displayUsers(users);
    } catch (error) {
        showMessage('Error loading users: ' + error.message, 'error');
    }
}

// Display users in table
function displayUsers(users) {
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = '';

    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No users found</td></tr>';
        return;
    }

    users.forEach(user => {
        const row = document.createElement('tr');
        const createdAt = new Date(user.createdAt).toLocaleDateString();
        const roleBadge = `<span class="role-badge ${user.role}">${user.role.toUpperCase()}</span>`;

        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${roleBadge}</td>
            <td>${createdAt}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit-btn" onclick="editUser('${user._id}')">Edit</button>
                    <button class="action-btn delete-btn" onclick="deleteUser('${user._id}', '${user.name}')">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Refresh button
    document.getElementById('refreshBtn').addEventListener('click', loadUsers);

    // Add user button
    document.getElementById('addUserBtn').addEventListener('click', () => {
        openModal('add');
    });

    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
            window.location.href = 'Login.html';
        } catch (error) {
            console.error('Logout error:', error);
        }
    });

    // Modal close buttons
    document.querySelector('.close').addEventListener('click', closeModal);
    document.getElementById('cancelBtn').addEventListener('click', closeModal);

    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        const modal = document.getElementById('userModal');
        if (event.target === modal) {
            closeModal();
        }
    });

    // Form submit
    document.getElementById('userForm').addEventListener('submit', handleFormSubmit);
}

// Open modal for add or edit
function openModal(mode, userId = null) {
    const modal = document.getElementById('userModal');
    const form = document.getElementById('userForm');
    const modalTitle = document.getElementById('modalTitle');
    const passwordInput = document.getElementById('userPassword');
    const passwordHelp = document.getElementById('passwordHelp');

    form.reset();
    document.getElementById('userId').value = '';

    if (mode === 'add') {
        modalTitle.textContent = 'Add New User';
        passwordInput.required = true;
        passwordHelp.style.display = 'none';
    } else {
        modalTitle.textContent = 'Edit User';
        passwordInput.required = false;
        passwordHelp.style.display = 'block';
        loadUserData(userId);
    }

    modal.style.display = 'block';
}

// Load user data for editing
async function loadUserData(userId) {
    try {
        const response = await fetch(`/api/admin/users/${userId}`);
        if (!response.ok) throw new Error('Failed to load user data');

        const user = await response.json();
        document.getElementById('userId').value = user._id;
        document.getElementById('userName').value = user.name;
        document.getElementById('userEmail').value = user.email;
        document.getElementById('userRole').value = user.role;
    } catch (error) {
        showMessage('Error loading user data: ' + error.message, 'error');
        closeModal();
    }
}

// Close modal
function closeModal() {
    document.getElementById('userModal').style.display = 'none';
    document.getElementById('userForm').reset();
}

// Handle form submit
async function handleFormSubmit(e) {
    e.preventDefault();

    const userId = document.getElementById('userId').value;
    const userData = {
        name: document.getElementById('userName').value,
        email: document.getElementById('userEmail').value,
        role: document.getElementById('userRole').value
    };

    const password = document.getElementById('userPassword').value;
    if (password) {
        userData.password = password;
    }

    try {
        let response;
        if (userId) {
            // Update user
            response = await fetch(`/api/admin/users/${userId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData)
            });
        } else {
            // Create user
            if (!password) {
                showMessage('Password is required for new users', 'error');
                return;
            }
            response = await fetch('/api/admin/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData)
            });
        }

        if (response.status === 401 || response.status === 403) {
            alert('Session expired. Please login again.');
            window.location.href = 'Login.html';
            return;
        }

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Operation failed');
        }

        showMessage(userId ? 'User updated successfully!' : 'User created successfully!', 'success');
        closeModal();
        loadUsers();
    } catch (error) {
        showMessage('Error: ' + error.message, 'error');
    }
}

// Edit user
async function editUser(userId) {
    openModal('edit', userId);
}

// Delete user
async function deleteUser(userId, userName) {
    if (!confirm(`Are you sure you want to delete user "${userName}"? This action cannot be undone.`)) {
        return;
    }

    try {
        const response = await fetch(`/api/admin/users/${userId}`, {
            method: 'DELETE'
        });

        if (response.status === 401 || response.status === 403) {
            alert('Session expired. Please login again.');
            window.location.href = 'Login.html';
            return;
        }

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to delete user');
        }

        showMessage('User deleted successfully!', 'success');
        loadUsers();
    } catch (error) {
        showMessage('Error: ' + error.message, 'error');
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
