export const Config = {
    API_BASE: 'https://nutriplan-api.vercel.app/api',
    
    categoryIcons: {
        Beef: "fa-drumstick-bite", Chicken: "fa-bone", Dessert: "fa-ice-cream", 
        Lamb: "fa-bone", Miscellaneous: "fa-cookie-bite", Pasta: "fa-bowl-food", 
        Pork: "fa-bacon", Seafood: "fa-fish", Side: "fa-carrot", Starter: "fa-utensils",
        Vegan: "fa-carrot", Vegetarian: "fa-leaf", Breakfast: "fa-bread-slice", Goat: "fa-drumstick-bite"
    },
    
    categoryColorMap: {
        Beef: "red", Chicken: "yellow", Dessert: "pink", Lamb: "purple", 
        Miscellaneous: "gray", Pasta: "orange", Pork: "rose", Seafood: "blue", 
        Side: "indigo", Starter: "emerald", Vegan: "green", Vegetarian: "teal", 
        Breakfast: "amber", Goat: "red"
    },
    
    nutriScoreStyles: {
        a: { bg: 'bg-emerald-500', text: 'Nutri-Score A' },
        b: { bg: 'bg-green-500', text: 'Nutri-Score B' },
        c: { bg: 'bg-yellow-400', text: 'Nutri-Score C' },
        d: { bg: 'bg-orange-500', text: 'Nutri-Score D' },
        e: { bg: 'bg-red-500', text: 'Nutri-Score E' }
    },
    
    novaColors: {
        1: 'bg-emerald-500',
        2: 'bg-yellow-500',
        3: 'bg-orange-500',
        4: 'bg-red-500'
    }
};