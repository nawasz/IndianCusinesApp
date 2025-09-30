const express = require('express');
const { sequelize } = require('./db/postgre');
const recipeRoutes = require('./routes/recipes');

const app = express();
app.use(express.json());
app.use('/api',recipeRoutes);
console.log("App is ready");
async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('DB connected');

        app.listen(800, () => {
            console.log('Server running on port 3000');
        });
    } catch (err) {
        console.error('Failed to connect to DB:', err);
        process.exit(1); // exit if DB connection fails
    }
}

startServer();  // ✅ call after app is ready
