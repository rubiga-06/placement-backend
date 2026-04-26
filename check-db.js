const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "shortline.proxy.rlwy.net",
  user: "root",
  password: "pkOkqccQmliCDobGipQSfpMpjiugyBNZ",
  database: "placement_db",
  port: 29702
});

db.connect();

db.query("SHOW TABLES", (err, results) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Tables:", results);
  }

  db.end();
});