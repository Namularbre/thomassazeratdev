'use strict';

/*
    Show the "command" of the title, then type the real title like in a terminal
 */
(
    function () {
        const welcome = document.querySelector('.welcome');

        if (!welcome) {
            throw new Error('welcome class not found');
        }

        const finalText = welcome.textContent;
        const command = '>./' + (welcome.dataset.command || 'welcome.sh');

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        welcome.setAttribute('aria-label', finalText);
        welcome.textContent = command;
        welcome.classList.add('typing');

        setTimeout(() => {
            let index = 0;
            welcome.textContent = '';

            const intervalId = setInterval(() => {
                index++;
                welcome.textContent = finalText.slice(0, index);

                if (index >= finalText.length) {
                    clearInterval(intervalId);
                    welcome.classList.remove('typing');
                }
            }, 60);
        }, 1000);
    }()
)
