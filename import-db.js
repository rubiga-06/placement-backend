const fs = require("fs");
const mysql = require("mysql2");

const DB_NAME = "placement_db";

const connection = mysql.createConnection({
  host: "shortline.proxy.rlwy.net",
  user: "root",
  password: "pkOkqccQmliCDobGipQSfpMpjiugyBNZ",
  port: 29702,
  multipleStatements: true,
  connectTimeout: 60000
});

const sql = fs.readFileSync("backup.sql", "utf8");

connection.connect((err) => {
  if (err) {
    console.error("❌ Connection failed:", err);
    return;
  }

  console.log("✅ Connected to MySQL");

  // STEP 1: Create DB if not exists
  connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``, (err) => {
    if (err) {
      console.error("❌ DB creation failed:", err);
      return;
    }

    console.log(`📦 Database ensured: ${DB_NAME}`);

    // STEP 2: Select DB
    connection.query(`USE \`${DB_NAME}\``, (err) => {
      if (err) {
        console.error("❌ DB selection failed:", err);
        return;
      }

      console.log(`📂 Using database: ${DB_NAME}`);

      // STEP 3: Run import
      connection.query(sql, (err) => {
        if (err) {
          console.error("❌ Import error:", err);
        } else {
          console.log("🎉 Database imported successfully!");
        }

        connection.end();
      });
    });
  });
});