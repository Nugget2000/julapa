document.addEventListener('DOMContentLoaded', () => {
    // Snowfall effect
    function createSnowflake() {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.textContent = '❄'; // Security: Use textContent
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
        snowflake.style.opacity = Math.random();
        snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';

        const snowContainer = document.getElementById('snow-container');
        if (snowContainer) {
            snowContainer.appendChild(snowflake);
            setTimeout(() => {
                snowflake.remove();
            }, 5000);
        }
    }

    // Only run snowfall if container exists
    if (document.getElementById('snow-container')) {
        setInterval(createSnowflake, 100);
    }

    // Campaign Popup Logic (Index only)
    const popup = document.getElementById('campaign-popup');
    if (popup) {
        // Show popup after 1.5 seconds
        setTimeout(() => {
            popup.style.display = 'flex';
        }, 1500);

        const closeBtn = document.getElementById('close-popup-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                popup.style.display = 'none';
            });
        }

        const popupBuyBtn = document.getElementById('popup-buy-btn');
        if (popupBuyBtn) {
            popupBuyBtn.addEventListener('click', (e) => {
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

    // Countdown Timer (Index only)
    const timerElement = document.getElementById('countdown-timer');
    if (timerElement) {
        let totalSeconds = 3600; // 1 hour

        function updateTimer() {
            if (totalSeconds <= 0) {
                timerElement.innerText = "00:00:00";
                return;
            }

            const h = Math.floor(totalSeconds / 3600);
            const m = Math.floor((totalSeconds % 3600) / 60);
            const s = totalSeconds % 60;

            timerElement.innerText =
                `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;

            totalSeconds--;
        }

        setInterval(updateTimer, 1000);
        updateTimer();
    }

    // Visitor Counter (Index only)
    const visitorElement = document.getElementById('visitor-count');
    if (visitorElement) {
        let currentVisitors = 142;

        function updateVisitors() {
            const change = Math.floor(Math.random() * 10) - 4;
            currentVisitors += change;
            if (currentVisitors < 50) currentVisitors = 50;
            if (currentVisitors > 500) currentVisitors = 500;
            visitorElement.innerText = currentVisitors;
        }

        setInterval(updateVisitors, 2500);
    }
});
