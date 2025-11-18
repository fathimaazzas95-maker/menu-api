// server.js
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// In-memory menu data
const menu = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Main Course",
    price: 350,
    isVegetarian: true,
    description: "Classic pizza with tomato, fresh basil and mozzarella."
  },
  {
    id: 2,
    name: "Butter Chicken",
    category: "Main Course",
    price: 420,
    isVegetarian: false,
    description: "Creamy tomato-based curry with tender chicken pieces."
  },
  {
    id: 3,
    name: "Paneer Tikka",
    category: "Appetizer",
    price: 280,
    isVegetarian: true,
    description: "Grilled marinated paneer served with mint chutney."
  },
  {
    id: 4,
    name: "Garlic Bread",
    category: "Appetizer",
    price: 150,
    isVegetarian: true,
    description: "Toasted baguette slices with garlic butter & herbs."
  },
  {
    id: 5,
    name: "Gulab Jamun",
    category: "Dessert",
    price: 120,
    isVegetarian: true,
    description: "Soft milk-solid dumplings soaked in cardamom syrup."
  },
  {
    id: 6,
    name: "Tandoori Prawns",
    category: "Main Course",
    price: 520,
    isVegetarian: false,
    description: "Char-grilled prawns marinated in tandoori spices."
  }
];

// Middleware to serve static files from 'public'
app.use(express.static(path.join(__dirname, 'public')));

// GET /menu - return all items
app.get('/menu', (req, res) => {
  res.json(menu);
});

// GET /menu/vegetarian - return only vegetarian items
app.get('/menu/vegetarian', (req, res) => {
  const vegItems = menu.filter(item => item.isVegetarian === true);
  res.json(vegItems);
});

// GET /menu/categories - return unique categories with counts
app.get('/menu/categories', (req, res) => {
  const counts = menu.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});
  const categories = Object.keys(counts).map(name => ({
    name,
    itemCount: counts[name]
  }));
  res.json({ categories });
});

// Start server
app.listen(PORT, () => {
  console.log(`Restaurant Menu API running at http://localhost:${PORT}`);
});
