import mysql from "mysql2"; // import mysql drom 'mysql'
import dotenv from "dotenv"; // import dotenv from 'dotenv';
dotenv.config();


const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "test",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

pool.getConnection((err, connection) => {
  if(err) {
    console.log("error connecting to mysql",err);
    return;
  } else {
    console.log("connected to sql");
    connection.release();
  }
});

export default pool;




