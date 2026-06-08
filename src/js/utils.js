import { Config } from './config.js';

export const Utils = {
    getCategoryClasses(categoryName) {
        const color = Config.categoryColorMap[categoryName] || "gray";
        return {
            bg: `bg-${color}-50 hover:bg-${color}-100 active:bg-${color}-100`,
            border: `border-${color}-200 hover:border-${color}-400 active:border-${color}-500`,
            text: `text-${color}-600`,
            icon: `text-${color}-600 bg-${color}-100`
        };
    },
    
    extractYouTubeID(url) {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return match && match[2].length === 11 ? match[2] : '';
    },
    
    hideLoadingOverlay() {
        const overlay = document.getElementById("app-loading-overlay");
        if (!overlay) return;
        overlay.style.transition = "opacity 0.2s ease";
        overlay.style.opacity = "0";
        overlay.style.pointerEvents = "none";
        setTimeout(() => overlay.remove(), 400);
    },
    
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};