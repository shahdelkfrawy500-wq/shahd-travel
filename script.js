// 1. تبديل الفيديو بصورة لما يخلص
const vid = document.getElementById('heroVideo');
const img = document.getElementById('heroImage');
if (vid) {
    vid.onended = () => {
        vid.style.display = 'none';
        img.style.display = 'block';
    };
}

// 2. حركة الدول لما تضغطي عليها (تختفي)
const countriesGrid = document.getElementById('countriesGrid');
if (countriesGrid) {
    countriesGrid.addEventListener('click', function() {
        this.classList.add('activated-move');
    });
}

// 3. أنيميشن نبض للكلمات لما تضغطي عليها
const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
    link.addEventListener('click', function() {
        this.style.transform = 'scale(1.6)';
        setTimeout(() => {
            this.style.transform = 'scale(1.3) translateY(-10px)';
        }, 300);
    });
});
/ أنيميشن ظهور كروت المزايا بالتتابع
const featureCards = document.querySelectorAll('.feature-card');

const featureObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // إضافة تأخير بسيط (Delay) لكل كارت عشان يظهروا ورا بعض
            setTimeout(() => {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }, index * 200); 
        }
    });
}, { threshold: 0.1 });

featureCards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.6s ease-out";
    featureObserver.observe(card);
});