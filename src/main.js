import registerComponent from "./utils/componentRegistration.js";

registerComponent();

(function () {
    // noise effect (little pixels)
    document.addEventListener('DOMContentLoaded', () => {
        runEffects();
    });

    let intervalIds = [];

    function runEffects() {
        const content = document.querySelector('.noise-container');
        const scanLines = document.querySelector('.scanlines');
        for (let i = 0; i < 100; i++) {
            const refreshIntervalId = setInterval(() => {
                const noise = document.createElement('div');
                noise.className = 'noise';
                noise.style.left = Math.random() * 100 + 'vw';
                noise.style.top = Math.random() * 100 + 'vh';
                content.appendChild(noise);
                setTimeout(() => {
                    noise.remove();
                }, 100);

            }, 200);

            intervalIds.push(refreshIntervalId);
        }

        scanLines.classList.add('.scanlines');
        scanLines.classList.remove('.scanlines-none');
    }

    function removeEffects() {
        const noises = document.querySelectorAll('.noise');
        const noiseContainer = document.querySelector('.noise-container');
        const scanLines = document.querySelector('.scanlines');
        for (const noise of noises) {
            noise.remove();
        }

        for (const intervalId of intervalIds) {
            clearInterval(intervalId);
        }

        scanLines.classList.add('.scanlines-none');
        scanLines.classList.remove('.scanlines');
    }

    let effectOn = true;

    function toggleEffects() {
        if (effectOn) {
            effectOn = false;
            removeEffects();
        } else {
            effectOn = true;
            runEffects();
        }
    }

    const toggleEffectsBtn = document.querySelector('#toggle-effects');

    toggleEffectsBtn.addEventListener('click', toggleEffects);

}());
