// routes/recipes.js
const express = require('express');
const router = express.Router();
const { sequelize } = require('../db/postgre');
const createCuisineModel = require('../model/cuisine');

const Cuisine = createCuisineModel(sequelize);
console.log("App is ready");
// GET all recipes
router.get('/recipes', async (req, res) => {
    try {
        const recipes = await Cuisine.findAll();
        res.json(recipes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching recipes' });
    }
});

// GET recipe by name (optional query)
router.get('/search', async (req, res) => {
    const { name } = req.query;
    if (!name) return res.status(400).json({ message: 'Please provide a name to search' });

    try {
        console.lo
        const recipe = await Cuisine.findOne({ where: { name } });
        if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
        res.json(recipe);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching recipe' });
    }
});

// GET recipes by available ingredients
router.post('/possible', async (req, res) => {
    try {
        const userIngredients = req.body.ingredients.map(i => i.toLowerCase());

        // Fetch all dishes from DB
        const dishes = await Dish.findAll();

        // Filter dishes which can be made with available ingredients
        const possibleDishes = dishes.filter(dish => {
            const dishIngredients = dish.ingredients.split(',').map(i => i.trim().toLowerCase());
            // Check if every ingredient of the dish is in user's ingredients
            return dishIngredients.every(ing => userIngredients.includes(ing));
        });

        res.json({ possibleDishes });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;


module.exports = router;
