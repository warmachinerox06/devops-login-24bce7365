document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");
  const response = await fetch("users.json");
  const data = await response.json();
  const user = data.users.find(u => u.username === username && u.password === password);
  if (user) {
    sessionStorage.setItem("name", user.name);
    sessionStorage.setItem("username", user.username);
    window.location.href = "dashboard.html";
  } else {
    message.textContent = "Invalid username or password";
    message.style.color = "red";
  }
});