// Navigation script to dynamically update profile links based on login status
// This script updates profile buttons to point to Profile.html when user is logged in

document.addEventListener('DOMContentLoaded', async () => {
    await updateProfileLinks();
});

async function updateProfileLinks() {
    try {
        const response = await fetch('/api/auth/check');
        const data = await response.json();
        
        // Get all profile image buttons and their parent links
        // Look for links that contain Profile.png image
        const allLinks = document.querySelectorAll('a');
        
        allLinks.forEach(link => {
            const profileImg = link.querySelector('img[src*="Profile.png"]');
            if (profileImg) {
                if (data.loggedIn) {
                    // Change link to Profile.html if logged in
                    link.href = 'Profile.html';
                } else {
                    // Keep as Login.html if not logged in
                    link.href = 'Login.html';
                }
            }
        });
    } catch (error) {
        console.error('Error updating navigation:', error);
        // On error, keep links as Login.html
    }
}
