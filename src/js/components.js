import { Config } from './config.js';
import { Utils } from './utils.js';

export const UIComponents = {
    createCategoryCard(category, onClick) {
        const iconClass = Config.categoryIcons[category.name] || "fa-bone";
        const style = Utils.getCategoryClasses(category.name);

        const div = document.createElement("div");
        div.setAttribute("tabindex", "-1");
        div.dataset.category = category.name;
        div.className = `category-card min-h-[80px] px-4 py-4 flex items-center rounded-xl 
            cursor-pointer border transition-all duration-200 hover:shadow-sm 
            active:scale-[0.97] select-none outline-none ring-0 group
            ${style.border} ${style.bg}`;

        div.innerHTML = `
            <div class="flex items-center gap-4 w-full">
                <div class="w-11 h-11 flex items-center justify-center rounded-lg ${style.icon} transition-transform duration-200 group-hover:scale-105">
                    <i class="fa-solid ${iconClass} text-base"></i>
                </div>
                <h3 class="text-base font-medium ${style.text}">${category.name}</h3>
            </div>
        `;

        div.addEventListener("click", () => onClick(div, category.name));
        return div;
    },

    createMealCard(meal, onClick) {
        const div = document.createElement("div");
        div.className = "recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group";
        div.dataset.mealId = meal.id;

        div.innerHTML = `
            <div class="relative h-48 overflow-hidden">
                <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    src="${meal.thumbnail}" alt="${meal.name}" loading="lazy" />
                <div class="absolute bottom-3 left-3 flex gap-2">
                    <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                        ${meal.category}
                    </span>
                    <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                        ${meal.area}
                    </span>
                </div>
            </div>
            <div class="p-4">
                <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                    ${meal.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                    ${meal.description || "Delicious recipe to try!"}
                </p>
                <div class="flex items-center justify-between text-xs pt-1">
                    <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>${meal.category}
                    </span>
                    <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>${meal.area}
                    </span>
                </div>
            </div>
        `;

        div.addEventListener("click", () => onClick(meal.id));
        return div;
    },

    createProductCard(product) {
        const div = document.createElement("div");
        div.className = "product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group";
        div.dataset.barcode = product.barcode;

        const grade = product.nutritionGrade?.toLowerCase() || 'unknown';
        const scoreStyle = Config.nutriScoreStyles[grade] || { bg: 'bg-gray-400', text: 'Nutri-Score ?' };
        const novaBg = Config.novaColors[product.novaGroup] || 'bg-gray-400';

        div.innerHTML = `
            <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${product.image || 'https://via.placeholder.com/400x400?text=No+Image'}"
                    alt="${product.name}" loading="lazy" />
                <div class="absolute top-2 left-2 ${scoreStyle.bg} text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
                    ${scoreStyle.text}
                </div>
                <div class="absolute top-2 right-2 ${novaBg} text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA ${product.novaGroup || 'Unknown'}">
                    ${product.novaGroup || '?'}
                </div>
            </div>
            <div class="p-4">
                <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">${product.brand || 'Generic'}</p>
                <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                    ${product.name}
                </h3>
                <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span><i class="fa-solid fa-barcode mr-1"></i>${product.barcode}</span>
                    <span><i class="fa-solid fa-fire mr-1"></i>${product.nutrients?.calories || 0} kcal/100g</span>
                </div>
                <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                        <p class="text-xs font-bold text-emerald-700">${product.nutrients?.protein || 0}g</p>
                        <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                        <p class="text-xs font-bold text-blue-700">${product.nutrients?.carbs || 0}g</p>
                        <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                        <p class="text-xs font-bold text-purple-700">${product.nutrients?.fat || 0}g</p>
                        <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                        <p class="text-xs font-bold text-orange-700">${product.nutrients?.sugar || 0}g</p>
                        <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                </div>
            </div>
        `;

        return div;
    }
};