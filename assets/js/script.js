document.addEventListener('DOMContentLoaded', () => {
    // Snowfall effect
    const snowContainer = document.getElementById('snow-container');
    if (snowContainer) {
        setInterval(() => {
            const snowflake = document.createElement('div');
            snowflake.classList.add('snowflake');
            snowflake.textContent = '❄'; // Security fix: Use textContent instead of innerHTML
            snowflake.style.left = Math.random() * 100 + 'vw';
            snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
            snowflake.style.opacity = Math.random();
            snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';
            snowContainer.appendChild(snowflake);
            setTimeout(() => snowflake.remove(), 5000);
        }, 100);
    }

    // Campaign Popup Logic
    const popup = document.getElementById('campaign-popup');
    if (popup) {
        setTimeout(() => { popup.style.display = 'flex'; }, 1500);

        const closeBtn = popup.querySelector('.close-popup');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => { popup.style.display = 'none'; });
        }

        const popupCta = popup.querySelector('.popup-cta');
        if (popupCta) {
            popupCta.addEventListener('click', (e) => {
                e.preventDefault();
                alert("Varför har apor aldrig fickpengar?\n\nFör att de äter upp alla bananer! 🍌\n\n(Och tyvärr har vi sålt slut på aporna också, så du får behålla dina pengar!)");
            });
        }
    }

    // Hero Buy Button
    const heroBuyBtn = document.getElementById('hero-buy-btn');
    if (heroBuyBtn) {
        heroBuyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Tyvärr, aporna är slut för i år! 🎅🐒');
        });
    }

    // Hamster Buy Button
    const hamsterBuyBtn = document.getElementById('hamster-buy-btn');
    if (hamsterBuyBtn) {
        hamsterBuyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Hamstrarna sover just nu! 🐹💤');
        });
    }

    // Countdown Timer
    const timerElement = document.getElementById('countdown-timer');
    if (timerElement) {
        let totalSeconds = 3600;
        const updateTimer = () => {
            if (totalSeconds <= 0) {
                timerElement.textContent = "00:00:00";
                return;
            }
            const h = Math.floor(totalSeconds / 3600);
            const m = Math.floor((totalSeconds % 3600) / 60);
            const s = totalSeconds % 60;
            timerElement.textContent = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
            totalSeconds--;
        };
        setInterval(updateTimer, 1000);
        updateTimer();
    }

    // Visitor Counter
    const visitorElement = document.getElementById('visitor-count');
    if (visitorElement) {
        let currentVisitors = 142;
        setInterval(() => {
            const change = Math.floor(Math.random() * 10) - 4;
            currentVisitors += change;
            if (currentVisitors < 50) currentVisitors = 50;
            if (currentVisitors > 500) currentVisitors = 500;
            visitorElement.textContent = currentVisitors;
        }, 2500);
    }
});
