
let slideIndex = 0;
function showSlides() {
    let slides = document.getElementsByClassName("slides");
    if (slides.length === 0) return; // لو ما في صور يتجاهل
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    slideIndex++;
    if (slideIndex > slides.length) {slideIndex = 1}    
    slides[slideIndex-1].style.display = "block";  
    setTimeout(showSlides, 3000); // تغيير الصورة كل 3 ثواني
}

document.addEventListener("DOMContentLoaded", () => {
    if (document.body.classList.contains("home")) {
        alert("أهلاً بك في فندق Loving Homes 🐾");
        showSlides();
    }

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
});


function sendContactForm(event) {
    event.preventDefault();
    alert("✅ تم إرسال رسالتك بنجاح، سنتواصل معك قريباً!");
}

function openInstagram() {
    // ينقلك مباشرة إلى صفحة تسجيل الدخول أو الحساب
    window.open("https://www.instagram.com/accounts/login/", "_blank");
}



function bookPackage(packageName) {
    alert("📦 لقد اخترت باقة: " + packageName + "\nسيتم تحويلك إلى صفحة الحجز.");
    window.location.href = "booking.html";
}


function confirmBooking(event) {
    event.preventDefault();
    alert("🎉 شكراً لك! تم استلام طلب الحجز وسنتواصل معك قريباً.");
}


function goHome() {
    window.location.href = "index.html";
}


function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}
