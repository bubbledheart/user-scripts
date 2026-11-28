
// ==UserScript==
// @name         general_preserve_native_mouse_behavior
// @namespace    local
// @version      1.1
// @description  Prevent websites from intercepting middle and right mouse buttons
// @match        *://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==


(() => {
    const middleClick = 1;
    const rightClick = 2;
    const protectedButtons = new Set([middleClick, rightClick]);

    const events = [
        "pointerdown",
        "pointerup",
        "mousedown",
        "mouseup",
        "auxclick",
        "click",
        "contextmenu"
    ];

    for (const type of events) {
        window.addEventListener(type, event => {
            if (!protectedButtons.has(event.button)) return;

            // Allow elements explicitly opted out of protection
            if (event.target.closest('[data-allow-mouse-interception]')) {
                return;
            }

            event.stopImmediatePropagation();
        }, true);
    }
})();
