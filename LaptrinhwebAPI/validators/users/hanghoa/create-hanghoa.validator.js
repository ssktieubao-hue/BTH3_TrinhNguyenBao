import { z } from "zod";

export const createHangHoaSchema = z.object({
  MaHang: z.number({ required_error: "MaHang is required" }),
  MaLoai: z.number().int(), // Sửa z.int() thành z.number().int()
  TenHang: z.string({required_error: "TenHang is required"}).max(100),
  SoLuong: z.number().int().gt(0), // Sửa cú pháp > 0
  SoLuongCon: z.number().int().gt(0), // Sửa cú pháp > 0
});

export function validateCreateHangHoa(data) {
  return createHangHoaSchema.parse(data);
}