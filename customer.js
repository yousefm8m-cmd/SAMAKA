const themeToggle = document.getElementById("themeToggle");
let savedTheme = localStorage.getItem("samaka-theme");
if (savedTheme === "dark") {
document.body.classList.add("dark");
}
function updateTheme() {
themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
}
updateTheme();
themeToggle.addEventListener("click", function() {
document.body.classList.toggle("dark");
localStorage.setItem("samaka-theme", document.body.classList.contains("dark") ? "dark" : "light");
updateTheme();
});
const customerName = localStorage.getItem("samaka-name");
const customerPhone = localStorage.getItem("samaka-phone");
console.log("اسم العميل:", customerName);
console.log("رقم العميل:", customerPhone);
const map = L.map("map").setView([30.0444, 31.2357], 12);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);
let pickup = null;
let dropoff = null;
let pickupMarker = null;
let dropoffMarker = null;
let routeLine = null;
const pickupText = document.getElementById("pickupText");
const dropoffText = document.getElementById("dropoffText");
function createIcon(letter, color) {
return L.divIcon({
className: "",
html: `<div style="
background:${color};
color:white;
width:32px;
height:32px;
border-radius:50%;
display:grid;
place-items:center;
font-weight:bold;
border:3px solid white;
box-shadow:0 2px 8px #555;
">${letter}</div>`,
iconSize: [32, 32],
iconAnchor: [16, 16]
});
}
map.on("click", function(event) {
const lat = event.latlng.lat;
const lng = event.latlng.lng;
if (pickup === null) {
pickup = {
lat,
lng
};
pickupMarker = L.marker([lat, lng], {
icon: createIcon("A", "#16A34A")
}).addTo(map);
pickupText.textContent = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
}
else if (dropoff === null) {
dropoff = {
lat,
lng
};
dropoffMarker = L.marker([lat, lng], {
icon: createIcon("B", "#DC2626")
}).addTo(map);
dropoffText.textContent = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
routeLine = L.polyline([
[pickup.lat, pickup.lng],
[dropoff.lat, dropoff.lng]
], {
color: "#0284C7",
weight: 5,
dashArray: "8, 8"
}).addTo(map);
map.fitBounds(routeLine.getBounds(), {
padding: [40, 40]
});
}
else {
document.getElementById("message").textContent = "اضغط إعادة تحديد المواقع لاختيار نقاط جديدة.";
}
});
document.getElementById("resetMap").addEventListener("click", function() {
pickup = null;
dropoff = null;
if (pickupMarker) {
map.removeLayer(pickupMarker);
}
if (dropoffMarker) {
map.removeLayer(dropoffMarker);
}
if (routeLine) {
map.removeLayer(routeLine);
}
pickupMarker = null;
dropoffMarker = null;
routeLine = null;
pickupText.textContent = "لم يتم تحديد المكان بعد";
dropoffText.textContent = "لم يتم تحديد المكان بعد";
document.getElementById("message").textContent = "";
});
document.getElementById("myLocation").addEventListener("click", function() {
if (!navigator.geolocation) {
alert("المتصفح لا يدعم تحديد الموقع");
return;
}
navigator.geolocation.getCurrentPosition(
function(position) {
const lat = position.coords.latitude;
const lng = position.coords.longitude;
map.setView([lat, lng], 16);
},
function() {
alert("تعذر تحديد موقعك. اسمح للمتصفح باستخدام الموقع.");
}
);
});
document.getElementById("confirmOrder").addEventListener("click", function() {
const category = document.getElementById("category").value;
const description = document.getElementById("description").value.trim();
const receiverPhone = document.getElementById("receiverPhone").value.trim();
const phonePattern = /^01[0125][0-9]{8}$/;
const message = document.getElementById("message");
if (!pickup || !dropoff) {
message.textContent = "من فضلك حدد نقطتي الاستلام والتسليم";
return;
}
if (!category || !description) {
message.textContent = "من فضلك أكمل تفاصيل الطلب";
return;
}
if (!phonePattern.test(receiverPhone)) {
message.textContent = "رقم هاتف المستلم غير صحيح";
return;
}
console.log("اسم العميل:", customerName);
console.log("رقم العميل:", customerPhone);
console.log("نقطة الاستلام:", pickup);
console.log("نقطة التسليم:", dropoff);
console.log("نوع الحاجة:", category);
console.log("تفاصيل الطلب:", description);
console.log("رقم المستلم:", receiverPhone);
message.textContent = "اكتملت بيانات الطلب التجريبية. سيتم ربط إرسال الطلب بالمكتب في المرحلة القادمة.";
});