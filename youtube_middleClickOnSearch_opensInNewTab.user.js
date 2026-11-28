// ==UserScript==
// @name         youtube_middleClickOnSearch_opensInNewTab
// @namespace    https://youtube.com/
// @version      1.2
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @description  Middle-click YouTube search button to search in a new tab
// @match        https://www.youtube.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==


(() => {
    'use strict';

    const selector = 'button.ytSearchboxComponentSearchButton';

    const markButtons = () => {
        document.querySelectorAll(selector).forEach(button => {
            button.setAttribute('data-allow-mouse-interception', '');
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
        if (!button) return;

        event.preventDefault();

        const wrapper = button.closest(
            '.ytSearchboxComponentInputWrapper'
        );

        const query = wrapper
        ?.querySelector('input[name="search_query"]')
        ?.value.trim();

        const url = query
        ? `/results?search_query=${encodeURIComponent(query)}`
        : '/results';

        window.open(url, '_blank');
    }, true);
})();
