const mongoose = require('mongoose');
const connectDB = async() =>{
    try {
        const link = await mongoose.connect(process.env.MONGO_URI);
        console.log(`${link.connection.name} connected successfully`);
    } catch (error) {
        console.error(`${link.connection.name} connection error: ${error.message}`);
        process.exit(1);
    }
};
module.exports = connectDB;