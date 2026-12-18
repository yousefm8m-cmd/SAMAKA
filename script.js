let themeToggle = document.getElementById("themeToggle");
let savedTheme = localStorage.getItem("samaka-theme");
if (savedTheme === "dark") {
document.body.classList.add("dark");
}
function updateThemeButton() {
if (document.body.classList.contains("dark")) {
themeToggle.textContent = "☀️";
themeToggle.title = "تفعيل الوضع الفاتح";
} else {
themeToggle.textContent = "🌙";
themeToggle.title = "تفعيل الوضع الداكن";
}
}
updateThemeButton();
themeToggle.addEventListener("click", function() {
document.body.classList.toggle("dark");
let currentTheme = document.body.classList.contains("dark") ? "dark" : "light";
localStorage.setItem("samaka-theme", currentTheme);
updateThemeButton();
});
let loginForm = document.getElementById("loginForm");
let message = document.getElementById("message");
loginForm.addEventListener("submit", function(event) {
event.preventDefault();
let name = document.getElementById("name").value.trim();
let phone = document.getElementById("phone").value.trim();
if (name.length < 3) {
message.textContent = "من فضلك اكتب اسمك بشكل صحيح";
return;
}
let phonePattern = /^01[0125][0-9]{8}$/;
if (!phonePattern.test(phone)) {
message.textContent = "رقم الهاتف غير صحيح";
return;
}
localStorage.setItem("samaka-name", name);
localStorage.setItem("samaka-phone", phone);
message.textContent = "بياناتك صحيحة!";
setTimeout(function() {
window.location.href = "customer.html";
}, 500);
});