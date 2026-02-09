
async function fetchGitHubUser(username) {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) {
        throw new Error('User not found');
    }
    return await response.json();
}

function renderUser(user) {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `
        <div class="card mt-4" style="width: 22rem;">
            <img src="${user.avatar_url}" class="card-img-top" alt="Avatar">
            <div class="card-body">
                <h5 class="card-title">${user.name || user.login}</h5>
                <p class="card-text">
                    <strong>Username:</strong> ${user.login}<br>
                    <strong>Bio:</strong> ${user.bio || 'N/A'}<br>
                    <strong>Location:</strong> ${user.location || 'N/A'}<br>
                    <strong>Public Repos:</strong> ${user.public_repos}<br>
                    <strong>Followers:</strong> ${user.followers}
                </p>
                <a href="${user.html_url}" target="_blank" class="btn btn-primary">View Profile</a>
            </div>
        </div>
    `;
}

function renderError(message) {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `
        <div class="alert alert-danger mt-4" role="alert">
            ${message}
        </div>
    `;
}

async function searchUser() {
    const username = document.getElementById('username').value.trim();
    if (!username) {
        renderError('Please enter a GitHub username.');
        return;
    }
    renderError('Loading...');
    try {
        const user = await fetchGitHubUser(username);
        renderUser(user);
    } catch (error) {
        renderError(error.message);
    }
}