/* Login fixes: invalid credentials crashed on muser.id before the check,
   a stray "~" broke parsing, Login flag was set after redirect. */
const handlelogin = async (event) => {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const errorBox = document.getElementById("error");
  errorBox.textContent = "";
  try {
    const data = await BookFlix.api("/User");
    const muser = data.find((v) => v.user_email === email && v.user_password === password);
    if (!muser) { errorBox.textContent = "Invalid email or password."; return; }
    localStorage.setItem("User_id", muser.id);
    localStorage.setItem("Login", "true");
    window.location.href = "design.html";
  } catch (error) {
    errorBox.textContent = "Could not reach the server. Start json-server and try again.";
  }
};
document.getElementById("login").addEventListener("submit", handlelogin);
