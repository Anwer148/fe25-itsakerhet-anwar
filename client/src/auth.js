


export function setAuthToken(token) {
    sessionStorage.setItem('authToken', token);
}

export function getAuthToken() {
    return sessionStorage.getItem('authToken');
}

export function removeAuthToken() {
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('currentUser');
}

export function setCurrentUser(user) {
    sessionStorage.setItem('currentUser', JSON.stringify(user));
}

export function getCurrentUser() {
    const userStr = sessionStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
}

export function isAuthenticated() {
    return getAuthToken() !== null;
}


let inactivityTimer;
const TIMEOUT_MS = 15 * 60 * 1000; 

function resetInactivityTimer() {
    clearTimeout(inactivityTimer);
    if (isAuthenticated()) {
        inactivityTimer = setTimeout(() => {
            alert("Du har loggats ut automatiskt på grund av inaktivitet.");
            handleLogout();
        }, TIMEOUT_MS);
    }
}


window.addEventListener('mousemove', resetInactivityTimer);
window.addEventListener('keydown', resetInactivityTimer);
window.addEventListener('click', resetInactivityTimer);
window.addEventListener('scroll', resetInactivityTimer);

export function initNavigation() {
    const navMenu = document.getElementById('nav-menu');
    const currentUser = getCurrentUser();
    const token = getAuthToken();

    if (token) {
    navMenu.innerHTML = '';

    const welcomeSpan = document.createElement('span');
    welcomeSpan.textContent = `Välkommen, ${currentUser?.username || 'Användare'}!`;

    const dashLink = document.createElement('a');
    dashLink.href = '#/dashboard';
    dashLink.textContent = 'Dashboard';

    const logoutBtn = document.createElement('button');
    logoutBtn.id = 'logout-btn';
    logoutBtn.textContent = 'Logga ut';
    logoutBtn.addEventListener('click', handleLogout);

    navMenu.append(welcomeSpan, dashLink, logoutBtn);
    resetInactivityTimer();
}
}

export async function handleLogout() {
    removeAuthToken();
    sessionStorage.clear(); 
    window.location.hash = '/login';
    window.location.reload(); 
}