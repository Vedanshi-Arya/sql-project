const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Vedanshi@123",
    database: "crud_demo"
});

db.connect(err => {
    if (err) throw err;
    console.log("✅ MySQL Connected");
});

module.exports = db;
