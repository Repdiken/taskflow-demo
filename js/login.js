const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault(); // stop page refresh

    window.location.href = "../index.html";
});