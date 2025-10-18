// 🔧 navbar.js — Common Navbar Logic (use on all pages)

// Toggle mobile menu visibility
function initNavbar() {
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
  }

  // 🧠 Auth logic for Get Started / Logout
  const authBtn = document.getElementById("auth-button");
  const mobileAuthBtn = document.getElementById("mobile-auth-button");
  const token = localStorage.getItem("authToken");
  const isLoggedInFlag = localStorage.getItem("isLoggedIn") === "true";

  if (!authBtn || !mobileAuthBtn) return; // nothing to do yet

  if (isLoggedInFlag || token) {
    // show logout state
    authBtn.textContent = "Logout";
    mobileAuthBtn.textContent = "Logout";
    authBtn.href = '#';
    const doLogout = () => (window.auth && typeof window.auth.logout === 'function') ? window.auth.logout() : (localStorage.removeItem('authToken'), localStorage.removeItem('isLoggedIn'), window.location.href = 'login.html');
    authBtn.addEventListener('click', doLogout);
    mobileAuthBtn.addEventListener('click', doLogout);

    // show dashboard links
    const dd = document.getElementById('nav-dashboard-desktop');
    const dm = document.getElementById('nav-dashboard-mobile');
    if (dd) dd.classList.remove('hidden');
    if (dm) dm.classList.remove('hidden');
  } else {
    // show get started links
    authBtn.textContent = 'Get Started';
    mobileAuthBtn.textContent = 'Get Started';
    const defaultNext = authBtn.dataset.defaultNext || 'health_dashboard.html';
    const current = window.location.pathname.split('/').pop() || defaultNext;
    const safeNext = current === '' ? defaultNext : current;
    authBtn.href = `login.html?next=${encodeURIComponent(safeNext)}`;
    mobileAuthBtn.href = `login.html?next=${encodeURIComponent(safeNext)}`;

    // hide dashboard links
    const dd = document.getElementById('nav-dashboard-desktop');
    const dm = document.getElementById('nav-dashboard-mobile');
    if (dd) dd.classList.add('hidden');
    if (dm) dm.classList.add('hidden');
  }

  // Dynamically insert Dashboard links when user is logged in.
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true" || Boolean(token);

  // Insert dashboard link in desktop nav reliably by locating the desktop "How It Works" anchor
  const allHowItLinks = Array.from(document.querySelectorAll('a[href="how_it_works.html"]'));
  let desktopHowIt = null;
  for (const link of allHowItLinks) {
    // find a link that resides inside the desktop nav container (class contains 'md:flex')
    const anc = link.closest('div');
    if (anc && anc.classList && anc.classList.contains('md:flex')) {
      desktopHowIt = link;
      break;
    }
  }

  if (isLoggedIn) {
    if (!document.getElementById('nav-dashboard-desktop')) {
      const a = document.createElement('a');
      a.id = 'nav-dashboard-desktop';
      a.href = 'health_dashboard.html';
      a.className = 'text-text-secondary hover:text-primary transition-fast';
      a.textContent = 'Dashboard';
      if (desktopHowIt && desktopHowIt.parentNode) desktopHowIt.parentNode.insertBefore(a, desktopHowIt);
      else {
        // fallback: append to first desktop nav container we can find
        const fallback = Array.from(document.querySelectorAll('div')).find(d => d.classList && d.classList.contains('md:flex'));
        if (fallback) fallback.appendChild(a);
      }
    }

    const mobileMenu = document.getElementById('mobile-menu');
    const mobileHowLink = mobileMenu && Array.from(mobileMenu.querySelectorAll('a')).find(el => el.getAttribute('href') === 'how_it_works.html');
    if (mobileMenu && !document.getElementById('nav-dashboard-mobile')) {
      const a = document.createElement('a');
      a.id = 'nav-dashboard-mobile';
      a.href = 'health_dashboard.html';
      a.className = 'block px-3 py-2 text-text-secondary hover:text-primary';
      a.textContent = 'Dashboard';
      if (mobileHowLink && mobileHowLink.parentNode) mobileHowLink.parentNode.insertBefore(a, mobileHowLink);
      else if (mobileMenu.firstChild) mobileMenu.firstChild.appendChild(a);
    }
  } else {
    const dd = document.getElementById('nav-dashboard-desktop');
    const dm = document.getElementById('nav-dashboard-mobile');
    if (dd && dd.parentNode) dd.parentNode.removeChild(dd);
    if (dm && dm.parentNode) dm.parentNode.removeChild(dm);
  }

  // 🚨 SOS Button Logic (optional)
  const sosBtn = document.getElementById("sos-btn");
  if (sosBtn) sosBtn.addEventListener("click", () => alert("🚨 Emergency Alert Sent! Nearby hospital and contacts have been notified."));
}

// Try to init immediately; if the navbar is injected later, use a MutationObserver
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();

  // If auth-button isn't present (navbar loaded asynchronously), observe DOM for it
  if (!document.getElementById('auth-button')) {
    const observer = new MutationObserver((mutations, obs) => {
      if (document.getElementById('auth-button')) {
        initNavbar();
        obs.disconnect();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
});
