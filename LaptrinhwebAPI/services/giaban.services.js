import { giabanRepository } from "../repositories/giaban.repositories.js";
import { logger } from "../config/logger.js";

export const giabanService = {
  // [Yêu cầu 4] Get thông tin GiaBan hiện tại theo MaHang
  getHienTai: async (mahang) => {
    logger.info(`Service: Getting current price for MaHang ${mahang}`);
    const giaban = await giabanRepository.getGiaHienTai(mahang);
    if (!giaban) {
      logger.warn(`Service Warning: No current price found for MaHang ${mahang}`);
      throw new Error("Không tìm thấy giá bán hiện tại");
    }
    return giaban;
  },

  // [Yêu cầu 6] Lấy toàn bộ thông tin giá bán (theo mã hàng - Lịch sử giá)
  getByMaHang: async (mahang) => {
    logger.info(`Service: Getting all prices for MaHang ${mahang}`);
    const giaban = await giabanRepository.getAllByMaHang(mahang);
    if (!giaban || giaban.length === 0) {
      logger.warn(`Service Warning: No prices found for MaHang ${mahang}`);
      throw new Error("Không tìm thấy giá bán nào");
    }
    return giaban;
  },

  // [Yêu cầu 7] Thêm giá bán
  create: async (data) => {
    logger.info(`Service: Creating new price for MaHang ${data.MaHang}`);
    const newId = await giabanRepository.create(data);
    return { MaGB: newId, ...data };
  },

  // [Yêu cầu 7] Sửa giá bán
  update: async (magb, data) => {
    logger.info(`Service: Updating price MaGB ${magb}`);
    const success = await giabanRepository.update(magb, data);
    if (!success) {
      throw new Error("Cập nhật giá bán thất bại");
    }
    return { MaGB: magb, ...data };
  },

  // [Yêu cầu 7] Xóa giá bán
  delete: async (magb) => {
    logger.info(`Service: Deleting price MaGB ${magb}`);
    const success = await giabanRepository.delete(magb);
    if (!success) {
      throw new Error("Xóa giá bán thất bại");
    }
    return { success: true };
  }
};
