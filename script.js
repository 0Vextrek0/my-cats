function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // Можна додати різні символи сердечок для різноманіття
    const hearts = ['❤️', '💖', '💝', '💕', '💗'];
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];

    // Випадкова позиція по всьому екрану
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = Math.random() * 100 + "vh";

    // Випадковий розмір
    const size = Math.random() * 20 + 15; // від 15px до 35px
    heart.style.fontSize = size + "px";

    // Випадкова тривалість анімації
    const duration = Math.random() * 2 + 3; // від 3 до 5 секунд
    heart.style.animationDuration = duration + "s";

    document.body.appendChild(heart);

    // Видаляємо елемент з пам'яті після завершення анімації
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Створюємо сердечко кожні 300 мс
setInterval(createHeart, 300);