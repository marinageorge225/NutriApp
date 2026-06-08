import { API } from './api.js';
import { DOM } from './dom.js';
import { Utils } from './utils.js';
import { UIComponents } from './components.js';

export const MealsModule = {
    highlightSelectedCategory(selectedDiv) {
        document.querySelectorAll(".category-card").forEach(card => 
            card.classList.remove("ring-2", "ring-emerald-500"));
        selectedDiv.classList.add("ring-2", "ring-emerald-500");
    },

    highlightSelectedArea(selectedBtn) {
        DOM.areasContainer.querySelectorAll("button").forEach(btn => {
            btn.className = "px-6 py-3 bg-gray-100 text-gray-700 rounded-full text-base font-medium hover:bg-gray-200 transition whitespace-nowrap";
        });
        selectedBtn.className = "px-8 py-3 bg-emerald-600 text-white rounded-full text-base font-medium hover:bg-emerald-700 transition whitespace-nowrap";
    },

    updateMealStatus(message) {
        DOM.mealsContainer.innerHTML = `<p class="col-span-full text-center py-10 text-gray-500">${message}</p>`;
        DOM.recipesCount.textContent = message;
    },

    renderMeals(data) {
        DOM.mealsContainer.innerHTML = "";
        const count = data.results?.length || 0;
        DOM.recipesCount.textContent = `Showing ${count} recipe${count !== 1 ? "s" : ""}`;

        if (!count) {
            DOM.mealsContainer.innerHTML = "<p class='col-span-full text-center py-10 text-gray-500'>No meals found.</p>";
            return;
        }

        data.results.forEach(meal => 
            DOM.mealsContainer.appendChild(UIComponents.createMealCard(meal, this.showMealDetails.bind(this))));
    },

    async loadCategories() {
        try {
            const data = await API.fetchCategories();
            data.results.forEach((category, index) => {
                const div = UIComponents.createCategoryCard(category, (selectedDiv, categoryName) => {
                    this.highlightSelectedCategory(selectedDiv);
                    this.fetchMealsByCategory(categoryName);
                });
                DOM.categoriesContainer.appendChild(div);
                if (index === 0) div.click();
            });
        } catch (err) {
            console.error("Failed to load categories", err);
        }
    },

    async loadAreas() {
        try {
            const data = await API.fetchAreas();
            DOM.areasContainer.innerHTML = "";

            const allBtn = document.createElement("button");
            allBtn.className = "px-8 py-3 bg-emerald-600 text-white rounded-full text-base font-medium hover:bg-emerald-700 transition whitespace-nowrap";
            allBtn.textContent = "All Cuisines";
            DOM.areasContainer.appendChild(allBtn);
            allBtn.addEventListener("click", () => {
                this.highlightSelectedArea(allBtn);
                const firstCategory = document.querySelector(".category-card");
                if (firstCategory) firstCategory.click();
            });

            data.results.forEach(area => {
                const btn = document.createElement("button");
                btn.className = "px-6 py-3 bg-gray-100 text-gray-700 rounded-full text-base font-medium hover:bg-gray-200 transition whitespace-nowrap";
                btn.textContent = area.name;
                DOM.areasContainer.appendChild(btn);
                btn.addEventListener("click", () => {
                    this.highlightSelectedArea(btn);
                    this.fetchMealsByArea(area.name);
                });
            });
        } catch (err) {
            console.error("Failed to load areas", err);
        }
    },

    async fetchMealsByCategory(categoryName) {
        try {
            this.updateMealStatus("Loading meals...");
            const data = await API.fetchMealsByCategory(categoryName);
            this.renderMeals(data);
        } catch {
            this.updateMealStatus("Error loading meals.");
        }
    },

    async fetchMealsByArea(areaName) {
        try {
            this.updateMealStatus("Loading meals...");
            const data = await API.fetchMealsByArea(areaName);
            this.renderMeals(data);
        } catch {
            this.updateMealStatus("Error loading meals.");
        }
    },

    async fetchMealsBySearch(query) {
        try {
            this.updateMealStatus("Searching recipes...");
            const data = await API.fetchMealsBySearch(query);
            this.renderMeals(data);
        } catch {
            this.updateMealStatus("Error searching meals.");
        }
    },

    async showMealDetails(mealId) {
        try {
            const data = await API.fetchMealById(mealId);
            if (!data || !data.result) return;
            this.renderMealDetails(data.result);
        } catch (err) {
            console.error(err);
        }
    },

    renderMealDetails(meal) {
        DOM.headerSection.style.display = "none";
        DOM.searchFiltersSection.style.display = "none";
        DOM.allRecipesSection.style.display = "none";
        DOM.categoriesContainer.style.display = "none";
        DOM.areasContainer.style.display = "none";
        DOM.mealsContainer.style.display = "none";

        DOM.categoriesSection.querySelector("h2").textContent = "Recipe Details";
        DOM.categoriesSection.querySelector("p").textContent = "View full recipe information and nutrition facts";

        DOM.mealDetailsSection.style.display = "block";
        window.scrollTo({ top: 0, behavior: 'smooth' });

        DOM.mealDetailsSection.querySelector("img").src = meal.thumbnail;
        DOM.mealDetailsSection.querySelector("h1").textContent = meal.name;

        const ingredientsContainer = DOM.mealDetailsSection.querySelector(".grid.grid-cols-1.md\\:grid-cols-2.gap-3");
        ingredientsContainer.innerHTML = meal.ingredients.map(ing => `
            <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"/>
                <span class="text-gray-700">
                    <span class="font-medium text-gray-900">${ing.measure}</span> ${ing.ingredient}
                </span>
            </div>
        `).join('');

        const instructionsContainer = DOM.mealDetailsSection.querySelector(".space-y-4");
        const steps = Array.isArray(meal.instructions) ? meal.instructions : meal.instructions.split('\n');
        instructionsContainer.innerHTML = steps
            .filter(step => step.trim().length > 0)
            .map((step, i) => `
                <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50">
                    <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">${i + 1}</div>
                    <p class="text-gray-700 leading-relaxed pt-2">${step}</p>
                </div>
            `).join('');

        const iframe = DOM.mealDetailsSection.querySelector("iframe");
        if (meal.youtube) {
            iframe.src = `https://www.youtube.com/embed/${Utils.extractYouTubeID(meal.youtube)}`;
            iframe.style.display = "block";
        } else {
            iframe.style.display = "none";
        }
    },

    showMealsList() {
        DOM.mealDetailsSection.style.display = "none";
        DOM.headerSection.style.display = "block";
        DOM.searchFiltersSection.style.display = "block";
        DOM.allRecipesSection.style.display = "block";
        DOM.categoriesContainer.style.display = "grid";
        DOM.areasContainer.style.display = "flex";
        DOM.mealsContainer.style.display = "grid";

        DOM.categoriesSection.querySelector("h2").textContent = "Browse by Meal Type";
        DOM.categoriesSection.querySelector("p").textContent = "Find the perfect recipe for any time of day";
    },

    initializeSearch() {
        const debouncedSearch = Utils.debounce((query) => {
            if (!query) {
                const firstCategory = document.querySelector(".category-card");
                if (firstCategory) firstCategory.click();
                return;
            }
            this.fetchMealsBySearch(query);
        }, 400);

        DOM.searchInput.addEventListener("input", (e) => {
            debouncedSearch(e.target.value.trim());
        });
    }
};