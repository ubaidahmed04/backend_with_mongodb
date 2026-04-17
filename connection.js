const mongoose = require('mongoose');

async function connectiondb ()  {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/todoapp');
        console.log("Database is connnected")
    } catch (error) {
        console.log("connection Error")
    }
}

module.exports = connectiondb;