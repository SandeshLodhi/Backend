// const mysql = require('mysql2'); // requiring the sql database

// const pool = mysql.createPool({
//     host:'localhost',
//     user:'root',
//     password:'Sandesh@9131',
//     database:'airbnb'
// })

// module.exports = pool.promise();

const mongodb = require('mongodb');

const MongoClient = mongodb.MongoClient;

const MONGO_URL = "mongodb+srv://sandeshlodhi91_db_user:Sandesh@9131@completecoding.ucpdezj.mongodb.net/?appName=CompleteCoding";

const mongoConnect = (callback) =>{
    MongoClient.connect(MONGO_URL).then(client => {
        console.log(client);
        callback(client);
    }).catch(err => {
        console.log("error while connecting to mongo", err);
    })
}

module.exports = mongoConnect;