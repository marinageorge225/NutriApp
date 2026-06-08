
import { Utils } from './utils.js';
import { MealsModule } from './meals.js';
import { ProductsModule } from './products.js';
import { Navigation } from './navigation.js';

const App = {
    async initialize() {
        const startTime = Date.now();
        
        // Initialize all modules
        Navigation.initialize();
        MealsModule.initializeSearch();
        ProductsModule.initializeProductSearch();
        ProductsModule.initializeCategoryButtons();
        ProductsModule.initializeNutriScoreFilter();
        
        // Load initial data
        await Promise.allSettled([
            MealsModule.loadCategories(),
            MealsModule.loadAreas()
        ]);
        
        // Hide loading overlay with minimum display time
        const elapsed = Date.now() - startTime;
        const remainingTime = Math.max(0, 1200 - elapsed);
        setTimeout(() => Utils.hideLoadingOverlay(), remainingTime);
    }
};

// Start the application when DOM is ready
window.addEventListener('DOMContentLoaded', () => {
    App.initialize();
});