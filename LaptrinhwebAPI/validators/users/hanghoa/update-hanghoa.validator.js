import { z } from "zod";

export const updateHangHoaSchema = z.object({
  // SAI: MaLoai: z.int(),
  MaLoai: z.number().int().optional(), // Sửa thành number().int() (Thường update thì ID có thể optional hoặc bắt buộc tùy logic)

  TenHang: z.string({required_error: "TenHang is required"}).max(100),
  
  // SAI: SoLuong: z.int()>0,
  SoLuong: z.number().int().gt(0), // Sửa cú pháp đúng

  // SAI: SoLuongCon: z.int()>0,
  SoLuongCon: z.number().int().gt(0), // Sửa cú pháp đúng
});

export function validateUpdateHangHoa(data) {
  return updateHangHoaSchema.parse(data);
}