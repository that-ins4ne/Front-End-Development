const container = document.getElementById('user-container');
const fetchBtn = document.getElementById('fetch-btn');

async function getUsers() {
    container.innerHTML = '<p class="status-msg">Loading users...</p>';

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) throw new Error('Network response was not ok');

        const data = await response.json();
        renderUsers(data);
    } catch (error) {
        container.innerHTML = `<p class="status-msg" style="color:red;">Error: ${error.message}</p>`;
    }
}

function renderUsers(users) {
    container.innerHTML = '';
    users.forEach(user => {
        const card = document.createElement('div');
        card.className = 'user-card';

        card.innerHTML = `
            <h3>${user.name}</h3>
            <p class="email">📧 ${user.email}</p>
            <p><strong>City:</strong> ${user.address.city}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
        `;
        container.appendChild(card);
    });
}

fetchBtn.addEventListener('click', getUsers);

getUsers();