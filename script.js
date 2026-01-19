function hashPassword(password) {
  // Simple hash simulation (for learning purposes)
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    hash = (hash << 5) - hash + password.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

function register() {
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const message = document.getElementById("message");

  if (!email || !password) {
    message.textContent = "❌ Please fill all fields";
    message.style.color = "red";
    return;
  }

  const hashedPassword = hashPassword(password);

  localStorage.setItem("user", JSON.stringify({
    email,
    password: hashedPassword
  }));

  message.textContent = "✅ Registration successful";
  message.style.color = "lightgreen";
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const message = document.getElementById("message");

  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    message.textContent = "❌ No user found";
    message.style.color = "red";
    return;
  }

  const hashedPassword = hashPassword(password);

  if (email === storedUser.email && hashedPassword === storedUser.password) {
    message.textContent = "✅ Login successful";
    message.style.color = "lightgreen";
  } else {
    message.textContent = "❌ Invalid credentials";
    message.style.color = "red";
  }
}
