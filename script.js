// Modal handling
const registerModal = document.getElementById('register-modal');
const loginModal = document.getElementById('login-modal');
const adminPanel = document.getElementById('admin-panel');
const adminLink = document.getElementById('admin-link');

adminLink.addEventListener('click', () => loginModal.style.display = 'block');

document.querySelectorAll('.close').forEach(close => {
    close.addEventListener('click', () => {
        registerModal.style.display = 'none';
        loginModal.style.display = 'none';
    });
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === registerModal) registerModal.style.display = 'none';
    if (e.target === loginModal) loginModal.style.display = 'none';
});

// Form validation and AJAX
document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('reg-username').value.trim();
    const password = document.getElementById('reg-password').value;
    const role = document.getElementById('reg-role').value.trim();
    const rank = document.getElementById('reg-rank').value.trim();
    const joinDate = document.getElementById('reg-join-date').value;

    if (!username || !password || !role || !rank || !joinDate) {
        showMessage('All fields are required', 'error');
        return;
    }

    if (password.length < 6) {
        showMessage('Password must be at least 6 characters', 'error');
        return;
    }

    try {
        const response = await fetch('register.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, role, rank, join_date: joinDate })
        });
        const result = await response.json();
        showMessage(result.message, result.success ? 'success' : 'error');
        if (result.success) {
            registerModal.style.display = 'none';
            document.getElementById('register-form').reset();
            loadMembers();
        }
    } catch (error) {
        showMessage('An error occurred. Please try again.', 'error');
    }
});

document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const password = document.getElementById('admin-password').value;

    if (!password) {
        showMessage('Password is required', 'error');
        return;
    }

    try {
        const response = await fetch('login.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password })
        });
        const result = await response.json();
        if (result.success) {
            adminPanel.style.display = 'block';
            loginModal.style.display = 'none';
            document.getElementById('login-form').reset();
            loadAdminData();
        } else {
            showMessage(result.message, 'error');
        }
    } catch (error) {
        showMessage('An error occurred. Please try again.', 'error');
    }
});

// Contact form
document.getElementById('contact-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.querySelector('#contact-form input[type="text"]').value.trim();
    const email = document.querySelector('#contact-form input[type="email"]').value.trim();
    const message = document.querySelector('#contact-form textarea').value.trim();

    if (!name || !email || !message) {
        showMessage('All fields are required', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }

    try {
        const response = await fetch('contact.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, message })
        });
        const result = await response.json();
        showMessage(result.message, result.success ? 'success' : 'error');
        if (result.success) {
            document.getElementById('contact-form').reset();
        }
    } catch (error) {
        showMessage('An error occurred. Please try again.', 'error');
    }
});

// Load data on page load
window.onload = () => {
    loadMembers();
    loadEvents();
    loadLeaderboard();
};

async function loadMembers() {
    try {
        const response = await fetch('get_members.php');
        const members = await response.json();
        const list = document.getElementById('members-list');
        list.innerHTML = members.map(m => `
            <div class="member-card">
                <img src="${m.profile_image}" alt="${m.username}" class="member-avatar">
                <div class="member-info">
                    <strong>${m.username}</strong> - ${m.role} (${m.rank})<br>
                    <small>Joined: ${new Date(m.join_date).toLocaleDateString()}</small>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading members:', error);
    }
}

async function loadEvents() {
    try {
        const response = await fetch('get_events.php');
        const events = await response.json();
        const list = document.getElementById('events-list');
        list.innerHTML = events.map(e => `
            <div>
                <strong>${e.event_name}</strong> - ${new Date(e.date).toLocaleDateString()}<br>
                <small>${e.description}</small>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading events:', error);
    }
}

async function loadLeaderboard() {
    try {
        const response = await fetch('get_leaderboard.php');
        const leaderboard = await response.json();
        const list = document.getElementById('leaderboard-list');
        list.innerHTML = leaderboard.map(l => `
            <div>
                <strong>${l.player_name}</strong><br>
                <small>Kills: ${l.kills} | Wins: ${l.wins} | Score: ${l.score}</small>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading leaderboard:', error);
    }
}

async function loadAdminData() {
    await loadAdminMembers();
    await loadAdminEvents();
}

async function loadAdminMembers() {
    try {
        const response = await fetch('get_members.php');
        const members = await response.json();
        const list = document.getElementById('admin-members');
        list.innerHTML = members.map(m => `
            <div class="admin-item">
                <span>${m.username} - ${m.role} (${m.rank})</span>
                <button class="btn-delete" onclick="deleteMember(${m.id})">Delete</button>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading admin members:', error);
    }
}

async function loadAdminEvents() {
    try {
        const response = await fetch('get_events.php');
        const events = await response.json();
        const list = document.getElementById('admin-events');
        list.innerHTML = events.map(e => `
            <div class="admin-item">
                <span>${e.event_name} - ${e.date}</span>
                <button class="btn-delete" onclick="deleteEvent(${e.id})">Delete</button>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading admin events:', error);
    }
}

// Admin functions
document.getElementById('add-member-btn').addEventListener('click', () => {
    const username = prompt('Enter username:');
    const password = prompt('Enter password:');
    const role = prompt('Enter role:');
    const rank = prompt('Enter rank:');
    const joinDate = prompt('Enter join date (YYYY-MM-DD):');

    if (username && password && role && rank && joinDate) {
        addMember(username, password, role, rank, joinDate);
    }
});

document.getElementById('add-event-btn').addEventListener('click', () => {
    const eventName = prompt('Enter event name:');
    const date = prompt('Enter date (YYYY-MM-DD):');
    const description = prompt('Enter description:');

    if (eventName && date && description) {
        addEvent(eventName, date, description);
    }
});

async function addMember(username, password, role, rank, joinDate) {
    try {
        const response = await fetch('add_member.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, role, rank, join_date: joinDate })
        });
        const result = await response.json();
        showMessage(result.message, result.success ? 'success' : 'error');
        if (result.success) loadAdminMembers();
    } catch (error) {
        showMessage('An error occurred. Please try again.', 'error');
    }
}

async function addEvent(eventName, date, description) {
    try {
        const response = await fetch('add_event.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ event_name: eventName, date, description })
        });
        const result = await response.json();
        showMessage(result.message, result.success ? 'success' : 'error');
        if (result.success) loadAdminEvents();
    } catch (error) {
        showMessage('An error occurred. Please try again.', 'error');
    }
}

async function deleteMember(id) {
    if (confirm('Are you sure you want to delete this member?')) {
        try {
            const response = await fetch('delete_member.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            });
            const result = await response.json();
            showMessage(result.message, result.success ? 'success' : 'error');
            if (result.success) {
                loadAdminMembers();
                loadMembers();
            }
        } catch (error) {
            showMessage('An error occurred. Please try again.', 'error');
        }
    }
}

async function deleteEvent(id) {
    if (confirm('Are you sure you want to delete this event?')) {
        try {
            const response = await fetch('delete_event.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            });
            const result = await response.json();
            showMessage(result.message, result.success ? 'success' : 'error');
            if (result.success) {
                loadAdminEvents();
                loadEvents();
            }
        } catch (error) {
            showMessage('An error occurred. Please try again.', 'error');
        }
    }
}

// Utility functions
function showMessage(message, type) {
    // Remove existing message
    const existingMessage = document.querySelector('.message');
    if (existingMessage) existingMessage.remove();

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        border-radius: 8px;
        color: white;
        font-weight: bold;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;

    if (type === 'success') {
        messageDiv.style.background = '#4CAF50';
    } else {
        messageDiv.style.background = '#f44336';
    }

    document.body.appendChild(messageDiv);

    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 3000);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


