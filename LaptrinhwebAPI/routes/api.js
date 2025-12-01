import { Router } from "express";
import { hanghoaController } from "../controllers/hanghoa.controllers.js";
import { giabanController } from "../controllers/giaban.controllers.js";

const router = Router();

// --- 1. ROUTES HÀNG HÓA ---

// Yêu cầu 3: Sắp hết (Phải đặt trước route /:id để tránh nhầm lẫn)
router.get("/hanghoa/saphet", hanghoaController.getSapHet);

// Yêu cầu 1: Theo Mã Loại
router.get("/hanghoa/loai/:maloai", hanghoaController.getByMaLoai);

// Yêu cầu 2, 5, 9 (Get All): Tìm kiếm theo tên loại, khoảng giá hoặc lấy hết
// URL ví dụ: /hanghoa?tenloai=ABC hoặc /hanghoa?min=10&max=100
router.get("/hanghoa", hanghoaController.getAllOrSearch);

// Yêu cầu 8: Chi tiết + Giá hiện tại
router.get("/hanghoa/:id/chitiet", hanghoaController.getChiTiet);

// Yêu cầu 9: CRUD
router.post("/hanghoa", hanghoaController.create);
router.put("/hanghoa/:id", hanghoaController.update);
router.delete("/hanghoa/:id", hanghoaController.delete);


// --- 2. ROUTES GIÁ BÁN ---

// Yêu cầu 4: Giá hiện tại của 1 mặt hàng
router.get("/giaban/hientai/:mahang", giabanController.getHienTai);

// Yêu cầu 6: Lịch sử giá
router.get("/giaban/lichsu/:mahang", giabanController.getAllByMaHang);

// Yêu cầu 7: CRUD Giá Bán (Theo MaGB)
router.post("/giaban", giabanController.create);
router.put("/giaban/:magb", giabanController.update);
router.delete("/giaban/:magb", giabanController.delete);

export default router;