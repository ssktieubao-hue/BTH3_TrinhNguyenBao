import { hanghoaService } from "../services/hanghoa.services.js";

export const hanghoaController = {
  // Xử lý logic tìm kiếm chung hoặc get all
  getAllOrSearch: async (req, res) => {
    try {
      const { tenloai, min, max } = req.query;
      if (tenloai) {
        // [Yêu cầu 2]
        return res.json(await hanghoaService.getByTenLoai(tenloai));
      }
      if (min && max) {
        // [Yêu cầu 5]
        return res.json(await hanghoaService.getByKhoangGia(min, max));
      }
      // [Yêu cầu 9 - Get All]
      return res.json(await hanghoaService.getAll());
    } catch (e) { res.status(500).json({ error: e.message }); }
  },

  getSapHet: async (req, res) => { // [Yêu cầu 3]
    try {
      const result = await hanghoaService.getSapHet();
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getByMaLoai: async (req, res) => { // [Yêu cầu 1]
    try {
      const result = await hanghoaService.getByMaLoai(req.params.maloai);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  
  getChiTiet: async (req, res) => { // [Yêu cầu 8]
    try {
      const result = await hanghoaService.getChiTietWithPrice(req.params.id);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  create: async (req, res) => {
    try {
      const result = await hanghoaService.create(req.body);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  update: async (req, res) => {
    try {
      const result = await hanghoaService.update(req.params.id, req.body);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  delete: async (req, res) => {
    try {
      const result = await hanghoaService.delete(req.params.id);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};