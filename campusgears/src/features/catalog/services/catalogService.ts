import type { Equipment } from "@/types/equipment";
import { EQUIPMENTS } from "../data/sample";
 
// Đổi thành true để thử màn hình lỗi
const SIMULATE_ERROR = false;
 
export async function fetchMenu(): Promise<Equipment[]> {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  if (SIMULATE_ERROR) {
    throw new Error("Không kết nối được trang web.");
  }
  return EQUIPMENTS;
}
