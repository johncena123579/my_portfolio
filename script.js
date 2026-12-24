// Hiệu ứng Navbar đổi nền khi cuộn chuột
window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 10px 30px -10px rgba(2,12,27,0.7)";
    } else {
        navbar.style.boxShadow = "none";
    }
});

// Hiệu ứng chữ gõ phím (Typing Effect)
const words = ["Game Developer", "Computer Vision Engineer", "Software Engineer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingTextElement = document.querySelector(".typing-text");
// Lưu lại phần chữ cố định
const staticText = "Sinh viên Khoa học Máy tính @ IUH | ";

function typeEffect() {
    const currentWord = words[wordIndex];
    let displayText = currentWord.substring(0, charIndex);
    
    typingTextElement.innerHTML = `${staticText} <span style="color: #64ffda">${displayText}</span><span class="cursor">_</span>`;

    if (!isDeleting && charIndex < currentWord.length) {
        charIndex++;
        setTimeout(typeEffect, 100);
    } else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(typeEffect, 50);
    } else {
        isDeleting = !isDeleting;
        let delay = isDeleting ? 2000 : 500;
        if (!isDeleting) {
            wordIndex = (wordIndex + 1) % words.length;
        }
        setTimeout(typeEffect, delay);
    }
}

// Bắt đầu hiệu ứng gõ phím sau khi tải trang
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(typeEffect, 1000);
});