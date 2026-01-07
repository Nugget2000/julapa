document.addEventListener('DOMContentLoaded', () => {
    // Shared: Snowfall
    const snowContainer = document.getElementById('snow-container');
    if (snowContainer) {
        function createSnowflake() {
            const snowflake = document.createElement('div');
            snowflake.classList.add('snowflake');
            snowflake.innerHTML = '❄';
            snowflake.style.left = Math.random() * 100 + 'vw';
            snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
            snowflake.style.opacity = Math.random();
            snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';

            snowContainer.appendChild(snowflake);

            setTimeout(() => {
                snowflake.remove();
            }, 5000);
        }
        setInterval(createSnowflake, 100);
    }

    // Index only: Campaign Popup
    const popup = document.getElementById('campaign-popup');
    if (popup) {
        setTimeout(() => {
            popup.style.display = 'flex';
        }, 1500);

        const closeBtn = document.querySelector('.close-popup');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                popup.style.display = 'none';
            });
        }

        const popupCta = document.querySelector('.popup-cta');
        if (popupCta) {
             popupCta.addEventListener('click', (e) => {
                e.preventDefault();
                alert("Varför har apor aldrig fickpengar?\n\nFör att de äter upp alla bananer! 🍌\n\n(Och tyvärr har vi sålt slut på aporna också, så du får behålla dina pengar!)");
            });
        }
    }

    // Index only: Countdown Timer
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

    // Index only: Visitor Counter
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

    // Index only: Other CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(btn => {
        // Skip the popup CTA which we already handled
        if (btn.classList.contains('popup-cta')) return;

        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (btn.textContent.includes('Julapa')) {
                 alert('Tyvärr, aporna är slut för i år! 🎅🐒');
            } else if (btn.textContent.includes('Julhamster')) {
                 alert('Hamstrarna sover just nu! 🐹💤');
            }
        });
    });
});
