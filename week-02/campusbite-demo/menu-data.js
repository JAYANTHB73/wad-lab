// CampusBite menu data: ONE place for every item and price.
// menu.js and order.js both read this array, so a price is changed in one place only.
// In Week 4 this same data will come from our own API; in Week 6 from MongoDB.

const MENU = [
    { name: "Idli", meal: "breakfast", description: "Two idlis with chutney and sambar", price: 35 },
    { name: "Masala Dosa", meal: "breakfast", description: "Crispy dosa with potato filling", price: 55 },
    { name: "Upma", meal: "breakfast", description: "Semolina cooked with vegetables", price: 40 },
    { name: "Veg Meals", meal: "lunch", description: "Rice, dal, curry and curd", price: 85 },
    { name: "Veg Biryani", meal: "lunch", description: "Spiced rice with vegetables", price: 90 },
    { name: "Curd Rice", meal: "lunch", description: "Rice with curd and seasoning", price: 50 }
];
