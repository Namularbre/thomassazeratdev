'use strict';

/*
    Noise effect (little pixels) from the v1, with the ability to toggle it.
    The choice is kept in localStorage so it survives page changes.
 */
(
    function () {
        const STORAGE_KEY = 'effects';
        const NOISE_COUNT = 100;

        const container = document.querySelector('.noise-container');
        const toggleEffectsBtn = document.querySelector('#toggle-effects');

        if (!container || !toggleEffectsBtn) {
            throw new Error('noise-container or toggle-effects not found');
        }

        const intervalIds = [];

        function runEffects() {
            for (let i = 0; i < NOISE_COUNT; i++) {
                const intervalId = setInterval(() => {
                    const noise = document.createElement('div');
                    noise.className = 'noise';
                    noise.style.left = Math.random() * 100 + 'vw';
                    noise.style.top = Math.random() * 100 + 'vh';
                    container.appendChild(noise);

                    setTimeout(() => {
                        noise.remove();
                    }, 100);
                }, 200);

                intervalIds.push(intervalId);
            }
        }

        function removeEffects() {
            for (const intervalId of intervalIds) {
                clearInterval(intervalId);
            }

            intervalIds.length = 0;
            container.replaceChildren();
        }

        function readPreference() {
            try {
                const stored = localStorage.getItem(STORAGE_KEY);

                if (stored !== null) {
                    return stored === 'on';
                }
            } catch {
                // storage unavailable (private mode...), fallback to default
            }

            return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        }

        function savePreference(value) {
            try {
                localStorage.setItem(STORAGE_KEY, value ? 'on' : 'off');
            } catch {
                // nothing to do, the effect will just not be remembered
            }
        }

        let effectOn = readPreference();

        function render() {
            toggleEffectsBtn.setAttribute('aria-pressed', String(effectOn));
            toggleEffectsBtn.textContent = effectOn ? 'Effects: on' : 'Effects: off';
        }

        toggleEffectsBtn.addEventListener('click', () => {
            effectOn = !effectOn;
            savePreference(effectOn);

            if (effectOn) {
                runEffects();
            } else {
                removeEffects();
            }

            render();
        });

        if (effectOn) {
            runEffects();
        }

        render();
    }()
)
