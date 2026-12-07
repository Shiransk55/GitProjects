document.addEventListener('DOMContentLoaded', function () {
  const logoutLink = document.getElementById('logout-link');
  if (logoutLink) {
    logoutLink.addEventListener('click', function (event) {
      event.preventDefault();
      window.location.href = 'index.html';
    });
  }
});
