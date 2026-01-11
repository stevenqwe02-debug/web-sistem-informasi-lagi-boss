document.getElementById("login-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  // Login sederhana
  if(user === "stevv" && pass === "ikanmandi") {
    document.getElementById("login-section").style.display = "none";
    document.getElementById("main-content").style.display = "block";
  } else {
    alert("Username atau password salah!");
  }
});

// Tombol logout
document.getElementById("logout").addEventListener("click", function() {
  document.getElementById("main-content").style.display = "none";
  document.getElementById("login-section").style.display = "block";
});