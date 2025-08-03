function getGitHubProfile() {
  const username = document.getElementById('usernameInput').value.trim();
  const profileSection = document.getElementById('profile');

  if (!username) {
    alert("Please enter a GitHub username.");
    return;
  }

  fetch(`https://api.github.com/users/${username}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("User not found");
      }
      return response.json();
    })
    .then(data => {
      document.getElementById('avatar').src = data.avatar_url;
      document.getElementById('name').textContent = data.name || data.login;
      document.getElementById('bio').textContent = data.bio || "No bio available.";
      document.getElementById('repos').textContent = data.public_repos;
      document.getElementById('followers').textContent = data.followers;
      document.getElementById('following').textContent = data.following;
      document.getElementById('company').textContent = data.company || "N/A";
      document.getElementById('location').textContent = data.location || "N/A";
      document.getElementById('profileLink').href = data.html_url;

      profileSection.classList.remove('hidden');
    })
    .catch(error => {
      alert("User not found. Please try again.");
      profileSection.classList.add('hidden');
    });
}

// ✅ Enter key support
document.getElementById('usernameInput').addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    getGitHubProfile();
  }
});
