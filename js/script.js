// Подсветка и увеличение иконок
document.querySelectorAll('.icons img').forEach(icon => {
    icon.addEventListener('mouseenter', () => {
        icon.style.transform = 'scale(1.3) rotate(-5deg)';
        icon.style.filter = 'drop-shadow(0 0 10px #e67e22)';
    });

    icon.addEventListener('mouseleave', () => {
        icon.style.transform = 'scale(1) rotate(0deg)';
        icon.style.filter = 'drop-shadow(0 0 0 transparent)';
    });

    icon.addEventListener('click', () => {
        icon.animate([
            { transform: 'scale(1.3) rotate(-5deg)' },
            { transform: 'scale(1.4) rotate(5deg)' },
            { transform: 'scale(1.3) rotate(-5deg)' }
        ], {
            duration: 400,
            iterations: 1,
            easing: 'ease-out'
        });
    });
});

// Появление блоков при скролле
const faders = document.querySelectorAll('.fade-in');
const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };

const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('fade-in-visible');
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => appearOnScroll.observe(fader));

// Плавное появление при загрузке
window.addEventListener('load', () => {
    document.querySelectorAll('header, main').forEach(el => {
        el.style.opacity = 0;
        el.style.transition = 'opacity 1s ease';
        setTimeout(() => { el.style.opacity = 1; }, 200);
    });
});
