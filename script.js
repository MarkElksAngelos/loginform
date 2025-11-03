const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const loginLink = document.getElementById("login-link");
const signupLink = document.getElementById("signup-link");
const warning = document.querySelector(".warning-signup");
const warning2 = document.querySelector(".warning-login");

loginLink.addEventListener("click", (event) => {
  event.preventDefault();
  signupForm.style.display = "none";
  loginForm.style.display = "block";
});

signupLink.addEventListener("click", (event) => {
  event.preventDefault();
  loginForm.style.display = "none";
  signupForm.style.display = "block";
});





signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("new-username").value.trim();
  const email = document.getElementById("new-email").value.trim();
  const password = document.getElementById("new-password").value.trim();
  const emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  const passwordRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*\-]).{8,}$/;
  warning.textContent = "";
  warning.style.color = "red";
  warning.style.display = "none";

  if (!username || !email || !password) {
     warning.style.display = "block";
    warning.textContent = "Please fill all fields.";
    return;
  }
  if (!emailRegex.test(email)) {
    warning.style.display = "block";
    warning.textContent = "Invalid email format.";
    return;
  }
  if (!passwordRegex.test(password)) {
    warning.style.display = "block";
    warning.textContent =
      "Password must be at least 8 characters long and include an uppercase, lowercase, number, and special character.";
    return;
  }
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const existingUser = users.find(
    (user) => user.username === username || user.email === email
  );
  if (existingUser) {
    warning.style.display = "block";
    warning.textContent = "Username or Email already exists!";
    return;
  }
  users.push({ username, email, password });
  localStorage.setItem("users", JSON.stringify(users));
  warning.style.display = "block";
  warning.style.color = "green";
  warning.textContent = "Signup successful! You can now log in.";
  signupForm.reset();
  signupForm.style.display = "none";
  loginForm.style.display = "block";
});



loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const validUser = users.find(
    (user) => user.username === username && user.password === password
  );
  warning2.textContent = "";
  warning2.style.display = "none";
  if (validUser) {
    localStorage.setItem("currentUser", validUser.username);
    window.location.href = "welcome.html";
  } else {
    warning2.style.display = "block";
    warning2.textContent = "Invalid username or password!";
    warning2.style.color = "red";
  }
});
