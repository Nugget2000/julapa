document.addEventListener('DOMContentLoaded', () => {
    // Snowfall effect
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

    // Campaign Popup Logic
    const popup = document.getElementById('campaign-popup');
    if (popup) {
        // Show popup after 1.5 seconds
        setTimeout(() => {
            popup.style.display = 'flex';
        }, 1500);

        const closeBtn = document.querySelector('.close-popup');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                popup.style.display = 'none';
            });
        }

        const buyBtn = document.querySelector('.popup-cta');
        if (buyBtn) {
            buyBtn.addEventListener('click', (e) => {
                e.preventDefault();
                alert("Varför har apor aldrig fickpengar?\n\nFör att de äter upp alla bananer! 🍌\n\n(Och tyvärr har vi sålt slut på aporna också, så du får behålla dina pengar!)");
            });
        }
    }

    // Countdown Timer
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

    // Visitor Counter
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

    // Event listeners for CTA buttons
    const monkeyCta = document.querySelector('.cta-button:not(.popup-cta)[href="#"]');
    // The monkey CTA in the hero section. There are multiple .cta-button.
    // I need a way to distinguish the Monkey CTA and Hamster CTA.
    // I will use text content or href if possible, or add IDs in the HTML step.
    // Since I'm doing this step now, I will assume I will add IDs 'btn-buy-monkey' and 'btn-buy-hamster' in the next step.

    const monkeyBtn = document.getElementById('btn-buy-monkey');
    if (monkeyBtn) {
        monkeyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Tyvärr, aporna är slut för i år! 🎅🐒');
        });
    }

    const hamsterBtn = document.getElementById('btn-buy-hamster');
    if (hamsterBtn) {
        hamsterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Hamstrarna sover just nu! 🐹💤');
        });
    }
});
