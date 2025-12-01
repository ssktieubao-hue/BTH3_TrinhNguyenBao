import { giabanService } from "../services/giaban.services.js";
import { logger } from "../config/logger.js";

export const giabanController = {
  getHienTai: async (req, res) => { // [Yêu cầu 4]
    try {
      const mahang = req.params.mahang;
      const result = await giabanService.getHienTai(mahang);
      res.json(result);
    } catch (error) {
      logger.error(`Controller Error: ${error.message}`);
      res.status(500).json({ error: error.message });
    }
  },
  getAllByMaHang: async (req, res) => { // [Yêu cầu 6]
    try {
      const mahang = req.params.mahang;
      const result = await giabanService.getByMaHang(mahang);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  // [Yêu cầu 7]
  create: async (req, res) => {
    try {
      const result = await giabanService.create(req.body);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  update: async (req, res) => {
    try {
      const result = await giabanService.update(req.params.magb, req.body);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  delete: async (req, res) => {
    try {
      const result = await giabanService.delete(req.params.magb);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};