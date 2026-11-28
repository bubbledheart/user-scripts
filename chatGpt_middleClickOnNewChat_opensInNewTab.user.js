// ==UserScript==
// @name         chatGpt_middleClickOnNewChat_opensInNewTab
// @namespace    chatgpt-middle-click
// @version      1.1
// @icon         https://chatgpt.com/cdn/assets/favicon-48x48.7d42b2e65f.png
// @description  Middle-click New Chat to open a new tab
// @match        https://chatgpt.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(() => {
    'use strict';

    const selector = 'button';

    const isNewChatButton = button => {
        const label = button.querySelector('.text-fade-truncate');
        return label?.textContent.trim() === 'New chat';
    };

    const markButtons = () => {
        document.querySelectorAll(selector).forEach(button => {
            if (isNewChatButton(button)) {
                button.setAttribute(
                    'data-allow-mouse-interception',
                    ''
                );
            }
        });
    };

    new MutationObserver(markButtons).observe(document, {
        childList: true,
        subtree: true
    });

    markButtons();

    document.addEventListener('mousedown', event => {
        if (event.button !== 1) return;

        const button = event.target.closest(selector);

        if (!button || !isNewChatButton(button)) return;

        event.preventDefault();
        event.stopPropagation();

        window.open('https://chatgpt.com/', '_blank');
    }, true);
})();
