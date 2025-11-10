import mysql from 'mysql2/promise';

export const db = await mysql.createConnection({
  host: 'localhost',
  user: 'root',      // ถ้ามีรหัสผ่านให้ใส่ตรงนี้
  password: '',      // ถ้าไม่มีรหัสผ่านให้ปล่อยว่างไว้
  database: 'movie_db'  // ต้องตรงกับชื่อฐานข้อมูลใน phpMyAdmin
});
