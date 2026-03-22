const { Sequelize, DataTypes, Model } = require('sequelize');

const sequelize = new Sequelize({
    dialect: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'Martin2015',
    database: 'SelectumDB'
});

async function connectDB() {
    try {
        await sequelize.authenticate();
        console.log('Conexión a PostgreSQL exitosa');
    } catch (error) {
        console.error('Error conectando a PostgreSQL:', error);
    }
}

module.exports = { sequelize, connectDB };