/* BookFlix shared helpers — one copy instead of the same
   auth-button / logout / menu code repeated in every page script. */
(function () {
  "use strict";
  var API_BASE = "http://localhost:3000";

  function api(path, options) {
    return fetch(API_BASE + path, options).then(function (res) {
      if (!res.ok) throw new Error("Request failed: " + res.status);
      return res.json();
    });
  }
  function isLoggedIn() { return localStorage.getItem("Login") === "true"; }
  function logout() {
    localStorage.setItem("Login", "false");
    localStorage.removeItem("User_id");
    renderAuthButton();
  }
  function renderAuthButton() {
    var slot = document.getElementById("dombtn");
    if (!slot) return;
    slot.innerHTML = isLoggedIn()
      ? '<a class="button2" href="#" id="bf-logout">Sign out</a>'
      : '<a class="button2" href="register.html">Register</a>';
    var btn = document.getElementById("bf-logout");
    if (btn) btn.addEventListener("click", function (e) { e.preventDefault(); logout(); });
  }
  function safeParse(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  window.BookFlix = { api: api, isLoggedIn: isLoggedIn, logout: logout, safeParse: safeParse, renderAuthButton: renderAuthButton };
  window.handlelogout = logout;
  window.handlereg = function () { window.location.href = "register.html"; };
  document.addEventListener("DOMContentLoaded", renderAuthButton);
})();
