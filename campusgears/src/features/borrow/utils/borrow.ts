import type { BorrowItem, Purpose } from "@/types/borrow";
import type { Equipment } from "@/types/equipment";

export const PURPOSE: Record<Purpose, string> = { course : "Môn học", 
                                                  project: "Đồ án", 
                                                  event: "Sự kiện" 
};

export const MAX_PER_ITEM = 2;
export const MAX_PER_SLIP = 4;
export const SERVICE_FEE_PER_DAY = 5000;

export function addToBorrowSlip(
  items: BorrowItem[],
  equipment: Equipment,
  quantity = 1,
): BorrowItem[] {
  if (equipment.stock <= 0 || quantity <= 0) return items;

  const existed = items.find((item) => item.equipment.id === equipment.id);
  
  const totalQuantity = getTotalQuantity(items);
  const currentQuantity = existed?.quantity ?? 0;

  const allowedQuantity = Math.min(
    quantity,
    MAX_PER_ITEM - currentQuantity,
    equipment.stock - currentQuantity,
    MAX_PER_SLIP - totalQuantity
  );
  if (allowedQuantity <= 0) return items;

  if (!existed) {
    return [
      ...items,
      { equipment, quantity: allowedQuantity },
    ];
  }

  return items.map((item) =>
    item.equipment.id === equipment.id
      ? {
          ...item,
          quantity: item.quantity + allowedQuantity,
        }
      : item
  );
}
 
export function changeQuantity(
  items: BorrowItem[],
  key: string,
  delta: number
): BorrowItem[] {
  const existed = items.find(
    (item) => item.equipment.id === key
  );

  if (!existed || delta === 0) return items;

  const totalQuantity = getTotalQuantity(items);

  const nextQuantity = delta > 0
    ? Math.min(
        existed.quantity + delta,
        MAX_PER_ITEM,
        existed.equipment.stock,
        existed.quantity + MAX_PER_SLIP - totalQuantity
      )
    : existed.quantity + delta;

  return items
    .map((item) =>
      item.equipment.id === key
      ? { ...item, quantity: nextQuantity }        
      : item
    )
    .filter((item) => item.quantity > 0);
}
 
export function removeFromBorrowSlip(items: BorrowItem[], key: string): BorrowItem[] {
  return items.filter((item) => item.equipment.id !== key);
}
 
export function getTotalQuantity(items: BorrowItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getDepositPrice(
  items: BorrowItem[],
): number {
  return items.reduce(
    (sum, item) => sum + item.equipment.deposit * item.quantity,
    0
  );
}

export function getServiceFee(
  purpose: Purpose,
  quantity: number,
  days: number
): number {
  if (purpose === "course") return 0;
  
  return SERVICE_FEE_PER_DAY * quantity * days;
}

export function getTotalPrice(
  items: BorrowItem[],
  purpose: Purpose,
  days: number
): number {
  return (
    getDepositPrice(items) +
    getServiceFee(
      purpose,
      getTotalQuantity(items),
      days
    )
  );
}