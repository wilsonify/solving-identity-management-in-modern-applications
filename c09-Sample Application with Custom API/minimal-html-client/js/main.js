import { login, logout, handleCallback } from './auth.js';
const loginBtn = document.getElementById('login-btn');
console.debug('[main] loginBtn is:', loginBtn);
if (loginBtn) {
  loginBtn.addEventListener('click', () => {
    if (sessionStorage.getItem('access_token')) {
      logout(loginBtn);
    } else {
      login().catch((error) => console.error('[main] Login failed:', error));
    }
  });

  // Check for OIDC callback
  handleCallback(loginBtn).catch((error) => console.error('[main] Callback failed:', error));
} else {
  console.error('[main] Could not find login button in DOM');
}
