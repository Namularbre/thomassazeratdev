import registerComponent from "./utils/componentRegistration.js";

registerComponent();

(function () {
    // noise effect (little pixels)
    document.addEventListener('DOMContentLoaded', () => {
        runEffects();
    });

    const intervalIds: number[] = [];

    function runEffects(): void {
        const content = document.querySelector<HTMLElement>('.noise-container')!;
        const scanLines = document.querySelector<HTMLElement>('.scanlines')!;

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

    function removeEffects(): void {
        const noises = document.querySelectorAll('.noise');
        const scanLines = document.querySelector<HTMLElement>('.scanlines')!;

        for (const noise of noises) {
            noise.remove();
        }

        for (const intervalId of intervalIds) {
            clearInterval(intervalId);
        }

        intervalIds.length = 0;

        scanLines.classList.add('.scanlines-none');
        scanLines.classList.remove('.scanlines');
    }

    let effectOn = true;

    function toggleEffects(): void {
        if (effectOn) {
            effectOn = false;
            removeEffects();
        } else {
            effectOn = true;
            runEffects();
        }
    }

    const toggleEffectsBtn = document.querySelector<HTMLButtonElement>('#toggle-effects')!;

    toggleEffectsBtn.addEventListener('click', toggleEffects);

}());
