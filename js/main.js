// js/main.js
document.addEventListener('DOMContentLoaded', () => {
    const month = new Date().getMonth() + 1;
    let season = 'Fall';  // default

    if (month <= 2 || month === 12) season = 'Winter';
    else if (month <= 5) season = 'Spring';
    else if (month <= 8) season = 'Summer';

    const el = document.getElementById('season-display');
    if (el) {
        el.textContent = `Current Season: ${season}`;
    }
});