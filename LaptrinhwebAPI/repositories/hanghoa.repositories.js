import { pool } from "../config/database.js";

export const hanghoaRepository = {
  // [Yêu cầu 9] Lấy tất cả
  getAll: async () => {
    const db = await pool;
    const [rows] = await db.query("SELECT * FROM HangHoa");
    return rows;
  },

  // [Yêu cầu 8 & 9] Lấy chi tiết 1 hàng hóa
  getByMaHang: async (mahang) => {
    const db = await pool;
    const [rows] = await db.query("SELECT * FROM HangHoa WHERE MaHang = ?", [mahang]);
    return rows[0];
  },

  // [Yêu cầu 1] Get các HangHoa theo MaLoai
  getByMaLoai: async (maloai) => {
    const db = await pool;
    const [rows] = await db.query("SELECT * FROM HangHoa WHERE MaLoai = ?", [maloai]);
    return rows;
  },

  // [Yêu cầu 2] Get các HangHoa theo TenLoai (JOIN bảng LoaiHang)
  getByTenLoai: async (tenLoai) => {
    const db = await pool;
    const sql = `
      SELECT h.*, l.TenLoai 
      FROM HangHoa h 
      JOIN LoaiHang l ON h.MaLoai = l.MaLoai 
      WHERE l.TenLoai LIKE ?`;
    const [rows] = await db.query(sql, [`%${tenLoai}%`]);
    return rows;
  },

  // [Yêu cầu 3] Get các HangHoa sắp hết (SoLuongCon < 5)
  getSapHet: async () => {
    const db = await pool;
    const [rows] = await db.query("SELECT * FROM HangHoa WHERE SoLuongCon < 5");
    return rows;
  },

  // [Yêu cầu 5] Get HangHoa có giá hiện tại trong khoảng Min-Max (JOIN GiaBan)
  getByKhoangGia: async (min, max) => {
    const db = await pool;
    const sql = `
      SELECT h.*, g.Gia 
      FROM HangHoa h
      JOIN GiaBan g ON h.MaHang = g.MaHang
      WHERE g.NgayBD <= NOW() AND g.NgayKT >= NOW() 
      AND g.Gia >= ? AND g.Gia <= ?`;
    const [rows] = await db.query(sql, [min, max]);
    return rows;
  },

  // [Yêu cầu 9] CRUD Hàng Hóa
  create: async (data) => {
    const db = await pool;
    const [result] = await db.query(
      "INSERT INTO HangHoa (MaLoai, TenHang, SoLuong, SoLuongCon) VALUES (?, ?, ?, ?)",
      [data.MaLoai, data.TenHang, data.SoLuong, data.SoLuongCon]
    );
    return result.insertId;
  },
  update: async (id, data) => {
    const db = await pool;
    await db.query(
      "UPDATE HangHoa SET MaLoai = ?, TenHang = ?, SoLuong = ?, SoLuongCon = ? WHERE MaHang = ?",
      [data.MaLoai, data.TenHang, data.SoLuong, data.SoLuongCon, id]
    );
    return true;
  },
  delete: async (id) => {
    const db = await pool;
    await db.query("DELETE FROM HangHoa WHERE MaHang = ?", [id]);
    return true;
  }
};