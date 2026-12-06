import type { EquipmentCategory } from "@/types/equipment";
 
export type CategoryFilter = EquipmentCategory | "all";
 
export const CATEGORIES: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "Tất cả" },
  { value: "board", label: "Mạch" },
  { value: "mobile", label: "Di động, VR" },
  { value: "media", label: "Ảnh, âm thanh" },
];
