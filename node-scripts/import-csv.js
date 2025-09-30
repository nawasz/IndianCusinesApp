const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const {sequelize} = require('../db/postgre');
const    createCuisineModel  =   require('../model/cuisine');
const sanitizeRow = require('../Utils/sanitizeRow');



const importCSV = async (fileName = 'sample.csv', chunkSize = 1000) => {
    const Cuisine = createCuisineModel(sequelize);
    const filePath = path.join(__dirname, '..', 'csv', fileName);

    if (!fs.existsSync(filePath)) {
        console.error(`CSV file not found at ${filePath}`);
        return;
    }

    let records = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (row) => {
                console.log(row)
                console.log("before going into sanitizeRow");
                records.push(sanitizeRow(row));

                if (records.length >= chunkSize) {
                    fs.pause(); // pause reading
                    Cuisine.bulkCreate(records, {
                        updateOnDuplicate: ['name', 'category', 'price', 'description'], // upsert
                    })
                    .then(() => {
                        records = [];
                        fs.resume(); // resume reading
                    })
                    .catch(err => reject(err));
                }
            })
            .on('end', async () => {
                if (records.length > 0) {
                    await Cuisine.bulkCreate(records, {
                        updateOnDuplicate: ['name', 'category', 'price', 'description'],
                    });
                }
                console.log('CSV import completed successfully!');
                resolve();
            })
            .on('error', err => reject(err));
    });
};

// Export as a CLI function
if (require.main === module) {
    (async () => {
        try {
            await sequelize.authenticate();
            console.log('DB connected');
            const Cuisine = createCuisineModel(sequelize);
            await Cuisine.sync({ alter: true }); // <-- ensures table exists
            const fileName = process.argv[2] || 'sample.csv'
            await importCSV(fileName);
            await sequelize.close();
        } catch (err) {
            console.error('Error:', err);
        }
    })();
}

module.exports = { importCSV };

