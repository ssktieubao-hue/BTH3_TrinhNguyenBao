import { hanghoaRepository } from "../repositories/hanghoa.repositories.js";
import { giabanRepository } from "../repositories/giaban.repositories.js"; // Import chéo repo giá bán

export const hanghoaService = {
  getAll: async () => await hanghoaRepository.getAll(),
  getByMaLoai: async (maloai) => await hanghoaRepository.getByMaLoai(maloai),
  getByTenLoai: async (ten) => await hanghoaRepository.getByTenLoai(ten),
  getSapHet: async () => await hanghoaRepository.getSapHet(),
  getByKhoangGia: async (min, max) => await hanghoaRepository.getByKhoangGia(min, max),
  
  create: async (data) => {
    // Lọc bỏ MaHang (AUTO_INCREMENT)
    const { MaHang, ...createData } = data;
    return await hanghoaRepository.create(createData);
  },
  update: async (id, data) => await hanghoaRepository.update(id, data),
  delete: async (id) => await hanghoaRepository.delete(id),

  // [Yêu cầu 8] Lấy toàn bộ thông tin HangHoa và giá bán hiện tại
  getChiTietWithPrice: async (mahang) => {
    const product = await hanghoaRepository.getByMaHang(mahang);
    if (!product) throw new Error("Không tìm thấy hàng hóa");

    const currentPrice = await giabanRepository.getGiaHienTai(mahang);
    
    // Ghép dữ liệu trả về
    return {
      ...product,
      GiaHienTai: currentPrice ? currentPrice.Gia : "Chưa có giá",
      DVTinh: currentPrice ? currentPrice.DVTinh : null
    };
  }
};