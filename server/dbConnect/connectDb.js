const mongoose = require('mongoose');

const connectDb = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`Connected to DB ${conn.connection.name}`.bgYellow);
    } catch (error) {
        console.log(`Error connecting to database ${error}`.bgRed)
    }
}

module.exports = connectDb;