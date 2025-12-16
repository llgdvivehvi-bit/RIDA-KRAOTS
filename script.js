// قائمة بالمهارات التي ستظهر بالتدريج
const professions = [
    "جارٍ التشفير: 100%",
    "PHP Developer",
    "Bot Architecture Designer",
    "Security Analyst",
    "Code Wizard"
];

let professionIndex = 0;
let charIndex = 0;
const typingTextElement = document.getElementById('typing-text');
const speed = 70; // سرعة الكتابة بالمللي ثانية
const eraseSpeed = 50; // سرعة المسح

function type() {
    // إذا لم ينتهي من كتابة الجملة الحالية
    if (charIndex < professions[professionIndex].length) {
        typingTextElement.textContent += professions[professionIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, speed);
    } else {
        // انتهى من الكتابة، انتظر قليلاً ثم ابدأ المسح
        setTimeout(erase, 1500); 
    }
}

function erase() {
    // إذا لم تنتهي عملية المسح
    if (charIndex > 0) {
        typingTextElement.textContent = professions[professionIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, eraseSpeed);
    } else {
        // انتهت عملية المسح، انتقل إلى الجملة التالية
        professionIndex++;
        if (professionIndex >= professions.length) {
            professionIndex = 0; // العودة إلى البداية
        }
        // ابدأ الكتابة بعد تأخير بسيط
        setTimeout(type, 500); 
    }
}

// بدء التأثير عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    type();
});
