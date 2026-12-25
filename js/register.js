/* Register fixes: empty name/invalid email did not set formerr, duplicate
   emails allowed, form reloaded page, no redirect after success. */
const handleregister = async (event) => {
  if (event) event.preventDefault();
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmpassword = document.getElementById("confirmPassword").value;
  let formerr = false;
  const setErr = (id, msg) => { document.getElementById(id).textContent = msg; if (msg) formerr = true; };
  setErr("nameErr", !username ? "Please enter your name" : !/^[a-zA-Z ]+$/.test(username) ? "Please enter a valid username" : "");
  setErr("emailErr", !email ? "Please enter your email" : !/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,30}$/.test(email) ? "Please enter a valid email" : "");
  setErr("passErr", !password ? "Please enter your password" : password.length < 6 ? "Password must be at least 6 characters" : "");
  setErr("conpassErr", password !== confirmpassword ? "Passwords do not match" : "");
  if (formerr) return;
  try {
    const users = await BookFlix.api("/User");
    if (users.some((v) => v.user_email === email)) { setErr("emailErr", "This email is already registered. Please login."); return; }
    await BookFlix.api("/User", { method: "POST",
      body: JSON.stringify({ user_name: username, user_email: email, user_password: password }),
      headers: { "Content-Type": "application/json" } });
    window.location.href = "login.html";
  } catch (error) { setErr("emailErr", "Could not reach the server. Start json-server and try again."); }
};
document.getElementById("registerForm").addEventListener("submit", handleregister);
