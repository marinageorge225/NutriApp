import { DOM } from './dom.js';
import { MealsModule } from './meals.js';

export const Navigation = {
    switchTab(showProducts) {
        const mealIds = ['header', 'search-filters-section', 'meal-categories-section', 'all-recipes-section', 'meal-details'];
        
        mealIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.style.display = showProducts ? 'none' : (id === 'meal-details' ? 'none' : 'block');
        });
        
        DOM.productsSection.style.display = showProducts ? 'block' : 'none';

        DOM.navMeals.classList.toggle('bg-emerald-50', !showProducts);
        DOM.navMeals.classList.toggle('text-emerald-700', !showProducts);
        DOM.navMeals.querySelector('span').className = showProducts ? 'font-medium' : 'font-semibold';

        DOM.navProducts.classList.toggle('bg-emerald-50', showProducts);
        DOM.navProducts.classList.toggle('text-emerald-700', showProducts);
        DOM.navProducts.querySelector('span').className = showProducts ? 'font-semibold' : 'font-medium';
    },

    initialize() {
        DOM.navProducts.onclick = () => this.switchTab(true);
        DOM.navMeals.onclick = () => this.switchTab(false);
        
        document.getElementById('back-to-meals-btn').addEventListener('click', () => {
            MealsModule.showMealsList();
        });
    }
};