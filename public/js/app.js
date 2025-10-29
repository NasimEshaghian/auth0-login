const N8N_LOGIN = 'https://nasimmmmmmm.app.n8n.cloud/webhook/login';

document.getElementById('btn-login').onclick = () => {
  window.location.href = N8N_LOGIN;
};

document.getElementById('btn-logout').onclick = () => {
  localStorage.clear();
  updateUI();
};

// وقتی برگشتیم از n8n
if (location.search.includes('code=')) {
  fetch(location.href)
    .then(r => r.json())
    .then(data => {
      if (data.success) {
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('token', data.access_token);
        history.replaceState({}, '', '/');
        updateUI();
      }
    })
    .catch(() => alert('خطا در ورود'));
} else {
  updateUI();
}

function updateUI() {
  const user = localStorage.getItem('user');
  const isLoggedIn = !!user;

  document.getElementById('btn-login').classList.toggle('hidden', isLoggedIn);
  document.getElementById('btn-logout').classList.toggle('hidden', !isLoggedIn);
  document.getElementById('gated-content').classList.toggle('hidden', !isLoggedIn);

  if (isLoggedIn) {
    const u = JSON.parse(user);
    document.getElementById('name').textContent = u.name;
    document.getElementById('email').textContent = u.email;
    document.getElementById('avatar').src = u.picture;
    document.getElementById('token').textContent = localStorage.getItem('token');
  }
}
