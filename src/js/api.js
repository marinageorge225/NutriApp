import { Config } from './config.js';

export const API = {
    async fetchCategories() {
        const res = await fetch(`${Config.API_BASE}/meals/categories`);
        return res.json();
    },
    
    async fetchAreas() {
        const res = await fetch(`${Config.API_BASE}/meals/areas`);
        return res.json();
    },
    
    async fetchMealsByCategory(categoryName) {
        const res = await fetch(`${Config.API_BASE}/meals/filter?category=${encodeURIComponent(categoryName)}&page=1&limit=25`);
        return res.json();
    },
    
    async fetchMealsByArea(areaName) {
        const res = await fetch(`${Config.API_BASE}/meals/filter?area=${encodeURIComponent(areaName)}&page=1&limit=25`);
        return res.json();
    },
    
    async fetchMealsBySearch(query) {
        const res = await fetch(`${Config.API_BASE}/meals/search?q=${encodeURIComponent(query)}&page=1&limit=25`);
        return res.json();
    },
    
    async fetchMealById(mealId) {
        const res = await fetch(`${Config.API_BASE}/meals/${mealId}`);
        return res.json();
    },
    
    async fetchProducts(query) {
        const res = await fetch(`${Config.API_BASE}/products/search?q=${encodeURIComponent(query)}&page=1&limit=24`);
        return res.json();
    },
    
    async fetchProductByBarcode(barcode) {
        const res = await fetch(`${Config.API_BASE}/products/barcode/${barcode}`);
        return res.json();
    },
    
    async fetchProductsByGrade(query, grade) {
        const res = await fetch(`${Config.API_BASE}/products/search?q=${query}&nutritionGrade=${grade}`);
        return res.json();
    }
};
