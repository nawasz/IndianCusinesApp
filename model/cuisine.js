const { type } = require('os');
const { DataTypes }=require('sequelize')

const createCuisineModel=(sequelize)=>{
    const Cuisine=sequelize.define('cuisine',{
        name:{
            type:DataTypes.STRING,
            allowNull:false,
            unique:true
        },
        ingredients:{   
            type:DataTypes.ARRAY(DataTypes.STRING),
            allowNull:false
        },
        diet:{
            type:DataTypes.STRING,
            allowNull:false
        },
        prep_time: {
        type: DataTypes.STRING,
        allowNull: true
    },
    cook_time: {
        type: DataTypes.STRING,
        allowNull: true
    },
    flavor_profile: {
        type: DataTypes.STRING,
        allowNull: true
    },
    course: {
        type: DataTypes.STRING,
        allowNull: true
    },
    state: {
        type: DataTypes.STRING,
        allowNull: true
    },
    region: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'recipes',
    timestamps: false
})
        
    return Cuisine;
}

module.exports = createCuisineModel;
