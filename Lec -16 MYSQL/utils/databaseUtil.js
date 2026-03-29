const mysql = require('mysql2'); // requiring the sql database

const pool = mysql.createPool({
    host:'localhost',
    user:'root',
    password:'Sandesh@9131',
    database:'airbnb'
})

module.exports = pool.promise();