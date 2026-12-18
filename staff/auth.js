/* SMG Ply & Decor - staff sign-in.
   Each account has a role and a SHA-256 fingerprint of its password (salt + username + ':' + PASSWORD in capitals).
   Passwords themselves are not stored here. To add or change an account, ask for new fingerprints. */
window.SMG_AUTH = (function () {
  var SALT = '02342a06120e7b6f8601de5a';
  var USERS = {"admin": {"role": "admin", "h": "afe2bff5135e8c65f7133286326c1e60d0e04f2768f70f832d377e40aa54310e"}, "staff": {"role": "staff", "h": "d4fda5cb9cfe0b4aabdf6ca607cc95f9edd27eb883f0980cb5111c9fcdeb9157"}};
  var KEY = 'smgStaff', DAYS = 30;
  var ROLE_NAME = { admin: 'Admin', staff: 'Staff' };
  function store(fn) { try { return fn(); } catch (e) { return null; } }
  function read() {
    var v = store(function () { return sessionStorage.getItem(KEY) || localStorage.getItem(KEY); });
    if (!v) return null;
    try {
      var o = JSON.parse(v), u = USERS[o.u];
      if (u && o.h === u.h && Date.now() - o.t < DAYS * 864e5) return { user: o.u, role: u.role, roleName: ROLE_NAME[u.role] };
    } catch (e) {}
    return null;
  }
  async function sha(s) {
    var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join('');
  }
  async function signIn(user, pw, keep) {
    user = String(user || '').trim().toLowerCase();
    var u = USERS[user]; if (!u) return false;
    var h = await sha(SALT + user + ':' + String(pw || '').trim().toUpperCase());
    if (h !== u.h) return false;
    var v = JSON.stringify({ u: user, h: h, t: Date.now() });
    store(function () { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); (keep ? localStorage : sessionStorage).setItem(KEY, v); });
    return true;
  }
  function signOut() { store(function () { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); }); }
  function guard(roles, next) {
    var s = read();
    if (!s || (roles && roles.indexOf(s.role) < 0)) {
      document.documentElement.style.display = 'none';
      location.replace('./?next=' + encodeURIComponent(next || ''));
      return null;
    }
    return s;
  }
  return { read: read, signIn: signIn, signOut: signOut, guard: guard };
})();
