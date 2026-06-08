import { API } from './api.js';
import { DOM } from './dom.js';
import { UIComponents } from './components.js';

export const ProductsModule = {
    updateProductsStatus(message, isLoading = false) {
        if (isLoading) {
            DOM.productsGrid.innerHTML = `
                <div class="col-span-full py-20 text-center">
                    <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-emerald-500 border-t-transparent"></div>
                    <p class="mt-2 text-gray-500">${message}</p>
                </div>`;
        } else {
            DOM.productsGrid.innerHTML = `<p class="col-span-full text-center py-20 text-gray-500">${message}</p>`;
        }
    },

    renderProducts(data, queryText) {
        if (data.results && data.results.length > 0) {
            DOM.productsGrid.innerHTML = "";
            DOM.productsCountText.textContent = `Found ${data.pagination?.total || data.results.length} products`;
            data.results.forEach(product => {
                DOM.productsGrid.appendChild(UIComponents.createProductCard(product));
            });
        } else {
            this.updateProductsStatus(`No products found for "${queryText}".`);
            DOM.productsCountText.textContent = "0 products found";
        }
    },

    async fetchProducts(query, queryText) {
        try {
            this.updateProductsStatus(`Searching for ${queryText}...`, true);
            const data = await API.fetchProducts(query);
            this.renderProducts(data, queryText);
        } catch (err) {
            console.error(err);
            DOM.productsGrid.innerHTML = `<p class="col-span-full text-center py-20 text-red-500">Error connecting to the scanner service.</p>`;
        }
    },

    async fetchProductByBarcode(barcode) {
        try {
            this.updateProductsStatus(`Scanning Barcode: ${barcode}...`, true);
            const data = await API.fetchProductByBarcode(barcode);
            
            if (data && data.result) {
                DOM.productsGrid.innerHTML = "";
                DOM.productsCountText.textContent = `Found product for barcode: ${barcode}`;
                DOM.productsGrid.appendChild(UIComponents.createProductCard(data.result));
            } else {
                this.updateProductsStatus(`No product found with barcode "${barcode}".`);
                DOM.productsCountText.textContent = "0 products found";
            }
        } catch (err) {
            console.error(err);
            DOM.productsGrid.innerHTML = `<p class="col-span-full text-center py-20 text-red-500">Error connecting to the barcode service.</p>`;
        }
    },

    async fetchProductsByGrade(grade) {
        try {
            const query = DOM.productSearchInput.value || "nutella";
            this.updateProductsStatus(`Filtering by Grade ${grade.toUpperCase()}...`, true);
            const data = await API.fetchProductsByGrade(query, grade);
            this.renderProducts(data, `Grade ${grade.toUpperCase()}`);
        } catch (err) {
            console.error(err);
            this.updateProductsStatus("Error filtering products.");
        }
    },

    initializeProductSearch() {
        document.getElementById("search-product-btn").addEventListener("click", () => {
            const query = DOM.productSearchInput.value.trim();
            if (query) this.fetchProducts(query, query);
        });

        document.getElementById("lookup-barcode-btn").addEventListener("click", () => {
            const code = DOM.barcodeInput.value.trim();
            if (code) this.fetchProductByBarcode(code);
        });

        [DOM.productSearchInput, DOM.barcodeInput].forEach(input => {
            input.addEventListener("keypress", (e) => {
                if (e.key === "Enter") {
                    const btnId = input.id === "product-search-input" ? "search-product-btn" : "lookup-barcode-btn";
                    document.getElementById(btnId).click();
                }
            });
        });
    },

    initializeCategoryButtons() {
        document.querySelectorAll('.product-category-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.textContent.trim();
                DOM.productSearchInput.value = category;
                this.fetchProducts(category, category);
            });
        });
    },

    initializeNutriScoreFilter() {
        document.querySelectorAll('.nutri-score-filter').forEach(btn => {
            btn.addEventListener('click', () => {
                const grade = btn.dataset.grade;
                this.fetchProductsByGrade(grade);
                
                document.querySelectorAll('.nutri-score-filter').forEach(b => 
                    b.classList.remove('ring-2', 'ring-offset-2', 'ring-emerald-500'));
                btn.classList.add('ring-2', 'ring-offset-2', 'ring-emerald-500');
            });
        });
    }
};
