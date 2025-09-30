// const {Sequelize} = require('sequelize');
// const createCuisineModel=require('../model/cuisine');
// const database = 'indian_cuisine_db';
// const username='root';
// const password='';
// const host='localhost';


// const sequelize = new Sequelize('indian_cuisine_db_test','postgres','test',{
//     host:'localhost',
//     dialect:'postgres'
// });

// const connection  = async() =>{
//     try{
//         await sequelize.authenticate();
//         await createCuisineModel(sequelize);
//         await sequelize.sync({alter:true});
//         console.log('Connection has been established successfully.');
//     } catch(error){                                                   
//         console.error('Unable to connect to the database:',error);
//     }
// }


// module.exports =  {connection,sequelize};
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('indian_cuisine_db_test', 'postgres', 'test', {
    host: 'localhost',
    dialect: 'postgres',
    pool: {
    max: 10,       // allow more connections
    min: 2,        // keep at least 2 alive
    acquire: 60000, // wait up to 60s for a connection
    idle: 30000    // keep idle connections alive for 30s
  },
    port: 5432
});

module.exports = { sequelize };