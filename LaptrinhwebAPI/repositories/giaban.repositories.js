import { pool } from "../config/database.js";

export const giabanRepository = {
  // [Yêu cầu 6] Lấy toàn bộ thông tin giá bán (theo mã hàng - Lịch sử giá)
  getAllByMaHang: async (mahang) => {
    const db = await pool;
    const [rows] = await db.query("SELECT * FROM GiaBan WHERE MaHang = ?", [mahang]);
    return rows;
  },

  // [Yêu cầu 4 & 8] Get thông tin GiaBan hiện tại
  getGiaHienTai: async (mahang) => {
    const db = await pool;
    // Logic: Ngày bắt đầu <= Hiện tại <= Ngày kết thúc
    const sql = `
      SELECT * FROM GiaBan 
      WHERE MaHang = ? 
      AND NgayBD <= NOW() AND NgayKT >= NOW() 
      ORDER BY NgayBD DESC LIMIT 1`;
    const [rows] = await db.query(sql, [mahang]);
    return rows[0];
  },

  // [Yêu cầu 7] Thêm Sửa Xóa Giá Bán
  create: async (data) => {
    const db = await pool;
    const [result] = await db.query(
      "INSERT INTO GiaBan (MaHang, Gia, DVTinh, NgayBD, NgayKT) VALUES (?, ?, ?, ?, ?)",
      [data.MaHang, data.Gia, data.DVTinh, data.NgayBD, data.NgayKT]
    );
    return result.insertId;
  },
  update: async (magb, data) => {
    const db = await pool;
    await db.query(
      "UPDATE GiaBan SET Gia = ?, DVTinh = ?, NgayBD = ?, NgayKT = ? WHERE MaGB = ?",
      [data.Gia, data.DVTinh, data.NgayBD, data.NgayKT, magb]
    );
    return true;
  },
  delete: async (magb) => {
    const db = await pool;
    await db.query("DELETE FROM GiaBan WHERE MaGB = ?", [magb]);
    return true;
  }
};